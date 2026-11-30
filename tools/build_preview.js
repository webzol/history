// 预览准备：把小程序源码（JS/WXML/WXSS）打包进 ui/preview/_bundle.js
// 供 ui/preview/index.html + harness.js 在浏览器里以真实代码渲染与交互。
// 用法：node tools/build_preview.js

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', 'miniprogram');
const OUT = path.join(__dirname, '..', 'ui', 'preview');

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const app = JSON.parse(read('app.json'));
const PAGES = app.pages.concat((app.subPackages || []).flatMap(({ root, pages }) =>
  pages.map(page => `${root}/${page}`)));
const pagePaths = Object.fromEntries(PAGES.map(page => [path.posix.basename(page), '/' + page]));

function readStyles(file) {
  return read(file).replace(/^@import\s+"([^"\r\n]+)";[ \t]*$/gm,
    (_, relative) => readStyles(path.posix.join(path.posix.dirname(file), relative)));
}

  function wrapJs(modPath, source) {
    const isEntry = modPath === 'app.js' || PAGES.includes(modPath.slice(0, -3));
    let code = source;
    if (isEntry) {
      // Page(/App( 各文件仅一处调用（已核实）；把模块路径绑进配置便于浏览器端注册
      code = code.replace(/\b(Page|App)\(\s*\{/, (m, kind) => `${kind}('project://${modPath}', {`);
    }
    if (/^components\/[\w-]+\/index\.js$/.test(modPath)) {
      code = source.replace(/\bComponent\(\s*\{/, `Component('/${modPath}', {`);
    }
    return `__register('/${modPath}', function (require, module, exports) {\n${code}\n});`;
  }

const parts = [];

parts.push('// 自动生成：node tools/build_preview.js（勿手改）');
parts.push('(function () {');
parts.push('  var MOD = window.__SRC = {};');
parts.push(`  window.__PAGE_PATHS = ${JSON.stringify(pagePaths)};`);
parts.push('  function __register(p, f) { MOD[p] = f; }');
parts.push('');

// app + data + utils
parts.push(wrapJs('app.js', read('app.js')));
parts.push(wrapJs('data/history-extra.js', read('data/history-extra.js')));
parts.push(wrapJs('data/history.js', read('data/history.js')));
parts.push(wrapJs('data/archive-meta.js', read('data/archive-meta.js')));
parts.push(wrapJs('relics/catalog.js', read('relics/catalog.js')));
parts.push(wrapJs('relics/catalogRoutes.js', read('relics/catalogRoutes.js')));
parts.push(wrapJs('relics/relicData.js', read('relics/relicData.js')));
parts.push(wrapJs('utils/store.js', read('utils/store.js')));
parts.push(wrapJs('utils/historyData.js', read('utils/historyData.js')));
parts.push(wrapJs('utils/remote.js', read('utils/remote.js')));
parts.push(wrapJs('utils/api.js', read('utils/api.js')));
parts.push(wrapJs('utils/eraImages.js', read('utils/eraImages.js')));
parts.push(wrapJs('utils/font.js', read('utils/font.js')));
parts.push(wrapJs('utils/entries.js', read('utils/entries.js')));
parts.push(wrapJs('utils/apkData.js', read('utils/apkData.js')));
parts.push(wrapJs('utils/archiveImages.js', read('utils/archiveImages.js')));
parts.push(wrapJs('utils/artRemote.js', read('utils/artRemote.js')));
parts.push(wrapJs('utils/archiveArt.js', read('utils/archiveArt.js')));
parts.push(wrapJs('utils/archiveArtMatch.js', read('utils/archiveArtMatch.js')));
parts.push(wrapJs('utils/identity.js', read('utils/identity.js')));
parts.push(wrapJs('utils/solarlunar.js', read('utils/solarlunar.js')));
parts.push(wrapJs('utils/wxacode.js', read('utils/wxacode.js')));
parts.push(wrapJs('utils/qrshare.js', read('utils/qrshare.js')));
parts.push(wrapJs('utils/share.js', read('utils/share.js')));
parts.push(wrapJs('utils/privacy.js', read('utils/privacy.js')));
parts.push(wrapJs('utils/feedback.js', read('utils/feedback.js')));
parts.push('');

  const stringMod = (modPath, text) =>
    `__register('/${modPath}', function (require, module, exports) { module.exports = ${JSON.stringify(text)}; });`;

['feedback-popup', 'privacy-popup'].forEach((component) => {
  ['js', 'wxml', 'wxss'].forEach((ext) => {
    const modPath = `components/${component}/index.${ext}`;
    parts.push(ext === 'js' ? wrapJs(modPath, read(modPath)) : stringMod(modPath, read(modPath)));
  });
});

// pages
PAGES.forEach((page) => {
  parts.push(wrapJs(`${page}.js`, read(`${page}.js`)));
  parts.push(stringMod(`${page}.wxml`, read(`${page}.wxml`)));
  parts.push(stringMod(`${page}.wxss`, readStyles(`${page}.wxss`)));
});
parts.push('');

parts.push(stringMod('styles/app.wxss', read('app.wxss')));

parts.push('})();');

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, '_bundle.js'), parts.join('\n'), 'utf8');
console.log(`OK ui/preview/_bundle.js （${PAGES.length} 页 + app + data + utils 已打包）`);
