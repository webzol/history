const font = require('../../../utils/font.js');
const share = require('../../../utils/share.js');
const relicData = require('../../relicData.js');
const { ERAS, TYPES, ERA_MATCH, DETAIL_PATH, shareMessage } = require('../../catalog.js');

const PAGE_SIZE = 8;
const TYPE_OPTIONS = ['全部', ...TYPES];
const ERA_OPTIONS = ['不限', ...ERAS];
const TYPE_ART = {
  青铜: 'bronze', 陶瓷: 'ceramics', 玉器: 'jade', 书画: 'painting',
  雕塑: 'sculpture', 漆器: 'lacquer', 玻璃珐琅: 'enamel', 其他: 'other'
};
const ERA_ART = {
  新石器时代: 'era-neolithic', 二里头文化: 'era-erlitou', 商: 'era-shang',
  西周: 'era-western-zhou', 东周: 'era-eastern-zhou', 汉: 'era-han',
  魏晋南北朝: 'era-six-dynasties', 唐: 'era-tang', 五代: 'era-five-dynasties',
  宋: 'era-song', 元: 'era-yuan', 明: 'era-ming', 清: 'era-qing'
};

Page({
  data: {
    fontClass: 'm',
    // cate 分类首屏（器类/时代卡片，计数来自 head 预计算，秒开）| grid 分类内文物网格
    mode: 'cate',
    cateTab: 'type',
    cateCards: [],
    gridLabel: '',
    types: TYPE_OPTIONS,
    eras: ERA_OPTIONS,
    typeIndex: 0,
    eraIndex: 0,
    filterSheet: null,
    rows: [],
    count: 0,
    total: 0,
    loadedText: '0',
    totalText: '0',
    partial: false,
    stalled: false,
    hasMore: false,
    indexLoading: true,
    indexFailed: false
  },

  onLoad() {
    share.enableMenu();
    font.apply(this);
    this.all = [];
    this.matches = [];
    this.cateMeta = null;
    this.rendered = false;
    this.buildCateCards();
    this.loadCatalog();
  },

  onShow() { font.apply(this); },
  onUnload() { this.requestId += 1; },

  // 目录分块加载：head 首屏先出（~19KB），后台补齐 part；每次接上连续前缀都回调。
  loadCatalog() {
    const requestId = (this.requestId || 0) + 1;
    this.requestId = requestId;
    relicData.loadIndex((rows, info) => {
      if (requestId !== this.requestId) return; // 重试后丢弃旧装配的回调
      if (!rows) {
        this.setData({ indexLoading: false, indexFailed: true, filterSheet: null });
        return;
      }
      const start = this.all.length;
      if (rows.length > start) {
        this.all = rows;
        // 分块按序追加，matches 只增不减；筛选变更时 updateFilters 全量重建
        for (let i = start; i < rows.length; i += 1) {
          if (matchesFilter(rows[i], this.data.typeIndex, this.data.eraIndex)) this.matches.push(rows[i]);
        }
      }
      const hadMeta = !!this.cateMeta;
      if (!hadMeta) this.readMeta(info);
      const total = (info && info.total) || rows.length;
      const patch = {
        indexLoading: false,
        indexFailed: false,
        partial: !!(info && info.partial),
        stalled: !!(info && info.stalled),
        total,
        loadedText: String(rows.length),
        totalText: total.toLocaleString('en-US')
      };
      if (this.data.mode === 'cate') {
        // 分类首屏：head 元数据到位即出卡片；补齐回调不重复建卡
        if (!hadMeta && this.cateMeta) this.updateCateMeta();
        this.setData(patch);
        return;
      }
      patch.count = this.displayCount(this.data.typeIndex, this.data.eraIndex, patch.partial);
      patch.hasMore = this.data.rows.length < this.matches.length;
      if (!this.rendered) {
        this.rendered = true;
        const { patch: rowPatch } = this.appendRows(0);
        this.setData(Object.assign(patch, rowPatch));
        return;
      }
      // 分块补齐：首屏未满先补（如晚出分类先于所在分块到达），否则只刷新计数/进度，
      // 不动已渲染行（滚动位置不跳，下滑续载取自 matches）
      if (this.data.rows.length < PAGE_SIZE && this.matches.length > this.data.rows.length) {
        const { patch: rowPatch, hasMore } = this.appendRows(this.data.rows.length);
        patch.hasMore = hasMore;
        this.setData(Object.assign(patch, rowPatch));
        return;
      }
      this.setData(patch);
    });
  },

  // 分类元数据：head 带（精确，部分索引可用）或完整行集计算（全量缓存命中路径）
  readMeta(info) {
    const h = info && info.head;
    if (h && h.typeCounts && h.typeCovers) {
      this.cateMeta = {
        types: h.types, eras: h.eras,
        typeCounts: h.typeCounts, eraCounts: h.eraCounts,
        typeCovers: h.typeCovers, eraCovers: h.eraCovers, joint: h.joint
      };
    } else if (this.all.length && (!info || !info.partial)) {
      this.cateMeta = relicData.cateMetaFromRows(this.all);
    }
  },

  buildCateCards() {
    const byType = this.data.cateTab === 'type';
    const names = byType ? TYPES : ERAS;
    const covers = this.cateMeta && (byType ? this.cateMeta.typeCovers : this.cateMeta.eraCovers);
    const counts = this.cateMeta && (byType ? this.cateMeta.typeCounts : this.cateMeta.eraCounts);
    const art = byType ? TYPE_ART : ERA_ART;
    this.setData({
      cateCards: names.map((name) => ({
        key: (byType ? 't-' : 'e-') + name,
        name,
        art: art[name] ? `/relics/assets/catalog-${art[name]}.jpg` : '',
        thumb: covers && covers[name] ? relicData.thumbFor(covers[name]) : '',
        count: counts ? counts[name] || 0 : null
      }))
    });
  },

  updateCateMeta() {
    const byType = this.data.cateTab === 'type';
    const covers = byType ? this.cateMeta.typeCovers : this.cateMeta.eraCovers;
    const counts = byType ? this.cateMeta.typeCounts : this.cateMeta.eraCounts;
    const patch = {};
    this.data.cateCards.forEach(({ name }, index) => {
      patch[`cateCards[${index}].count`] = counts[name] || 0;
      if (covers[name]) patch[`cateCards[${index}].thumb`] = relicData.thumbFor(covers[name]);
    });
    this.setData(patch);
  },

  switchCateTab(e) {
    const tab = e.currentTarget.dataset.tab;
    if (!tab || tab === this.data.cateTab) return;
    this.setData({ cateTab: tab });
    this.buildCateCards();
  },

  // 分类封面 CDN 失败换备用域一次
  onCateThumbError(e) {
    const { index: i, key, src } = e.currentTarget.dataset;
    const card = this.data.cateCards[i];
    if (!card || card.key !== key || (card.art || card.thumb) !== src) return;
    if (card.art) {
      this.setData({ [`cateCards[${i}].art`]: '' });
      return;
    }
    const alt = relicData.thumbAlt(card.thumb);
    this.setData({ [`cateCards[${i}].thumb`]: alt });
  },

  // 分类卡进入网格：设置对应维度，另一维清零
  openCategory(e) {
    const kind = e.currentTarget.dataset.kind;
    const index = Number(e.currentTarget.dataset.index);
    if (!Number.isInteger(index) || index < 0) return;
    this.enterGrid(kind === 'type' ? index + 1 : 0, kind === 'era' ? index + 1 : 0);
  },

  enterGrid(typeIndex, eraIndex) {
    this.matches = this.all.filter(item => matchesFilter(item, typeIndex, eraIndex));
    const { patch, hasMore } = this.appendRows(0);
    this.rendered = true;
    this.setData({
      mode: 'grid',
      typeIndex,
      eraIndex,
      gridLabel: gridLabel(typeIndex, eraIndex),
      filterSheet: null,
      count: this.displayCount(typeIndex, eraIndex),
      hasMore,
      ...patch
    });
  },

  backToCate() {
    this.setData({ mode: 'cate', typeIndex: 0, eraIndex: 0, gridLabel: '', filterSheet: null });
    this.buildCateCards();
  },

  retryIndex() {
    if (this.data.indexLoading) return;
    this.setData({ indexLoading: true, indexFailed: false, stalled: false });
    this.loadCatalog();
  },

  openFilter() {
    this.setData({ filterSheet: {
      typeIndex: this.data.typeIndex,
      eraIndex: this.data.eraIndex
    } });
  },

  closeFilter() { this.setData({ filterSheet: null }); },

  onFilterPick(e) {
    const { kind, index: rawIndex } = e.currentTarget.dataset;
    const index = Number(rawIndex);
    const options = kind === 'type' ? TYPE_OPTIONS : ERA_OPTIONS;
    if (!this.data.filterSheet || (kind !== 'type' && kind !== 'era') ||
        !Number.isInteger(index) || index < 0 || index >= options.length) return;
    this.setData({ [`filterSheet.${kind}Index`]: index });
  },

  resetFilterDraft() {
    this.setData({ filterSheet: { typeIndex: 0, eraIndex: 0 } });
  },

  applyFilter() {
    if (!this.data.filterSheet) return;
    const { typeIndex, eraIndex } = this.data.filterSheet;
    if (typeIndex === this.data.typeIndex && eraIndex === this.data.eraIndex) return this.closeFilter();
    if (!typeIndex && !eraIndex) return this.backToCate(); // 两维都清空 → 回分类首屏
    this.updateFilters(typeIndex, eraIndex);
  },

  noop() {},

  // 空态「返回分类」：两维清空回首屏
  resetFilters() { this.backToCate(); },

  updateFilters(typeIndex, eraIndex) {
    this.matches = this.all.filter(item => matchesFilter(item, typeIndex, eraIndex));
    const { patch, hasMore } = this.appendRows(0);
    this.setData({ typeIndex, eraIndex, filterSheet: null, gridLabel: gridLabel(typeIndex, eraIndex),
      count: this.displayCount(typeIndex, eraIndex), hasMore, ...patch });
  },

  // 网格计数：部分索引时用 head 预计数的精确值（该类条目可能还没载入，实际匹配数会虚小），
  // 补齐后 matches 即精确值
  displayCount(typeIndex, eraIndex, partial = this.data.partial) {
    if (!partial) return this.matches.length;
    const meta = this.cateMeta;
    if (!meta) return this.matches.length;
    if (typeIndex && eraIndex) {
      const row = meta.joint && meta.joint[TYPES[typeIndex - 1]];
      return (row && row[ERAS[eraIndex - 1]]) || 0;
    }
    if (typeIndex) return (meta.typeCounts && meta.typeCounts[TYPES[typeIndex - 1]]) || 0;
    if (eraIndex) return (meta.eraCounts && meta.eraCounts[ERAS[eraIndex - 1]]) || 0;
    return this.matches.length;
  },

  // 每屏只映射展示字段；续载按 rows[offset+i] 逐项路径追加（ setData 单键数组
  // 只会整组塞进一个下标），不发已渲染过的行
  appendRows(offset) {
    const batch = this.matches.slice(offset, offset + PAGE_SIZE).map(row => ({
      id: row.id, title: row.title, period: row.period, type: row.type,
      thumb: relicData.thumbFor(row.id)
    }));
    const patch = {};
    if (offset) batch.forEach((row, i) => { patch[`rows[${offset + i}]`] = row; });
    else patch.rows = batch;
    return { patch, hasMore: offset + batch.length < this.matches.length };
  },

  // CDN 缩略图失败换备用域一次
  onThumbError(e) {
    const { index: i, id, src } = e.currentTarget.dataset;
    const row = this.data.rows[i];
    if (!row || row.id !== id || row.thumb !== src) return;
    this.setData({ [`rows[${i}].thumb`]: relicData.thumbAlt(src) });
  },

  loadMore() {
    if (this.data.hasMore) {
      const { patch, hasMore } = this.appendRows(this.data.rows.length);
      this.setData({ hasMore, ...patch });
    }
  },

  // 触底自动续载一屏，避免一次渲染全部行卡；「加载更多」按钮保留作兜底
  onReachBottom() { this.loadMore(); },

  openRelic(e) {
    const { id, index } = e.currentTarget.dataset;
    const row = this.data.rows[index];
    const alt = row && row.id === id && row.thumb === relicData.thumbAlt(relicData.thumbFor(id)) && row.thumb;
    wx.navigateTo({ url: `${DETAIL_PATH}?id=${encodeURIComponent(id)}${alt ? '&thumb=alt' : ''}` });
  },

  goBack() {
    if (this.data.mode === 'grid') return this.backToCate();
    wx.navigateBack({ fail: () => wx.switchTab({ url: '/pages/home/home' }) });
  },

  onShareAppMessage() { return shareMessage(); },

  onShareTimeline() {
    const { title, imageUrl } = this.onShareAppMessage();
    return { title, imageUrl };
  }
});

// 时代筛选：索引行存显示期名（北宋/金/南朝…），按别名归组到 13 个筛选时代（共用 catalog.ERA_MATCH）
function matchesFilter(item, typeIndex, eraIndex) {
  if (typeIndex && item.type !== TYPE_OPTIONS[typeIndex]) return false;
  if (!eraIndex) return true;
  const aliases = ERA_MATCH[ERA_OPTIONS[eraIndex]];
  return !!aliases && aliases.some((alias) => item.period.indexOf(alias) >= 0);
}

function gridLabel(typeIndex, eraIndex) {
  const parts = [];
  if (typeIndex) parts.push(TYPE_OPTIONS[typeIndex]);
  if (eraIndex) parts.push(ERA_OPTIONS[eraIndex]);
  return parts.join(' · ');
}
