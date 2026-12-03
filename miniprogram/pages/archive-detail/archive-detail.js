const feedback = require('../../utils/feedback.js');
const font = require('../../utils/font.js');
const apk = require('../../utils/apkData.js');
const archiveImages = require('../../utils/archiveImages.js');
const archiveArt = require('../../utils/archiveArt.js');
const { altArt, nextArt } = require('../../utils/eraImages.js');
const store = require('../../utils/store.js');
const entries = require('../../utils/entries.js');
const qrshare = require('../../utils/qrshare.js');
const wxacode = require('../../utils/wxacode.js');

function safeTitle(value, fallback) {
  if (!value) return fallback;
  try {
    return decodeURIComponent(value) || fallback;
  } catch (e) {
    return value;
  }
}

function blocksOf(text) {
  const source = String(text || '').replace(/\r\n/g, '\n');
  const blocks = [];
  source.split('\n').forEach((line) => {
    const value = line.trim();
    if (!value) return;
    const heading = /^#{1,6}\s+(.+)$/.exec(value);
    blocks.push({
      id: `b${blocks.length}`,
      kind: heading ? 'heading' : 'para',
      text: heading ? heading[1].trim() : value
    });
  });
  if (!blocks.length && source.trim()) {
    blocks.push({ id: 'b0', kind: 'para', text: source.trim() });
  }
  return blocks;
}

function toneOf(label) {
  if (label === '原文' || label === '诗文') return 'verse';
  if (label === '注释' || label === '译文') return 'note';
  return '';
}

// 把「【原文】/### 题解」这类内嵌小标题整理成独立段落，避免整页挤成一块。
function sectionsOf(text) {
  const source = String(text || '').replace(/\r\n/g, '\n');
  const sections = [];
  let current = null;

  const ensure = (label) => {
    current = {
      id: `s${sections.length}`,
      label: label || '',
      tone: toneOf(label || ''),
      paras: []
    };
    sections.push(current);
    return current;
  };

  const addPara = (value) => {
    const body = String(value || '').trim();
    if (!body) return;
    if (!current) ensure('');
    current.paras.push({
      id: `${current.id}-p${current.paras.length}`,
      text: body
    });
  };

  source.split('\n').forEach((line) => {
    const value = line.trim();
    if (!value) return;
    const heading = /^#{1,6}\s*(.+)$/.exec(value);
    if (heading) {
      ensure(heading[1].trim());
      return;
    }
    const bracket = /^【([^】]{1,12})】\s*(.*)$/.exec(value);
    if (bracket) {
      ensure(bracket[1].trim());
      if (bracket[2].trim()) addPara(bracket[2]);
      return;
    }
    addPara(value);
  });

  return sections.filter((section) => section.label || section.paras.length);
}

function factRowsOf(facts) {
  return (facts || [])
    .map((fact, index) => {
      const value = String(fact || '').trim();
      const match = /^([^：:]{1,10})[：:]\s*(.+)$/.exec(value);
      if (match) {
        return {
          id: `f${index}`,
          key: match[1].trim(),
          value: match[2].trim(),
          wide: false
        };
      }
      return { id: `f${index}`, key: '', value, wide: true };
    })
    .filter((row) => row.key || row.value);
}

const share = require('../../utils/share.js');

Page({
  data: {
    kicker: '资料库',
    cover: '/assets/palace.jpg',
    art: '',
    item: null,
    blocks: [],
    sections: [],
    factRows: [],
    showLead: false,
    showMeta: false,
    showBody: false,
    showSections: false,
    showTranslation: false,
    loading: true,
    error: '',
    collected: false,
    fontClass: 'm',
    share: { open: false }
  },

  onLoad(options) {
    share.enableMenu();
    font.apply(this);
    // 太阳码扫码进入：options 只有 scene，mergeScene 解出 kind/type/id（普通跳转原样透传）
    const opts = wxacode.mergeScene(options || {});
    const boot = () => {
      this.kind = opts.kind || 'figures';
      this.type = opts.type || '';
      this.id = safeTitle(opts.id, '');
      // 列表页会带上 shard；旧分享链接没有 shard 时，find 会先用索引定位。
      this.shard = opts.shard || (this.kind.indexOf('poems-') === 0 ? this.type : '');
      this.setData({
        kicker: safeTitle(opts.title, this.fallbackTitle(this.kind, this.type)),
        cover: archiveImages.banner(this.kind, this.type),
        loading: true,
        error: ''
      });
      this.fetch();
    };
    // 超限 id 条目（figures/emperors 长拼音 id）：scene 只带 h=短哈希，
    // 先查 idx 清单还原全量 id 再加载；清单拉取失败与数据加载失败同文案
    if (opts.wxacodeHash) {
      wxacode.resolveIndex(opts.kind || 'figures', opts.wxacodeHash, (err, id) => {
        if (err || !id) {
          this.setData({ loading: false, error: '资料加载失败，请检查网络后重试' });
          return;
        }
        opts.id = id;
        boot();
      });
      return;
    }
    boot();
  },

  onShow() {
    font.apply(this);
    // 从收藏/足迹页返回时同步收藏态
    if (this.data.item) {
      this.setData({ collected: store.isFavorite('archive', this.entryKey()) });
    }
  },

  fallbackTitle(kind, type) {
    const meta = apk.getMeta();
    if (kind === 'cards') {
      const cat = (meta.categories || []).find((x) => x.key === type);
      return cat ? cat.name : '典籍辞条';
    }
    const section = (meta.sections || []).find((x) => x.key === kind);
    return section ? section.name : '资料库';
  },

  fetch() {
    this.setData({
      loading: true,
      error: '',
      item: null,
      art: '',
      blocks: [],
      sections: [],
      factRows: [],
      showLead: false,
      showMeta: false,
      showBody: false,
      showSections: false,
      showTranslation: false
    });
    apk.find(this.kind, this.type, this.id, this.shard, (err, item) => {
      if (err || !item) {
        this.setData({ loading: false, error: '资料加载失败，请检查网络后重试' });
        return;
      }
      this.shard = item.shard || this.shard;
      const kicker = this.data.kicker;
      const key = entries.archiveKey(this.kind, this.type, item.id);
      // 浏览足迹：带展示快照（标题/朝代身份/分类名/分卷），收藏与足迹页据此渲染，不回查远端数据
      store.addFootprint('archive', key, {
        info: {
          kind: this.kind,
          aType: this.type,
          shard: this.shard,
          rawId: item.id,
          cat: kicker,
          meta: item.meta || '',
          title: item.title
        }
      });
      const blocks = blocksOf(item.text);
      const sections = sectionsOf(item.text);
      const factRows = factRowsOf(item.facts);
      const hasTranslationSection = sections.some((section) => section.label === '译文');
      const showSections = sections.length > 0 && item.text !== item.title;
      this.setData({
        loading: false,
        error: '',
        item,
        collected: store.isFavorite('archive', key),
        art: archiveArt.entryImage(this.kind, item.id),
        blocks,
        sections,
        factRows,
        showSections,
        showBody: !showSections && blocks.length > 0 && item.text !== item.title,
        showTranslation: !!item.translation && !hasTranslationSection,        showLead:
          this.kind !== 'cards' &&
          this.kind !== 'quotes' &&
          this.kind !== 'poemquotes' &&
          this.kind !== 'wenyan' &&
          this.kind.indexOf('poems-') !== 0 &&
          !!item.summary &&
          item.summary !== item.text,
        showMeta: !!item.meta && item.meta !== kicker
      });
      // 只有可能补显自抓图的条目才加载配图清单。
      const entryId = item.id;
      if (!archiveArt.needsManifest(this.kind, entryId)) return;
      archiveArt.ensure(() => {
        const art = archiveArt.entryImage(this.kind, entryId);
        if (art && this.data.item && this.data.item.id === entryId && art !== this.data.art) {
          this.setData({ art });
        }
      });
    });
  },

  retry() {
    this.fetch();
  },

  // 收藏/足迹用的唯一键：kind|type|条目id（条目 id 各栏目内唯一）
  entryKey() {
    return entries.archiveKey(this.kind, this.type, this.data.item && this.data.item.id);
  },

  toggleCollect() {
    const key = this.entryKey();
    if (!key) return;
    const on = store.toggleFavorite('archive', key, {
      info: {
        kind: this.kind,
        aType: this.type,
        shard: this.shard,
        rawId: this.data.item.id,
        cat: this.data.kicker,
        meta: this.data.item.meta || '',
        title: this.data.item.title
      }
    });
    this.setData({ collected: on });
    feedback.toast({ title: on ? '已收藏' : '已取消收藏', icon: 'none' });
  },

  // 条目画片（远端图）加载失败 → 换备用 jsDelivr 域名重试一次；再失败置空隐藏画片（露出纯文字版式）
  onArtErr() {
    this.setData({ art: altArt(this.data.art) });
  },

  goBack() {
    wx.navigateBack({ fail: () => wx.redirectTo({ url: '/pages/archive/archive' }) });
  },

  openShare() {
    qrshare.open(this);
  },

  closeShare() {
    qrshare.close(this);
  },

  saveQr() {
    qrshare.save(this);
  },

  sharePayload() {
    const item = this.data.item;
    return {
      kicker: this.data.kicker || '资料库',
      title: item ? item.title : '历史一页资料库',
      desc: item ? item.summary || '' : '',
      img: this.data.art || this.data.cover || '',
      imgFallback: this.data.cover || '/assets/palace.jpg',
      path: `/pages/archive-detail/archive-detail?kind=${this.kind}&type=${encodeURIComponent(this.type)}&shard=${encodeURIComponent(this.shard || '')}&title=${encodeURIComponent(this.data.kicker)}&id=${encodeURIComponent(this.id)}`
    };
  },

  onCoverErr() {
    const src = nextArt(this.data.cover);
    if (src) this.setData({ cover: src });
  },

  onShareAppMessage() {
    const item = this.data.item;
    return {
      title: item ? `历史一页 · ${item.title}` : '历史一页 · 资料库',
      path: this.sharePayload().path
    };
  },

  onShareTimeline() {
    return share.timeline(this.onShareAppMessage(), this.data.cover);
  }
});
