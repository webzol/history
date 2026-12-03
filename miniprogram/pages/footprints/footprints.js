const feedback = require('../../utils/feedback.js');
const store = require('../../utils/store.js');
const font = require('../../utils/font.js');
const nextArt = require('../../utils/eraImages.js').nextArt;
const { resolveEntry, fmtWhen, groupByType, flattenGroups } = require('../../utils/entries.js');

const share = require('../../utils/share.js');

Page({
  data: {
    foots: [],
    groups: [],
    rows: [],
    footCount: 0,
    fontClass: 'm'
  },

  onLoad() {
    share.enableMenu();
    font.apply(this);
  },

  onShow() {
    font.apply(this);
    this.load();
  },

  load() {
    const foots = store
      .listFootprints()
      .map((x, i) => {
        const entry = resolveEntry(x, i);
        return entry ? { ...entry, when: fmtWhen(x.ts) } : null;
      })
      .filter(Boolean);
    const groups = groupByType(foots);
    this.setData({ foots, groups, rows: flattenGroups(groups), footCount: foots.length });
  },

  goBack() {
    wx.navigateBack({
      fail: () => wx.switchTab({ url: '/pages/profile/profile' })
    });
  },

  onEntry(e) {
    const { type, id } = e.currentTarget.dataset;
    const row = this.data.rows.find((r) => r.kind === 'item' && r.id === id && r.type === type);
    // 跳转链接由 entries.resolveEntry 统一给出（人物/史事/资料详情）
    wx.navigateTo({
      url: (row && row.nav) ||
        (type === 'person' ? `/pages/person/person?id=${id}` : `/pages/event/event?id=${id}`)
    });
  },

  // 远端专属图加载失败 → 换备用 jsDelivr 域名重试一次
  onRowImgErr(e) {
    const { type, id } = e.currentTarget.dataset;
    const index = this.data.rows.findIndex((r) => r.kind === 'item' && r.id === id && r.type === type);
    if (index < 0) return;
    const alt = nextArt(this.data.rows[index].img);
    if (alt) this.setData({ ['rows[' + index + '].img']: alt });
  },

  onClear() {
    if (!this.data.footCount) return;
    feedback.modal({
      title: '清空足迹',
      content: '将移除全部浏览足迹，是否继续？',
      confirmText: '清空',
      success: (res) => {
        if (!res.confirm) return;
        store.clearFootprints();
        this.load();
        feedback.toast({ title: '已清空足迹', icon: 'none' });
      }
    });
  },

  onShareAppMessage() {
    return {
      title: '我的浏览足迹 · 历史一页',
      path: '/pages/footprints/footprints'
    };
  },

  onShareTimeline() {
    return share.timeline(this.onShareAppMessage());
  }
});
