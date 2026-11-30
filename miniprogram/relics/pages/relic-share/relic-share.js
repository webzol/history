const font = require('../../../utils/font.js');
const relicData = require('../../relicData.js');
const { LIST_PATH, DETAIL_PATH } = require('../../catalog.js');

// 旧分享入口：转详情并带 share=1。通过包内定位表判断 ID，详情页负责网络失败及重试。
Page({
  data: { fontClass: 'm', failed: false },

  onLoad(options = {}) {
    font.apply(this);
    const id = options.id;
    this.nextUrl = relicData.hasRelic(id)
      ? `${DETAIL_PATH}?id=${encodeURIComponent(id)}&share=1`
      : LIST_PATH;
  },

  onReady() {
    wx.redirectTo({ url: this.nextUrl, fail: () => this.setData({ failed: true }) });
  },

  noop() {}
});
