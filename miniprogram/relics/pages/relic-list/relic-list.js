const font = require('../../../utils/font.js');
const share = require('../../../utils/share.js');
const { IMAGE_UNAVAILABLE } = require('../../../utils/eraImages.js');
const relicData = require('../../relicData.js');
const { ERAS, TYPES, detailPath, shareMessage } = require('../../catalog.js');

const PAGE_SIZE = 8;
const { meta } = relicData.readCatalog();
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
    total: meta.total,
    totalText: meta.total.toLocaleString('en-US'),
    hasMore: false,
    showBackToTop: false,
    loading: false,
    failed: false
  },

  onLoad() {
    share.enableMenu();
    font.apply(this);
    this.requestId = (this.requestId || 0) + 1;
    this.windowHeight = wx.getWindowInfo().windowHeight;
    this.scrollTop = 0;
    this.active = true;
    this.catalog = relicData.readCatalog();
    this.setData({ mode: 'cate', showBackToTop: false });
    this.buildCateCards();
    this.checkCatalog();
  },

  onShow() {
    font.apply(this);
    this.checkCatalog();
  },

  onUnload() {
    this.active = false;
    this.requestId += 1;
  },

  checkCatalog() {
    if (this.checkingCatalog) return;
    this.checkingCatalog = true;
    relicData.refreshCatalog(catalog => {
      this.checkingCatalog = false;
      if (!this.active || this.data.mode !== 'cate' || this.catalog.revision === catalog.revision) return;
      const previousMeta = this.catalog.meta;
      this.catalog = catalog;
      if (JSON.stringify(previousMeta) !== JSON.stringify(catalog.meta)) this.buildCateCards();
    });
  },

  onPageScroll({ scrollTop }) {
    this.scrollTop = scrollTop;
    const showBackToTop = scrollTop > this.windowHeight;
    if (showBackToTop !== this.data.showBackToTop) this.setData({ showBackToTop });
  },

  onResize({ size }) {
    this.windowHeight = size.windowHeight;
    this.onPageScroll({ scrollTop: this.scrollTop });
  },

  backToTop() { wx.pageScrollTo({ scrollTop: 0, duration: 0 }); },

  buildCateCards() {
    const { meta } = this.catalog;
    const byType = this.data.cateTab === 'type';
    const names = byType ? TYPES : ERAS;
    const covers = byType ? meta.typeCovers : meta.eraCovers;
    const counts = byType ? meta.typeCounts : meta.eraCounts;
    const art = byType ? TYPE_ART : ERA_ART;
    this.setData({
      total: meta.total,
      totalText: meta.total.toLocaleString('en-US'),
      cateCards: names.map((name) => ({
        key: (byType ? 't-' : 'e-') + name,
        name,
        art: art[name] ? `/relics/assets/catalog-${art[name]}.jpg` : '',
        thumb: covers[name] ? relicData.thumbFor(covers[name]) : '',
        count: counts[name] || 0
      }))
    });
  },

  switchCateTab(e) {
    const tab = e.currentTarget.dataset.tab;
    if (!tab || tab === this.data.cateTab) return;
    this.setData({ cateTab: tab });
    this.buildCateCards();
  },

  // 分类封面先尝试可用缩略图与备用域名。
  onCateThumbError(e) {
    const { index: i, key, src } = e.currentTarget.dataset;
    const card = this.data.cateCards[i];
    if (!card || card.key !== key || (card.art || card.thumb) !== src || src === IMAGE_UNAVAILABLE) return;
    if (card.art) {
      this.setData({ [`cateCards[${i}].art`]: card.thumb ? '' : IMAGE_UNAVAILABLE });
      return;
    }
    const alt = relicData.thumbAlt(card.thumb) || IMAGE_UNAVAILABLE;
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
    this.requestId += 1;
    this.detailLocations = new Map();
    const { meta } = this.catalog;
    const type = TYPES[typeIndex - 1];
    const era = ERAS[eraIndex - 1];
    const count = type && era ? meta.joint[type][era] : type ? meta.typeCounts[type] : meta.eraCounts[era];
    this.setData({
      mode: 'grid', typeIndex, eraIndex, gridLabel: gridLabel(typeIndex, eraIndex),
      filterSheet: null, count, rows: [], hasMore: count > 0, loading: false, failed: false
    });
    this.loadMore();
  },

  backToCate() {
    this.requestId += 1;
    this.catalog = relicData.readCatalog();
    this.setData({ mode: 'cate', typeIndex: 0, eraIndex: 0, gridLabel: '', filterSheet: null,
      loading: false, failed: false, hasMore: false, rows: [] });
    this.buildCateCards();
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
    this.enterGrid(typeIndex, eraIndex);
  },

  noop() {},

  // 空态「返回分类」：两维清空回首屏
  resetFilters() { this.backToCate(); },

  // CDN 缩略图失败换备用域一次
  onThumbError(e) {
    const { index: i, id, src } = e.currentTarget.dataset;
    const row = this.data.rows[i];
    if (!row || row.id !== id || row.thumb !== src) return;
    this.setData({ [`rows[${i}].thumb`]: relicData.thumbAlt(src) });
  },

  loadMore() {
    if (this.data.mode !== 'grid' || !this.data.hasMore || this.data.loading) return;
    const { typeIndex, eraIndex, count } = this.data;
    const offset = this.data.rows.length;
    const requestId = this.requestId;
    this.setData({ loading: true, failed: false });
    relicData.loadGroup(this.catalog, typeIndex, eraIndex, offset, PAGE_SIZE, rows => {
      if (this.requestId !== requestId) return;
      if (!rows || !rows.length) {
        this.setData({ loading: false, failed: true });
        return;
      }
      const patch = { loading: false, hasMore: offset + rows.length < count };
      rows.forEach(({ id, title, period, type, location }, i) => {
        this.detailLocations.set(id, location);
        patch['rows[' + (offset + i) + ']'] = { id, title, period, type, thumb: relicData.thumbFor(id) };
      });
      this.setData(patch);
    });
  },

  // 触底自动续载一屏，避免一次渲染全部行卡；「加载更多」按钮保留作兜底
  onReachBottom() { if (!this.data.failed) this.loadMore(); },

  openRelic(e) {
    const { id, index } = e.currentTarget.dataset;
    const row = this.data.rows[index];
    const alt = row && row.id === id && row.thumb === relicData.thumbAlt(relicData.thumbFor(id)) && row.thumb;
    const route = relicData.detailRoute(this.catalog, this.detailLocations?.get(id));
    wx.navigateTo({ url: detailPath(id, route) + (alt ? '&thumb=alt' : '') });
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

function gridLabel(typeIndex, eraIndex) {
  const parts = [];
  if (typeIndex) parts.push(TYPE_OPTIONS[typeIndex]);
  if (eraIndex) parts.push(ERA_OPTIONS[eraIndex]);
  return parts.join(' · ');
}
