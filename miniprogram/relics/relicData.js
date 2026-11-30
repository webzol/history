const { RELICS, TYPES, ERAS, ERA_MATCH, sourceFor, detailUrls, imagePath, normalizeRelicDate } = require('./catalog.js');
const bundled = require('./catalogRoutes.js');

const BASE = 'https://cdn.jsdelivr.net/gh/webzol/history@';
const DATA_PATH = '/miniprogram/data/relics/';
const LIVE_BASE = BASE + 'main' + DATA_PATH;
const MANIFEST_KEY = 'shige_relic_catalog';
const CACHE_PREFIX = 'shige_relic_v2_';
const REFRESH_INTERVAL = 5 * 60 * 1000;
const FAILED_REFRESH_INTERVAL = 30 * 1000;
const RELIC_ID = /^(?:\d+|cma-\d{4}\.[0-9a-z.-]+)$/i;
const CACHE_ORDER = CACHE_PREFIX + 'order';
const LEGACY_PREFIXES = ['shige_relic_index_', 'shige_relic_det_', 'shige_relic_snapshot_'];
const LIMIT = 12;
const GROUP_CONCURRENCY = 3;
const TTL = 7 * 24 * 60 * 60 * 1000;
const curated = new Map(RELICS.map(item => [item.id, item]));
const memory = new Map();
const pending = new Map();
let currentCatalog;
let refreshListeners;
let nextRefresh = 0;
let lastRefreshOK = false;

function cleanupOldCache() {
  try {
    const { keys = [] } = wx.getStorageInfoSync();
    for (const key of keys) {
      if (LEGACY_PREFIXES.some(prefix => key.startsWith(prefix))) {
        try { wx.removeStorageSync(key); } catch (error) { /* 旧缓存清理失败时仍可继续读馆藏 */ }
      }
    }
  } catch (error) { /* 无存储权限时仍可联网 */ }
}
cleanupOldCache();

function validManifest(data) {
  if (!data || data.v !== 1 || !/^[a-f0-9]{64}$/.test(data.revision)) return false;
  const { meta, groups } = data;
  if (!meta || !groups || !Number.isSafeInteger(meta.total) || meta.total < 1 ||
      !Number.isSafeInteger(meta.step) || meta.step < 1 ||
      meta.parts !== Math.ceil(meta.total / meta.step) ||
      JSON.stringify(meta.types) !== JSON.stringify(TYPES) ||
      JSON.stringify(meta.eras) !== JSON.stringify(ERAS) ||
      !meta.typeCounts || !meta.eraCounts || !meta.typeCovers || !meta.eraCovers || !meta.joint) return false;
  let total = 0;
  for (const [typeIndex, type] of ['', ...TYPES].entries()) {
    for (const [eraIndex, era] of ['', ...ERAS].entries()) {
      if (!type && !era) continue;
      const count = type && era ? meta.joint[type]?.[era] : type ? meta.typeCounts[type] : meta.eraCounts[era];
      const shards = groups[typeIndex + ':' + eraIndex] || [];
      let previous = -1;
      let sum = 0;
      if (!Array.isArray(shards) || !Number.isSafeInteger(count)) return false;
      for (const part of shards) {
        if (!Array.isArray(part)) return false;
        const [shard, size] = part;
        if (!Number.isSafeInteger(shard) || shard <= previous || shard >= meta.parts ||
            !Number.isSafeInteger(size) || size < 1 ||
            size > Math.min(meta.step, meta.total - shard * meta.step)) return false;
        previous = shard;
        sum += size;
      }
      if (sum !== count) return false;
      if (type && !era) total += count;
    }
  }
  return total === meta.total;
}

function readCatalog() {
  if (!currentCatalog) {
    let cached;
    try { cached = wx.getStorageSync(MANIFEST_KEY); } catch (error) { /* 离线时读取随包目录 */ }
    currentCatalog = validManifest(cached) ? cached : bundled;
  }
  return currentCatalog;
}

function refreshCatalog(callback) {
  if (refreshListeners) {
    refreshListeners.push(callback);
    return;
  }
  if (Date.now() < nextRefresh) return callback(readCatalog(), lastRefreshOK);
  refreshListeners = [callback];

  function finish(data) {
    lastRefreshOK = validManifest(data);
    if (lastRefreshOK) {
      currentCatalog = data;
      try { wx.setStorageSync(MANIFEST_KEY, data); } catch (error) { /* 内存中仍可使用 */ }
      nextRefresh = Date.now() + REFRESH_INTERVAL;
    } else {
      nextRefresh = Date.now() + FAILED_REFRESH_INTERVAL;
    }
    const listeners = refreshListeners;
    refreshListeners = null;
    listeners.forEach(listener => listener(readCatalog(), lastRefreshOK));
  }

  wx.request({
    url: LIVE_BASE + 'catalog-current.json',
    timeout: 3500,
    success: res => finish(res.statusCode === 200 ? res.data : null),
    fail: () => finish(null)
  });
}

function remember(file, data) {
  memory.delete(file);
  memory.set(file, data);
  if (memory.size > LIMIT) memory.delete(memory.keys().next().value);
}

function readCache(key) {
  try {
    const value = wx.getStorageSync(key);
    if (value && Date.now() - value.time < TTL) return value.data;
  } catch (error) { /* 存储不可用时走网络 */ }
  return null;
}

function writeCache(key, data) {
  try {
    const storedOrder = wx.getStorageSync(CACHE_ORDER);
    const order = Array.isArray(storedOrder) ? storedOrder.filter(name => name !== key) : [];
    order.push(key);
    while (order.length > LIMIT) wx.removeStorageSync(order.shift());
    wx.setStorageSync(CACHE_ORDER, order);
    wx.setStorageSync(key, { time: Date.now(), data });
  } catch (error) { /* 超限时仍可使用内存缓存 */ }
}

function loadFile(catalog, file, validate, callback) {
  const bundledData = catalog === bundled || catalog.revision === bundled.snapshotRevision;
  const key = CACHE_PREFIX + (bundledData ? bundled.revision : catalog.revision) + '_' + file;
  const cached = memory.get(key) || readCache(key);
  if (cached && validate(cached)) {
    remember(key, cached);
    return callback(cached);
  }
  if (pending.has(key)) {
    pending.get(key).push(callback);
    return;
  }
  pending.set(key, [callback]);

  function receive(data) {
    const listeners = pending.get(key);
    pending.delete(key);
    if (data) {
      remember(key, data);
      writeCache(key, data);
    }
    listeners.forEach(listener => listener(data));
  }

  const base = bundledData ? BASE + bundled.revision + DATA_PATH :
    LIVE_BASE + 'snapshots/' + catalog.revision + '/';

  function request(retry) {
    function failure() {
      if (retry) setTimeout(() => request(false), 600);
      else receive(null);
    }

    wx.request({
      url: base + file,
      timeout: 5000,
      success(res) {
        if (res.statusCode === 200 && validate(res.data)) receive(res.data);
        else failure();
      },
      fail: failure
    });
  }

  request(true);
}

function padded(n) {
  return String(n).padStart(2, '0');
}

function eraFor(period) {
  return ERAS.find(era => ERA_MATCH[era].some(alias => period.includes(alias)));
}

function loadGroup(catalog, typeIndex, eraIndex, offset, limit, callback) {
  const { meta, groups } = catalog;
  const type = TYPES[typeIndex - 1];
  const era = ERAS[eraIndex - 1];
  const plan = [];
  for (const [shard, count] of groups[typeIndex + ':' + eraIndex] || []) {
    if (offset >= count) {
      offset -= count;
      continue;
    }
    const take = Math.min(count - offset, limit);
    plan.push({ shard, count, offset, take });
    limit -= take;
    offset = 0;
    if (!limit) break;
  }

  const pages = new Array(plan.length);
  let failed = false;

  function loadBatch(start) {
    const batch = plan.slice(start, start + GROUP_CONCURRENCY);
    if (!batch.length) return callback(pages.flat());
    let remaining = batch.length;
    batch.forEach(({ shard, count, offset, take }, index) => {
      if (failed) return;
      const file = shard ? 'index-part-' + padded(shard) + '.json' : 'index-head.json';
      const size = Math.min(meta.step, meta.total - shard * meta.step);
      loadFile(catalog, file, data => data && data.v === 2 && Array.isArray(data.rows) && data.rows.length === size, data => {
        if (failed) return;
        const matching = data && data.rows.filter(row => (!type || row.type === type) && (!era || eraFor(row.period) === era));
        if (!matching || matching.length !== count) {
          failed = true;
          return callback(null);
        }
        pages[start + index] = matching.slice(offset, offset + take).map(row => ({
          ...row,
          location: shard * TYPES.length + TYPES.indexOf(row.type)
        }));
        remaining -= 1;
        if (!remaining) loadBatch(start + batch.length);
      });
    });
  }

  loadBatch(0);
}

function isRelicId(id) {
  return typeof id === 'string' && RELIC_ID.test(id);
}

function detailRoute(catalog, location) {
  if (catalog === bundled || catalog.revision === bundled.snapshotRevision ||
      !Number.isSafeInteger(location) || location < 0) return null;
  return { revision: catalog.revision, location };
}

function loadDetail(id, callback, hint = {}) {
  if (!isRelicId(id)) return callback(null);
  const item = curated.get(id);
  if (item) {
    return callback({
      source: 'curated',
      relic: {
        ...item, ...sourceFor(id),
        image: detailUrls(id)[0], imageThumb: thumbFor(id), template: false
      }
    });
  }

  function fromLocation(catalog, location, done) {
    const shard = Math.floor(location / TYPES.length);
    const type = TYPES[location % TYPES.length];
    loadFile(catalog, 'detail-' + padded(shard) + '.json', data => data && data.v === 1 && data.items, data => {
      const entry = data && data.items[id];
      if (!entry || (entry.type && entry.type !== type)) return done(null, { stalled: true });
      done({
        source: 'remote',
        route: detailRoute(catalog, location),
        relic: {
          ...normalizeRelicDate(id, entry), id, type, ...sourceFor(id), imageNote: entry.imageNote || '',
          image: detailUrls(id)[0], imageThumb: thumbFor(id), template: !!entry.t
        }
      });
    });
  }

  function fromCatalog(catalog, online) {
    function fromLocations(locations) {
      if (!locations) {
        const fallback = bundled.locations[id];
        if (Number.isSafeInteger(fallback)) return fromLocation(bundled, fallback, callback);
        return callback(null, { stalled: true });
      }
      if (!Object.prototype.hasOwnProperty.call(locations, id)) {
        return callback(null, online ? undefined : { stalled: true });
      }
      const location = locations[id];
      if (!Number.isSafeInteger(location) || location < 0 || location >= catalog.meta.parts * TYPES.length) {
        return callback(null, { stalled: true });
      }
      return fromLocation(catalog, location, callback);
    }

    if (catalog === bundled || catalog.revision === bundled.snapshotRevision) return fromLocations(bundled.locations);
    loadFile(catalog, 'locations.json', data => data && Object.keys(data).length === catalog.meta.total, fromLocations);
  }

  function resolveById() {
    const catalog = readCatalog();
    if (catalog === bundled && Object.prototype.hasOwnProperty.call(bundled.locations, id)) return fromCatalog(catalog);
    refreshCatalog(fromCatalog);
  }

  if (typeof hint.revision === 'string' && /^[a-f0-9]{64}$/.test(hint.revision) &&
      /^(?:0|[1-9][0-9]{0,6})$/.test(hint.location)) {
    const location = Number(hint.location);
    return fromLocation({ revision: hint.revision }, location, result => {
      if (result) return callback(result);
      resolveById();
    });
  }
  resolveById();
}

function thumbFor(id) {
  return curated.has(id) ? imagePath(id, 'thumb')
    : 'https://testingcf.jsdelivr.net/gh/webzol/history@main/miniprogram/data/img/relics/thumb-' + id + '.jpg';
}

function thumbAlt(src) {
  return typeof src === 'string' && src.includes('testingcf.jsdelivr.net') ? src.replace('testingcf', 'gcore') : '';
}

module.exports = {
  readCatalog, refreshCatalog, loadGroup, loadDetail, detailRoute, isRelicId, thumbFor, thumbAlt,
  _reset() {
    memory.clear();
    currentCatalog = null;
    nextRefresh = 0;
    lastRefreshOK = false;
  }
};
