# 史页 · 开发交接说明（先读我）

**最后更新：2026-11-29（Asia/Shanghai）**

> **更新前先同步代码**：每次开始修改项目之前，先确认当前分支与工作区状态，再执行 `git pull --ff-only`，从该分支跟踪的远端拉取最新代码。拉取失败时，保留本地改动，先处理阻塞原因，再开始修改。

## 0. 一句话

「史页」是一个中国历史微信小程序，覆盖古代史与近现代史。当前视觉方向以用户上传的参考图为准：**浅米宣纸 + 淡墨书法暗纹 + 大圆角白卡 + 手绘建筑插画 + 浅色功能磁贴 + 朱砂小印章 + 底部四栏**。

> **品牌更名（2026-11-11 起）**：产品名由「史页」更名为「**阅史记**」——首页字标、页面内文案、全部分享标题均已使用「阅史记」；本文档与内部存储 key（`shige_*`）仍沿用旧名「史页」作为历史称呼，**新增面向用户的文案一律写「阅史记」**。

当前已有：

- **微信隐私提示（2026-11-16）**：全部 13 页挂载 `components/privacy-popup/`；`utils/privacy.js` 统一监听授权事件。首次按微信 `getPrivacySetting` 提示，原生同意按钮同步状态；暂不同意仍可阅读，保存海报前再 `requirePrivacyAuthorize`。不以本地缓存冒充同意。我的页提供正式隐私指引入口。**公众平台声明「使用你的相册（仅写入）权限」已于 2026-11-16 审核通过**（详情见 `docs/PRIVACY_SETUP.md`）；代码弹窗不能替代后台声明。新增 `node tools/privacy_selftest.js`（14 组），预览增加 `?privacy=1`，截图总数 38 张。**弹窗不出现排查**：`getPrivacySetting.needAuthorization=false` 有两种含义——已同意，**或后台未声明隐私收集类型**（官方文档：未声明即返回 false）。后台声明已通过后，真机不弹最常见原因变为**测试账号已同意过**（删小程序重进 / 换账号复测）；`utils/privacy.js` 已打 `[privacy]` 日志便于区分。检测不再依赖 `wx.canIUse`（其数据文件可能漏报新版 open-type，误判会静默禁用整条弹窗链路），改为判断 `wx.getPrivacySetting`/`wx.onNeedPrivacyAuthorization` 是否为函数。

- 高保真网页首页：`ui/reference/home-v3.html`
- 原生小程序（13 主包页 + **3 文物分包页**全部落地）：首页 / 时间轴 / 发现 / 我的 + 人物、事件、**朝代**详情页 + 搜索页 + 收藏、足迹独立页 + **资料库首页/列表/详情**；文物列表/详情/旧分享入口在 `miniprogram/relics/` 普通分包（精修 60 件包内 + 批量 7,977 件远端分块：克利夫兰 2,254 + 大都会 5,723，见下）；数据=本地真实历史种子 `miniprogram/data/history.js`（100 史事 / 89 人物 / 24 朝代 / 2 专题 + 今日史事日期库 16 组），并叠加 **jsDelivr 远端热更**：`utils/historyData.js` 数据中枢统一供数，远端 JSON（`data/history.json`，由 `tools/build_data_json.js` 生成——**改数据后必须重建并提交**）；「我的」页「检查内容更新」可 purge jsDelivr 缓存即时生效（`purge.jsdelivr.net` 需白名单）；热更数据在 `utils/remote.js` 内存缓存（首读 storage，稳态切页零 IO 零 stringify，「清除缓存」会 resetMemory）。首页「历史上的今天」板块走 **60s API**（`utils/api.js`，天级缓存 6h，失败自动隐藏板块）。**首页两条「今日」内容均为每日随机（2026-10-25）**：`api.pickDaily` 以公历月日为种子做确定性抽取——同一天所有用户看到同一条、隔天自动换，不是每次点击重随机。「今日史事」hero 卡在日期库 16 组匹配日按库显示（真实历史今天），其余日子从全部 100 史事里每日随机抽一条（不再固定回退 dailyFallback，抽取异常才兜底）；60s 板块精选也从「固定取第一条有描述的」改为每日随机。在线域名白名单：`cdn.jsdelivr.net`、`purge.jsdelivr.net`、`60s.viki.moe`。
- 「史页资料库」：APK 数据 39,067 条（辞条 13,287 / 人物 4,869 / 事件 705 / 帝王 373 / 战争 466 / 三国纪事 29 / 名句 677 / 文言辞条 3,889 / 诗文名句 3,955 / 诗文全文 10,817），入口在发现页；数据放 `miniprogram/data/apk/`，由 `project.config.json` 的 `packOptions.ignore` 排除出主包，`utils/apkData.js` 通过 jsDelivr 按需加载（内存 + 7 天本地缓存；单文件 ≤1.5MB，资料库总预算 5MB，超预算先淘汰旧分卷）。**首屏提速（2026-10-24）**：每个栏目索引拆成 `head.json`（`{total, step:200, parts, items}`，前 200 条，~15–30KB，列表页首屏只拉这一份）+ `part-N.json`（剩余条目每 200 条一块，首屏渲染后后台 **4 并发限流**补齐；请求失败/403 自动重试一次——jsDelivr 对突发请求会 403 限流）；`index.json` 保留作拆分输入与旧版回退。**不断层交付（2026-10-31）**：分块合并只取「head + 连续成功前缀」，个别分块失败绝不让后面的分块顶上来开中段空洞；失败分块按 1.5s/4s 退避自动重试两轮，每接上一块就再回调一次（`info.loaded`=已载入条数），列表平滑生长；**残缺索引绝不写缓存**（全部到齐才写，否则断层随 7 天缓存长期存在）；补齐受阻时列表页显示「分块补齐受阻 · 点按重试」。本地缓存 key 为 `shige_apk_v3_*`（分块布局变更时须升版本号整体失效）。全部栏目统一为「列表索引 + 详情分卷」：索引固定列 `[id,title,meta,summary,shard]`（摘要 44 字），`00.json`… 为详情分卷（非诗文 ≤180 条 / ≤320KB，诗文 ≤120 条 / ≤320KB）；列表只加载索引，详情按 `shard` 只加载一册。拆分工具 `tools/split_apk_index.js`（幂等，改索引数据后重跑）。原始 APK/DB 在 `import/`，不提交。
- **文物分包（relics，普通分包）**：`miniprogram/relics/`，3 页（`relic-list` 列表 / `relic-detail` 详情 / `relic-share` 旧分享入口，`onReady` 转详情并带 `share=1`）。入口在首页四磁贴下方的「文物」横卡（`pages/home` 的 `goRelics`，文案「青铜 · 陶瓷 · 玉器 · 书画 等 8 类」）；`app.json` 配了 `preloadRule` 在 wifi 下预下载分包。**两层目录（2026-11-28 全量拉取定稿）**：
  - **精修 60 件**在包内 `relics/catalog.js`（青铜/陶瓷/玉器/书画各 15，年代先后，逐条人工中文简介），缩略图 `relics/assets/thumb-*.jpg` 留分包（离线可读），详情大图在 `data/img/relics/<id>.jpg` 经 jsDelivr 分发；详情页对精修件走包内快路径（0 请求）。
  - **列表页为两级分类结构（2026-11-28，用户反馈直铺 2,003 件太卡）**：首屏是「器类 / 时代」分段卡（计数/封面来自 head 预计算 `typeCounts`/`eraCounts`/`typeCovers`/`eraCovers`，head 19KB 单请求即出完整首屏）；点分类卡进该类网格（8 条分页 + 触底续载 + 双筛选叠加），顶部「‹ 全部分类」面包屑回首屏，两维清空/清除筛选回分类视图。封面规则「该类第一件精修件优先，否则首件」，构建端与 `relicData.cateMetaFromRows` 同规则，validate 契约对账。部分索引下晚到分类显示精确计数 + 「正在补齐」非假空态，分块到齐自动补首屏。`ERA_MATCH` 单一来源在 `catalog.js`（构建端 ERA_ALIAS 为 Python 镜像，改动三处同步）。
  - **批量 7,977 件**（克利夫兰 CC0 全量 2,254 + 大都会 Open Access 公有领域全量 5,723，2026-11-30 接入大都会；模板生成、标 `t:1` 未审校）经 **索引 v2 分块**加载（2026-11-28，照搬资料库不断层架构；分片 42 个）：`data/relics/index-head.json`（前 200 行 + total/step/parts + 预计算筛选计数 typeCounts/eraCounts/joint，~19KB）+ `index-part-NN.json`（其余行每 200 行一块，part NN 与详情分卷 NN 对齐）+ `detail-NN.json`（每 200 件一卷 ~80KB）；`relics/relicData.js` 负责双域请求 + 内存 + 7 天 storage 缓存（key `shige_relic_index_v3_*` 分块 + full、`shige_relic_det_v2_<n>`；2026-11-30 目录接入大都会全量重排后升版本，加载时按前缀清扫 v1/v2 旧缓存）。`loadIndex(cb)` 多次回调：head 首屏先出（partial=true），后台 4 并发补齐 part，**只合并「head + 连续成功前缀」**，失败退避重试（1.5s/4s 两轮），耗尽回调 stalled=true；**残缺绝不写全量缓存**（分块各自落盘可复用续传）。列表首屏 1 请求 ~19KB 即渲染，补齐进度显示「已载入 X / Y 件」、受阻显示「分块补齐受阻 · 点按重试」；详情批量件按索引定位加载所在分卷（缓存后 0 请求），索引受阻进 failed 态 + 重试按钮（err.stalled 区分未知条目）。批量缩略图 `data/img/relics/thumb-<id>.jpg` 走 CDN（列表 binderror 换 gcore 一次），批量件无包内图，详情双域都失败显示「图像暂不可用」。
  - 器类筛选扩为 8 类（青铜/陶瓷/玉器/书画/雕塑/漆器/玻璃珐琅/其他），时代 13 个筛选项对全量目录生效（索引行存显示期名，`relic-list.js` 的 `ERA_MATCH` 别名归组）；列表 8 条一屏 + 触底续载（`rows[offset+i]` 逐项路径追加）。
  - 生成链路：`tools/discover_relics.js` 候选缓存（`tmp/relic-discovery/cma.json`，含馆方中文原题名）→ `tools/fetch_relics_full.js` 全量原图（`tmp/relic-full/`）→ `python tools/prepare_relic_images.py` 出缩略/详情图 → `python tools/build_relics_full.py` 生成索引分卷 + 同步配图 + 重写 `docs/relic-sources.json`（精修段逐条 + 批量段说明；依赖 `pip install zhconv` 做繁简转换）。批量题名优先馆方中文原题名，否则词表英译，覆盖不了保留英文原题。`data/relics` 与 `data/img` 均在 packOptions.ignore 排除出包。
  - 校验：`python tools/validate_miniprogram.py` 做「精修双图 + imageRatio 实测」「索引 v2 head/parts 结构与计数重算对账」「每件索引行 ↔ 分卷条目 ↔ CDN 双图三方对账」三组退出码检查；`tools/selftest.js` 第 9 段覆盖双路径详情、降级链、模板标记、批量分享直达、不断层交付与受阻重试；`tools/relic_perf_probe.js` 量 setData 载荷与请求数（`--net` 抽样探测 CDN）。
- 收藏 / 浏览足迹已落地（本地存储，utils/store.js，收藏行支持长按移出）；「我的」页各只展示前 3 条，>3 条时「查看全部」进独立分类页，独立页支持清空；分享已接入各页。**资料库条目已接入（2026-10-25）**：资料详情页有「收藏此资料」按钮、浏览即留足迹；资料条目在存储里带 `info` 展示快照（kind/aType/shard/rawId/cat/meta/title，唯一键 `kind|type|rawId`），收藏/足迹页据此渲染并跳详情，不回查远端数据；收藏/足迹/我的页跳转统一走 `entries.resolveEntry` 给出的 `nav` 链接；收藏页新增「资料」分组（人物/史事/资料）。
- **「共此卷」分享卡片（2026-11-14；11-15 canvas 2d 高清化 + 定稿「无码纯卡片」）**：四详情页（person/event/period/archive-detail）底部按钮进半屏面板（`app.wxss` 全局 `.ss-*` 样式 + `utils/qrshare.js`），canvas 绘制海报（**宣纸笺初版 1:1 还原（2026-11-15 定稿回退），画布 260×424**：宣纸底 `assets/paper-bg.jpg` 纹理 + 顶/底朱砂界格细线 + 装裱式题图（暖白裱底圆角卡 + 画心 cover 裁中铺满，离线兜底米色占位画心→share-cover-fallback.jpg）+ kicker + 宋体标题 + 摘要 + 分隔细线 + 每日名句（楷体+出处）+ 落款区（公历/农历日期 + 「史载」印，**无码定稿**）+ 品牌行）可保存相册，「转寄好友」button open-type=share 走各页 onShareAppMessage。**海报渲染为 canvas 2d API（`type="2d"`）**：固定 4.5 倍缓冲 1170×2534（与设备 dpr 无关，坐标按 260×563 逻辑书写 + scale(4.5)），导出按缓冲原生分辨率；卷面 aspectFill 绘入与全站同源的 `assets/paper-bg.jpg` 宣纸纹理；图像走 `canvas.createImage()` + 模块级缓存（`peekImg` 只读 / `preloadPosterImgs` 预取 / `resetImgs` 测试重置）；**每次绘制重新查询节点整幅重画**（真机节点持久开销可忽略；harness setData 整页重建 DOM，缓存节点会画到分离元素上）。四页 wxml 用 `<canvas type="2d" id="ssQrCanvas">`。**太阳码生成链路已停用触发（2026-11-15 定稿「无码纯卡片」后无 UI 消费方）**：`tools/gen_wxacode.js` 脚本与 workflow 文件原样保留，`.github/workflows/wxacode.yml` 的 `on:` 触发块已整段注释（不再自动/手动跑）；重新启用 = 取消注释并 push。生成需 secret=`WX_APPSECRET`，遇 89503 需管理员确认（见 DEVELOPMENT_LOG 2026-11-14/15 条目）。scene/URL/文件名规则单源在 `utils/wxacode.js`（生成端 require 同一模块）。scene 规范：`p/e/d=<id>`（三主库页）、`g=<栏目短码>&i=<id>`（archive，cards 带 `&t=`；短码 f/m/v/w/y/q/n/p/c + poems 五体裁 ps/pc/pw/pq/pf），figures/emperors 超限 id（2,367 条）走 `h=<sha1 前 12 位 base36>` + `idx/<栏目>.json` 清单还原（hash 对不变 id 恒定，增量生成恒安全）。四页 onLoad 首行 `mergeScene(options)` 支持扫码直达（archive 超限条目先 `resolveIndex` 还原 id）。生成端错误阶梯含 89503 管理员确认轮询（Actions 动态 IP 无法加白名单的固有流程，见 DEVELOPMENT_LOG 2026-11-14/15 条目）。各页提供 `sharePayload()`（kicker/title/desc/img/path）。harness 的 setData 已支持点路径、downloadFile 远端图映射本地仓库文件、canvas 2d mock（SelectorQuery + mock 节点 + createImage，`mockQr.codeFail`/`netFail` 控制码图与远端图失败）。
- 质量链路：`node tools/selftest.js`（约 2300 断言交互自测，含文物分包）+ `ui/preview/` 浏览器渲染 harness（42 张标准截图核对，`preview_shots.js` 起跑前自检预览服务在线、要求截图文件 mtime 前进，防旧图假 OK）+ `python tools/validate_miniprogram.py` 静态校验（含文物目录与配图一致性、分包体积预算）。
- 尚无后端（太阳码生成走 GitHub Actions 预生成 + jsDelivr 分发，运行时仍零后端零依赖；secret=`WX_APPSECRET` 只存 GitHub Secrets，见 `tools/gen_wxacode.js`）。

> 重要：`ui/neo/` 与 `docs/UI设计说明.md` 是上一版“极简新中式”探索，**已归档，不是当前视觉基准**。当前基准是这份说明、`docs/DEVELOPMENT_LOG.md` 和 `ui/reference/home-v3.html`。

---

## 1. 建议阅读顺序

2026-11-30 馆藏页从在线清单热更。批量入库构建自动生成 `data/relics/catalog-current.json` 和不可变快照，同批提交到 main 后随 CDN 同步。分类首页先用最近成功目录或包内版本，后台更新藏品总数、筛选计数和路由。分类分页锁定浏览时的数据版本，详情按 ID 定位。使用 `node tools/build_relic_routes.js --check-published` 校验，具体复现见开发日志。

2026-11-29 图片优化：发现首排汉、唐封面随主包，其余四张为远端专用小图。人物与史事的行卡复用 `data/img/list-v1/` 缩略图，资料库列表与详情复用 `data/img/archive-banner-v1/` 横幅，素材用 `python tools/build_image_variants.py` 复现。资料库条目配图清单在需要补图时请求。馆藏分类先显示随分包的名称和封面，目录分块以 2 并发补齐。文物详情先显示缩略图，清晰图到达后原位替换。以本段覆盖上文关于发现配图、馆藏首屏请求顺序和资料库配图预取的旧说明。

2026-11-27「共此卷」按《华夏初曙·夏日史读卡》参考重排。以 `utils/qrshare.js` 的 260×424 画布为准，导出 1170×1908。题图下缘渐隐入纸，名句用云纹分隔，日期与品牌在左下、史载印在右下。备用卡由 `python tools/gen_share_fallback.py` 调用同一绘制函数生成。题图缺失时复用首页宫阙。

同日应 TD 要求在卡片右下加入固定小程序码 `assets/share-wxacode.jpg`，史载印左移至码图旁。四类海报和备用卡使用同一原始入口，码图完整显示，详情直达依旧使用好友分享路径。此调整覆盖此前「无码卡片」约定，太阳码生成工作流继续停用。

2026-11-23 回归更新：`python tools/content_audit.py` 同时核对主库纪年与关联、热更 JSON，以及资料库 22 栏目的目录、分块和详情。今日史事可以用 `daily` 条目的 `year` 与 `desc` 单独描述当天节点，跳转仍使用 `eventId`。资料库只在点击时预取目标栏目首屏或目标详情分卷。`head.json` 缓存保留分块元数据，补齐耗尽后点按可复用已下载分块继续加载。

1. `AGENTS.md`（本文件）
2. `docs/DEVELOPMENT_LOG.md`（开发日志、决策、待办）
3. `docs/UI_REFERENCE_STYLE.md`（当前视觉规范）
4. `docs/历史小程序开发大纲.md`（产品范围与内容规划）
5. `ui/reference/home-v3.html`（当前首页视觉源文件）
6. `miniprogram/`（原生小程序代码）

上一版归档（旧版“极简新中式”，非当前基准）：

- `docs/UI设计说明.md`（neo 风格说明）
- `ui/neo/`（10 页 neo 概念板与 HTML）

---

## 2. 当前页面状态

| 页面 | 状态 | 代码 | 说明 |
|---|---|---|---|
| 首页 | 已实现，数据驱动 | `miniprogram/pages/home/` | 宣纸背景、今日史事、四磁贴、盛唐气象、近现代入口、底部四栏；数据来自 `data/history.js` |
| 时间轴 | 已接入真实数据，按 2026-10-19 上传参考图重构 | `miniprogram/pages/timeline/` | 宣纸统一底（无线框）；顶部字标 + 首页同款印章图（assets/seal.png）；红/青圆点竖线轴；事件纪年挂轴排列，点击进事件详情页；无大时代印、无水墨人物图（用户已取消） |
| 搜索 | 已实现（入口在「我的」页首行） | `miniprogram/pages/search/` | 热门检索标签 + 三组结果（人物/史事/朝代与专题）；输入即搜（150ms 防抖，`flushSearch` 可立即执行）；结果顶部带检索汇总（已检索 N 条 · 命中 M，空态同样显示）；预建小写检索索引随热更数据重建；近现代蓝灰副标题；点击进对应详情页或时间轴 |
| 收藏 | 已实现 | `miniprogram/pages/favorites/` | 按人物 / 史事 / 资料分组、组内条数；点击进详情（含资料详情）；右上「清空」原生确认后清空存储；数据来自 `utils/entries.js` |
| 足迹 | 已实现 | `miniprogram/pages/footprints/` | 同收藏页，额外显示浏览时间「10月22日 16:41」；资料详情浏览即留痕；清空后空态提示 |
| 人物详情 | 已实现 | `miniprogram/pages/person/` | 大字人名 + 时代配画底纹头卡、楷体引文、正文段落、相关史事列表（配画缩略图，跳事件详情）；支持古代/近现代双色调 |
| 事件详情 | 已实现 | `miniprogram/pages/event/` | 头卡右侧装裱画片（按 era 取画，200rpx 白边小画）、大字年份、双色调色条、正文段落、"其时其人"人物卡（时代细部缩略图 + 姓名，跳人物详情）、收藏按钮、回时间轴按钮 |
| 朝代详情 | 已实现 | `miniprogram/pages/period/` | 配画头卡、时代脉络段、收录史事列表（纪年升序）；home 磁贴/发现页朝代卡均跳此页；24 个朝代均有 PERIOD_META，西晋/秦/南宋等可直接查看 |
| 发现 | 已实现 | `miniprogram/pages/discover/` | 精选 6 张朝代配画卡（西汉/唐/北宋/明/清/近现代）；顶部「史页资料库」入口（39,067 条）；其余 18 个朝代从首页「朝代」弹层/搜索进入，避免发现页被同质配图淹没；专题长卷、精选史事列表 |
| 资料库首页 | 已实现 | `miniprogram/pages/archive/` | 资料总量 + 5 个默认收起的分类组（典籍辞条 / 人物 / 事件 / 文献 / 诗文），每组带本地分类题图，点击展开 9+2+3+2+6 个入口；数据来自 `data/archive-meta.js` |
| 资料库列表 | 已实现 | `miniprogram/pages/archive-list/` | 分类题图横幅 + 搜索 + 60 条分页；只拉 `index.json`（标题/分类/摘要），点条目带 `shard` 进详情；检索用预建小写 haystack（`buildIndex`，13,287 条每键过滤 ~1.5ms，万级条目不卡输入），空结果显示「已在 N 条资料中检索完毕」空态卡；数据走 `utils/apkData.js` |
| 资料详情 | 已实现 | `miniprogram/pages/archive-detail/` | 按 `shard` 只拉一册详情；分类题图 / 标题 / 结构化正文分段（原文 / 注释 / 译文 / 赏析） / 资料卡键值网格 / 分享；不引用 APK 外部图片，不逐条配图 |
| 我的 | 已实现 | `miniprogram/pages/profile/` | 随机身份头像 + 历史字号昵称（`utils/identity.js`，可「换一位史客」）、装裱画片横幅、收藏/足迹配图缩略图（各只展示前 3 条 + 查看全部入口）、阅读字号设置、本地数据统计、数据/素材/关于说明、清除缓存 |
| 文物列表 / 详情 | 已实现 | `miniprogram/relics/pages/relic-list\|relic-detail/` | **分包**（`app.json` 的 `subPackages`，wifi 预下载）。列表：器类 × 时代双筛选（暖白底部弹层）、8 条分页 + 触底自动续载、缩略图 lazy-load、行卡只传展示字段；详情：装裱画片按 `imageRatio` 撑框、详情图走 CDN 双域加载（testingcf → gcore → 离线降级包内缩略图）、文物简介 + 材质/尺寸/馆藏/编号、馆方藏品页可展开、配图说明按 `sourceFor` 渲染授权（CC0 / 公有领域）、底部「共此卷」进分享弹层；旧分享页 `relic-share` 兼容跳转 |

网页预览：

- `ui/reference/home-v3.html`：当前首页，390×844 基准
- `ui/reference/home-final.png`：当前首页截图（780×1688，2x）

---

## 3. 目录结构

```text
E:\AI\history\
├─ AGENTS.md                         # 本文件，先读
├─ docs\
│  ├─ DEVELOPMENT_LOG.md             # 开发日志 / 交接
│  ├─ UI_REFERENCE_STYLE.md          # 当前视觉规范
│  ├─ UI设计说明.md                   # 上一版 neo 风格（归档）
│  └─ 历史小程序开发大纲.md            # 产品范围、内容规划
├─ miniprogram\                      # 原生微信小程序
│  ├─ app.js / app.json / app.wxss
│  ├─ project.config.json
│  ├─ sitemap.json
│  ├─ data\history.js               # 本地真实历史数据种子（合并 history-extra.js）
│  ├─ data\history-extra.js         # 历代扩展内容（与 history.js 合并；当前合计 24 朝代/100 史事/89 人物）
│  ├─ data\archive-meta.js          # 资料库统计/分类/入口元数据（由导入脚本生成）
│  ├─ data\apk\                     # 39,067 条资料的列表索引 + 详情分卷（主包排除，jsDelivr 远端加载）
│  ├─ utils\store.js                # 收藏 / 浏览足迹 / 阅读字号（本地存储）
│  ├─ utils\font.js                 # 阅读字号选项、根节点类名、页面同步
│  ├─ utils\entries.js              # 收藏/足迹条目解析、时间格式、分组与展平
│  ├─ utils\historyData.js          # 数据中枢（本地种子 + jsDelivr 热更）
│  ├─ utils\apkData.js              # 资料库按需加载 / 缓存 / 详情查找
│  ├─ utils\wxacode.js              # 太阳码编码中枢：scene 编解码/码图 URL/mergeScene/idx 还原（生成端共用）
│  ├─ utils\archiveImages.js        # 资料库分类题图映射（人物/事件/文献/诗文）
│  ├─ assets\                        # 参考图裁切插画、宣纸背景、paintings 搜图素材(SOURCES.md)、图标 PNG
│  ├─ pages\home|timeline|discover|profile|person|event|period|search|favorites|footprints|archive|archive-list|archive-detail
│  └─ relics\                      # 文物分包（3 页 + catalog.js + assets 配图）
├─ tools\
│  ├─ selftest.js                   # 交互自测（node tools/selftest.js；PASS 10326 / FAIL 0，含文物全量目录）
│  ├─ build_preview.js              # 小程序源码 → ui/preview/_bundle.js
│  ├─ preview_server.js             # 静态服务（http://127.0.0.1:8137）
│  ├─ preview_shots.js              # 批量截图 42 张 → ui/preview/shots/
│  ├─ gen_wxacode.js                # 太阳码批量生成（stable_token → getwxacodeunlimit；--dry/--only/--force/--prune；Actions 调用）
│  ├─ import_apk_data.py            # APK SQLCipher/明文 SQLite → data/apk/<栏目>/{index,分卷}.json
│  ├─ validate_miniprogram.py       # JS/JSON/WXML/资源静态校验
│  ├─ content_audit.py              # 数据完整性审计（全量 100/89/24/2/16 字段 + 引用完整性 + history.js↔history.json 一致性，退出码可挂 CI）
│  ├─ fetch_relic_assets.js / prepare_relic_images.py   # 文物配图复现链路（馆方 API → tmp/ 复核 → 入分包）
│  ├─ relic_perf_probe.js           # 文物栏目性能探针（setData 载荷/请求数；--net 抽样探测 CDN 详情图）
│  ├─ discover_relics.js / fetch_relics_full.js / build_relics_full.py   # 文物候选挖掘 / 全量原图拉取 / 目录分片生成（zhconv）
│  ├─ compress_assets.py / make_paper_bg.py / crop_seal.py 等   # 素材复现链路
├─ .github\workflows\wxacode.yml    # 数据变更 push → 太阳码增量生成并提交（secret: WX_APPSECRET）
└─ ui\
   ├─ preview\                      # 浏览器预览 harness（index.html + harness.js + _bundle.js + shots/）
   ├─ reference\                     # 当前参考图风格
   │  ├─ home-v3.html                # 当前首页 HTML
   │  ├─ home-final.png              # 当前首页截图
   │  └─ assets\                     # 用户参考图裁切、paper-bg、旧版 SVG
   └─ neo\                           # 上一版 10 页概念板（归档）
```

---

## 4. 如何运行 / 预览

### 网页预览

直接用浏览器打开：

```text
E:\AI\history\ui\reference\home-v3.html
```

重新截图（Windows + Chrome）：

```powershell
& 'C:\Program Files\Google\Chrome\Application\chrome.exe' `
  --headless=new --disable-gpu --no-sandbox --hide-scrollbars `
  --force-device-scale-factor=2 --window-size=390,844 `
  --virtual-time-budget=2500 `
  --screenshot='E:\AI\history\ui\reference\home-final.png' `
  'file:///E:/hish/ui/reference/home-v3.html'
```

### 微信小程序

1. 打开微信开发者工具。
2. 导入 `E:\AI\history\miniprogram`。
3. AppID 已配置为 `wx8abc71167197b4b9`（正式发布前确认归属）。
4. 基础库建议 3.x，编译预览。

### 自测工具（2026-10-19 起可用）

```powershell
# 交互自测（mock wx/Page 跑真实页面代码；PASS 10326 / FAIL 0）
node tools/selftest.js

# 浏览器 UI 预览：起服务 → 打开 http://127.0.0.1:8137/ui/preview/index.html#home
node tools/preview_server.js

# 小程序源码改动后需重建 bundle，再批量截图核对 ui/preview/shots/（42 张）
node tools/build_preview.js
node tools/preview_shots.js
```

注意：harness 场景支持 `?s=click:选择器|input:选择器,值|scroll:像素|mark:标签`（mark 结果打红条，scroll 用于核对长页下半屏），另可用 `?fav=person:su-shi,event:xinhai-1911&foot=...` 预置收藏/足迹截图，调试交互态不用手点。

静态校验：

```powershell
python tools/validate_miniprogram.py
```

注意：当前工程**未在微信开发者工具里实际编译过**，只做了 JS/JSON/WXML 静态校验；首次打开需要重点检查自定义导航栏、胶囊避让、底部安全区。

---

## 5. 当前视觉约束（必须遵守）

- 底色：`#F6F1EA`（宣纸）
- 卡片：`#FCFBF8`（暖白）
- 主墨：`#1F1D19`
- 次墨：`#5F5A52`
- 淡墨：`#8C857A`
- 朱砂：`#A34A3E`（只做印章/少量强调）
- 近现代蓝灰：`#A9BCC4` / `#7E9A9A`
- 唐代卡片：`#F3EFE6`
- 磁贴：`#EEF0F0` / `#F1E8DD` / `#F0F0F1` / `#FBF9F6`

字体：

- 标题、年份、人名：宋体（Songti SC / STSong / SimSun）
- 正文、按钮、标签：Noto Sans SC / PingFang SC
- 引文：楷体（KaiTi）

阅读字号：

- 四档：小 `s`（--fs 0.9）/ 标准 `m`（1）/ 大 `l`（1.14）/ 特大 `xl`（1.28），默认标准；设置存 `shige_font_key`。
- 13 个页面根节点统一 `class="page fs-{{fontClass}}"`，页面 `onLoad/onShow` 调 `utils/font.js` 的 `apply(this)` 重读设置。
- 页面 WXSS 的字号/定值行高一律写 `calc(Nrpx * var(--fs, 1))`；**不要在页面里写死 `font-size: Nrpx`**，否则该元素不随设置缩放。图标/箭头/引号/印章等符号保持固定尺寸。
- 新增页面必须同时挂根类名与 `font.apply`，否则用户改字号后该页不生效。

版式：

- 设计基准 390px → 小程序 750rpx；本工程用 1px ≈ 1.923rpx 换算
- 页面左右边距 46rpx
- 大卡圆角 38–42rpx，小卡 30–34rpx
- 轻阴影，禁止重投影
- 纤细线性图标
- 背景必须保留淡墨竖排书法/简牍暗纹
- 印章一律用 `assets/seal.png`（首页 hero 裁切的"史载"印图片，`tools/crop_seal.py` 可复现）；不要用 CSS/文字手绘印章
- 首页顶部只保留“史页”字标，不放搜索/菜单；朱砂印章保留在 Hero 插画内
- 近现代内容必须在首页可见（当前用“百年中国”入口）
- 事件详情头卡右侧是装裱画片（200rpx 白边小画），不再用全宽横幅；「其时其人」缩略图取 `assets/thumbs/<时代>-1..4.jpg`（由 `assets/paintings/` 原画裁 4 个细部），按行序轮换避免整列重复；有专属绘画的时代不再回退（2026-10-23 补全 15 张：shanggu/xia/shang/zhou/chunqiu/zhanguo/qin/sanguo/xijin/sui/wudai/yuan/liao/xixia/jin，其余未知朝代仍回退 `assets/palace.jpg`）。人物页头卡用时代画作 46% 透明度垫底 + 暖白渐隐；民国/近现代统一用《千里江山图》作山河底色（不误配 1949 开国大典），新中国用《开国大典》。映射统一走 `utils/eraImages.js`（`eraImage` / `personThumb`），不要在页面里另写一份。
- **人物/事件专属图（2026-10-23 全量覆盖）**：72 位既有人物 + 100 事件均有专属配图（2026-10-30 新增 14 位、10-31 对齐审校新增 3 位暂无专属图，走朝代级回退，可按需补）。取图优先级：本地专属（`assets/personart|eventart/`，10 张）> 远端专属（`data/img/persons|events/<id>.jpg`，162 张，`packOptions.ignore` 排除出主包，经 jsDelivr 提供）> 朝代级回退。**图片域名（2026-10-24 起）必须是 `https://gcore.jsdelivr.net/gh/webzol/history@main/miniprogram/data/img/...`**——`cdn.jsdelivr.net` 已改为对图片二进制一律 301 跳 `raw.githubusercontent.com`（国内不可达、也不在白名单），只有 JS/JSON 文本仍直出，所以资料库/热更 JSON 留在 cdn 域名不动。远端图加载失败走 `eraImages.altArt` 二级域名 `testingcf.jsdelivr.net` 重试一次（person/event/favorites/footprints/profile 五页 `<image binderror>` 已接）。可用 id 清单在 `utils/artRemote.js`（`tools/add_all_art.py` 生成，勿手改）。人物页相关史事行图、收藏/足迹行图也走专属图（`eventImage` / `personImageThumb`）；行图为人物时**整幅画优先**（personart > data/img/persons > 细部裁切 > 朝代细部），细部可能不含人只作兜底；行图槽位一律 `aspectFit` 完整显示。注意：`<image>` 组件不受域名白名单限制，但若改用 `wx.downloadFile` 拉图需把 `gcore.jsdelivr.net` 加入 downloadFile 合法域名（request 白名单为 `cdn.jsdelivr.net`/`purge.jsdelivr.net`/`60s.viki.moe`）；图片更新走 git push（jsDelivr 有缓存，必要时 purge）。
- 资料库**分类**题图统一走 `utils/archiveImages.js`：首页 5 组用小方图，列表页用 168rpx 横幅，详情页头卡用 160rpx 横幅；人物/帝王取唐画，事件/战争取明画，名句/文言取宋画，诗文取青绿山水，典籍辞条按 9 类取图，未知栏目回退 `palace.jpg`。
- 资料库**条目**配图（2026-10-24，用户要求覆盖旧「不要逐条配图」约定）：仅 figures/emperors/events/wars 四类，详情页头卡右侧 164rpx 装裱画片，取图走 `utils/archiveArt.js`——主站人物/事件专属图标题匹配（`archiveArtMatch.js`，`tools/match_archive_art.js` 生成，131 条命中）> 资料库自抓图（清单已移出主包：`data/img/archive/art-remote.json` 170KB 经 jsDelivr 按需加载 + `shige_art_remote` 7 天缓存 + app.js onLaunch 预取，2026-11-14 主包 2MB 上限瘦身，`tools/add_archive_art.py` 抓取，`data/img/archive/<栏目>/<id>.jpg` 360×360 q55，共 6,406 张约 101MB 已全量抓齐：figures 4,868 / emperors 373 / events 700 / wars 465，jsDelivr 提供）> 无图（只保留分类题图）。清单未就绪/无网时画片隐藏，与远端图不可用降级一致。加载失败用 `eraImages.altArt` 换备用域名重试一次，仍失败隐藏画片。自抓图授权未审校（见 paintings/SOURCES.md）。**主包体积预算（2026-11-21 更新）**：上传上限 2MB，当前约 2012KB、余量约 36KB（README.md 与 paintings/SOURCES.md 已加入 packOptions.ignore 不计入上传）——往主包加数据/素材前必须先核对体积（`data/img/wxacode/` 太阳码图在主包外不计入）。
- 「我的」页走**随机身份**（`utils/identity.js`）：26 张原创头像（`assets/avatars/avatar-01..26.jpg`），前 20 张沿用手绘史官组合，第 21–26 张逐款绘制冠巾与发式。`python tools/gen_avatars.py --start 21` 可单独复现新增头像。昵称随机组合 32 组前字 × 12 种号尾（听松居士、寻碑客、藏卷隐者等），另有座右铭词库。身份存 `shige_identity`，点头像或「换一位史客」重掷。横幅为装裱画片（画心 + 底部题签），收藏/足迹行用时代缩略图代替「人/事」色块，页内印章一律 `<image src="/assets/seal.png">`。
- 原史官头像保留于 `assets/avatar-scholar.jpg`，矢量稿为 `tools/avatar-scholar.svg`。

---

## 6. 代码约定

- 2026-11-27 主包质量预算改为低于 1.5 MB、图片音频低于 200 KB，启用组件按需注入。`assets/paintings`、`assets/thumbs`、`assets/personart`、`assets/eventart` 保留原图并排除入包，页面路径由 `utils/eraImages.js` 转成 CDN 地址，失败回退本地宫阙。更早章节对这四类图的「本地」描述指仓库素材，运行时以此条为准。**分包媒体预算**：主包媒体仍守 200 KB；分包只在进入该栏目时才下载，预算 1024 KB（2026-11-27 晚文物目录扩到 60 件后，分包只装缩略图约 164KB，详情大图改走 `data/img/relics` + jsDelivr，不再占包体）。两条阈值都在 `tools/validate_miniprogram.py` 里做退出码。
- **所有开发都要评估性能影响**：开发时检查首屏、点击响应、滚动和切页，关注主包体积、请求次数、缓存、渲染节点和 `setData` 载荷。按改动实际影响验证相关项，记录结果与待做的真机验证。
- **界面动效优先用 WXSS 的 `transform` 和 `opacity`**，控制播放范围和时长。避免逐帧 `setData`、布局属性动画和装饰性循环，尊重减少动态效果设置，保留点击区域和滚动响应。
- 原生小程序，不引入 Taro/uni-app。
- 页面结构：`pages/<name>/<name>.{js,json,wxml,wxss}`。
- 使用 `rpx`；1px 细线可用 `px`（或 1rpx）。
- **列表图片一律加 `lazy-load`**（收藏/足迹/我的行图、人物相关史事行图、发现页朝代卡、资料库分类题图等）；新增列表图不写会被首屏并发拖慢。`app.js` onLaunch 3s 后静默预热远端热更 JSON（`hd.refresh`），首屏渲染只依赖本地种子。
- **列表 setData 只传展示字段**（2026-11-21）：列表数据禁止 `...item` 全量展开或直接透传完整对象——`details` 正文等大字段留在逻辑层，行卡只映射模板渲染所需的字段（按 WXML 实际引用逐字段核对），跳详情一律用 id 回查数据中枢。timeline/period/person/event/discover 五页已按此瘦身（timeline 古代载荷 -51%、period 清 -78%）；行卡保留 `year` 数字（供 selftest 排序断言）。派生量（eraName/span/时代带）先在全量数组上算好再瘦身映射。
- 自定义导航栏：`navigationStyle: "custom"`；**四个主页面（首页/时间轴/发现/我的）顶部都只保留"史页"类字标，不放搜索/菜单图标**（2026-10-19 用户要求移除时间轴、发现页的搜索/菜单）。详情/列表页顶栏为「返回胶囊 + 短页面名 + 小印」；页面名只写「人物 / 事件 / 朝代 / 搜索 / 收藏 / 足迹 / 资料库」，不再带「史页 · 」前缀，避免和右侧小印挤字。返回胶囊改为 `156×56rpx`（约 2.79:1）的窄纸捻胶囊：暖纸渐变 + 赭金细边 + 内高光，左侧纯 CSS 笔锋箭头（`back-icon` + `back-chevron` + `back-shaft`），中间 1rpx 细分隔线，右侧楷体「返回」；按下 `back-pressed` 轻微缩放。**不再使用 `assets/back-arrow.png` / `mode="widthFix"`**，避免位图比例导致拉伸；箭头与文字用 flex 排布，不依赖绝对定位。小印 `right: 200rpx` 绝对定位，避让微信原生胶囊；标题 `left: 54%`，九页统一（person/event/period/search/favorites/footprints/archive/archive-list/archive-detail）。**例外：事件页（2026-10-23）标题真正居中、右侧紧跟 `assets/seal.png` 小印（`.top-center` 组合），不再用 CSS 字印。**`app.wxss` 在 `max-width: 360px` 下隐藏 `.page .top-seal`，并把 `.page .top-title` 略移到 `left: 56%`，避免小屏上标题、小印和胶囊三者互撞。预览 harness 已按 `mode` 实现 `object-fit`，截图不会再误判变形。
- 底部导航：`app.json` 已启用 `tabBar.custom = true` + `custom-tab-bar/` 组件（2026-10-20）；tab 页间用 `wx.switchTab`，页面常驻（onShow 维持数据新鲜）；跨 tab 的 timeline 分段用 `utils/store.js` 的 pending mode 交接（`?mode=` 在 switchTab 下不可用）。
- **未经微信开发者工具真机编译**：custom-tab-bar 的安全区 env() 与组件生命周期需真机确认，首次打开开发者工具时优先核对底部栏。
- 图片全部本地 PNG/JPG；小程序 `<image>` 使用绝对路径 `/assets/...`；宣纸底为 `assets/paper-bg.jpg`（**不要再用 paper-bg.png，已删除**）。
- 当前 hero 插画、盛唐背景 PNG/JPG 是按用户要求从参考图/新图裁切的；`paper-bg.png` 由 `tools/make_paper_bg.py` 生成；图标是透明 PNG。
- 参考图裁切素材仅用于本项目原型；正式上线前必须确认授权，或替换为有授权的素材。不要自行手绘/找图替代，除非用户明确要求。
- 真实数据在 `miniprogram/data/history.js`；新增内容必须带 `source` 字段，正式发布前需历史审校。
- 搜图素材（`assets/paintings/`）只用于原型：来源与授权状态见 `assets/paintings/SOURCES.md`，移除或更换某张图时要同步更新该表；复现链路 `tools/fetch_*.py`、`contact_sheet.py`。

---

## 7. 已知问题 / 风险

1. **未在微信开发者工具中编译验证**。WXML/JS/JSON 结构已通过静态检查（16 页 = 13 主包页 + 3 文物分包页），但真机样式、胶囊避让、安全区需要实际看；资料库还需实测索引首屏、详情分卷切换、jsDelivr 缓存命中与 5MB 本地缓存预算。
2. **hero 插画、盛唐背景从用户参考图/新图裁切**，属于原型素材；正式上线前必须确认授权或替换。
3. ~~事件/人物详情独立成页；朝代 Modal~~ → 2026-10-19 晚：朝代详情页 `pages/period/` 已落地，全站仅剩专题（盛唐气象/百年中国）走时间轴，无 Modal 残留。
4. ~~收藏、浏览足迹占位~~ → 2026-10-19 晚：已落地（`utils/store.js` 本地存储；详情页收藏按钮、「我的」页列表、清缓存联动）。
5. 搜索已完成（2026-10-19 下午，入口在「我的」页）；全部 12 条事件已补 details 正文；数据仍在本地 `data/history.js` 种子，后端/CMS 尚未启动。
6. `project.config.json` 已配置 AppID `wx8abc71167197b4b9`；正式发布前确认归属与权限。
7. ~~paper-bg.png 约 871KB~~ → 已解决：全部图片转优化 JPG（paper-bg.jpg 25KB 等），包体 550KB；`tools/compress_assets.py` 可复现。
8. 四个主页面顶部均为纯字标；时间轴靠页内"古代/近现代"分段切换，无需菜单。
9. ~~首页"今日史事"日期匹配未完成~~ → 2026-10-19 晚：已按公历「月-日」日期库匹配；2026-10-25 起无匹配日改为「每日随机」抽一条史事（`api.pickDaily` 日期种子），仅日期库 16 组匹配日仍按库固定显示。农历事件暂未列入，正式发布前仍需历史审校。
10. 旧版 `ui/neo/` 和 `docs/UI设计说明.md` 容易误用；除非用户明确要求，否则不要用旧版风格覆盖当前实现。
11. 资料库数据来自 APK 迁移，尚未逐条史实/授权审校；诗文全文已按体裁/分卷纳入（诗 2,938 / 词 4,523 / 文 2,991 / 曲 338 / 赋 27）。列表搜索只覆盖轻量索引字段（标题/分类/摘要；诗词为篇名/作者/朝代/摘要），不做全文检索；详情正文只在打开条目时按 `shard` 拉取。
13. 文物目录两层：精修 60 件（大都会公有领域 + 克利夫兰 CC0）与批量 7,977 件（克利夫兰 CC0 全量 2,254 + 大都会公有领域全量 5,723）。批量条目为馆方记录模板生成（简介含「未经史实审校」标注），**尚未逐条史实审校**；克利夫兰约四成、大都会约六成题名保留馆方英文原题（大都会无中文原题字段，词表英译命中率约 38%），待精修替换。批量缩略图/详情图走 jsDelivr，弱网/离线下列表图与批量详情图不可用（有降级提示）。正式发布前需按批次审校。
12. ~~资料库条目暂未接入收藏/足迹~~ → 2026-10-25 已接入：`utils/store.js` 的 `toggleFavorite/addFootprint` 支持第三参 `extra`（展示快照），资料条目用 `entries.archiveKey(kind, type, rawId)` 作唯一键、详情页带 `info` 快照写入；收藏/足迹/我的三页跳转统一走 `resolveEntry` 的 `nav`。残缺快照（无 `info.title`）解析为 null 不渲染，老数据不受影响。

---

## 8. 下一步优先级

1. 在微信开发者工具中跑通首页、时间轴与资料库，修胶囊/安全区/字体回退，实测 jsDelivr 首屏加载与缓存占用。
2. ~~做独立的人物详情（苏轼 / 鲁迅）与事件详情（澶渊之盟 / 辛亥革命），替换当前 Modal。~~ ✅ 2026-10-19 已完成。
3. ~~做搜索页~~ ✅ 2026-10-19 下午已完成（入口：我的页首行）；下轮可补人物条目（赵匡胤/王安石/林则徐等）让搜索结果更完整。~~ → ✅ 2026-10-19 晚已补 3 位。
4. 内容扩展已完成第二轮（24 朝代 / 100 史事 / 89 人物，2026-10-30/31 补齐引言与全事件「其时其人」关联并完成网源对齐审校），夏、商、西周、西晋、五代十国、辽、西夏、金均已有代表人物；下一步做史料审校、补近现代人物与专题（目标约 120 人物 / 400 史事 / 12 专题）；另有 59 条事件 details 仅 3 段（完整但偏短），可统一补至 4 段。
5. 接入后端 API / CMS；在此之前保持本地数据种子可替换。
6. 做分享卡片与收藏。~~ → ✅ 2026-10-19 晚：收藏/足迹/分享已落地。
7. 资料库：真机验证索引首屏、详情分卷切换、缓存命中与返回胶囊；决定是否接入收藏/足迹；全文检索如需要，另建轻量全文索引或后端搜索。

---

## 9. Git 工作流（每次必须）

- **开发开始前**：先 `git pull origin main`（若代理 127.0.0.1:7897 未开会连接失败，先开代理；远端可能有其他会话的更新，拉取后先读日志再动手）。
- **开发结束后**：`git add -A` → commit（信息说明改了什么与验证结果）→ `git push origin main`，保证与 GitHub 同步。
- 若 pull 后日志/代码与本地认知不一致，以远端为准调整计划，不要覆盖其他人/会话已完成的工作。

---

## 10. 每次开发后必须更新

- `docs/DEVELOPMENT_LOG.md`：日期、改了什么、为什么、验证结果、遗留问题、下一步。
- **如果改了 `data/history.js`：必须 `node tools/build_data_json.js` 重建 `data/history.json` 并一并提交**（否则线上 jsDelivr 数据不更新）。
- 如果架构/视觉规范发生变化，同步更新本文件。
- 保持网页预览与小程序的视觉同步；如果改了颜色/字体/卡片，两个地方都要改。
- 不要删除 `ui/reference/assets/` 里的参考图裁切、`paper-bg.png` 和 `tools/make_paper_bg.py`；它们是目前视觉复现的依据。

---

## 10.5 数据热更机制（已上线，改数据不用改前端）

小程序已上线，采用 **jsDelivr 远端热更** 架构。改数据**不需要修改前端代码、不需要重新发版**。

**数据流：**

```
miniprogram/data/history.js   ← 本地种子（打包在小程序里，离线兜底）
           ↓
node tools/build_data_json.js  ← 生成远端热更 JSON
           ↓
miniprogram/data/history.json  ← 提交到 GitHub
           ↓
jsDelivr CDN (cdn.jsdelivr.net) ← 自动同步，最长缓存 12h
           ↓
小程序「我的」→「检查内容更新」→ purge jsDelivr 缓存 → 即时拉取新数据
```

**改数据步骤：**

1. 修改 `miniprogram/data/history.js`（本地种子）
2. 运行 `node tools/build_data_json.js` 重建 `history.json`
3. `git add -A` → `git commit` → `git push origin main`
4. 小程序用户端：「我的」→「检查内容更新」即可即时生效；或等 12h CDN 缓存自动过期

**能改什么：**

| 数据 | 文件 | 生效方式 |
|------|------|---------|
| 史事/人物/朝代/专题 | `data/history.js` | 重建 history.json → push |
| 资料库 39,067 条 | `data/apk/` | 直接改 JSON → push |
| 今日史事日期库 | `history.js` 的 `daily` | 同上 |
| 每日随机池 | 全部 100 条史事 | 同上 |

**注意：**
- jsDelivr CDN 缓存最长 12h，但「检查内容更新」可 purge 缓存即时生效
- 本地种子 `history.js` 必须同步改（离线兜底）
- 改完必须跑 `node tools/build_data_json.js` 重建 `history.json`

---

## 11. 给下一次模型的一句话

**日期**：每次动手前先 `git pull`，收工前 commit + push（见 §9）。

> 先看 `docs/DEVELOPMENT_LOG.md`，再改代码；当前视觉是“参考图风格”，不是 `ui/neo/` 的极简新中式。改完记得写日志。
