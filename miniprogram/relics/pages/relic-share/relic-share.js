const font = require('../../../utils/font.js');
const relicData = require('../../relicData.js');
const { LIST_PATH, DETAIL_PATH } = require('../../catalog.js');

// 旧分享入口：转详情并带 share=1。校验 ID 格式后交给详情页识别最新目录，兼容新增藏品。
Page({
  data: { fontClass: 'm', failed: false },

  onLoad(options = {}) {
    font.apply(this);
    const id = options.id;
    this.nextUrl = relicData.isRelicId(id)
      ? `${DETAIL_PATH}?id=${encodeURIComponent(id)}&share=1`
      : LIST_PATH;
  },

  onReady() {
    wx.redirectTo({ url: this.nextUrl, fail: () => this.setData({ failed: true }) });
  },

  noop() {}
});
