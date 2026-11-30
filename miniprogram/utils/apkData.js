// APK 资料库远端数据：列表索引 + 详情分卷，按需加载，减少主包体积与首屏等待。
// 数据由 tools/import_apk_data.py 生成，放在 data/apk/ 下并从主包排除，
// 通过 jsDelivr 读取；索引和最近看过的分卷会写入本地缓存，7 天内离线可读。
const meta = require('../data/archive-meta.js');

const BASE =
  'https://cdn.jsdelivr.net/gh/webzol/history@main/miniprogram/data/apk/';
// v3：索引拆为 head + part 分块（2026-10-24），part 布局与旧缓存不兼容，需整体失效。
const CACHE_PREFIX = 'shige_apk_v3_';
const LEGACY_CACHE_PREFIX = 'shige_apk_';
const CACHE_META_KEY = CACHE_PREFIX + 'meta';
const CACHE_TTL = 7 * 24 * 60 * 60 * 1000;
// 单个文件缓存上限；索引约 40–900KB，分卷约 50–320KB。
const MAX_CACHE_BYTES = 1.5 * 1024 * 1024;
// 资料库缓存总预算，给收藏/足迹/字号等业务数据留空间；超预算先淘汰旧分卷。
const CACHE_TOTAL_BYTES = 5 * 1024 * 1024;
const memory = {};
const inflight = {};

const DIRS = {
  figures: 'figures',
  events: 'events',
  wars: 'wars',
  emperors: 'emperors',
  dynasty: 'dynasty',
  quotes: 'quotes',
  wenyan: 'wenyan',
  poemquotes: 'poemquotes'
};

let legacyCacheCleaned = false;

function cleanupLegacyCache() {
  if (legacyCacheCleaned) return;
  legacyCacheCleaned = true;
  try {
    if (typeof wx === 'undefined' || typeof wx.getStorageInfoSync !== 'function') return;
    const info = wx.getStorageInfoSync() || {};
    (info.keys || []).forEach((key) => {
      if (key.indexOf(LEGACY_CACHE_PREFIX) !== 0 || key.indexOf(CACHE_PREFIX) === 0) return;
      try {
        wx.removeStorageSync(key);
      } catch (e) {
        // 单个旧 key 删除失败不阻断新缓存
      }
    });
  } catch (e) {
    // 存储信息不可用时留给正常读写兜底
  }
}

cleanupLegacyCache();

function getMeta() {
  return meta;
}

function dirFor(kind, type) {
  if (kind === 'cards') return type ? `cards/${type}` : '';
  if (kind.indexOf('poems-') === 0) {
    const genre = kind.slice(6);
    return genre ? `poems/${genre}` : '';
  }
  return DIRS[kind] || '';
}

function indexFileFor(kind, type) {
  const dir = dirFor(kind, type);
  return dir ? `${dir}/index.json` : '';
}

function headFileFor(kind, type) {
  const dir = dirFor(kind, type);
  return dir ? `${dir}/head.json` : '';
}

function partFileFor(kind, type, n) {
  const dir = dirFor(kind, type);
  return dir ? `${dir}/part-${n}.json` : '';
}

function shardFileFor(kind, type, shard) {
  const dir = dirFor(kind, type);
  return dir && shard ? `${dir}/${shard}.json` : '';
}

// 兼容旧调用：fileFor 现在指向列表索引。
function fileFor(kind, type) {
  return indexFileFor(kind, type);
}

function cacheKey(file) {
  return CACHE_PREFIX + file.replace(/[^\w]/g, '_');
}

function readCache(file, parse = parsePayload) {
  try {
    const hit = wx.getStorageSync(cacheKey(file));
    if (!hit || !hit.at) return null;
    if (Date.now() - hit.at > CACHE_TTL) return null;
    return parse(hit.items);
  } catch (e) {
    return null;
  }
}

function utf8Bytes(text) {
  let bytes = 0;
  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    if (code < 0x80) bytes += 1;
    else if (code < 0x800) bytes += 2;
    else bytes += 3;
  }
  return bytes;
}

function readCacheMeta() {
  try {
    const value = wx.getStorageSync(CACHE_META_KEY);
    return value && typeof value === 'object' ? value : {};
  } catch (e) {
    return {};
  }
}

function pruneCache(cacheMeta, currentFile) {
  let keys = Object.keys(cacheMeta);
  let total = keys.reduce((sum, key) => sum + (cacheMeta[key].bytes || 0), 0);
  while (total > CACHE_TOTAL_BYTES && keys.length > 1) {
    const candidates = keys
      .filter((key) => key !== currentFile)
      .sort((a, b) => {
        const ai = cacheMeta[a].index ? 1 : 0;
        const bi = cacheMeta[b].index ? 1 : 0;
        if (ai !== bi) return ai - bi;
        return (cacheMeta[a].at || 0) - (cacheMeta[b].at || 0);
      });
    const victim = candidates[0];
    if (!victim) break;
    try {
      wx.removeStorageSync(cacheKey(victim));
    } catch (e) {
      // 单个 key 删除失败不阻断后续读取
    }
    total -= cacheMeta[victim].bytes || 0;
    delete cacheMeta[victim];
    keys = Object.keys(cacheMeta);
  }
}

function writeCache(file, items) {
  try {
    const raw = JSON.stringify(items);
    const bytes = utf8Bytes(raw);
    if (bytes > MAX_CACHE_BYTES) return;
    const at = Date.now();
    wx.setStorageSync(cacheKey(file), { at, items });
    const cacheMeta = readCacheMeta();
    cacheMeta[file] = {
      at,
      bytes,
      index: /\/index\.json$/.test(file)
    };
    pruneCache(cacheMeta, file);
    wx.setStorageSync(CACHE_META_KEY, cacheMeta);
  } catch (e) {
    // 超过本地存储上限时只保留内存缓存，不阻断阅读
  }
}

function parseJson(data) {
  if (typeof data !== 'string') return data;
  try {
    return JSON.parse(data);
  } catch (e) {
    return null;
  }
}

function parsePayload(data) {
  const parsed = parseJson(data);
  return Array.isArray(parsed) ? parsed : null;
}

// 索引是固定列数组 [id, title, meta, summary, shard]；同时兼容旧对象数组。
function normalizeIndex(data) {
  if (!Array.isArray(data)) return null;
  if (!data.length || !Array.isArray(data[0])) return data;
  return data.map((row) => ({
    id: row[0] || '',
    title: row[1] || '',
    meta: row[2] || '',
    summary: row[3] || '',
    shard: row[4] || ''
  }));
}

function parseIndex(payload) {
  return normalizeIndex(parsePayload(payload));
}

function loadFile(file, cb, parse = parsePayload) {
  if (!file) {
    if (typeof cb === 'function') cb(new Error('unknown file'));
    return;
  }
  if (memory[file]) {
    if (typeof cb === 'function') cb(null, memory[file]);
    return;
  }
  if (inflight[file]) {
    inflight[file].push(cb);
    return;
  }
  const cached = readCache(file, parse);
  if (cached) {
    memory[file] = cached;
    if (typeof cb === 'function') cb(null, cached);
    return;
  }
  inflight[file] = [cb];
  const done = (err, items) => {
    const list = inflight[file] || [];
    delete inflight[file];
    list.forEach((fn) => {
      if (typeof fn === 'function') fn(err, items);
    });
  };
  if (typeof wx.request !== 'function') {
    done(new Error('request unavailable'));
    return;
  }
  // jsDelivr 对短时突发请求会限流（403）；失败自动重试一次，避开限流窗口
  const attempt = (left) => {
    wx.request({
      url: BASE + file,
      method: 'GET',
      timeout: 15000,
      success: (res) => {
        if (res && res.statusCode >= 400) {
          const packageLimit = res.statusCode === 403 && typeof res.data === 'string' &&
            res.data.includes('Package size exceeded');
          if (left > 0 && !packageLimit) {
            setTimeout(() => attempt(left - 1), 600);
            return;
          }
          const error = new Error('http ' + res.statusCode);
          error.statusCode = res.statusCode;
          done(error);
          return;
        }
        const items = parse(res && res.data);
        if (!items) {
          if (left > 0) {
            setTimeout(() => attempt(left - 1), 600);
            return;
          }
          done(new Error('bad payload'));
          return;
        }
        memory[file] = items;
        writeCache(file, items);
        done(null, items);
      },
      fail: () => {
        if (left > 0) {
          setTimeout(() => attempt(left - 1), 600);
          return;
        }
        done(new Error('request fail'));
      }
    });
  };
  attempt(1);
}

function loadIndex(kind, type, cb) {
  loadFile(indexFileFor(kind, type), cb, parseIndex);
}

// 保留分块元数据，冷启动从本地读取 head 时也能补齐目录。
function parseHead(payload) {
  const raw = parseJson(payload);
  if (!raw || !Array.isArray(raw.items)) return null;
  const { total, step, parts } = raw;
  if (!Number.isInteger(total) || total < 0 || !Number.isInteger(step) || step < 1 ||
    raw.items.length !== Math.min(total, step) || parts !== Math.ceil((total - raw.items.length) / step)) return null;
  return { total, step, parts, items: normalizeIndex(raw.items) };
}

function loadHead(kind, type, cb) {
  loadFile(headFileFor(kind, type), cb, parseHead);
}

// head 首屏回调后，后台补齐剩余分块并合并成完整索引。
// 限流并发（jsDelivr 对突发请求会 403），按块序号归位保证顺序。
// 不断层（2026-10-31）：合并只取「head + 连续成功前缀」，个别分块失败绝不让
// 后面的分块顶上来开中段空洞；失败分块自动退避重试，每接上一块就再回调一次，
// 列表随之平滑增长；全部到齐才写 index.json 的内存与缓存（残缺数据绝不落盘，
// 否则断层会随 7 天缓存长期存在、且被误当成完整数据）。
const assembling = {};
const PART_CONCURRENCY = 4;
const PART_RETRY_DELAYS = [1500, 4000]; // 首轮之后再补两轮，避开 jsDelivr 限流窗口

function fetchParts(kind, type, head, done) {
  const file = indexFileFor(kind, type);
  if (assembling[file]) {
    assembling[file].push(done);
    return;
  }
  assembling[file] = [done];

  const rows = new Array(head.parts);
  let list = head.items;
  let prefix = 0;
  let remaining = []; // 本轮待拉分块序号（最小序号优先，尽快推进连续前缀）
  let failed = []; // 本轮失败分块
  let active = 0;
  let round = 0;
  let triedFullIndex = false;
  let loadingFullIndex = false;
  let finished = false;
  for (let n = 1; n <= head.parts; n += 1) remaining.push(n);

  const emit = (complete, stalled = false) => {
    if (complete) {
      memory[file] = list;
      writeCache(file, list);
    }
    const subs = assembling[file] || [];
    if (complete || stalled) {
      finished = true;
      delete assembling[file];
    }
    subs.forEach((fn) => {
      if (typeof fn === 'function') {
        fn(null, list, { partial: !complete, total: head.total, loaded: list.length, stalled });
      }
    });
  };

  const settle = () => {
    if (!failed.length) {
      emit(true);
      return;
    }
    if (round >= PART_RETRY_DELAYS.length) {
      emit(false, true);
      return;
    }
    const delay = PART_RETRY_DELAYS[round];
    round += 1;
    remaining = failed;
    failed = [];
    setTimeout(() => start(Math.min(PART_CONCURRENCY, remaining.length)), delay);
  };

  function matchesKnownRows(items, expected, offset) {
    return expected.every((row, index) => {
      const item = items[offset + index];
      return item && item.id === row.id && item.shard === row.shard && item.title === row.title &&
        item.meta === row.meta && item.summary === row.summary;
    });
  }

  function validateFullIndex(items) {
    if (!items || items.length !== head.total || !matchesKnownRows(items, head.items, 0)) return null;
    const ids = new Set();
    for (const item of items) {
      if (!item || !item.id || !item.title || !item.shard || ids.has(item.id)) return null;
      ids.add(item.id);
    }
    return rows.every((part, index) => matchesKnownRows(items, part, head.items.length + index * head.step))
      ? items : null;
  }

  function tryFullIndex() {
    triedFullIndex = true;
    loadingFullIndex = true;
    loadFile(file, (err, items) => {
      loadingFullIndex = false;
      if (!err && validateFullIndex(items)) {
        list = items;
        emit(true);
        return;
      }
      if (!remaining.length && !active) settle();
      else start(Math.min(PART_CONCURRENCY - active, remaining.length));
    }, payload => validateFullIndex(parseIndex(payload)));
  }

  const worker = () => {
    if (finished || loadingFullIndex || !remaining.length) return;
    const n = remaining.shift();
    const size = Math.min(head.step, head.total - head.items.length - (n - 1) * head.step);
    active += 1;
    loadFile(partFileFor(kind, type, n), (err, data) => {
      active -= 1;
      if (finished) return;
      if (err) {
        failed.push(n);
        if (err.statusCode === 403 && !triedFullIndex) {
          tryFullIndex();
          return;
        }
      } else {
        rows[n - 1] = data;
        const start = prefix;
        while (rows[prefix]) prefix += 1;
        if (prefix > start) {
          list = list.concat(...rows.slice(start, prefix));
          if (prefix < head.parts) emit(false);
        }
      }
      if (loadingFullIndex) return;
      if (!remaining.length && !active) settle();
      else worker();
    }, (payload) => {
      const items = parsePayload(payload);
      return items && items.length === size ? normalizeIndex(items) : null;
    });
  };

  const start = (count) => {
    for (let i = 0; i < count; i += 1) worker();
  };

  start(Math.min(PART_CONCURRENCY, head.parts));
}

function loadShard(kind, type, shard, cb) {
  const file = shardFileFor(kind, type, shard);
  loadFile(file, cb);
}

function resolveShard(kind, type, shard) {
  if (kind.indexOf('poems-') === 0) return shard || type || '';
  return shard || '';
}

function findIn(items, id) {
  return (items || []).find((x) => x.id === id);
}

function findByIndex(kind, type, id, cb) {
  loadIndex(kind, type, (err, items) => {
    if (err) {
      cb(err);
      return;
    }
    const hit = findIn(items, id);
    if (!hit || !hit.shard) {
      cb(new Error('not found'));
      return;
    }
    loadShard(kind, type, hit.shard, (shardErr, shardItems) => {
      if (shardErr) {
        cb(shardErr);
        return;
      }
      const item = findIn(shardItems, id);
      cb(item ? null : new Error('not found'), item);
    });
  });
}

// kind: cards | figures | events | wars | emperors | dynasty | quotes | wenyan | poemquotes | poems-<genre>
// type: cards 的分类 key（如 5）；poems-* 可传旧 shard。
// shard: 新的详情分卷 key（如 00）；不传时按索引查找并自动加载对应分卷。
function find(kind, type, id, shard, cb) {
  if (typeof shard === 'function') {
    cb = shard;
    shard = '';
  }
  const direct = resolveShard(kind, type, shard);
  if (!direct) {
    findByIndex(kind, type, id, cb);
    return;
  }
  loadShard(kind, type, direct, (err, items) => {
    if (!err) {
      const item = findIn(items, id);
      if (item) {
        cb(null, item);
        return;
      }
    }
    // 分享链接里的 shard 可能过期或被重新分卷；回退到索引重新定位。
    findByIndex(kind, type, id, cb);
  });
}

// 列表加载（2026-10-24 首屏提速；2026-10-31 不断层）：
// 1) 完整索引已在内存/缓存 → 一次回调全量；
// 2) 否则先拉 head.json（~12KB）回调首屏（info.partial=true, info.total=全量条数），
//    后台并行拉 part-N.json：每接上一块「连续前缀」就回调一次（partial=true, info.loaded=已载入条数），
//    全部到齐后回调完整索引（partial=false）并写缓存；失败分块退避重试，绝不合并出带洞数据。
// 3) head.json 不可用（旧数据未拆分/请求失败）→ 回退拉整份 index.json。
function cachedIndex(file) {
  if (!file) return null;
  return memory[file] || (memory[file] = readCache(file, parseIndex));
}

function load(kind, type, cb) {
  const file = indexFileFor(kind, type);
  const cached = cachedIndex(file);
  if (cached) {
    if (typeof cb === 'function') cb(null, cached, { partial: false });
    return;
  }
  loadHead(kind, type, (err, head) => {
    if (err) {
      loadIndex(kind, type, (err2, items) => {
        if (typeof cb === 'function') cb(err2, items, { partial: false });
      });
      return;
    }
    if (typeof cb === 'function') {
      cb(null, head.items, {
        partial: head.parts > 0,
        total: head.total,
        loaded: head.items.length
      });
    }
    if (!head.parts) {
      memory[file] = head.items;
      writeCache(file, head.items);
      return;
    }
    fetchParts(kind, type, head, cb);
  });
}

// 预取：只为提前写入内存与本地缓存，失败静默（列表/详情真正加载时会走同一套缓存）。
// 点击后在转场期间请求目标栏目，避免与其他栏目的请求抢占并发。
function prefetchHead(kind, type) {
  if (cachedIndex(indexFileFor(kind, type))) return;
  loadHead(kind, type, () => {});
}

function prefetchShard(kind, type, shard) {
  const file = shardFileFor(kind, type, shard);
  if (file) loadFile(file, () => {});
}

module.exports = {
  BASE,
  getMeta,
  dirFor,
  indexFileFor,
  headFileFor,
  shardFileFor,
  fileFor,
  load,
  loadIndex,
  loadHead,
  loadShard,
  find,
  prefetchHead,
  prefetchShard
};
