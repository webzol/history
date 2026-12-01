const font = require('../../../utils/font.js');
const share = require('../../../utils/share.js');
const { IMAGE_UNAVAILABLE } = require('../../../utils/eraImages.js');
const qrshare = require('../../../utils/qrshare.js');
const relicData = require('../../relicData.js');
const { LIST_PATH, detailUrls, shareMessage } = require('../../catalog.js');

const TEMPLATE_DATA_NOTE = '条目按馆方开放数据生成，未经史实审校。';

Page({
  data: { fontClass: 'm', relic: null, loading: true, notFound: false, failed: false, degraded: false, imageReady: false, sourceOpen: false, share: { open: false } },

  onLoad(options = {}) {
    share.enableMenu();
    font.apply(this);
    this.loadOptions = options;
    this.detailRoute = null;
    const requestId = (this.requestId || 0) + 1;
    this.requestId = requestId;
    this.setData({ loading: true, notFound: false, failed: false, degraded: false, imageReady: false, relic: null });
    // 精修 60 件包内即时出；批量条目按 ID 直取详情分卷
    relicData.loadDetail(options.id, (payload, err) => {
      if (this.requestId !== requestId) return;
      if (!payload) {
        if (err && err.stalled) {
          this.setData({ loading: false, failed: true });
          return;
        }
        this.setData({ loading: false, notFound: true });
        return;
      }
      this.detailRoute = payload.route;
      const relic = payload.relic;
      const description = (relic.description || '').trim();
      relic.dataNote = relic.template ? TEMPLATE_DATA_NOTE : '';
      relic.descriptionBody = relic.dataNote && description.endsWith(relic.dataNote)
        ? description.slice(0, -relic.dataNote.length).trim()
        : description;
      this.detailSources = detailUrls(relic.id);
      relic.image = this.detailSources[0];
      if (options.thumb === 'alt') relic.imageThumb = relicData.thumbAlt(relic.imageThumb) || relic.imageThumb;
      this.setData({ relic, loading: false }, () => {
        if (options.share === '1') this.openShare();
      });
    }, options);
  },

  // 网络失败后重试同一个详情分卷
  retryLoad() {
    if (this.data.loading) return;
    this.onLoad(this.loadOptions);
  },

  onShow() { font.apply(this); },

  onUnload() {
    this.requestId += 1;
    this.__qrPayload = null;
    this.data.share.open = false;
  },

  onImageLoad(e) {
    const { relic, imageReady, degraded } = this.data;
    if (relic && !imageReady && !degraded && relic.image === e.currentTarget.dataset.src) {
      this.setData({ imageReady: true });
    }
  },

  onImageError(e) {
    const { relic, imageReady, degraded } = this.data;
    if (!relic || imageReady || degraded || (e && relic.image !== e.currentTarget.dataset.src)) return;
    const current = this.detailSources.indexOf(relic.image);
    if (current >= 0 && current + 1 < this.detailSources.length) {
      this.setData({ 'relic.image': this.detailSources[current + 1] });
      return;
    }
    this.setData({ degraded: true });
  },

  onThumbError(e) {
    const { relic, imageReady } = this.data;
    if (!relic || imageReady || relic.imageThumb !== e.currentTarget.dataset.src) return;
    this.setData({ 'relic.imageThumb': relicData.thumbAlt(relic.imageThumb) });
  },

  toggleSource() { this.setData({ sourceOpen: !this.data.sourceOpen }); },

  openShare() {
    if (this.data.relic && !this.data.share.open) qrshare.open(this);
  },

  closeShare() { qrshare.close(this); },

  noop() {},

  sharePayload() {
    const { relic } = this.data;
    return {
      kicker: `文物 · ${relic.period}`,
      title: relic.title,
      desc: relic.description,
      // 复用已显示的来源，主图双域受阻时直接用缩略图。
      img: this.data.degraded ? relic.imageThumb || IMAGE_UNAVAILABLE : relic.image,
      imgFallback: relic.imageThumb,
      coverFit: 'contain',
      // 与 onShareAppMessage 同源（catalog.shareMessage），转发路径只有一处定义
      path: shareMessage(relic, this.detailRoute).path
    };
  },

  saveQr() {
    if (!this.data.share.coverPending || this.data.share.fallback) qrshare.save(this);
  },

  goBack() {
    wx.navigateBack({ fail: () => wx.redirectTo({ url: LIST_PATH }) });
  },

  onShareAppMessage() { return shareMessage(this.data.relic, this.detailRoute); },

  onShareTimeline() {
    const card = this.onShareAppMessage();
    return share.timeline(card, card.imageUrl);
  }
});
