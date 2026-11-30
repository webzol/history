const { RELICS, TYPES, ERAS, ERA_MATCH, sourceFor, detailUrls, imagePath } = require('./catalog.js');
const { revision, meta, groups, locations } = require('./catalogRoutes.js');

const BASE = 'https://cdn.jsdelivr.net/gh/webzol/history@' + revision + '/miniprogram/data/relics/';
const CACHE_PREFIX = 'shige_relic_snapshot_' + revision + '_';
const CACHE_ORDER = CACHE_PREFIX + 'order';
const LEGACY_PREFIXES = ['shige_relic_index_', 'shige_relic_det_'];
const LIMIT = 12;
const TTL = 7 * 24 * 60 * 60 * 1000;
const curated = new Map(RELICS.map(item => [item.id, item]));
const memory = new Map();
const pending = new Map();

function cleanupOldCache() {
  try {
    const { keys = [] } = wx.getStorageInfoSync();
    for (const key of keys) {
      if (LEGACY_PREFIXES.some(prefix => key.startsWith(prefix)) ||
          (key.startsWith('shige_relic_snapshot_') && !key.startsWith(CACHE_PREFIX))) {
        try { wx.removeStorageSync(key); } catch (error) { /* 旧缓存清理失败时仍可继续读馆藏 */ }
      }
    }
  } catch (error) { /* 无存储权限时仍可联网 */ }
}
cleanupOldCache();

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

function loadFile(file, validate, callback) {
  const key = CACHE_PREFIX + file;
  const cached = memory.get(file) || readCache(key);
  if (cached && validate(cached)) {
    remember(file, cached);
    return callback(cached);
  }
  if (pending.has(file)) {
    pending.get(file).push(callback);
    return;
  }
  pending.set(file, [callback]);

  function receive(data) {
    const listeners = pending.get(file);
    pending.delete(file);
    if (data) {
      remember(file, data);
      writeCache(key, data);
    }
    listeners.forEach(listener => listener(data));
  }

  function request(retry) {
    function failure() {
      if (retry) setTimeout(() => request(false), 600);
      else receive(null);
    }

    wx.request({
      url: BASE + file,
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

function loadGroup(typeIndex, eraIndex, offset, limit, callback) {
  const type = TYPES[typeIndex - 1];
  const era = ERAS[eraIndex - 1];
  const shards = groups[typeIndex + ':' + eraIndex] || [];
  const rows = [];
  let next = 0;

  while (next < shards.length && offset >= shards[next][1]) {
    offset -= shards[next][1];
    next += 1;
  }

  function loadNext() {
    if (rows.length >= limit || next >= shards.length) return callback(rows);
    const [shard, count] = shards[next++];
    const file = shard ? 'index-part-' + padded(shard) + '.json' : 'index-head.json';
    const size = Math.min(meta.step, meta.total - shard * meta.step);
    loadFile(file, data => data && data.v === 2 && Array.isArray(data.rows) && data.rows.length === size, data => {
      if (!data) return callback(null);
      const matching = data.rows.filter(row => (!type || row.type === type) && (!era || eraFor(row.period) === era));
      if (matching.length !== count) return callback(null);
      rows.push(...matching.slice(offset, offset + limit - rows.length));
      offset = 0;
      loadNext();
    });
  }

  loadNext();
}

function hasRelic(id) {
  return curated.has(id) || Object.prototype.hasOwnProperty.call(locations, id);
}

function loadDetail(id, callback) {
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

  if (!hasRelic(id)) return callback(null);
  const location = locations[id];
  const shard = Math.floor(location / TYPES.length);
  const type = TYPES[location % TYPES.length];
  loadFile('detail-' + padded(shard) + '.json', data => data && data.v === 1 && data.items && Object.prototype.hasOwnProperty.call(data.items, id), data => {
    const entry = data && Object.prototype.hasOwnProperty.call(data.items, id) && data.items[id];
    if (!entry) return callback(null, { stalled: true });
    callback({
      source: 'remote',
      relic: {
        ...entry, id, type, ...sourceFor(id), imageNote: entry.imageNote || '',
        image: detailUrls(id)[0], imageThumb: thumbFor(id), template: !!entry.t
      }
    });
  });
}

function thumbFor(id) {
  return curated.has(id) ? imagePath(id, 'thumb')
    : 'https://testingcf.jsdelivr.net/gh/webzol/history@main/miniprogram/data/img/relics/thumb-' + id + '.jpg';
}

function thumbAlt(src) {
  return typeof src === 'string' && src.includes('testingcf.jsdelivr.net') ? src.replace('testingcf', 'gcore') : '';
}

module.exports = { meta, loadGroup, loadDetail, hasRelic, thumbFor, thumbAlt, _reset: () => memory.clear() };
