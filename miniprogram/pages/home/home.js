const hd = require('../../utils/historyData.js');
const api = require('../../utils/api.js');
const store = require('../../utils/store.js');
const font = require('../../utils/font.js');
const share = require('../../utils/share.js');

const SHARE_TITLE = '历史一页 · 一页一页读历史';
// 与 .period-portal 的尺寸和默认边距一致，坐标限定在胶囊下、底栏上。
const PORTAL_WIDTH = 112;
const PORTAL_HEIGHT = 120;
const PORTAL_EDGE = 22;
const PORTAL_BOTTOM = 146;
const PORTAL_DRAG_THRESHOLD = 7;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

Page({
  data: {
    dateText: '10月18日 · 今天',
    hero: {},
    era: {},
    modern: {},
    tih: [],
    tihTotal: 0,
    tihMore: false,
    tihDate: '',
    sheet: { open: false, title: '', list: [] },
    info: { open: false, title: '', paragraphs: [] },
    periodPortalStyle: '',
    periodPortalDragging: false,
    fontClass: 'm'
  },

  onLoad() {
    share.enableMenu();
    this.periodPortalPosition = store.getPeriodPortalPosition() || { x: 1, y: 1 };
    this.layoutPeriodPortal();
  },

  onResize() {
    this.endPeriodPortalTouch();
    this.layoutPeriodPortal();
  },

  onShow() {
    this.periodJumpPending = false;
    this.setTab();
    font.apply(this);
    this.apply();
    // 60s「历史上的今天」：失败自动隐藏板块，不占位
    this.loadTih();
    hd.refresh((changed) => {
      if (changed) this.apply();
    });
  },

  setTab() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ active: 'home' });
    }
  },

  apply(now = new Date()) {
    const history = hd.get();
    const month = now.getMonth() + 1;
    const day = now.getDate();

    // 今日史事：日期库匹配日（真实历史今天）按库显示；其余日子「每日随机」——
    // api.pickDaily 以公历月日为种子从全部史事确定性抽一条，同一天所有用户看到同一条、隔天自动换，
    // 不再固定回退一条（随机抽取异常时仍回退 dailyFallback 兜底）
    const matched = history.daily.find((item) => item.month === month && item.day === day);
    const picked = matched ? null : api.pickDaily(history.events, api.dateKey(now));
    const daily = matched || (picked ? { eventId: picked.id } : history.dailyFallback);
    const dailyEvent = history.events.find((item) => item.id === daily.eventId);
    const desc = daily.desc || (dailyEvent ? `${dailyEvent.yearText}，${dailyEvent.desc}` : '');
    const hero = { eventId: daily.eventId, title: '今日史事', desc: daily.year ? `公元${daily.year}年，${desc}` : desc };
    const era = history.topics.find((item) => item.id === 'tang');
    const modern = history.topics.find((item) => item.id === 'modern-china');

    this.setData({
      dateText: `${month}月${day}日 · 今天`,
      hero,
      era,
      modern
    });
  },

  // 「历史上的今天」板块：真数据来自 60s API（天级缓存 6h），失败直接隐藏；
  // 精选 1 条走「每日随机」——api.pickDaily 以日期为种子确定性抽取，
  // 同一天所有用户看到同一条、隔天自动换（优先有描述的条目）；总数留给「共 N 条」提示
  loadTih() {
    api.fetchTodayInHistory((err, items) => {
      if (err || !items) {
        if (this.data.tih.length) this.setData({ tih: [], tihTotal: 0, tihMore: false, tihDate: '' });
        return;
      }
      const now = new Date();
      const featured = api.pickDaily(items) || items[0];
      this.setData({
        tih: [featured],
        tihTotal: items.length,
        tihMore: items.length > 1,
        tihDate: `${now.getMonth() + 1}月${now.getDate()}日`
      });
    });
  },

  goDiscover() {
    wx.switchTab({ url: '/pages/discover/discover' });
  },

  goRelics() {
    wx.navigateTo({
      url: '/relics/pages/relic-list/relic-list',
      fail: () => wx.showToast({ title: '文物加载失败，请重试', icon: 'none' })
    });
  },

  layoutPeriodPortal() {
    const windowInfo = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync?.();
    if (!windowInfo?.windowWidth || !windowInfo.windowHeight) return;
    const { windowWidth, windowHeight, screenWidth, screenHeight, statusBarHeight, safeArea } = windowInfo;
    const unit = windowWidth / 750;
    const left = Math.max(PORTAL_EDGE * unit, safeArea?.left || 0);
    const top = Math.max(104 * unit, (statusBarHeight || 0) + 44, safeArea?.top || 0);
    const rightInset = safeArea ? Math.max(0, (screenWidth || windowWidth) - safeArea.right) : 0;
    const bottomInset = safeArea ? Math.max(0, (screenHeight || windowHeight) - safeArea.bottom) : 0;
    const right = Math.max(left, windowWidth - rightInset - (PORTAL_WIDTH + PORTAL_EDGE) * unit);
    const bottom = Math.max(top, windowHeight - bottomInset - (PORTAL_HEIGHT + PORTAL_BOTTOM) * unit);
    this.periodPortalBounds = { left, top, right, bottom };
    const position = this.periodPortalPosition;
    this.placePeriodPortal(left + position.x * (right - left), top + position.y * (bottom - top));
  },

  placePeriodPortal(x, y) {
    const { left, top, right, bottom } = this.periodPortalBounds;
    const point = { x: clamp(x, left, right), y: clamp(y, top, bottom) };
    this.periodPortalPoint = point;
    const style = `left:${point.x.toFixed(1)}px;top:${point.y.toFixed(1)}px;right:auto;bottom:auto;`;
    if (style !== this.data.periodPortalStyle) this.setData({ periodPortalStyle: style });
  },

  startPeriodPortalTouch(e) {
    const touch = e.touches[0];
    if (!this.periodPortalPoint || e.touches.length !== 1) return;
    this.periodPortalIgnoreTapUntil = 0;
    this.periodPortalTouch = {
      id: touch.identifier,
      startX: touch.clientX,
      startY: touch.clientY,
      origin: this.periodPortalPoint,
      moved: false
    };
  },

  movePeriodPortalTouch(e) {
    const drag = this.periodPortalTouch;
    if (!drag) return;
    const touch = e.touches.find((item) => item.identifier === drag.id);
    if (!touch) return;
    const dx = touch.clientX - drag.startX;
    const dy = touch.clientY - drag.startY;
    if (!drag.moved) {
      if (Math.hypot(dx, dy) < PORTAL_DRAG_THRESHOLD) return;
      drag.moved = true;
      this.setData({ periodPortalDragging: true });
    }
    this.placePeriodPortal(drag.origin.x + dx, drag.origin.y + dy);
  },

  endPeriodPortalTouch(e) {
    const drag = this.periodPortalTouch;
    if (!drag || e?.touches?.some((touch) => touch.identifier === drag.id)) return;
    this.periodPortalTouch = null;
    if (!drag.moved) return;
    this.periodPortalIgnoreTapUntil = Date.now() + 350;
    this.setData({ periodPortalDragging: false });
    const { left, top, right, bottom } = this.periodPortalBounds;
    const { x, y } = this.periodPortalPoint;
    const position = {
      x: right > left ? (x - left) / (right - left) : this.periodPortalPosition.x,
      y: bottom > top ? (y - top) / (bottom - top) : this.periodPortalPosition.y
    };
    this.periodPortalPosition = position;
    store.setPeriodPortalPosition(position);
  },

  onPeriodPortalTap() {
    if (this.periodPortalTouch?.moved || Date.now() < this.periodPortalIgnoreTapUntil) return;
    this.jumpToPeriod();
  },

  jumpToPeriod() {
    if (this.periodJumpPending) return;
    const period = hd.pickPeriod(this.lastJumpedPeriod) || hd.pickPeriod();
    if (!period) return;

    this.periodJumpPending = true;
    wx.navigateTo({
      url: `/pages/period/period?id=${encodeURIComponent(period.id)}&random=1`,
      success: () => { this.lastJumpedPeriod = period.id; },
      fail: () => {
        this.periodJumpPending = false;
        wx.showToast({ title: '暂时无法穿越，请重试', icon: 'none' });
      }
    });
  },

  goPage(e) {
    const page = e.currentTarget.dataset.page;
    const history = hd.get();

    if (page === 'timeline') {
      wx.switchTab({ url: '/pages/timeline/timeline' });
      return;
    }

    if (page === 'dynasty') {
      this.openSheet(
        '选择一个时代',
        history.periods.map((item) => ({ id: item.id, kind: 'period', title: item.name, sub: `${item.start < 0 ? '公元前' + (-item.start) : item.start}–${item.end} · ${item.title}` }))
      );
      return;
    }

    if (page === 'person') {
      this.openSheet(
        '选择一位人物',
        history.persons.map((item) => ({ id: item.id, kind: 'person', title: item.name, sub: `${item.era} · ${item.roles}` }))
      );
      return;
    }

    if (page === 'event') {
      const items = history.events.slice(-6).reverse();
      this.openSheet(
        '选择一件史事',
        items.map((item) => ({ id: item.id, kind: 'event', title: item.title, sub: `${item.yearText} · ${item.era}` }))
      );
    }
  },

  openSheet(title, list) {
    this.setData({ sheet: { open: true, title, list } });
  },

  closeSheet() {
    this.setData({ 'sheet.open': false });
  },

  // 阻挡面板内点击冒泡到遮罩
  noop() {},

  onSheetItem(e) {
    const item = this.data.sheet.list[e.currentTarget.dataset.index];
    if (!item) return;
    const url =
      item.kind === 'person'
        ? `/pages/person/person?id=${item.id}`
        : item.kind === 'event'
          ? `/pages/event/event?id=${item.id}`
          : `/pages/period/period?id=${item.id}`;
    this.setData({ 'sheet.open': false });
    wx.navigateTo({ url });
  },

  showDetail(item) {
    const paragraphs = [
      item.dateText ? `时间：${item.dateText}` : '',
      item.desc || item.summary || '',
      item.source ? `史料：${item.source}` : ''
    ].filter(Boolean);

    this.setData({
      info: { open: true, title: item.title || item.name, paragraphs }
    });
  },

  // 点击卡片：弹出当前每日精选的详情（内容随日期轮换，点击本身不重随机）
  onTihTap() {
    const item = this.data.tih[0];
    if (!item) return;
    this.setData({
      info: {
        open: true,
        title: `${item.yearText} · ${item.title}`,
        paragraphs: [item.desc || '上游百科暂无进一步说明。'],
        kind: 'tih'
      }
    });
  },

  closeInfo() {
    this.setData({ 'info.open': false });
  },

  onHeroTap() {
    const hero = this.data.hero;
    if (hero.eventId) {
      wx.navigateTo({ url: `/pages/event/event?id=${hero.eventId}` });
      return;
    }
    this.showDetail(hero);
  },

  onEraTap() {
    store.setPendingTimelineMode('ancient');
    wx.switchTab({ url: '/pages/timeline/timeline' });
  },

  onModernTap() {
    store.setPendingTimelineMode('modern');
    wx.switchTab({ url: '/pages/timeline/timeline' });
  },

  onShareAppMessage() {
    return { title: SHARE_TITLE, path: '/pages/home/home' };
  },

  onShareTimeline() {
    return share.timeline(this.onShareAppMessage());
  }
});
