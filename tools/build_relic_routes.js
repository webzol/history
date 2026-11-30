'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { ERA_MATCH } = require('../miniprogram/relics/catalog.js');

const repo = path.join(__dirname, '..');
const reference = process.argv[2];
if (!reference) throw new Error('用法：node tools/build_relic_routes.js <已发布的数据提交> [--check]');
const revision = execFileSync('git', ['rev-parse', '--verify', reference + '^{commit}'], {
  cwd: repo, encoding: 'utf8'
}).trim();
function read(name) {
  return JSON.parse(execFileSync('git', ['show', revision + ':miniprogram/data/relics/' + name], {
    cwd: repo, encoding: 'utf8'
  }));
}

const { rows: firstRows, ...meta } = read('index-head.json');
const groups = {};
const locations = {};

for (let shard = 0; shard < meta.parts; shard += 1) {
  const suffix = String(shard).padStart(2, '0');
  const rows = shard ? read('index-part-' + suffix + '.json').rows : firstRows;
  const detail = read('detail-' + suffix + '.json');
  const counts = {};
  for (const { id, type, period } of rows) {
    const typeIndex = meta.types.indexOf(type) + 1;
    const eraIndex = meta.eras.findIndex(era => ERA_MATCH[era].some(alias => period.includes(alias))) + 1;
    if (!typeIndex || !Object.hasOwn(detail.items, id) || Object.hasOwn(locations, id)) {
      throw new Error('索引与详情无法对账：' + id);
    }
    locations[id] = shard * meta.types.length + typeIndex - 1;
    for (const group of [typeIndex + ':0', ...(eraIndex ? ['0:' + eraIndex, typeIndex + ':' + eraIndex] : [])]) {
      counts[group] = (counts[group] || 0) + 1;
    }
  }
  for (const [group, count] of Object.entries(counts)) {
    (groups[group] ||= []).push([shard, count]);
  }
}

if (Object.keys(locations).length !== meta.total) throw new Error('馆藏总数与详情定位表不一致');
for (const [typeIndex, type] of ['', ...meta.types].entries()) {
  for (const [eraIndex, era] of ['', ...meta.eras].entries()) {
    if (!typeIndex && !eraIndex) continue;
    const expected = type && era ? meta.joint[type][era] : type ? meta.typeCounts[type] : meta.eraCounts[era];
    const count = (groups[typeIndex + ':' + eraIndex] || []).reduce((sum, [, n]) => sum + n, 0);
    if (count !== expected) throw new Error('分类计数不一致：' + type + ' / ' + era);
  }
}

const output = '// 由 tools/build_relic_routes.js 生成，数据与 Git 提交绑定。\n'
  + 'module.exports = {\n'
  + '  revision: ' + JSON.stringify(revision) + ',\n'
  + '  meta: ' + JSON.stringify(meta) + ',\n'
  + '  groups: {\n' + Object.entries(groups).map(([key, value]) =>
    '    ' + JSON.stringify(key) + ': ' + JSON.stringify(value)).join(',\n') + '\n  },\n'
  + '  locations: ' + JSON.stringify(locations) + '\n};\n';
const target = path.join(repo, 'miniprogram/relics/catalogRoutes.js');
if (process.argv.includes('--check')) {
  if (fs.readFileSync(target, 'utf8').replace(/\r\n/g, '\n') !== output) {
    throw new Error('馆藏路由与数据快照不同步，请重新生成');
  }
} else {
  fs.writeFileSync(target, output);
}
console.log('馆藏路由：' + meta.total + ' 件，' + meta.parts + ' 个分卷');
