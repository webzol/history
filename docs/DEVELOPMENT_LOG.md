# 史页 · 开发日志 / 交接记录

> 每次开发后在这里追加一条记录：日期、目标、改动、验证、遗留问题、下一步。
> 下一次模型请先读 `AGENTS.md`，再读本文件。

---

## 2026-10-18 · 阶段 0：产品大纲

**目标**：确认产品范围、内容结构、技术路线。

**产出**

- `docs/历史小程序开发大纲.md`
- 确定：中国史为主，史前至 2024；古代史 + 近现代史；时间轴、人物、事件、朝代、世纪、专题、搜索。
- 内容策略：完整框架 + 分级词条 + 持续扩充；不追求首版“全量”。
- 技术建议：原生小程序 + TypeScript，NestJS + PostgreSQL（后续），Vue3 内容后台。

**状态**：大纲已完成，待用户确认细节。

---

## 2026-10-18 · 阶段 1：第一版 UI 概念（纸墨东方）

**目标**：给用户看第一版视觉方向。

**产出**

- `ui/board.html`、`ui/board-2.html`
- 7 个页面：首页、时间轴、人物、事件、朝代、世纪、搜索。
- 视觉：纸白、墨黑、朱砂、宋体标题、细线图标。

**结果**：用户提出“现代新中式国风 + 浅米宣纸 + 简牍暗纹 + 大圆角白卡 + 柔和轻阴影 + 赭石青黛 + 朱砂小印章”。

---

## 2026-10-18 · 阶段 2：neo 新中式（10 页）

**目标**：按“现代新中式”重做，并把近现代史加进去。

**产出**

- `ui/neo/board-1.html`、`board-2.html`、`board-3.html`
- 10 个页面：首页、古代时间轴、苏轼、澶渊之盟、北宋、11 世纪、搜索、近现代时间轴、辛亥革命、鲁迅。
- 设计：浅米纸、大圆角白卡、赭石=古代、青黛=近现代、朱砂印章、大量留白。
- 设计说明：`docs/UI设计说明.md`（现归档）。

**结果**：用户上传了一张新的参考图，要求按参考图风格开发。

---

## 2026-10-18 · 阶段 3：参考图风格（当前）

**用户参考图特征**

- 浅米宣纸底，右侧/边缘有极淡的竖排书法暗纹
- 大号黑色宋体字标“史页”，右上角搜索 + 菜单
- “今日史事”大圆角白卡，带手绘宫殿/山水插画 + 朱砂“史载”印章
- 四枚浅色功能磁贴：时间轴、朝代、人物、事件
- “沿着时间走”横向卡片：盛唐气象 + 建筑插画
- 底部四栏：首页 / 时间轴 / 发现 / 我的；首页为实心黑色图标
- 整体：留白多、低对比、轻阴影、细腻线稿

**已落地**

- 网页首页：`ui/reference/home-v3.html`
- 网页截图：`ui/reference/home-final.png`
- 早期原创 SVG（阶段 4 已改为参考图裁切，仅归档）：`ui/reference/assets/palace-v2.svg`、`pavilion.svg`
- 宣纸背景：`ui/reference/assets/paper-bg.png`
- 小程序工程：`miniprogram/`

**当前小程序页面**

| 页面 | 状态 |
|---|---|
| 首页 | 已实现：背景、今日史事、四磁贴、盛唐气象、百年中国入口、底部四栏 |
| 时间轴 | 基础版：北宋 4 个事件的卡片列表；“近现代”点击为 Toast |
| 发现 | 占位空态 |
| 我的 | 占位空态 |

**关键文件**

```text
miniprogram/pages/home/home.{js,json,wxml,wxss}
miniprogram/pages/timeline/timeline.{js,json,wxml,wxss}
miniprogram/pages/discover/discover.{js,json,wxml,wxss}
miniprogram/pages/profile/profile.{js,json,wxml,wxss}
miniprogram/assets/paper-bg.png
miniprogram/assets/palace.png
miniprogram/assets/pavilion.png
miniprogram/assets/icons/*.png
miniprogram/data/history.js
```

**验证**

- JS 语法检查：通过（`node --check`）。
- JSON 解析：通过。
- app.json 页面四件套：全部存在。
- WXML 标签闭合：静态检查通过。
- 所有本地 `src="/assets/..."` 引用：全部存在。

**未验证**

- 未在微信开发者工具中实际编译。
- 未在真机检查胶囊避让、安全区、字体回退。
- 阶段 4 已用参考图裁切替换简化线稿；但仍未在微信开发者工具中验证最终效果。

**已知问题**

1. 自定义导航栏的顶部搜索/菜单使用 `margin-right: 180rpx` 避让胶囊，需真机确认。
2. 自绘底部四栏用 `wx.redirectTo` 跳转，不是原生 tabBar；后续可改 `custom-tab-bar`。
3. 时间轴“近现代”仍是 Toast。
4. 发现 / 我的为占位。
5. 无真实数据/后端/搜索/详情页。
6. `touristappid` 仅用于开发；正式上线需替换。
7. `paper-bg.png` 约 871KB，后续可压缩。
8. 当前 hero/pavilion PNG 从参考图裁切：`palace.png` 背景 `#FCFAFB`，`pavilion.png` 背景 `#F3EFE6`；改卡片底色时要重新裁切/导出。参考图素材仅用于原型。

---

## 2026-10-18 · 交接文档与静态校验

**目标**：按用户要求补开发记录，方便下一次模型继续。

**新增**

- `AGENTS.md`：项目交接说明、阅读顺序、当前状态、约束、风险、下一步。
- `docs/DEVELOPMENT_LOG.md`：本文件。
- `docs/UI_REFERENCE_STYLE.md`：当前参考图风格的视觉规范。
- `miniprogram/README.md`：小程序导入与运行说明。
- `tools/make_paper_bg.py`：宣纸背景的可复现生成脚本。
- `ui/reference/home-final.png`：当前首页最终截图。
- 旧版 `docs/UI设计说明.md` 顶部加归档说明，指向当前规范。

**校验**

- `node --check`：5 个 JS 文件全部通过。
- JSON：`app.json`、`project.config.json`、`sitemap.json`、4 个页面 JSON 全部通过。
- `app.json` 的 4 个页面四件套：全部存在。
- 4 个 WXML 标签闭合：静态检查通过。
- 所有本地 `src="/assets/..."` 引用：全部存在。
- 未在微信开发者工具中编译，未真机验证。

**清理**

- 删除中间截图、旧版首页 HTML、临时校验脚本；保留 `ui/reference/home-v3.html`、`home-final.png`、源 SVG、图标表与资源包装 HTML。
- `ui/neo/` 保留为上一版归档，不删除。

---

## 2026-10-18 · 阶段 4：1:1 还原 + 真实数据

**用户指令**

- UI 按上传参考图 1:1 还原。
- 不要画图/找图替代。
- 需要真实数据。

**视觉改动**

- 从用户提供的参考图中裁切 hero 宫殿插画（含“史载”印章）与“盛唐气象”楼阁插画，替换之前的 SVG 手绘稿。
- 移除手绘轮船，近现代入口改为 CSS 蓝灰竖条，不再画图/找图。
- 首页 hero 卡片背景改为 `#FCFAFB`，匹配裁切图底色；盛唐卡片背景改为 `#F3EFE6`，匹配楼阁裁切图。
- 页面布局、字体、留白、四磁贴、底部四栏继续对齐参考图。

**真实数据**

- 新增 `miniprogram/data/history.js`：
  - 4 个时代/时期：西汉、唐、北宋、近现代。
  - 12 个事件：汉武帝即位、陈桥兵变、澶渊之盟、王安石变法、靖康之变、鸦片战争、辛亥革命、五四运动、九一八、新中国成立、十一届三中全会、圆明园罹劫。
  - 3 位人物：汉武帝、苏轼、鲁迅。
  - 2 个专题：盛唐气象、百年中国。
  - 1 条今日史事：汉武帝即位（编辑精选）。
- 首页改为数据驱动：hero、盛唐卡、百年中国入口来自 `history.js`。
- 首页四磁贴：时间轴跳转；朝代/人物/事件打开真实数据的 ActionSheet + Modal。
- 时间轴：古代/近现代切换已接入真实事件；事件点击用 Modal 展示年份、简介、史料。
- 所有数据条目带 `source` 字段，但尚未完成逐条历史审校。

**校验**

- 6 个 JS 文件 `node --check` 通过（含 `data/history.js`）。
- JSON、页面四件套、本地资源引用全部通过。
- 未在微信开发者工具中编译；胶囊/安全区/字体仍需真机检查。

**注意**

- 参考图裁切素材只用于本项目原型，**上线前必须确认授权或替换**。
- 首页“今日史事”目前是编辑精选（汉武帝），与 10 月 18 日的精确日期匹配尚未完成；正式内容要按日期库核对。
- 事件/人物详情目前是 Modal，还不是独立页面。

---

## 2026-10-18 · 首页细节修正

**用户要求**

- 去掉首页右上角搜索/三条杠菜单。
- “百年中国”区域的 UI 要和上方卡片保持一致。

**改动**

- 首页顶部只保留“史页”字标；删除搜索/菜单图标、样式和事件处理。
- “百年中国”从浅蓝条改成与“盛唐气象”同规格的白色大圆角卡片：相同圆角、轻阴影、宋体标题层级。
- 卡片右侧保留 1840/1949 蓝灰年份和朱砂“近”小印，保持近现代识别色。
- 调整首页间距和 hero/era 卡片高度，让“百年中国”卡片完整落在底部四栏上方，不被遮挡。
- 同步修改 `ui/reference/home-v3.html` 与 `miniprogram/pages/home/`；重新导出 `home-final.png`。

**校验**

- `node --check` 全部通过；JSON、页面四件套、本地资源引用通过。
- 新增 `tools/validate_miniprogram.py`，当前输出：`OK: 4 pages, JSON/assets/WXML checks passed.`
- 仍未在微信开发者工具中实际编译。

---

## 2026-10-18 · 首页比例与盛唐卡修正

**用户反馈**

- “今日史事”内容区太高，需要再低一些。
- “盛唐气象”要按上传参考图继续高度还原。

**改动**

- Hero 卡高度从 242px 降到 214px，标题/正文/插画整体收紧。
- “盛唐气象”改成参考图的横卡比例：高度 112px，楼阁插画缩小到 120px，朱砂“唐”印不再压住屋顶。
- 新增参考图右侧蓝灰卷轴裁切 `scroll-accent.png`，放在盛唐卡右侧，恢复参考图的横向构图。
- 同步调整小程序 rpx 尺寸：hero 412rpx、era row 216rpx、楼阁 230rpx、卷轴 56rpx。
- 保持“百年中国”白卡与上方统一，并完整落在底部四栏上方。

**校验**

- `python tools/validate_miniprogram.py` 通过。
- 仍未在微信开发者工具中实际编译。

---

## 2026-10-18 · 盛唐气象整卡背景更换

**用户要求**

- 用新上传的盛唐楼阁图替换“盛唐气象”背景。
- 按小程序卡片比例裁剪。

**改动**

- 从新上传图裁切 `2048×756`（约 2.71:1），与盛唐卡比例一致。
- 保存为 `tang-bg.jpg`（质量 90，约 285KB），同时用于网页和小程序。
- “盛唐气象”改为整卡背景图：文字在左，楼阁在右；左侧加一层极淡纸色渐变保证标题/说明可读。
- 保留右侧蓝灰卷轴裁切装饰和朱砂“唐”小印。
- 小程序用 `<image class="era-bg" mode="aspectFill">` 实现，避免 WXSS 本地背景图限制。

**校验**

- `python tools/validate_miniprogram.py` 通过。
- 仍未在微信开发者工具中实际编译。

---

## 2026-10-18 · 去掉盛唐右上角“唐”印

**用户要求**

- “盛唐气象”不需要右上角的印章。

**改动**

- 移除网页与小程序盛唐卡右上角的“唐”印章及对应 `mini-seal` 样式。
- 保留 Hero 插画内的“史载”印与“百年中国”的“近”印。
- 重新导出 `home-final.png`。

**校验**

- `python tools/validate_miniprogram.py` 通过。
- 尚未在微信开发者工具中实际编译。

---

## 2026-10-18 · 去掉百年中国“近”印

**用户要求**

- 底部现代史“百年中国”也不要印章。

**改动**

- 移除网页与小程序“百年中国”卡右上角的“近”印章及对应样式。
- 仅保留 Hero 插画内原有的“史载”印；盛唐卡、百年中国卡均无印章。
- 重新导出 `home-final.png`。

**校验**

- `python tools/validate_miniprogram.py` 通过。
- 尚未在微信开发者工具中实际编译。

---

## 2026-10-20 · 修复返回胶囊「扭曲/拉伸」——箭头改内联位图、文字不再随字号撑开

**现象（用户反馈）**：`pages/event/event` 顶部返回胶囊里的箭头/文字看起来被拉长扭曲，要求正常展示、不拉伸。

**原因**：原箭头由「2rpx 长横线 + 旋转 45° 的边框方块」两个 view 拼成，细线在真机不同 DPR 下会被拉伸模糊、箭头与横线接缝错位；同时文字用 `flex:1` 撑满剩余空间并随 `--fs` 字号缩放，胶囊高度固定 56rpx，字号变大后文字被挤压/错位。

**修复（6 个内页统一：event/person/period/search/favorites/footprints）**

- 箭头改为单元素 + 内联 2x PNG（`data:image/png;base64`，112×48 画布显示 56×24rpx）：等比缩放、任意 DPR 下不拉伸不发虚，去掉 `arrow-shaft`/`arrow-head` 两个 view。
- 胶囊布局改为 `justify-content: center`，箭头绝对定位在左侧 22rpx，「返回」真正居中；文字固定 26rpx、`line-height: 1`、`letter-spacing: 0.12em` + `text-indent` 抵消尾部空白，**不再随阅读字号缩放**（避免撑破固定高度胶囊）。
- 胶囊保持 240×56rpx（4.29:1）不变形。

**校验**：selftest **PASS 1271 / FAIL 0**；validate OK 10 pages；strip_bom 0；bundle 重建；20 张截图重截核对（14 事件页 / 15 辛亥革命 / 12 人物页胶囊箭头与「返回」居中正常）。

**二次修复（同日晚，真机仍反馈变形）**：

- 放弃 WXSS `background-image` + data URI（真机对 `background-size` 折算不稳，箭头/文字比例会跑偏）。
- 箭头改为本地资源 `assets/back-arrow.png`（128×56，圆头长箭头），wxml 用 `<image class="back-arrow" src="/assets/back-arrow.png" mode="aspectFit">`，容器钉死 56×24rpx —— `aspectFit` 保证任何情况下等比缩放、不拉伸。
- 文字改为**绝对定位铺满胶囊 + `line-height: 56rpx`**，去掉 flex 居中（真机 `flex + line-height` 会导致文字下沉）；胶囊加 `overflow: hidden` 兜底。
- 复现方式：截图 harness 4x 放大核对；文字不再偏移、箭头与杆身接缝连续。

---

## 2026-10-20 · 真机首跑修复：60s API 429 限流 → 失败冷却 30min

**现象（开发者工具/真机 lib 3.17.4 首跑）**：首页「历史上的今天」每次 onShow 都请求 `60s.viki.moe`，上游限流返回 **429**；此前失败不写缓存，导致反复越限越请求。

**修复（utils/api.js）**

- 失败也写缓存：`{ day, at, fail: true }`，**冷却 TTL 30 分钟**——冷却期内 `fetchTodayInHistory` 直接回调 `cooldown`，不发请求；板块维持隐藏。
- 成功路径不变（statodynamics TTL 6h）；冷却过期后自动恢复正常请求。
- 所有失败路径（断网 fail / 非 200 / 空数据）统一入冷却，防限流雪崩。

**selftest（624 → 630）**：新增 3 组断言——失败写冷却标记、冷却内不回调数据且不再发请求、回拨时间戳模拟冷却过期后恢复请求。

**校验**：PASS 630 / FAIL 0；validate OK 8 pages；strip_bom 0；bundle 重建。

**遗留**：429 属上游限流预期行为，冷却后下次冷启动可恢复；若仍频繁 429，可考虑换镜像域名或拉长冷却。

---

## 2026-10-20 · 第十七轮：清代建线 + 明代补链（37 史事 / 20 人物）

**新史事（4 条，插在 ming-wang-1644 之后 / yuanmingyuan-1860 之前）**

- `ningwang-1519` 平定宁王之乱（明）——宸濠寿宴发难、反间滞敌、鄱阳湖四十三日擒王、让功张永避祸；闭合王守仁 relatedEvents
- `taizhou-1561` 台州大捷（明）——义乌募兵戚家军、鸳鸯阵、台州九战九捷；后续横屿/平海卫/闽粤扫倭与蓟镇十六年；闭合戚继光 relatedEvents
- `kangxi-1681` 平三藩·收台湾（清）——1673 撤藩引起、专治三桂策略、1681 会师昆明、1683 施琅澎湖与设府；清代第一条，古代时代带由「西汉—明」延至「西汉—清」（公元前141–1839）
- `humen-1839` 虎门销烟（清）——黄爵滋奏议、广州传谕具结、义律缴烟 20,283 箱、六月三日起销二十三日、裨治文见证、1840 战争爆发衔接近代；闭合林则徐 relatedEvents（['humen-1839','opium-war-1840']）

**新人物（1 位，追加数组末尾）**

- `cao-xueqin` 曹雪芹（约1715–约1763，清）：织造世家→抄没北返、西郊著书、泪尽而逝、红楼梦成书与流传五段；quote《红楼梦》第一回题绝；relatedEvents 空属记录我可后续補红楼梦事件

**数据正确性复核记录（本轮自查，勿重蹈）**

- 组稿时曾写错若干史实，已逐段修正：销烟结束日（6/25 非 6/23）、平海卫大捷年份（1563 非"四十一年"）、武宗南征献俘张永等；所有日期/数目以"常见通说+正史传"口径落笔，正式发布前仍需历史审校。
- 过程事故：修复 topics 数组时误删 `id: 'tang'` 行，selftest 立即以"素材存在 null + era undefined"暴露；教训——**数组结构型编辑后必须先 `node --check` + 被 selftest 数据段全覆盖**。

**selftest 契约同步（586 → 624）**

- counts 33→37 / 19→20；id 唯一性集合同步；存在性清单 +4 史事 +1 人物；弹层人物 19→20 位；我的页统计 [4,37,20,2]
- 古代轴 18→22 条、升序数组插 1519/1561/1581 前 + 1681/1839；时代带断言改「西汉—清 · 公元前141–1839 · 时代列表含清」
- 新增 relatedEvents 反查闭环断言（王守仁→ningwang-1519、戚继光→taizhou-1561、林则徐→销烟+鸦片战争）

**校验与产物**

- `node tools/selftest.js` **PASS 624 / FAIL 0**；validate OK 8 pages；strip_bom 0
- `build_data_json` 重建 history.json（70.9KB，builtAt=2026-10-20 19:43），随仓库提交后 jsDelivr 自动同步
- 截图套件 20 张重截 OK（03 古代轴核对：时代带「西汉—清」正确渲染）；另临时截图核对 humen-1839 详情页（大字年份/清 chip/正文段落正常）

**遗留**

- 明/辽金夏/清仍未加朝代卡（time period 面板仍 4 朝代）；曹雪芹 relatedEvents 空待红楼梦事件；新增条目待历史审校

---

## 2026-10-20 · 第十六轮：缓存及时生效——「检查内容更新」（jsDelivr purge 强制链路）

**功能**

- 「我的」页新增菜单行「检查内容更新」（搜索行下第一行）：`onCheckUpdate` → `wx.showLoading(检查更新)` → 顺序三步：**purge jsDelivr CDN 缓存**（`purge.jsdelivr.net/gh/.../history.json` 官方清缓存端点）→ **绕过本地 24h 缓存**强制拉取 → 应用/提示：
  - 有更新：toast「已更新 · builtAt」，同时 onShow 重算统计/收藏/足迹；
  - 无更新：toast「内容已是最新」；离线：toast「暂无网络，稍后再试」；`updating` 状态防连点。
- `utils/remote.js` 新增 `purgeRemoteCache` 与 `fetchRemoteHistory(cb,{fresh})`（fresh 跳过本地缓存）；`utils/historyData.refresh(cb,{fresh})` 透传。
- `tools/build_data_json.js`：远端载荷新增 `meta.builtAt`（构建时间，展示用；历史校验不强制）。
- selftest 补桩 `showLoading/hideLoading`（harness 同步）；新增断言：强制刷新先发 purge 请求、一致不重复应用、失败复位、history.json 带 builtAt。

**校验（580→586）**

- `node tools/selftest.js` PASS 586 / FAIL 0；validate OK；strip_bom 0；bundle 重建。
- **真链路实测**：GitHub push c976e0a → purge 请求 → CDN 重新拉源 → cdn.jsdelivr.net 返回内容已带 `builtAt=2026-10-20 16:26` 全成功（此前最长 12h 的 CDN 缓存延迟被 purge 打穿）。
- 域名白名单需追加：`purge.jsdelivr.net`（仅「检查更新」按钮用；未加白名单时该按钮会走离线提示，不影响其余功能）。

---

## 2026-10-20 · 第十五轮：交互（二）弹层体系统一——信息详情全站去原生弹框

**改动**

- 首页「历史上的今天」条目点击：原生 `showModal` → 同风格宣纸信息弹层（`info` 状态 + `info-panel`/`info-body`/`info-para` 样式，多段正文、× / 知道了 / 遮罩三种关闭）。
- 首页 hero 点击的兜底详情（`showDetail`，hero 无 eventId 时）：同上替换，字段（时间/描述/史料）拆为多段。
- 「我的」页四个信息菜单（数据与史料说明 / 素材与授权说明 / 关于史页 / 千古长卷 banner）：原生 `showModal` → 信息弹层；统计段落仍实时读 `stats`（33 史事 / 19 人物等）。
- **保留原生**：`profile.onClearCache` 与 `onFavLongPress`（确认型双按钮）、`wx.showToast`（轻提示）——纯信息展示才用自绘弹层。
- selftest：tih 点击/profile 四菜单断言改为 info 弹层打开·内容·关闭；喊掉旧的 showModal 断言。

**校验**

- `node tools/selftest.js` **PASS 580 / FAIL 0**；validate OK；strip_bom 0；bundle 重建；20 张截图重截（profile 首屏核对 33/19 统计卡片）。
- 全站 `wx.showModal` 仅剩 2 处（均为确认型），`wx.showActionSheet` 0 处。

**遗留**

- 8137 场景暂未把 info 弹层纳入固定套件（本次临时截图核对）；如需回归可在 preview_shots 加 `profile?shot=1&s=click:.menu-row:nth-child(2)` 场景。

---

## 2026-10-20 · 第十四轮：交互（一）磁贴自绘弹层替代原生 ActionSheet + 时代带右侧竖条移除

**改动**

- **视觉（用户指图反馈）**：首页时代带右侧的 scroll-accent 半屏竖条（千里江山装饰列）整体移除，盛唐卡经 `era-row` flex 独占整行（`_`assets/scroll-accent.png 保留在 assets，未删文件）。
- **交互（用户要求“不要自带弹框”）**：首页三个磁贴（朝代/人物/事件）的选择列表由 `wx.showActionSheet` 改为**自绘底部弹层**：
  - `home.js`：`openSheet/closeSheet/noop/onSheetItem` 四件套；三种弹层内容仍全部实时取自 `hd.get()`（4 时代含起讫纪年 / 19 人物带时代与身份 / 精选 6 史事带纪年与朝代）；选中即关弹层并 `navigateTo` 真实条目。
  - `home.wxml`：页面根级 `sheet-layer`（遮罩 + 面板 + 拖柄 + 标题行 + 滚动列表 + 取消胶囊）；面板 `catchtap=noop` 阻冒泡，点遮罩/×/取消均关闭。
  - `home.wxss`：宣纸白卡圆角顶、淡墨分隔线、入场 `sheetUp` 动画、`env(safe-area-inset-bottom)` 安全区。
- **selftest 保真**：mock `setData` 升级支持 `'a.b'` 点路径（与真机行为一致）；首页块断言改为弹层打开/条数/选择跳转/选择后关闭/点取消关闭。
- 截图套件不变（`02-home-sheet-dynasty` 场景即拍到新弹层，视觉核对通过）。

**校验**

- `node tools/selftest.js` **PASS 576 / FAIL 0**；validate OK；strip_bom 0；bundle 重建。
- 原生 `wx.showActionSheet` 全站已无调用（home.js 的 showList 移除）；harness 的 drawSheet 桩仍保留（无调用方，不影响）。

**遗留**

- 发现页/朝代页等列表均为页面内真实渲染，无原生弹层依赖；detail 页收藏 Toast 仍用 wx.showToast（原生提示，保留）。

---

## 2026-10-20 · 第十三轮：内容扩充——明代 + 辽/西夏/金建国线（33 史事 / 19 人物）

**新增史事（7 条，全部 ancient，插在 `yuanmingyuan-1860` 之前保住精选首条契约）**

- `qidan-916` 契丹建国（辽）——阿保机统一八部、汉城置州县、947 改国号辽与南北面官
- `xixia-1038` 西夏立国（西夏）——元昊称帝、西夏文创制、三败宋军与庆历和议
- `jurchen-1115` 女真建国（金）——来流水誓师、海上之盟、辽亡与靖康之引线
- `zhenghe-1405` 郑和首下西洋（明）——首航占城—古里、七下西洋概述、劳罢之后果
- `tumu-1449` 土木堡之变（明）——亲征溃覆、于谦主战与北京保卫战、夺门之变
- `zhangjuzheng-1581` 张居正改革（明）——考成法、清丈田亩、一条鞭法通行天下
- `ming-wang-1644` 崇祯自缢·明亡（明）——大顺建国、煤山之变、吴三桂引清兵入关

**新增人物（4 位，追加数组末尾保住 ActionSheet 索引契约）**

- `zheng-he` 郑和（**quote 空**——无可靠自述引文；person 页 quote 块改 `wx:if` 可选渲染，selftest 断言放宽为「引文与出处配对」）
- `yu-qian` 于谦（引文《石灰吟》；relatedEvents → tumu-1449）
- `qi-jiguang` 戚继光（引文《止止堂集·韬钤深处》；relatedEvents 空——抗倭暂无对应事件条）
- `wang-shouren` 王守仁（引文《王阳明全集》「破心中贼难」；relatedEvents 空——平宁王暂无事件条）

**契约联动（selftest 全部同步）**

- counts：events 26→33 / persons 15→19 / stats [4,33,19,2]；人物磁贴 15→19 位
- 时间轴古代升序年表补 916/1038/1115/1405/1449/1581/1644（18 条）；时代带断言更新为 `西汉—明`、`公元前141–1644`、时代列表含 辽/西夏/金/明
- 新增 id 存在性列表补 7 事件 + 4 人物；远端热更测试用种子自动跟随

**校验与产物**

- `node tools/selftest.js` **PASS 571 / FAIL 0**；validate OK；strip_bom 0；`build_data_json` 重建 history.json（62.2KB，随仓库提交后 jsDelivr 自动同步）
- 截图套件 18→**20** 张：新增 `19-event-zhenghe`、`20-person-yuqian`，渲染核对通过（纪年 chip、引文块、其时其人列表均正确）

**遗留**

- time period 面板仍只有 4 朝代卡（汉/唐/宋/近现代）；明/辽金夏走时间轴与事件页，未加朝代卡——郑和/戚继光/王守仁 relatedEvents 为空的补事件后代做
- 新增条目正式发布前需历史审校（书目已列 source）

---

## 2026-10-20 · 第十二轮：A 方案落地——首页「历史上的今天」60s 实时板块

**功能（本轮上线）**

- 首页新增「历史上的今天」板块（`pages/home/`）：数据来自 60s API `https://60s.viki.moe/v2/today_in_history`（免费无 key，上游百度百科）。
  - `utils/api.js` 归一化：剔脏项（缺年/缺题）、清理 `[注 x]` 标记、event_type 映射「出生/逝世/事件」、按年份升序；**天级缓存 6h**（storage `shige_tih_月-日`，防上游限流）。
  - 板块展示前 6 条：朱砂纪年 + 类型标签（出生 #EEF0F0 / 事件 #F1E8DD / 逝世 #F0F0F1）+ 单行标题/简介；底部显示「共 N 条 · 点击条目看详情」；点击条目 `showModal` 出详情。
  - 失败兜底：无网/空数据/坏载荷 → 板块整体隐藏（`wx:if tih.length`），页面其余内容零影响；预览 harness 无 request 能力时同样自动回退。
- selftest 桩升级：`wx.request` 按 URL 分流（`today_in_history` → `mockRequest.today`，jsDelivr → `mockRequest.payload`），新增「今日接口」块（放文件末尾，涉及当天缓存不污染前面的断言）：归一化条数、升序、总数、当日日期、点击模态、断网清空板块。

**测试与校验（497→504）**

- `node tools/selftest.js` **PASS 504 / FAIL 0**；validate OK 8 pages；strip_bom 0；bundle 重建；18 张截图重截 OK（首页板块渲染核对通过）。
- 域名白名单：用户已在小程序后台添加 `cdn.jsdelivr.net`；**`60s.viki.moe` 也需加入**（本轮板块的 request 域名），开发期可先勾「不校验合法域名」。

**遗留**

- 板块内容来自百科上游，正式发布前需抽样审校（尤其年份/事件表述）。
- jsDelivr CDN 缓存最长 12h；NestJS 上线后统一替换 remote.js/api.js 的 URL 与解析。

---

## 2026-10-20 · 第十一轮：数据接口化第一步——jsDelivr 远端热更（用户确认选 B 方案）

**架构（本轮落地）**

- 新增 `utils/remote.js`：`wx.request` 拉 `https://cdn.jsdelivr.net/gh/webzol/history@main/miniprogram/data/history.json`（仓库直出、免服务器、HSV 缓存最长 12h），本地 24h 敏缓存。
- 新增 `utils/historyData.js` 数据中枢：初始=打包内种子（离线零依赖）；`refresh()` 拉远端 JSON → 结构校验（events/persons/periods/topics/daily 结构齐全）→ 通过则**热替换** current 并通知订阅回调重建页面。
- **8 个页面全部接中枢**：四个 tab 页在 onShow 应用数据并静默 refresh（changed 再重渲染）；event/person/period 以 `apply(redirectOnMiss)` 模式支持刷新后重建同一条目；search 每次检索实时读中枢。
- 新增 `tools/build_data_json.js`：把 history.js 种子序列化为 history.json（48.8KB）随仓库提交；`project.config.json` packOptions **忽略该文件**不进包（种子 js 仍在包内兜底）。
- 早前新建的 `utils/api.js`（60s「历史上的今天」）本轮一并纳入中枢体系与测试，页面暂不使用，A 方案触发时即插即用。

**工程纪律（新增）**

- 每次改动 `data/history.js` 后必须跑 `node tools/build_data_json.js` 重建 history.json 并提交，远端才同步。
- 上线前需在小程序后台把 `cdn.jsdelivr.net`（B）与 `60s.viki.moe`（A）加入 request 合法域名；开发期勾选「不校验合法域名」。

**测试与校验（423→479→497）**

- selftest 新增 `wx.request` 桩与「数据中枢」段（置于文件末尾，避免远端热替换污染页面断言）：种子初始态、远端热替换+订阅通知、相同数据不重复应用、缓存命中不发请求、坏数据拒绝、normalizeToday 归一化、天级缓存写入。
- `node tools/selftest.js` **PASS 497 / FAIL 0**；validate OK 8 pages；全部 JS `node --check` 通过。
- bundle 重建；18 张截图重截 OK（首页等无回归；预览版无 request 能力自动回退种子）。

**遗留**

- jsDelivr 有 CDN 缓存（最长 12h），内容更新存在延迟；NestJS 上线（remote.js 单点替换）后消除。
- 真机需确认 request 域名与「不校验合法域名」开关；custom-tab-bar 安全区仍待真机核对。

---

## 2026-10-20 · 修复 timeline.wxss BOM 编译错误（真机 lib 3.17.4）

**现象**：时间轴页 `timeline.wxss` 开头带 UTF-8 BOM（`EF BB BF`），新版基础库 WXSS 编译器报 `unexpected '﻿' at pos 1`；此前 wcc 旧链路容忍该 BOM，未暴露。

**修复**：

- 新增 `tools/strip_bom.py`：扫描 miniprogram 全部 js/json/wxml/wxss，剥离文件头 BOM；本次仅 `timeline.wxss` 带 BOM，已清除（首字节现为 `.page`）。
- 以后新会话若用 PowerShell/其他工具写文件，入库前跑一遍 `python tools/strip_bom.py`。

**校验**：strip 后 0 个 BOM 文件；selftest PASS 479 / FAIL 0；validate OK 8 pages。

---

## 2026-10-20 · 第十轮：秋收起义与井冈山 + 红军长征 + 人物毛泽东

**新史事（共 26 条），1927–1949 连续主线上线**

- **秋收起义与井冈山 1927**（民国）：八七会议"枪杆子里面出政权"→文家市转兵→三湾改编→引兵井冈→1928 朱毛会师红四军五段，source《中国共产党历史》第一卷。日期库补 9-9（秋收起义日），现共 **16 组**。
- **红军长征 1934**（民国）：瑞金出发→湘江之痛→遵义改组（另立条目）→四渡赤水/泸定桥→吴起镇与会宁会师五段。
- 至此近现代时间表 **15 条**：1840–1978 每2–5年一条主脉络，无断档。

**新人物（共 15 位）**

- **毛泽东**（1893–1976，新中国）：湖南一师/建党→井冈山道路→遵义与延安→重庆谈判与开国→建设探索与晚年五段，quote「星星之火，可以燎原。」
- relatedEvents: jinggangshan-1927 / longmarch-1934 / zunyi-1935 / prc-1949——长征与遵义会议事件页"其时其人"自动收入毛泽东，红色主线事件↔人物反查闭环。

**selftest 断言同步（453 → 479）**

- 数量契约：史事 26 / 人物 15 / 近现代轴 15 / 近现代面板 15 / ActionSheet 十五位 / 我的页统计 [4,26,15,2]。
- 新增条目存在性：jinggangshan-1927、longmarch-1934、mao-zedong；新增"长征/遵义反查含毛泽东"断言。

**校验**

- `node tools/selftest.js` **PASS 479 / FAIL 0**；validate OK 8 pages；`node --check` 通过。
- bundle 重建；18 张截图全部重截 OK（近现代轴顶部核对无异常）。

**遗留**

- 西夏/辽金、明代（郑和、永乐）两块仍空，需先定 period 配图方案再扩。
- 毛泽东条目为概要性梳理，正式发布前与全部条目一并进行历史审校。

---

## 2026-10-20 · 第九轮：玄武门之变 + 北伐战争 + 卫青/霍去病

**新史事（共 24 条）**

- **玄武门之变 626**（唐，ancient）：两系相忌→伏兵宫门→传位即位→"得位之讥与政业之颂"五段，source《资治通鉴·唐纪八》。李世民 relatedEvents 补 xuanwumen-626，事件↔人物反查闭环。时间轴古代现 **11 条**（前141–1127），朝代页唐面板 **4 条**（从626到755）。
- **北伐战争 1926**（民国，modern）：广州誓师→汀泗桥/武昌→江西与迁都武汉→工农运动→四一二/东北易帜五段，source《中国共产党历史》第一卷。时间轴近现代现 **13 条**。日期库补 7-9（北伐誓师日），现共 **15 组**。

**新人物（共 14 位）**

- **卫青**（？–前106，西汉）：骑奴→龙城→收河南置朔方→高阙拜大将军→漠北武刚车五段 + 恭谨自处收束，quote「人臣奉法遵职而已，何与招士！」。
- **霍去病**（前140–前117，西汉）：剽姚校尉→两次河西→受降浑邪王→封狼居胥→"匈奴未灭，无以家为也"→二十四岁卒、冢象祁连山五段。
- 两人 relatedEvents 均为 mobei-119 + han-wudi：漠北之战事件页"其时其人"自动列出卫青/霍去病，汉武帝事件页反查升为四人（汉武帝/张骞/卫青/霍去病），西汉人物磁贴链成形。

**selftest 断言同步（423 → 453）**

- 数量契约：史事 24 / 人物 14 / 古代 11 / 近现代 13（轴+面板）/ 唐面板 4 条 / span 从626到755 / 人物 ActionSheet 十四位 / 我的页统计 [4,24,14,2]。
- 古代升序数组插入 626；新增条目存在性断言 xuanwumen-626、beifa-1926、wei-qing、huo-qubing；新增"漠北之战反查"与"汉武事件反查四人"断言。

**校验**

- `node tools/selftest.js` **PASS 453 / FAIL 0**；`python tools/validate_miniprogram.py` OK 8 pages；`node --check` 通过。
- bundle 重建；18 张截图全部重截核对（03 古代轴含玄武门之变、06 唐面板四条"从626到755"、04 近现代轴正常）。

**遗留**

- 近现代 1927–1934 断档（四一二后至九一八之间），可补井冈山/长征类条目。
- 卫青/霍去病人物卡确认无图占位，与既有 14 位一致（均以姓名首字徽格展示）。

---

## 2026-10-20 · 第八轮（收口）：custom-tab-bar 迁移

**底层导航重构**

- `app.json` 启用 `"tabBar": { "custom": true }`，新增 `custom-tab-bar/` 组件（四 tab 图标/高亮/switchTab），删除四个 tab 页内自绘 tabbar；tab 样式收编进 `app.wxss`（web 预览外壳复用），组件 wxss 真实生效。
- 真机语义变化：tab 页间改用 `wx.switchTab`，页面常驻（onLoad 仅一次，onShow 每次触发；首页日期匹配、我的统计、时间轴分段在 onShow 中维持最新）。
- tab 页无法带查询参数：新增 `utils/store.js` `setPendingTimelineMode/popPendingTimelineMode`（存储键 `shige_tab_params`）；首页盛唐/百年中国卡、发现页专题长卷、朝代页「进时间轴」、事件页「回时间轴」、搜索面板跳转全部改为 switchTab + pending 交接，时间轴 onShow 读取分段。分享路径中的 `?mode=` 在 switchTab 语义下会被截去，属预期（时间轴默认古代）。
- 预览链路适配：`harness.js` 补 `wx.switchTab` mock（收栈 + onShow）、注入 tab 外壳（高亮跟随 hash）；截图与此前视觉一致。
- 校验：`node tools/selftest.js` **PASS 423 / FAIL 0**（新增 pending 交接、switchTab 收栈断言）；`python tools/validate_miniprogram.py` OK 8 pages；`node --check` 全部通过；18 张截图核对（底部栏高亮、我的页统计 4/22/12/2 正常）。
- **风险提醒**：custom-tab-bar 未经微信开发者工具真机编译（安全区 env() 与组件生命周期需真机确认），首次打开开发者工具时优先核对底部栏。

---

## 2026-10-20 · 第七轮：遵义会议 + 抗战胜利 + 人物邓小平

- **新史事（共 22 条）**：**遵义会议 1935**（民国，长征转折四段）、**抗战胜利 1945**（民国，终战诏书→密苏里号→南京受降→重庆谈判四段，source《中国共产党历史》）。近现代带 1840–1978 现共 12 条，补齐 1931–1949 主线。
- **新人物（共 12 位）**：**邓小平**（1904–1997，新中国）：百色起义→刘邓大军→三落三起→改革开放五段，quote「发展才是硬道理。」relatedEvents: prc-1949 / reform-1978；同步补写三中全会 details 提及《解放思想，实事求是》讲话，形成事件↔人物反查闭环。
- 日期库补 9-3（抗战胜利纪念日）、1-15（遵义会议），现共 14 组。
- 校验：`node tools/selftest.js` **PASS 418 / FAIL 0**；validate OK 8 pages；bundle 重建、18 张截图核对。

---

## 2026-10-20 · 第六轮：新文化运动 + 人物陈独秀

- **新史事（共 20 条）**：**新文化运动 1915**（民国）：《敬告青年》→北大《新青年》北迁→德先生赛先生→马克思主义传播与五四合流四段。日期库补 9-15（创刊日），现共 12 组。
- **新人物（共 11 位）**：**陈独秀**（1879–1942，民国），quote《敬告青年》；relatedEvents: newculture-1915 / mayfourth-1919（鲁迅、陈独秀在五四事件页双双现身）。
- 时间轴近现代 10 条；era 带「晚清—新中国 · 晚清 / 民国 / 新中国」结构保持完整。
- 搜索：陈独秀同轮命中新文化运动；「德先生」命中事件正文；年份 1915 可搜。
- 校验：`node tools/selftest.js` **PASS 390 / FAIL 0**；validate OK 8 pages；content_audit 无缺 details；bundle 重建、18 张截图核对。
- **网页参考同步**：`ui/reference/home-v3.html` 首页 hero 更新为当前数据驱动的文案（10月20日 · 今天 / 编辑精选汉武帝），并重截 `home-final.png`，网页参考与小程序首页视觉一致。

---

## 2026-10-20 · 第五轮：漠北之战 + 收藏长按移除

- **新史事（共 19 条）**：**漠北之战 前119**（西汉）：卫青武刚车结阵、霍去病封狼居胥四段，source《史记·卫将军骠骑列传》。西汉朝代页现共录 3 条（跨前141—前119），时间轴古代 10 条。
- **交互**：「我的」收藏列表行新增**长按移出**（弹窗确认 → store 同步删除 → Toast），断言覆盖存储层。
- 搜索：关键词「卫青」经 details 全文命中漠北之战。
- 校验：`node tools/selftest.js` **PASS 372 / FAIL 0**；validate OK 8 pages；bundle 重建、18 张截图核对（17 近现代页 9 条含戊戌变法）。

---

## 2026-10-20 · 第四轮：张骞出使西域 + 戊戌变法 + 人物张骞

- **新史事（共 18 条）**：**张骞出使西域 前138**（西汉，凿空五段）、**戊戌变法 1898**（晚清，公车上书→百日维新→六君子四段）。日期库补 6-11（明定国是诏），现共 11 组。
- **新人物（共 10 位）**：**张骞**（约前164–前114，西汉），quote「为人强力，宽大信人，蛮夷爱之。」，relatedEvents: zhangqian-138 / han-wudi。
- **反向联动**：汉武帝即位事件页「其时其人」现列出汉武帝+张骞；搜索「张骞」同轮命中人物+事件，1898 年份可搜。
- 时间轴古代 9 条 / 近现代 9 条；西汉朝代页共录 2 条（跨前141—前138）。
- 校验：`node tools/selftest.js` **PASS 360 / FAIL 0**；validate OK 8 pages；bundle 重建、18 张截图核对（03 古代轴含张骞、16 西汉页双条目、07 空态卡正常）。

---

## 2026-10-20 · 第三轮：搜索 details 全文匹配 + 我的页空态引导 + 日期库补黄海海战

- **搜索**：人物/史事匹配字段加入 `details` 全文——「李世民」同轮命中贞观之治、「李鸿章」同轮命中甲午战争、「虎门」命中鸦片战争；标题前缀契约断言保留。selftest **PASS 332 / FAIL 0**。
- **我的页**：收藏/足迹为空时不再整卡隐藏，改为浅墨引导卡（「还没有收藏…」「还没有足迹…」），新用户首屏有行动指引。
- **日期库**：补 9-17（黄海海战）→ 甲午战争，现共 10 组；4-17 马关条约签订日已有。
- 校验：validate OK 8 pages；bundle 重建、18 张截图重截核对（07 我的空态卡、统计 4/16/9/2 正常）。

---

## 2026-10-20 · 数据扩充第二轮：唐代三条史事 + 甲午战争 + 三位新人物

**新史事（现共 16 条）**

- **贞观之治 627** / **开元盛世 713** / **安史之乱 755**（era 唐）：补齐唐朝代详情页的收录史事（此前唐为空态引导）。朝代页唐卡现显示「从627到755，共录史事 3 条」。
- **甲午战争 1894**（era 晚清，近现代）：丰岛海战→黄海海战→威海卫覆没→《马关条约》四段正文，source《清史稿·德宗本纪》等。
- 日期库新增 4-17 → 甲午战争（马关条约签订日），现共 9 组。

**新人物（现共 9 位）**

- **李世民**（599–649，唐）：玄武门→贞观→天可汗五段，quote「以人为镜，可以明得失。」relatedEvents: zhenguan-627, kaiyuan-713。
- **杜甫**（712–770，唐）：「诗史」五段，quote《春望》。relatedEvents: anshi-755, kaiyuan-713。
- **李鸿章**（1823–1901，晚清）：淮军/洋务/北洋/马关/辛丑五段，quote《临终诗》。relatedEvents: jiawu-1894。

**影响面与校验**

- 时间轴古代轴现 8 条（前141/627/713/755/960/1005/1069/1127），时代带「西汉—北宋 · 西汉 / 唐 / 北宋」；近现代轴 8 条。
- 搜索契约：李世民/杜甫/李鸿章命中人物；1894 可按年份搜。
- `node tools/selftest.js` **PASS 327 / FAIL 0**（新增唐收录断言、甲午/新人物断言、人物磁贴 9 位）。
- `python tools/validate_miniprogram.py` OK 8 pages；bundle 重建、18 张截图重截核对（06-period-tang 三条史事、03/04 时间轴、01 首页均正常）。
- 当日（10-20）无日期库条目，首页回退编辑精选（汉武帝即位），符合设计。

---

## 2026-10-19 晚 · 完善批次：人物扩充 / 日期匹配 / 收藏足迹 / 朝代详情页 / 分享

**数据扩充（roadmap #4）**

- 新增 3 位人物条目（现共 6 位）：**赵匡胤**（陈桥兵变一条相关）、**王安石**（变法+澶渊两条）、**林则徐**（鸦片战争一条）——每条 5 段审校级生平 `details` + `quote/quoteSource` + `source` + `relatedEvents`，era/年代按考评。
- 今日史事改为**「月-日」公历日期库**（history.daily 8 组映射：10-18/10-19→圆明园罹劫、10-10→辛亥革命、10-1→开国大典、9-18→九一八、5-4→五四、12-18→三中全会、8-29→南京条约），匹配不到回退 `dailyFallback`（汉武帝即位编辑精选）。农历事件（陈桥兵变）暂不列入日期库。
- home.js hero 由日期库解析事件对象生成 desc（`yearText，desc`），hero 点击直达对应事件详情。

**收藏 + 浏览足迹落地（原 Toast 占位）**

- 新增 `miniprogram/utils/store.js`：favorites/footprints 本地存储（`shige_favorites` / `shige_footprints`），toggle 幂等、足迹限 20 条、按浏览时间倒序。
- person/event 详情页：底部新增「收藏此人物 / 收藏此史事」ghost 按钮（古代朱砂、近现代蓝灰两态，已收藏显示 ✓），进入即写足迹；`onShareAppMessage` 分享（带 id 直达路径）。
- 「我的」页：新增「我的收藏」「浏览足迹」列表卡（人物/事 char 徽格 + 标题 + 副标题/时间，点击跳详情）；菜单区移除占位行；清缓存语义更新为「收藏与足迹一并清除」并在确认后即时刷新列表；头像区统计人物数自动跟随种子（6）。

**朝代详情页 `pages/period/`（第 8 个页面，替换 Modal）**

- 顶栏「‹ 返回 + 史页·朝代 + 小印」、配画头卡（与发现页同款搜图素材）、`body` 时代脉络段（首尾纪年跨度；单条用「自」，空收录不渲染）、收录史事列表（按纪年升序）、无收录时（唐）给「进时间轴」ghost 引导；分享带 id。
- 接线替换：home 朝代磁贴 ActionSheet → period 页；发现页朝代卡 → period 页（原 Modal 删除）；首页盛唐/百年中国卡 → 时间轴（古代/近现代 mode）。
- selftest 断言朝代收录：西汉 1 条、北宋 4 条、近现代 7 条、唐 0 条。

**分享**

- home / timeline / discover（入口型）+ person / event / period（内容型带 id）全部接入 `onShareAppMessage`并断言。

**校验**

- `node tools/selftest.js` **PASS 276 / FAIL 0**（扩充至 8 页断言：新增日期库、收藏/足迹流、period 页、分享、新人物检索）。
- `python tools/validate_miniprogram.py` OK **8 pages**；`node --check` 全部 JS 通过。
- 浏览器截图 18 张（新增 16/17 period 两张、18 人物收藏态；06 改名 period-tang）逐张核对无 UI 问题。

**遗留**

- 唐朝代无独立事件收录，period 页引导进时间轴；后续可补贞观/开元史事。
- 人物 6 位仍偏少（下轮可补武则天、辛弃疾、张之洞等）；素材授权与微信开发者工具实机编译仍未完成。

---

## 2026-10-19 傍晚 · 全站交互自测 + 浏览器 UI 预览 harness（201 断言 / 15 截图全过）

**目标**：接入真实数据后做全站自测——mock 层跑真实页面代码验证数据与交互，浏览器渲染层核对每个页面 UI 与交互。

### 1. `tools/selftest.js` — Node 交互自测（PASS 201 / FAIL 0）

- 自建极简 `wx`/`Page`/`App` mock，**加载 `miniprogram/pages/*` 的真实 JS**（通过 `tools/build_preview.js` 生成的 `ui/preview/_bundle.js` 同源模块池思路，selftest 内部独立实现）。
- 覆盖：
  - 数据完整性：12 事件 / 3 人物 / 4 朝代 / 2 专题 id 唯一、`details` 全覆盖、`source` 字段、relatedEvents 双向引用、全部引用素材文件存在；
  - 7 页生命周期（onLoad/onShow）与全部点击处理器（磁贴、时代带、朝代卡、菜单行、搜索按钮、热门词）；
  - Modal / ActionSheet（4 时代）/ Toast 三类弹层语义；
  - 未知 id 回退（person/event 对未知 id 取默认对象不崩溃）；
  - 路由闭合：所有 `navigateTo/redirectTo` 目标都存在。
- **发现并修复 1 个真实 bug**：timeline 时代带上一版硬编码数据，改为从 events 数据推导（eraName 如「西汉—北宋」/「晚清—新中国」，eraMeta 含纪年区间与时代列表），与 selftest 断言一致后通过。

### 2. 浏览器 UI 预览 harness — `ui/preview/`（纯前端渲染 7 个页面）

- 新增 `tools/build_preview.js`：把 app.js + data/history.js + 7 页四件套打包为 `ui/preview/_bundle.js`（tiny CommonJS；WXML/WXSS 转模块字符串）。
- 新增 `ui/preview/index.html` + `ui/preview/harness.js`：WXML 渲染子集（view/text/image/input/block、wx:for、wx:if/wx:else 相邻兄弟、bindtap/bindinput、data-*、`{{}}` 插值），wx API mock（存储/toast/modal/actionsheet/导航，自绘 Modal/ActionSheet/Toast），`?s=` 场景执行器（`click:`、`input:`、`mark:` 走红条通道），`?shot=1` 截图模式（#phone 恒 390×844 + transform 缩放适配）。
- 新增 `tools/preview_server.js`（node http 静态服务，端口 8137）与 `tools/preview_shots.js`（批量 15 张截图 → `ui/preview/shots/`）。
- **核对结论（15/15 无 UI 问题）**：01 首页、02 朝代 ActionSheet（4 时代选项）、03/04 时间轴古代/近现代（时代带推导正确）、05 发现、06 唐 Modal、07 我的（统计 4/12/3/2）、08 清缓存 Modal、09 搜索、10 搜索汉武帝三组结果、**11 空态**、12/13 人物苏轼/鲁迅（双色调、顶栏小印取名首字）、14/14-15 事件澶渊之盟/辛亥革命（modern 蓝灰调）。
- harness 侧修复 3 个环境坑（非小程序代码问题）：页内多参方法调用被只转发首参的包装吞掉（改 `apply`）；场景链 rAF 在 virtual-time/dump-dom 下饿死（改 `setTimeout` 链）；wx:for/wx:if 属性值需剥 `{{}}`。

### 3. 本轮小修（主代码，均已过 selftest + 截图）

- home「全部朝代 ›」跳发现页；发现页「专题长卷/精选史事」两个 section-link 接时间轴/时代带。
- event.wxml 清理死表达式 `{{item.mode === 'modern' ? '' : ''}}`；person/event 顶栏小印改为取人名/事件名首字；profile 删未用字段、"字数索引"→"出处索引"。

**校验**：`node tools/selftest.js` **PASS 201 / FAIL 0**；`python tools/validate_miniprogram.py` OK 7 pages；全部页面 JS 与 tools JS `node --check` 通过。

**遗留**

- 预览 harness 的截图仅覆盖 happy path；ActionSheet/Modal 的取消路径靠 selftest mock 断言覆盖。
- 早期 PowerShell 版截图脚本 `tools/preview_shots.ps1` 已由 `preview_shots.js` 取代并删除。

---

## 2026-10-19 下午 · 搜索页上线（roadmap #3 完成）+ 全部事件补正文

**新增搜索页 `pages/search/search`（已注册 app.json，全站第 7 页）**

- 自定义顶栏：返回 + 「史页 · 搜索」+ 首页同款 seal.png 小印（缩至 34×58）
- 搜索卡片：圆角纸白卡 + 朱砂 ⌕ + 无边框 input + 朱砂"搜索"按钮；input `confirm-type="search"` 支持键盘确认
- 无关键词时显示"热门检索"标签chips（汉武帝/苏轼/澶渊之盟/辛亥革命/五四运动/盛唐），点击即搜
- 结果分三组：**人物**（名字+朝代·身份，进人物详情）、**史事**（年代+朝代，进事件详情）、**朝代与专题**（进时间轴，古代/近现代由 period/topic 判定）；近现代结果用蓝灰 #7E9A9A 副标题色
- 匹配字段：事件（title/era/tags/desc/yearText）、人物（name/era/roles/summary/dates）、periods+topics 合并 panel；大小写不敏感的 includes 检索
- 空结果文案 + 建议；权限沿用首页同款宣纸底/卡片/圆角/细阴影 tokens

**入口**：「我的」页 menu-card 顶部新增「搜索史事 · 人物」行（onSearch → navigateTo）。四主页面顶部仍保持纯字标（2026-10-19 约定不变）。

**数据补全（roadmap #4 一部分）**

- 为全部 10 个缺 `details` 的事件补写 4-5 段审校级正文：陈桥兵变、王安石变法、靖康之变、鸦片战争、五四运动、九一八事变、开国大典、十一届三中全会、圆明园罹劫、汉武帝即位——事件详情页 body-card 现在对全部 12 条事件都有多段正文；风格对齐澶渊之盟/辛亥革命既有条目（编年叙事、含具体年月日/条约/人物，结尾以影响收束）。
- 新增 `tools/content_audit.py`：扫描 history.js 输出"哪些 events/persons 缺 details/desc"，后续扩数据可复跑。

**校验**

- search/profile 两页 wcc exit 0；validate OK **7 pages**；`node --check` 通过 data/history.js 与 search.js/profile.js。
- 事件/人物详情跳转链路：search → event/person → relatedPersons 反查（复用既有逻辑）。

**遗留**

- 人物仅 3 位（汉武帝/苏轼/鲁迅），赵匡胤、王安石、林则徐等为搜索高频词但无独立人物卡——下一轮补人物条目。
- 收藏/足迹仍占位（Toast）；后端方案 A（NestJS）尚未启动。

---

## 2026-10-19 · 时间轴印章调小（用户要求）

- `.brand-seal` 48×82 → **38×64rpx**（margin-top 10rpx）；`.era-mini-seal` 44×74 → **34×58rpx**（margin-top 8rpx）；均保持 rotate 2° 与 aspectFit 无变形。
- wcc exit 0；validate OK 6 pages。

---

## 2026-10-19 · 移除时间轴右上角水墨画像（用户：图片展示不好看，取消）

- timeline.wxml 删除 `.person-ink` 图片与 `.person-fade-x/-y` 遮罩；timeline.wxss 删除对应三类样式、`.header` 恢复为纯"品牌行"结构（position: relative; margin-top: 76rpx）。
- 资产 `paintings/person-ink.jpg` 已删除（不再引用）；SOURCES.md 标记"已移除"；`tools/match_ink_tone.py` 保留作为色调归一方法备用。
- 时间轴顶部现在是：字标"时间轴" + 首页同款印章图，其下直接 intro 与分段条；头部高度变矮，页面更清爽。
- 自测：grep 无 person-ink/person-fade 残留；wcc exit 0；validate OK 6 pages；包体 557KB。

---

## 2026-10-19 · 移除时间轴页四边细线内框（用户要求）

- `.frame`（fixed 四边 1rpx 朱砂细线框）从 timeline.wxml / timeline.wxss 中整体删除；宣纸底直接铺满屏幕。
- 自测：该 class 仅时间轴页使用，无其他页面引用残留；wcc exit 0；validate OK 6 pages。

---

## 2026-10-19 · era-band 卡右上角色差（用户：整体背景色要一致）

**根源**：`.person-fade-x/-y` 是 `z-index:1` 绝对定位遮罩（330×350rpx，延伸到卡片区域），而 `.era-band` 虽 `position:relative` 但无 z-index（z auto），被 z1 遮罩压住；遮罩底部近实色宣纸（0.97 #F6F1EA）叠在 #FCFBF8 白卡上产生右上角色差。`.seg` 有 z-index:2 所以正常。

**修复**：`.era-band` 和 `.event-list` 补 `z-index: 2`，卡片背景一致压过画像与其遮罩；卡片右上是纯 #FCFBF8。

**校验**：wcc exit 0；validate OK 6 pages。

---

## 2026-10-19 · 时间轴右上角水墨画像底色统一（用户截图：右上角色调不一致）

**现象**：画像素材自身纸底偏深偏黄（实测 rgb(229,219,210)），与页面宣纸 #F6F1EA(246,240,234) 明显色差，右上角露出时形成色调不一致的区块；且旧渐变遮罩用 100% 不透明平色，把纸纹理盖平了。

**修复**：

- 新增 `tools/match_ink_tone.py`：实测图像上缘背景均值 → 按通道增益（×1.076/1.103/1.116）整体归一，校正后背景恰为 246/241/234，与 paper-bg 平均色一致（38KB）。
- `.person-fade-x/-y` 渐变由平色停点改为半透明停点（顶部 0.25、左侧 0.8→0.35→0；底缘 0.97 收墨色），宣纸纹理可透出，不再有"平色贴片"感。
- 自测：palace.jpg（首页 hero）边角 (250,249,247) 与卡片 #FCFBF8 一致，无需处理；全页其余色块（seg 卡、事件卡）均为统一 #FCFBF8。

**校验**：wcc exit 0；validate OK 6 pages；包体 596KB。

---

## 2026-10-19 · seal.png 透明化（用户截图：印章底色块与卡片不一致）

**现象**：era-band 卡上的印章图自带米色底，和卡片 #FCFBF8 有色差，形成可见色块（用户红框标注）。

**修复**：`tools/crop_seal.py` 升级——红色像素 bbox 裁切后 3x LANCZOS 放大，按"红度"（min(r-g, r-b)）计算 alpha 抠图；米色背景全部透明，印章在白卡/宣纸上无缝。输出 114×197 RGBA（46KB）；展示尺寸不变（48×82 / 44×74rpx aspectFit）。

**校验**：wcc exit 0；validate OK 6 pages；包体 ~600KB。

---

## 2026-10-19 · 时间轴印章改为图片 + 取消大"宋"印（用户截图反馈）

**用户反馈**：①"人有志"“大事记”两枚竖排印太长，要像首页印章那样（找图不用 CSS 画）；②北宋卡右侧大"宋"印文字看不清，直接取消；③整体 UI 自测。

**改动**

- 新增 `assets/seal.png`（39×67，6.5KB）：`tools/crop_seal.py` 用红色像素检测从 `assets/palace.jpg`（首页 hero）裁出"史载"印——**与首页完全同源**，不是画图。
- 时间轴标题旁与朝代头卡的两处印章改为该图片印（48×82 / 44×74rpx，rotate 2°），原 CSS 文字印删除。
- 移除朝代头卡右侧大"宋"印（`.era-seal` 及 JS 的 eraSeal 数据）。
- 自测复核：无 `eraSeal`/`class="ss"` 残留；wcc exit 0；validate OK 6 pages；包体 563KB。

**遗留自测点（下次真机复核）**

- seg 分段条下缘不再透出山水纹理（背景已近实色 0.94）。
- 事件卡内"公元前141年"朱砂小字与标题基线对齐情况。
- 发现页朝代卡右上角浮签与画面对比度。

---

## 2026-10-19 · 修复预览包超限（2MB）+ 时间轴画像错位

**问题 1：预览报"源码包超出最大限制 source size 2455KB > 2MB"**

- 大头：paper-bg.png 851KB / palace.png 526KB / tang-bg.jpg 279KB / song.jpg 230KB。
- 处理：新增 `tools/compress_assets.py`——paper-bg 重生成并转 JPG（585 宽 q72，后重新导出 750×1624 q70 = 25KB）；palace.png 转 palace.jpg（30KB）；tang-bg/song 重压缩；删除已无引用的 pavilion.png（143KB）。
- 全部 6 个页面 WXML 的 `paper-bg.png` → `paper-bg.jpg`、`palace.png` → `palace.jpg`（用 Python UTF-8 安全替换；**教训：PowerShell `Get-Content|Set-Content` 管道会按 GBK 误写 UTF-8 文件导致全量乱码，已用 `git checkout --` 恢复后改用 Python**）。
- 结果：包体 2455KB → **约 550KB**；全部 6 页 wcc 编译 exit 0。

**问题 2：时间轴（及人物相关展示）错位**

- 水墨画像此前 top:-30rpx 高 400rpx，底部经半透明 seg 透出、面部可能被胶囊遮挡 → 图整体下移（top 40rpx、高 350rpx），seg 背景改近实色（0.94）并在 z 轴上盖住可能的重叠。
- 两枚竖排小印（人有志 / 大事记）从"依赖宽度自动换行"改为逐字 `<text>` 堆叠的固定结构，杜绝不同字体度量下的错位。
- 真机复核点：胶囊与画像重叠不可再遮脸；seg 圆角条内不应透出图像纹理。

**校验**

- wcc exit 0；validate_miniprogram.py OK 6 pages；node --check 通过；包体 550KB。

---

## 2026-10-19 · 时间轴按参考图重构

**用户依据**：上传时间轴页面参考图（宣纸 + 内框细线 + 水墨人物 + 朱砂印 + 竖线挂卡）。

**布局改动（保持当前程序色调不变）**

- 保留统一宣纸背景 `paper-bg.png`不变；新增四周内框细线 `.frame`（朱砂色低透明度，仅装饰）。
- 顶部：大宋体"时间轴" + 右侧竖排小朱砂印"人有志"；下方引言句不变。
- 右上角新增水墨人物 + 淡远山图（`assets/paintings/person-ink.jpg`，百度图搜 + PIL 裁水印），用左/下两层宣纸色渐变融入背景；位置避让胶囊区。
- 分段控件改为参考图样式：容器浅纸色胶囊，选中项白底圆角 + 朱砂字"古代"（近现代态同规则）。
- 朝代头卡：宋体大字时代名 + 竖排小印"大事记" + 右上大朱砂方印（宋/近，rotate -2°），meta 行沿用真实数据。
- 事件列表改为"竖线挂卡"：左侧深灰细线 rail，圆点红（#A34A3E）/青（#7E9A9A，即现行蓝灰）相间；卡片起点右移挂在轴上。
- 卡片内部：年份与标题同行（基线对齐），公元前纪年年份用朱砂红小字，其余黑色宋体；desc/tags 照旧；史料改为楷体括号行"（史料 · 《…》）"。
- 事件按纪年升序排列（近现代的 1860 圆明园罹劫移到 1840 之后）。
- 逻辑保留：mode 查询参数、switchMode、goTab、onEvent 进详情页。

**素材**

- 新增 `assets/paintings/person-ink.jpg`（500×590，已裁水印），来源记入 SOURCES.md。

**校验**

- `wcc.exe` 编译 timeline.wxml：exit 0；`validate_miniprogram.py`：OK 6 pages；`node --check` 通过。
- 未真机验证：水墨图与胶囊区重叠效果、frame 边框在窄屏的表现、rail 底部位置需在开发者工具里目检。

---

## 2026-10-19 · 移除时间轴/发现页顶部搜索与菜单图标

**用户要求**：时间轴、发现页左上角的搜索与三条杠菜单图标去掉。

**改动**

- `pages/timeline/`：删除 `top-actions`（search/menu 图标）与 `topbar` 的 space-between；删除 JS 中 `onSearch`/`onMenu`（页内已有"古代/近现代"分段切换，无需菜单）；清理对应 WXSS 样式。
- `pages/discover/`：同样删除图标、事件处理与样式。

**影响**

- 四个主页面（首页/时间轴/发现/我的）顶部现在均为纯宋体字标，视觉更统一。
- 时间轴的菜单入口（古代/近现代切换/关于）此前仅是快捷方式，页内分段控件已覆盖；"关于史页"保留在我的页。
- 搜索入口暂时无处触发（原本就是 Toast 占位），不影响后续正式搜索页。

**校验**

- `wcc.exe` 编译两个 WXML：exit 0；`validate_miniprogram.py`：OK 6 pages；`node --check` 通过。
- 同步更新 AGENTS.md 第 6 节约定与已知问题 8。

---

## 2026-10-19 · 发现 / 我的占位页落地

**目标**：完成两个占位页，视觉与首页/时间轴一致；素材路径走"搜图不画图"。

**搜图素材（tools 搜图工具链 + cn.bing/baidu 图搜，均目检验收）**

- 新增 `miniprogram/assets/paintings/`：`han.jpg`（长信宫灯）、`tang.jpg`（步辇图）、`song.jpg`（清明上河图·郊野段，故宫博物院官网）、`modern.jpg`（开国大典油画）、`landscape.jpg`（千里江山图真迹横卷局部）。
- 全部为原型演示素材，来源与授权状态记录在 `assets/paintings/SOURCES.md`；上线前需确认授权或替换。
- 新增工具：`tools/fetch_images.py`（Bing 搜图+下载）、`fetch_all.py`+`fetch_plan.json`（批量）、`list_candidates.py`（候选清单 JSON）、`contact_sheet.py`（九宫格对比图，PIL 拼图目检）。
- 过程教训：cn.bing 图搜关键词易被"比亚迪汉/兔子/素材站"污染，且 Wikipedia/百度百科直连被拒（超时/403）；最终可用通道为 Bing + 百度图片 thumbURL（400px，够卡片缩略）+ 指定 URL 直下（故宫 dpm.org.cn / bkimg.cdn.bcebos.com 可达），每张图必须目检验收。

**发现页（pages/discover/，替换占位）**

- 数据驱动：`history.periods` 过滤出汉/唐/宋/近现代四张朝代卡（2×2，配画 aspectFill + 底部压暗渐变 + 宋体朝代名/年代 + 小浮签"大汉气象"等），点击弹 Modal 显示 period.desc/史料。
- 专题长卷：盛唐气象复用 `tang-bg.jpg` 构图（era-card 同首页视觉语言），百年中国复用 modern-card；两点分别跳时间轴 ancient/modern。
- 精选史事：最近 6 条事件列表（古代赭/近现代蓝灰年份色），点击进事件详情页。
- 底部一行占位说明"世纪·历史地图·更多专题整理中"；顶部搜索/菜单图标按现行规范保留（margin-right 180rpx 避让胶囊）。

**我的页（pages/profile/，替换占位）**

- 头卡：千里江山图圆形头像（同样使用本图，避免再加素材）+ "史页客"昵称 + 纪念语 + 朱砂"史"印。
- 统计卡：朝代/史事/人物/专题数据量，全部从 `history.js` 读取。
- 千古长卷横幅：landscape.jpg 全宽卡，点击弹《千里江山图》说明 Modal。
- 功能清单：我的收藏/浏览足迹（Toast 占位）、数据与史料说明、素材与授权说明（指向 SOURCES.md）、关于史页、清除缓存（确认后 wx.clearStorageSync）。
- 底部四栏 tabbar，"我的"高亮。

**校验**

- `wcc.exe` 真编译 `discover.wxml` / `profile.wxml`：exit 0。
- `python tools/validate_miniprogram.py`：OK: 6 pages（含新素材引用检查）。
- `node --check`：相关 JS 全部通过。
- 未真机验证；朝代卡在新素材下的文字可读性（浅色画+深色渐变）待开发者工具里确认。

---

## 2026-10-19 · 修复事件详情页 WXML 编译错误

**现象**：微信开发者工具报 `pages/event/event.wxml unexpected end`（错误指向文件末尾第 61 行空行，无有效线索）。

**定位过程**（`wcc.exe` 二分法）：

- 用开发者工具自带的 `D:\wxcode\...\wcc-exec\wcc.exe` 本地重现该错误，绕过 GUI 反复试错。
- 标签闭合检查、文件字节（BOM/换行/不可见字符）均正常。
- 逐块删除定位到"其时其人"区，逐行删除定位到**第 43 行**。
- 表达式枚举实验确认：`class="p-char"` 文本里写成了 `{{item.name']}}`，多了一个 `']`，wcc 遇到非法表达式在解析后期直接崩溃，报错只落在 EOF。

**修复**

- `pages/event/event.wxml` 第 43 行：`{{item.name']}}` → `{{item.name}}`。
- `tools/validate_miniprogram.py` 新增"插值表达式完整性"检查：`{{`/`}}` 必须成对、单条表达式内引号必须配对；同类错误今后在静态校验阶段直接报出。
- 用 `wcc.exe` 逐一编译全部 6 个页面 WXML，全部 `OK`（后续页面问题可直接复用此验证方式，路径见本条记录开头）。

**教训**

- wcc 对非法插值表达式的报错位置（EOF）具有欺骗性；排查 WXML 编译错误优先二分 + wcc 本地重现。
- `validate_miniprogram.py` 的标签闭合检查覆盖不了表达式内部语法，已补上。

---

## 2026-10-19 · 独立详情页（人物 / 事件）

**目标**：落实交接文档第 8 节优先级第 2 条：用独立详情页替换首页/时间轴的 `wx.showModal`。

**改动**

- 新增 `miniprogram/pages/person/`（人物详情页四件套）：
  - 宋体大字人名、生卒年、身份行、时代 chip（古代赭石 / 近现代蓝灰双色调）
  - 楷体引文块（带左侧朱砂线）
  - 正文段落卡（`person.details`）
  - "生平际会 · 相关史事"列表，点击跳事件详情页
  - 底部史料来源行；顶部返回按钮（文字"‹"，无返回图标资源，后续可补 PNG）
- 新增 `miniprogram/pages/event/`（事件详情页四件套）：
  - 大字年份 + 宋体标题；古代赭石 / 近现代蓝灰双色调（顶栏小印、chip、卡片顶部色条联动）
  - lead 摘要 + `event.details` 段落
  - "其时其人"卡片（由 `person.relatedEvents` 反查），点击跳人物详情页
  - "回时间轴再看一眼"按钮（`wx.redirectTo` 携带 `mode` 参数）
- `data/history.js` 扩充（均真实史实，附 source）：
  - 三位人物补 `details`（人物详情段落）与 `relatedEvents`
  - 澶渊之盟、辛亥革命补 `details`（4–5 段过程叙述）
- 页面跳转改造：
  - 首页"人物/事件"磁贴：ActionSheet 选择后 `navigateTo` 详情页（不再弹 Modal）
  - 首页"今日史事"hero 卡：跳事件详情页（依赖 `daily.eventId`）；朝代/专题仍为 Modal
  - 时间轴事件卡：改为跳事件详情页
  - 时间轴 `onLoad` 支持接收 `mode` 查询参数（供事件页返回时间轴定位）
- `app.json` 注册两个新页面。

**校验**

- `python tools/validate_miniprogram.py` → `OK: 6 pages, JSON/assets/WXML checks passed.`
- `node --check`：5 个 JS 全部通过。
- 仍未在微信开发者工具中实际编译、未真机验证。

**遗留 / 注意**

- 详情页返回用文字"‹"，视觉上偏细线风格；如需一致的线性图标，需在 `ui/reference/icons.html` 补一枚 back.png。
- 其余 10 个事件尚未补 `details`（当前列表页 Modal/卡片仍可用，详情页只显示 lead 段）。
- 首页"朝代"磁贴仍为 ActionSheet + Modal；可考虑后续做朝代详情页。

---

## 下一步（按优先级）

1. ~~做独立的人物详情（苏轼 / 鲁迅）与事件详情（澶渊之盟 / 辛亥革命），替换当前 Modal。~~ ✅ 2026-10-19 已完成（见上文当日记录）；剩余其他事件可按需补 `details`。
2. 在微信开发者工具中导入 `miniprogram/`，跑通首页、时间轴与新详情页；修胶囊/安全区/字体。
3. 做搜索页，支持人物/事件/朝代/专题与古今结果并列。
4. 扩充 `data/history.js` 真实内容，补日期匹配、史料审校、其余事件 `details` 和更多近现代条目。
5. 接入后端 API / CMS（自建，不用云开发）；在此之前保持本地数据种子可替换。
6. 做分享卡片与收藏。

---

## 资源再生成

### 宣纸背景

- 执行：`python tools/make_paper_bg.py`
- 输出：`ui/reference/assets/paper-bg.png`
- 说明：浅米底 + 噪点 + 竖排淡墨书法 + 细竖线；当前版本 opacity 很低，避免干扰文字。

### 参考图裁切插画

当前 `palace.png` / `pavilion.png` 是按用户要求从上传的参考图裁切，不再使用手绘 SVG：

- `palace.png`：参考图 hero 插画区域，含“史载”印章；背景 `#FCFAFB`
- `pavilion.png`：参考图“盛唐气象”楼阁区域；背景 `#F3EFE6`
- 近现代入口不再使用轮船图，改为 CSS 蓝灰竖条 `.modern-bar`
- 如果重新裁切，保持卡片底色与裁切图背景一致，否则会出现色块边界。
- 参考图裁切素材仅用于原型，上线前需确认授权或替换。

### 旧版 SVG（归档）

`palace-v2.svg`、`pavilion.svg` 是阶段 3 的手绘稿，当前首页不再使用；保留仅作历史参考。

### 图标

- 透明 PNG 图标由 `ui/reference/icons.html` 图标表渲染后裁切；图标为 1.4px 细线，48×48。
- 新增图标时沿用同一线宽、圆角端点、黑色 `#1F1D19`。

---

## 2026-10-22 · 第十八轮：清代补链（二）——红楼梦/太平天国/洋务/收复新疆（41 史事 / 23 人物）

**目标**：补上曹雪芹反查空洞，扩充清代与晚清史事，让人物页「相关史事」不再有空白。

**变化（`miniprogram/data/history.js`）**

- 新增 4 条史事（均插入在 `yuanmingyuan-1860` 之前，保持精选首条为圆明园）：
  - `hongloumeng-1754`《红楼梦》成书（古代 · 清，1754，甲戌本）
  - `taiping-1851` 太平天国运动（近现代 · 晚清）
  - `yangwu-1861` 洋务运动（近现代 · 晚清）
  - `xinjiang-1878` 收复新疆（近现代 · 晚清，含 1881 伊犁交涉 / 1884 建省）
- 新增 3 位人物（追加数组末尾，磁贴索引契约不变）：洪秀全（引文《原道醒世训》）、曾国藩（《曾国藩日记》）、左宗棠（《自题书斋联》）。
- 反查打通：曹雪芹 → 红楼梦成书；李鸿章 → 洋务运动 + 甲午；曾国藩 → 太平天国 + 洋务；左宗棠 → 收复新疆。
- 规模：**37 史事 / 20 人物 → 41 史事 / 23 人物**；时间轴古代 23 条（+1754）、近现代 18 条（+1851/1861/1878）。

**校验**

- `node tools/selftest.js` **PASS 698 / FAIL 0**（630 → 698）。新增断言：全员 `relatedEvents` 非空且指向真实史事（23/23 闭环）、曹雪芹/李鸿章/曾国藩/左宗棠反查命中。
- `node tools/build_data_json.js` 重建 `history.json`（80.7KB，builtAt=2026-10-22 09:55）；validate OK 8 pages；strip_bom 0；bundle 重建 + 20 张截图重截。
- 逐页核对截图：左宗棠人物页（引文/小印/正文）、太平天国事件页（近现代蓝灰条）、发现页、首页（60s 板块正常）。

**遗留**

- 朝代卡仍为 4 个（西汉/唐/北宋/近现代），清/明/辽金夏只在时间轴与列表中出现；扩展需先定配图方案。
- `assets/paintings/` 素材授权仍为原型用途。

---

## 2026-10-22 · 第十九轮：朝代卡扩展明代 / 清代（4 → 6 张）

**目标**：把已进时间轴的明、清两代提到「发现」页朝代一览，补上 2×2 变 2×3 的空位。

**数据（`miniprogram/data/history.js`）**

- `periods` 增 `ming`（明，1368–1644，题「大明」）与 `qing`（清，1644–1912，题「大清」），顺序按纪年插在北宋与近现代之间。
- 朝代详情页 `period.js`：新增 `PERIOD_ERAS = { qing: ['清','晚清'] }`，清代页合并收录 era「清」与「晚清」的史事（共 10 条，1681–1898）；明代页 6 条（1405–1644）。
- 发现页 `PERIOD_META` 与朝代详情页 `PERIOD_META` 各补 ming/qing 配图与纪年。

**配图（新增 2 张，未动旧素材）**

- `assets/paintings/ming.jpg`：《出警入跸图·出警图》局部（明，佚名，台北故宫博物院藏）。
- `assets/paintings/qing.jpg`：《乾隆南巡图》卷四·淮黄交流局部（清 徐扬等，大都会艺术博物馆藏）。
- 两张均为 Wikimedia Commons **CC0**，已按卡片 16:15 裁切、压到 560×525（72KB / 54KB）；来源与授权状态已登记 `assets/paintings/SOURCES.md`。
- 说明：原有四张图分别是汉/唐/宋/近现代，直接裁切会**错代**，故明、清改用公版明清绘画。

**UI**

- 发现页朝代卡从 2×2 变 2×3（布局本身是 flex-wrap，无需改结构；CSS 注释更正为「2 列」）。
- 首页「朝代」磁贴弹层自动由 4 项变 6 项；「我的」页统计朝代 4 → 6。

**校验**

- `node tools/selftest.js` **PASS 707 / FAIL 0**（698 → 707）：新增明代 6 条 / 清代合并 10 条断言、朝代弹层第 4 项 → 明、统计 6、六张卡配图存在。
- `build_data_json`（81.1KB，builtAt=2026-10-22 10:33）、validate OK、bundle 重建、20 张截图重截；另临时核对明/清朝代详情页渲染（已删临时图）。

**遗留**

- 辽 / 西夏 / 金 暂未做朝代卡（需再定三张配图；可继续用 Commons 公版画作）。
- 清卡与近现代卡在 1840–1912 段有意重叠（朝代视角 vs 近现代视角）。

---

## 2026-10-22 · 第二十轮：事件页「时代配画」头卡 + 人物缩略图

**用户反馈**：事件页头卡（年份/标题）和「其时其人」的纯色块太素，希望加背景图 / 图片展示。

**改动**

- 新增 `utils/eraImages.js`：`eraImage(era)` 供事件头卡按时代取画（西汉/唐/北宋/明/清/晚清/民国/新中国/近现代），辽/西夏/金等无专属绘画的时代回退 `palace.jpg`；`personThumb(era, index)` 取 `assets/thumbs/<时代>-1..4.jpg` 按行序轮换。
- 事件头卡：196rpx 全宽配画横幅，底部 `linear-gradient` 渐隐到暖白 `#FCFBF8`；标题/年份/时代 chip 仍落在暖白区，墨色对比不变。
- 「其时其人」：红底字块改为 96rpx 圆角配画缩略图 + 姓名 / 生卒 / 身份三行；缩略图 `saturate(0.75) brightness(1.04)`，与宣纸调性一致。
- 新增 `assets/thumbs/` 24 张（6 时代 × 4 个细部，160×160，JPEG q72，共 137KB），由 `assets/paintings/` 原画同源裁切，未引入新授权素材；`SOURCES.md` 已登记为派生裁切。
- harness 新增 `?s=scroll:<px>` 场景步骤（`#page-host` 临时 `overflow:auto`），可截图核对长页下半屏。
- `build_preview.js` 打包列表加入 `utils/eraImages.js`（漏加会报 `SRC[full] is not a function`）。

**校验**

- `node tools/selftest.js` **PASS 720 / FAIL 0**（707 → 720）：`eraImage` 西汉/晚清/民国/辽回退、`personThumb` 轮换与回退、24 张缩略图齐备、汉武事件头卡配汉画、澶渊头卡配宋画、辽事件回退宫阙、汉武事件四人缩略图 4 张各不相同。
- validate OK 8 pages；bundle 重建；截图核对事件页头卡、滚动到「其时其人」（4 张不同细部）与明/清朝代页。

**遗留**

- 缩略图是时代画细部，不是人物肖像；若要人物专属画像，需逐位找 PD 肖像（部分人物无可靠画像）。
- 清画本身偏淡，清时代缩略图对比偏弱；如用户觉得糊，可单独提 contrast。

---

## 2026-10-22 · 第二十一轮：人物页配画底纹 + 相关史事缩略图

**用户反馈**：人物页看着可以加背景图的地方加个背景图。

**改动**

- 人物页头卡：时代画作铺满卡片（46% 透明度、降饱和），上覆暖白渐变遮罩，人名/生卒/引文仍在墨色可读区；引文块底色提到 `rgba(252,251,248,0.72)`，避免压图后发灰。
- 「生平际会 · 相关史事」每行右侧加 80rpx 同源缩略图（按行序轮换），与事件页「其时其人」视觉语言一致。
- 修正时代映射：民国/近现代改用《千里江山图》作山河底色（与「我的」横幅同源），不再错配 1949《开国大典》；新中国仍用《开国大典》。同步新增 `assets/thumbs/republic-1..4.jpg`（千里江山图细部，共 28 张缩略图）。
- 影响面：辛亥革命/五四/长征/遵义等民国事件头卡也一并改为千里江山图，鲁迅/陈独秀人物缩略图随之为山河细部。

**校验**

- `node tools/selftest.js` **PASS 728 / FAIL 0**（720 → 728）：苏轼头卡宋画、相关史事四张缩略图按序轮换、鲁迅头卡山河底（不误配开国大典）、毛泽东头卡开国大典、民国 `eraImage`/`personThumb` 映射、28 张缩略图齐备。
- validate OK 8 pages；bundle 重建；20 张截图重截，另滚动核对苏轼「相关史事」四行缩略图与鲁迅/毛泽东头卡。

**遗留**

- 还是时代画/山河底纹，不是人物肖像；若后续要人物专属画像，可逐位替换为公有领域肖像。
- 民国事件统一用千里江山图，属于装饰性底色，不代表具体史事场景。

---

## 2026-10-22 · 第二十二轮：配图改「装裱画片」+ 我的页形象重做

**用户反馈**：事件页头卡与「其时其人」的图片展示换个方式；我的页图片展示换风格，头像改手绘历史形象，展示图片的位置都用图片。

**事件页**

- 头卡去掉全宽横幅，改为右侧 200rpx 装裱画片（4rpx 纸白边框 + 轻阴影），年份/标题/时代 chip 回到左侧主位；长标题自动两行，画片垂直居中。
- 「其时其人」缩略图改为 104rpx 画片式（白边 + 阴影 + 0.86 饱和），仍按行序轮换时代细部。

**我的页**

- 新增手绘史官头像 `assets/avatar-scholar.png`（216×216）：幞头 + 圆领袍 + 短须，纸色底；矢量稿 `tools/avatar-scholar.svg`，由 Chrome 光栅化，不依赖外部素材。
- 「千古长卷」由满幅淡彩改为装裱画片：画心 208rpx + 底部题签（标题 / 作者与馆藏），画心恢复较高饱和度。
- 收藏 / 足迹行把「人」「事」色块换成 72rpx 时代缩略图（白边 + 阴影），人物与史事都走 `personThumb(era, index)`。
- 头卡印章从 CSS 文字块改为 `assets/seal.png` 图片，符合「印章一律用图片」的约定。

**工具**

- harness 新增 `?fav=person:su-shi,event:xinhai-1911&foot=...` 预置收藏/足迹，便于截到有列表的「我的」页。

**校验**

- `node tools/selftest.js` **PASS 732 / FAIL 0**（728 → 732）：收藏/足迹条目均带存在配图、辛亥革命收藏用山河细部、手绘头像文件存在。
- validate OK 8 pages；bundle 重建；20 张截图重截，另核对长标题事件（中华人民共和国成立 / 《红楼梦》成书）、事件页滚动到「其时其人」、我的页带 2 收藏 + 3 足迹。

**遗留**

- 头像是通用史官形象，不是具体历史人物；如需「司马迁/苏轼」等专属形象，可再单独绘制替换。
- 我的页空态（无收藏/足迹）仍为纯文字提示。

---

## 2026-10-22 · 第二十三轮：全站阅读字号（小 / 标准 / 大 / 特大）

**用户需求**：新增文本字号设置；随后明确「整体字体需要是阅读字体大小」——不只正文/引文，页面所有文字都要跟着缩放。

**实现**

- 新增 `utils/font.js`：四档 `OPTIONS`（小 s / 标准 m / 大 l / 特大 xl）、`fontKey()`、`apply(page)`；设置存 `utils/store.js` 的 `shige_font_key`，非法值回落 `m`。
- `app.wxss` 定义 `.fs-s/.fs-m/.fs-l/.fs-xl { --fs: 0.9/1/1.14/1.28 }`；8 个页面根节点统一 `class="page fs-{{fontClass}}"`，`onLoad/onShow` 调 `font.apply(this)`，tab 页返回/详情页回退都会重读设置。
- 页面 WXSS 的 127 处 `font-size` 与 7 处定值 `line-height` 全部改为 `calc(Nrpx * var(--fs, 1))`，标题、正文、列表、按钮、统计数字随设置整体缩放；图标/箭头/引号/印章等符号按选择器排除，保持固定尺寸。
- 「我的」页统计卡下新增「阅读设置」卡：小/标准/大/特大分段控件 + 示例句，点选落库并 Toast 反馈；说明文案为「全站文字」。

**布局修正（特大档核对）**

- 朝代页 / 人物页相关史事的纪年列原为固定 130rpx，特大档「公元前141年」会折成两行；改为 `flex: 0 0 auto + white-space: nowrap`，让正文列自适应。

**校验**

- `node tools/selftest.js` **PASS 762 / FAIL 0**（732 → 762）：默认标准、四档选项、非法值回落、8 页根节点类名、切到特大后各页 `fontClass` 同步、我的页点选落库 + Toast、重进页面保持设置、复位。
- validate OK 8 pages；bundle 重建（`utils/font.js` 已加入打包列表）；20 张截图重截；另用 `?font=xl` 核对首页/时间轴/发现/我的/人物/事件/朝代/搜索八页特大档，无溢出。

**遗留**

- `calc()` + CSS 变量在微信 WebView 的兼容性尚未真机验证；若基础库过旧需回退为四套静态类。
- 底部自定义 tab bar 不在页面根节点内，tab 文案不随字号缩放（保留固定导航尺寸）。

---

## 下次开发检查清单

- [ ] 先读 `AGENTS.md` 和本日志
- [ ] 打开 `ui/reference/home-v3.html` 看当前视觉基准
- [ ] 确认没有误用 `ui/neo/` 旧风格
- [ ] 改完网页后同步改小程序 WXML/WXSS
- [ ] 跑 JS/JSON/WXML/资源引用静态检查
- [ ] 在微信开发者工具里检查一次
- [ ] 在本文件追加一条记录

---

## 2026-10-22 · 第二十四轮：古风返回胶囊、收藏/足迹折叠与独立页、清空

**用户需求**：左上角返回键改成上传图那条「长胶囊 + 长左箭头 + 楷体返回」；收藏/足迹只显示前三条，「查看全部」进独立分类页；独立页加「清空」。

**返回胶囊**

- 用 CSS 复刻上传图：`240×56rpx`（约 4.29:1，保持比例、不拉伸），左侧 58rpx 长箭头（杆 + 45° 箭头），右侧楷体「返回」，墨褐 `#6B5A33` + 赭金 `#B98556`，边框/浅纸底/轻阴影。
- person / event / period / search / footprints / favorites 六页统一；删除未采用的 `back-medallion.png/svg` 与临时预览。
- 顶栏标题由 50% 微调到 `left: 54%`，避免与加宽后的胶囊贴住；特大字号下仍有间距（已用 `?font=xl` 截图核对）。

**折叠与独立页**

- 「我的」页收藏/足迹各只渲染前 3 条；超过 3 条时在卡片底部显示「查看全部收藏 / 查看全部足迹」+ 总数，跳独立页。
- 新增 `pages/favorites/`、`pages/footprints/`：按「人物 / 史事」分组、显示组内条数；足迹保留「10月22日 16:41」时间；点击进对应详情。
- 独立页「清空」：原生确认弹框（确认型弹框允许）→ `store.clearFavorites()` / `clearFootprints()` → 即时刷新 + Toast；取消不动数据。
- 新增 `utils/entries.js` 统一解析收藏/足迹条目、时间格式、分组与展平；「我的」页与两个独立页共用，避免三处重复映射。
- 为解决预览 harness 不支持嵌套 `wx:for-item`，独立页把分组展平为 `rows`（header/item）单层渲染；真机与预览行为一致。

**校验**

- `node tools/selftest.js` **PASS 797 / FAIL 0**（732 → 797）：折叠阈值、独立页分组/条数、点击跳转、清空确认/取消、存储清空、六页返回胶囊、10 页字号同步等。
- `python tools/validate_miniprogram.py`：OK，10 pages。
- harness 修正：所有页面初始与 `navigateTo` 后都补调 `onShow`，独立页数据不再为空；`?fav/?foot/?font` 预置仍可用。
- bundle 重建；20 张标准截图 + 收藏/足迹/清空弹层/XL 顶栏核对，胶囊比例与标题间距正常。

**遗留**

- 返回胶囊与标题在极窄屏（<320px）仍需真机看一眼；当前按 390px 基准。
- 人物/事件/朝代三页右上角仍是「姓氏小印」文字块（现代为蓝灰），与收藏/足迹/搜索页的 `seal.png` 不完全统一；是否统一待确认。
- 历代人物/事件大扩尚未开始（下一步）。

---

## 2026-10-22 · 第二十五轮：历代内容扩展（24 朝代 / 93 史事 / 48 人物）

**用户需求**：继续补全历代人物与史事，「全部都加进去」。

**实现**

- 新增 `miniprogram/data/history-extra.js`：补夏、商、西周、春秋、战国、秦、东汉、三国、西晋、东晋、南北朝、隋、五代十国、南宋、辽、西夏、金、元 18 个朝代；新增 52 条史事、25 位人物（孔子、老子、商鞅、秦始皇、司马迁、张衡、蔡伦、曹操、诸葛亮、王羲之、陶渊明、祖冲之、隋文帝、武则天、玄奘、李白、岳飞、朱熹、成吉思汗、忽必烈、朱元璋、朱棣、李时珍、徐光启、宋应星等）。
- `history.js` 合并扩展数据：periods 按起始年排序，persons 按时代排序；`events.unshift` 保持发现页精选仍为近现代。最终 **24 朝代 / 93 史事（75 古代 + 18 近现代）/ 48 人物 / 2 专题**。
- `period.js` 补齐 24 个朝代 PERIOD_META（配图/纪年/小印）；时代脉络改为按年份统一输出「公元前202–前91年」「公元626–875年」，不再混用 yearText。
- `eraImages.js` 增加东汉、东晋、南北朝、南宋的配图与缩略图映射；无专属绘画的朝代继续回退 `palace.jpg`。
- 首页「朝代/人物」弹层现在可浏览全部 24 朝代、48 人物；搜索热词改为孔子/秦始皇/赤壁之战/岳飞/张居正/辛亥革命。发现页仍保留 6 张精选朝代卡。
- 修复首页弹层：`sheetUp` 去掉 opacity 动画，避免弹层半透明；「历史上的今天」footer 改用 `tihMore` 布尔量，避免预览 harness 把 `>` 解析成文本。截图 harness 在 `?shot=1` 时禁用动画，保证截到最终态。

**校验**

- `node tools/selftest.js` **PASS 1271 / FAIL 0**：数据计数、id 唯一、人物 relatedEvents、时间轴 75 条排序、秦/南宋/明/清/唐朝代页、搜索热词、统计 24/93/48/2。
- `python tools/validate_miniprogram.py` OK（10 pages）；`node tools/build_data_json.js` 重建 `history.json` 144.4KB（24/93/48）；`node tools/build_preview.js` 完成。
- 20 张标准截图重截；另核对孔子/秦始皇/岳飞详情、秦/南宋/夏朝代页、首页 24 朝代与 48 人物弹层、XL 字号。

**遗留**

- 新增内容仍需逐条历史审校；部分人物配图回退 `palace.jpg`，后续可补专属绘画。
- 发现页仅展示 6 个精选朝代，其余经首页弹层/搜索进入；若希望发现页展示全部 24 个，需要再设计分组长卷。
- 西晋补「八王之乱」「永嘉之乱」两条，避免朝代页空白。

---

## 2026-10-23 · 第二十六轮：返回胶囊等比修正 + 补全八代人物（24 / 100 / 72 / 2）

**用户需求**：返回按钮在截图中仍显得变形，要求等比例展示；同时按开发计划继续补全历代人物。

**返回胶囊修正**

- 复现后确认：小程序 WXML 已用 `aspectFit`，但预览 harness 把 `<image>` 当普通 `<img>`，没有实现 `mode`，截图时按容器 `56×24rpx` 强行拉伸，造成“预览变形”的误判；真机与预览表现不一致。
- 六页（person/event/period/search/favorites/footprints）统一改为 `mode="widthFix"`，箭头 CSS 改为 `width:56rpx; height:auto; top:50%; transform:translateY(-50%)`，由图片原始 `128×56` 比例决定高度，彻底消除纵向拉伸。
- 「返回」文字不再铺满整个胶囊居中，改为右侧独立区域 `left:76rpx; right:18rpx`，避免设备缺楷体、回退到宋体后字宽变大压住箭头；字号/颜色保持原样。
- 预览 harness 新增 `mode` 支持：`aspectFit→object-fit:contain`、`aspectFill→cover`、`widthFix→height:auto`、`heightFix→width:auto`；以后所有图片截图都与小程序一致。
- 另截图核对事件页、人物页、四字标题事件页，箭头头尾完整、比例与文字间距正常。

**内容扩展**

- 新增 7 条史事：妇好领兵征伐（约前1200）、秦拔郢都屈原投江（前278）、西晋灭吴（280）、《三国志》成书（290）、宋灭南唐（975）、庆历新政（1043）、开馆编纂《四库全书》（1773）。
- 新增 24 位人物：大禹、商汤、妇好、周武王、周公旦、屈原、光武帝、班超、司马炎、陈寿、孝文帝、隋炀帝、朱温、李煜、耶律阿保机、萧绰、李元昊、完颜阿骨打、范仲淹、郭守敬、张居正、康熙、乾隆、孙中山。
- 夏、商、西周、西晋、五代十国、辽、西夏、金 8 个此前无人物条目的时代全部补齐；所有新人物 `relatedEvents` 均指向真实史事。
- 数据规模：**24 朝代 / 100 史事（82 古代 + 18 近现代）/ 72 人物 / 2 专题**；`history.json` 重建为 169.1KB。

**校验**

- `node tools/selftest.js` **PASS 1492 / FAIL 0**：计数、id 唯一、全员 relatedEvents 闭环、八代人物覆盖、北宋新增庆历新政、清新增四库全书、澶渊之盟反查萧绰、六页返回箭头 widthFix/height:auto 断言。
- `python tools/validate_miniprogram.py` OK（10 pages）；`node tools/build_data_json.js`；`node tools/build_preview.js`。
- 20 张标准截图全部重截；另抽查大禹、妇好、李煜、完颜阿骨打人物页与四库全书事件页。

**遗留**

- 返回胶囊在极窄屏（<320px）与真机缺楷体环境仍需开发者工具/真机再看一眼；当前以 390px 为基准。
- 近现代人物仍只有鲁迅，下一步优先补孙中山之外的思想家、文学家、科学家与改革开放人物。
- 内容仍为单人轻量版：距开发大纲约 120 人物 / 400 史事 / 12 专题还有距离，继续按批次扩充并做史料审校。

---

## 2026-10-23 · 第二十七轮：APK 资料库接入（28,248 条）

**用户需求**：分析用户提供的 `org.raphets.history` APK，把其中的历史、文献数据导入现有「史页」小程序，并继续确认返回按钮等比展示。

**数据导入**

- 原始 APK 解包与解密只在本地 `import/apk-assets/` 进行，`import/` 已加入 `.gitignore`，不进入仓库；不修改 APK 原文件。
- 新增 `tools/import_apk_data.py`，从 SQLCipher 库读取 `history_card_v2`、`history_event_v17`、`figure_list_v4`、`emperor_v7`、`war_v4`、`dynasty_event_v2`、`quotation_v3`；另读取明文 SQLite `poem2.db`、`wenyanwen.db`、`official_data.db`。
- 资料统一为 `id/title/meta/summary/text/facts/source/era` 结构；辞条额外带 `type`，名句额外带 `translation`。
- 已导入 **28,248 条**：
  - 典籍辞条 13,285（9 类：职官辞典、典故小词典、历史文化常识、成语故事、历代诗词名句鉴赏、历史典故、历史年表、诸子百家名句赏析、二十五史名句赏析）
  - 历代人物 4,869
  - 历史事件 705
  - 历代帝王 373
  - 历代战争 466
  - 三国纪事 29
  - 名句赏析 677
  - 文言辞条 3,889（`wenyanwen.db`）
  - 诗文名句 3,955（`poem2.db` 的 `quotes`，已与名句赏析去重）
- `official_data.db` 的 3,721 条与「职官辞典」重复 3,717 条，未单独导入；`poem2.db` 的 10,817 篇诗文全文因单类体积与列表承载限制暂未导入，后续如需全文，应做分卷或后端分页。
- 生成文件：`miniprogram/data/apk/catalog.json`、`cards/*.json`、`figures/events/emperors/wars/dynasty-events/quotes/wenyanwen/poem-quotes.json`，以及 `miniprogram/data/archive-meta.js`；JSON 合计约 23.0MB，最大单文件 `cards/6.json` 约 3.63MB。
- 资料 ID 全量校验唯一；修复帝王表重复 `figure_id` 导致的 ID 冲突，帝王 ID 改为 `hem-{序号}-{figure_id}`。

**小程序接入**

- 新增三页：`pages/archive/`（资料库首页）、`pages/archive-list/`（分类/搜索/加载更多）、`pages/archive-detail/`（正文分段、资料卡、译文、分享）。
- 发现页新增「史页资料库」入口与总量、辞条数展示，入口跳 `/pages/archive/archive`。
- 数据走远端按需加载：`utils/apkData.js` 以 jsDelivr 为基址，内存缓存 + 7 天本地缓存 + 并发请求合并；单类 UTF-8 超过 1.5MB 只保留内存缓存，避免挤占小程序 10MB 本地存储。
- `miniprogram/project.config.json` 增加 `data/apk` 的 `packOptions.ignore`，资料 JSON 不进入主包；主包仍保持 2MB 以内。
- 资料库详情页不引用 APK 内百度/搜史外部图片，避免小程序域名白名单问题；正文按 `\n` 分段，`###` 行渲染为小标题。
- 资料库条目暂未接入收藏/足迹，避免改动现有 `utils/entries.js` 的解析逻辑。

**返回按钮**

- 返回胶囊保持 `240×56rpx`；箭头仍用 `assets/back-arrow.png`（原始 128×56）+ `mode="widthFix"` + `height:auto`，文字在右侧独立区域。
- 预览 harness 已支持 `mode` 与 `wx:elif`，并修复资料库条件渲染；21–25 号截图核对箭头头尾完整、箭头/文字间距正常。
- 本轮未在微信开发者工具/真机实际编译，胶囊避让、底部安全区仍需真机确认。

**校验**

- `node tools/selftest.js`：**PASS 1544 / FAIL 0**；新增资料库入口、分类/人物/名句/文言/诗文列表、详情分段、分享参数、返回胶囊断言，页面总数 13。
- `python tools/validate_miniprogram.py`：`OK: 13 pages, JSON/assets/WXML checks passed.`
- `node tools/build_preview.js`：13 页打包成功；`node tools/preview_shots.js`：25 张截图全部成功，新增 `21-archive`、`22-archive-list`、`23-archive-detail`、`24-archive-wenyan`、`25-archive-poemquote`。
- `miniprogram/data/history.json` 未改数据，仅按流程重建后还原，避免无关 `builtAt` diff。

**遗留 / 下一步**

- 真机核对资料库首次加载耗时、缓存占用、返回胶囊、底部安全区。
- 资料库数据仍需逐条史实/授权审校；`poem2.db` 诗文全文、`official_data.db` 去重后增量可按需追加。
- 是否把资料库条目接入收藏/足迹，需先扩展 `entries.js` 与「我的」页分组。

---

## 2026-10-23 · 第二十八轮：补齐 APK 诗文全文与职官增量（39,067 条）

**用户需求**：把上一轮暂未纳入的 APK 数据也加入小程序，沿用现有资料库/远端按需加载架构，不破坏现有种子数据与阅读功能。

**数据导入**

- `poem2.db` 的 `works` 全部 10,817 篇诗文全文纳入：
  - 诗 2,938、词 4,523、文 2,991、曲 338、赋 27。
  - 每篇正文统一整理为 `### 题解 / ### 原文 / ### 注释 / ### 译文 / ### 赏析 / ### 名家点评 / ### 前言` 分段，空段自动省略；列表摘要取题解或原文前 96 字。
  - 按体裁拆分索引与分卷：`data/apk/poems/<shi|ci|wen|qu|fu>/index.json` 只存列表字段，`00.json`… 为详情分卷。诗/词/曲/赋每册 300 篇，文每册 100 篇，共 59 册详情分卷。
  - 最大分卷为 `poems/wen/` 约 3.06MB；最大索引为 `poems/ci/index.json` 约 1.77MB；全库最大 JSON 仍是 `cards/6.json` 约 3.63MB。
- `official_data.db` 去重后仅 2 条未收录，补入职官辞典；职官辞典由 3,718 增至 3,720，辞条总数 13,287。
- 当前资料总量 **39,067 条**：辞条 13,287 / 人物 4,869 / 事件 705 / 帝王 373 / 战争 466 / 三国纪事 29 / 名句 677 / 文言辞条 3,889 / 诗文名句 3,955 / 诗文全文 10,817。
- `catalog.json` 与 `archive-meta.js` 的 sections 增至 13 个；JSON 合计 83,512,583 bytes（约 83.5MB）。`history.json` 未改，现有 24 朝代 / 100 史事 / 72 人物 / 2 专题保持不变。

**小程序接入**

- `utils/apkData.js` 新增 `poems-<genre>` 路径映射：列表加载 `poems/<genre>/index.json`，详情按 `type=shard` 加载 `poems/<genre>/<shard>.json`，沿用内存缓存、7 天本地缓存与并发合并。
- `archive-list` 列表条目透传 `data-shard`；诗文条目点击时把 `shard` 作为详情 `type`，其余资料仍用原分类 `type`。诗文列表搜索提示改为“搜索篇名 / 作者 / 朝代”，搜索范围是索引字段，不加载全文分卷。
- `archive-detail` 对 `poems-*` 关闭摘要重复展示，正文直接按 `###` 分段渲染；分享参数保留 `type=shard`，可回到同册详情。
- 资料库首页自动多出 5 个诗文入口（诗/词/文/曲/赋），仍由 `archive-meta.js` 驱动，无需新增页面。

**返回按钮**

- 返回胶囊未改：`240×56rpx` + `assets/back-arrow.png` + `mode="widthFix"` + `height:auto`；26/27 号截图核对箭头比例正常，真机仍待确认。

**校验**

- `node tools/selftest.js`：**PASS 1553 / FAIL 0**；新增诗文列表总数/搜索提示/分卷字段、详情原文分段、非重复摘要断言。
- `python tools/validate_miniprogram.py`：`OK: 13 pages, JSON/assets/WXML checks passed.`
- `node tools/build_preview.js` 成功；`node tools/preview_shots.js` **27 张截图全部成功**，新增 `26-archive-poems`、`27-archive-poem-detail`。
- 数据完整性额外校验：5 个体裁索引中的 `shard` 均有对应分卷文件（0 缺失），体裁内 ID 无重复；诗文详情 `hpw-10020`《问刘十九》可正常打开。
- 截图核对：资料库首页显示 39,067 条与 9 类辞条；诗文列表 2,938 条、60 条首屏、朝代/作者/体裁元信息完整；详情页题解、原文、注释、译文、赏析分段正常。

**遗留 / 下一步**

- 真机核对诗文索引（1–1.8MB）与单册详情（最大约 3.06MB）的首次加载耗时、缓存占用、返回胶囊与底部安全区。
- 诗文列表只做索引字段搜索，暂不支持全文检索；如需要，另建轻量全文索引或后端搜索。
- 资料库仍未接入收藏/足迹；接入前需扩展 `utils/entries.js` 与「我的」页分组。
- 数据仍需逐条史实/授权审校。

---

## 2026-10-23 · 第二十九轮：资料库首页 UI 修复

**用户反馈**：`pages/archive/archive` 在真机/开发者工具中，9 个辞条分类变成单列窄卡，右侧大量留白；顶栏小印与微信原生胶囊重叠。

**调整**

- 辞条分类改为稳定的两列布局：去掉对 `flex gap` 的依赖，卡片使用 `width: 48.5%` + `box-sizing: border-box` + `justify-content: space-between`，避免旧基础库下 `calc(50% - 7rpx)` 与 padding 叠加导致换行。
- 分类卡补充 `:active` 状态与底部间距，9 类在移动端恢复为 5 行两列。
- 资料库顶栏移除右侧小印，避免与微信原生胶囊重叠；标题仅保留「返回 + 史页 · 资料库」。
- 第二段标题由「人物 · 事件 · 文献」改为「人物 · 事件 · 文献 · 诗文」，与现有 13 个入口一致。
- 重建预览 bundle 并重截 `21-archive.png`；另用滚动截图核对第二段 13 行入口布局。

**校验**

- `node tools/selftest.js`：**PASS 1553 / FAIL 0**。
- `python tools/validate_miniprogram.py`：`OK: 13 pages, JSON/assets/WXML checks passed.`
- `node tools/build_preview.js` / `node tools/preview_shots.js`：27 张截图成功；`21-archive.png` 已更新为两列布局。
- 仍需在微信开发者工具/真机确认原生胶囊位置、底部安全区与分类卡在窄屏（320px）下的文字换行。

---

## 2026-10-23 · 第三十轮：资料库分类折叠 + 全站顶栏避让

**用户需求**：继续优化 UI/交互，不要一进页面就铺开大量分类/条目；按分类组织；逐页检查并自测。

**资料库首页**

- 首屏从「9 个辞条卡 + 13 行入口」改为 **4 个默认收起的分类组**：
  - 典籍辞条：9 类，13,287 条
  - 人物与事件：5 类，6,442 条
  - 诗文：6 类，14,772 条
  - 文献：2 类，4,566 条
- 四组合计 39,067 条；每组显示序号、条目数、条数与一句说明，点击组头展开/收起，一次只展开一组。
- 展开后使用单列入口行（名称 / 示例或说明 / 条数 / 箭头），避免再次出现密集双列；保留 `:active` 按下态与箭头旋转动效。
- `archive.js` 新增 `GROUP_DEFS`、`GROUP_KEYS`、`buildRows`、`onToggle`、`onEntry`；保留 `categories`、`sections`、`onCategory`、`onSection` 兼容旧调用和自测。
- `archive.wxml` 用扁平 `rows` 渲染组头和条目，规避嵌套 `wx:for-item` 在旧基础库/预览 harness 中的差异。

**顶栏统一**

- 详情/列表页标题不再带「史页 · 」前缀，改为短页面名：人物 / 事件 / 朝代 / 搜索 / 收藏 / 足迹 / 资料库。
- 小印统一 `position: absolute; right: 200rpx`，位于标题右侧、微信原生胶囊左侧；`archive` 首页继续不显示小印。
- `app.wxss` 增加 `@media (max-width: 360px)`：隐藏 `.page .top-seal`，并把 `.page .top-title` 略移到 `left: 56%`，让窄屏优先保证标题与返回胶囊。
- 复核 `09-search`、`12-person-sushi`、`14-event-chanyuan`、`16-period-han`、`21-archive`、`22-archive-list`、`23-archive-detail`、`28-archive-cards-open`：标题不再被小印压字，展开态列表与底部栏正常。

**校验**

- `node tools/selftest.js`：**PASS 1561 / FAIL 0**；新增「首屏 4 组」「展开 9 类」「再次收起」「诗文组入口」「折叠项进列表」断言。
- `python tools/validate_miniprogram.py`：`OK: 13 pages, JSON/assets/WXML checks passed.`
- `node tools/build_preview.js` 成功；`node tools/preview_shots.js` **28 张截图全部成功**，新增 `28-archive-cards-open`。
- 仍需真机确认：折叠展开后的滚动位置、资料库首次加载耗时、微信原生胶囊实际位置、320px 窄屏布局与底部安全区。

---

## 2026-10-23 · 第三十一轮：人物 / 事件 / 文献 / 诗文 单独成组

**用户反馈**：资料库首页应按「人物 · 事件 · 文献 · 诗文」分别展示，不再把人物和事件合成一组。

**调整**

- 资料库首页分类组由 4 组调整为 5 组，保留典籍辞条，并把人物、事件拆开：
  - 典籍辞条：9 类，13,287 条
  - 人物：2 类（历代人物 4,869 / 历代帝王 373），5,242 条
  - 事件：3 类（历史事件 705 / 历代战争 466 / 三国纪事 29），1,200 条
  - 文献：2 类（名句赏析 677 / 文言辞条 3,889），4,566 条
  - 诗文：6 类（诗文名句 3,955 / 诗 2,938 / 词 4,523 / 文 2,991 / 曲 338 / 赋 27），14,772 条
- 五组合计仍为 39,067 条，数据未增删；首页首屏只显示 5 个组头，默认全部收起。
- 首屏统计改为 `13,287 / 5,242 / 1,200`（典籍辞条 / 人物 / 事件），与分组数量一致，标签由「历代人物 / 历史事件」改为「人物 / 事件」。
- `GROUP_DEFS` / `GROUP_KEYS` 拆分人物与事件；折叠、展开、单组互斥和进入列表逻辑不变。

**校验**

- `node tools/selftest.js`：**PASS 1576 / FAIL 0**；新增五组名称/数量、人物组首条、事件组包含历代战争、首屏统计与分组一致等断言。
- `python tools/validate_miniprogram.py`：`OK: 13 pages, JSON/assets/WXML checks passed.`
- `node tools/build_preview.js` 成功；`node tools/preview_shots.js` **28 张截图全部成功**；`21-archive.png` 已更新为五组首屏，`28-archive-cards-open.png` 仍正常。
- 仍需真机确认五组首屏高度、展开后的滚动位置和原生胶囊位置。

---

## 2026-10-23 · 第三十二轮：资料库分类题图

**用户反馈**：继续优化，有图的位置需要补图。

**调整**

- 新增 `miniprogram/utils/archiveImages.js`，统一管理资料库分类题图，复用现有本地绘画/缩略图，不引入外部图片。
- 资料库首页 5 个分类组各加 84rpx 方形题图：
  - 典籍辞条：`scroll-accent.png`（卷轴山水）
  - 人物：`thumbs/tang-1.jpg`
  - 事件：`thumbs/ming-2.jpg`
  - 文献：`thumbs/song-2.jpg`
  - 诗文：`thumbs/republic-1.jpg`（青绿山水）
- 资料库列表页增加 168rpx 分类题图横幅，标题与条数压在图上；左右渐变遮罩和文字阴影保证白字可读。
- 资料详情页头卡顶部增加 160rpx 分类题图；标题、分类、资料卡仍保持原结构。
- 列表/详情按 `kind` 与 `type` 取栏目题图：人物/帝王用唐画，事件/战争用明画，名句/文言用宋画，诗文用青绿山水，典籍辞条按 9 个分类分别取图，未知栏目回退 `palace.jpg`。
- 不逐条配图：APK 资料没有图片字段，避免把同一张时代画错配给具体人物或事件；题图只承担分类识别与版面节奏。
- `tools/build_preview.js` 补入 `utils/archiveImages.js`，修复预览 harness 因新模块未打包导致的 `SRC[full]` 报错。

**校验**

- `node tools/selftest.js`：**PASS 1582 / FAIL 0**；新增分组题图、列表题图/条数、详情题图断言。
- `python tools/validate_miniprogram.py`：`OK: 13 pages, JSON/assets/WXML checks passed.`
- `node tools/build_preview.js` 成功；`node tools/preview_shots.js` **28 张截图全部成功**。
- 已核对 `21-archive.png`（五组题图）、`22-archive-list.png`（分类横幅 + 列表）、`23-archive-detail.png`（详情题图）、`24–27` 诗文/文言题图、`28-archive-cards-open.png`（展开态）。
- 仍需真机确认：题图在 320px 窄屏的裁切、长分类名的省略、图片加载抖动与顶部胶囊位置。

---

## 2026-10-23 · 第三十三轮：资料详情阅读版式

**用户反馈**：`pages/archive-detail/archive-detail` 页面 UI 需要优化展示。

**调整**

- 正文不再整块铺开：解析 `【原文】/【注释】/【译文】/【赏析】` 与 `### 题解` 等内嵌小标题，按段渲染；小标题用宋体朱砂 + 细渐变线，`原文` 用宋体大行距，`注释/译文` 降一级字号和对比。
- 没有小标题的条目继续按原段落兜底；`item.translation` 与正文里的 `译文` 段去重，避免重复展示。
- 资料卡从整行文字改为 2 列键值网格，显示条目数；字段名与值分层，无字段名的长内容自动整行。
- 头卡分类标签改为药丸样式，meta 加虚线分隔，题图底部渐隐到暖白卡片；来源行改为浅米底注。
- WXML 嵌套循环统一使用默认 `item`，避开预览 harness 对 `wx:for-item` 的兼容差异；无 `source` 时不显示空来源行。
- 数据与题图仍走 `utils/apkData.js` / `utils/archiveImages.js`，不逐条配图。

**校验**

- `node tools/selftest.js`：**PASS 1589 / FAIL 0**；新增名句正文分段、原文小标题、结构化开关、诗文名句资料卡键值、诗文原文段断言。
- `python tools/validate_miniprogram.py`：`OK: 13 pages, JSON/assets/WXML checks passed.`
- `node tools/build_preview.js` 成功；`node tools/preview_shots.js` **28 张截图全部成功**。
- 已核对 `23-archive-detail.png`（四段式正文 + 来源底注）、`25-archive-poemquote.png`（2×2 资料卡）、`27-archive-poem-detail.png`（题解 / 原文 / 注释分段）。
- 仍需真机确认：长文滚动、320px 窄屏资料卡两列换行、字号切换后的段间距。
- 本次只改详情展示层；资料库列表/详情仍按整类 JSON 加载，首屏慢的索引 + 分卷迁移未包含在本轮。

---

## 2026-10-23 · 第三十四轮：轻量列表索引 + 详情分卷

**用户反馈**：做“轻量列表索引 + 详情分卷”，直接解决首屏等待。

**调整**

- 全部资料栏目统一改为「列表索引 + 详情分卷」，不再保留 `cards/<type>.json`、`figures.json`、`wenyanwen.json` 等整类大文件。
  - 索引：`cards/<type>/index.json`、`figures/index.json`、`events/index.json`、`wars/index.json`、`emperors/index.json`、`dynasty/index.json`、`quotes/index.json`、`wenyan/index.json`、`poemquotes/index.json`、`poems/<shi|ci|wen|qu|fu>/index.json`。
  - 分卷：同目录 `00.json`、`01.json`…；非诗文 ≤180 条 / ≤320KB，诗文 ≤120 条 / ≤320KB，按条目数与 UTF-8 字节数双重封顶。
- 索引改为固定列数组 `[id, title, meta, summary, shard]`，摘要压到 44 字，并优先取第一个正文段，去掉 `【原文】【注释】` 等标签，列表预览不再被标签占满。
- `utils/apkData.js` 新增 `loadIndex` / `loadShard`；`load` 只加载索引，`find` 可直接按 `shard` 取单卷。旧分享链接没有 `shard` 时，先查索引定位、再加载对应分卷，保证兼容。
- 列表页只请求 `index.json`；点条目把 `shard` 带进详情页。详情页按 `shard` 只拉一册，分享路径也带 `shard`。
- 缓存改为「单文件 ≤1.5MB + 资料库总预算 5MB」：超预算先淘汰旧分卷，索引优先保留；索引与最近详情分卷仍缓存 7 天。缓存前缀升级为 `shige_apk_v2_`，首次启动清理旧版整类 JSON 缓存，避免旧分卷映射残留。
- 列表搜索改为只覆盖索引字段（标题 / 分类 / 摘要；诗词为篇名 / 作者 / 朝代 / 摘要），不下载正文；全文检索需要另建索引或后端搜索。
- `tools/import_apk_data.py` 重写生成逻辑：清空旧输出后统一生成索引/分卷，并重新切分诗文分卷；39,067 条数据量不变。
- `tools/selftest.js` 增补列表只拉索引、详情只拉分卷、旧整类 JSON 已移除、索引/分卷写入缓存等断言。

**体积变化（单项 UTF-8）**

- `cards/6`：3.46MB → 索引 500KB + 15 卷（单卷最大 322KB）。
- `cards/5`：2.34MB → 索引 607KB + 21 卷（单卷最大 125KB）。
- `figures`：1.47MB → 索引 482KB + 28 卷（单卷最大 60KB）。
- `wenyan`：2.87MB → 索引 565KB + 22 卷（单卷最大 163KB）。
- `poems/ci`：索引 1.77MB → 901KB + 51 卷（单卷最大 321KB）。
- 全部索引合计约 6.0MB，最大单卷 322KB；首屏不再拉整类正文。

**校验**

- `node tools/selftest.js`：**PASS 1600 / FAIL 0**。
- `python tools/validate_miniprogram.py`：`OK: 13 pages, JSON/assets/WXML checks passed.`
- `node tools/build_preview.js` 成功；`node tools/preview_shots.js` **28 张截图全部成功**。
- 已核对 `22-archive-list.png`（摘要干净、分页正常）、`23-archive-detail.png`、`24-archive-wenyan.png`、`25-archive-poemquote.png`、`26-archive-poems.png`、`27-archive-poem-detail.png`。
- 仍需真机确认：jsDelivr 冷启动/缓存命中下的索引首屏耗时、分卷切换、5MB 缓存预算与返回栈表现。

---

## 2026-10-23 · 第三十五轮：返回按钮改为窄纸捻胶囊 + CSS 笔锋

**用户反馈**：左上角返回按钮看起来变形，而且太宽；按现有纸感/墨色风格重新设计，并要求更窄。

**调整**

- 九个详情/列表页（person/event/period/search/favorites/footprints/archive/archive-list/archive-detail）统一重做返回按钮，保留 `bindtap="goBack"` 与原有返回栈行为。
- 不再使用 `assets/back-arrow.png` + `mode="widthFix"`：位图在容器/预览中容易被拉长，是“变形”的根源。箭头改为纯 CSS：
  - `back-icon` + `back-chevron`（12×12rpx，左上/下边框旋转 45°）+ `back-shaft`（22×2rpx 渐变横线）。
  - 中间 1rpx 赭金细分隔线；右侧楷体「返回」。
- 胶囊从 240×56rpx 缩到 **156×56rpx**（约 2.79:1），减少顶部占用，避免与页面名/小印互撞；暖纸渐变 + 赭金细边 + 内高光，按下态 `back-pressed` 轻微缩放。
- 使用 flex 居中排布，去掉原先箭头的绝对定位和文字独立区域；字体回退/不同字号下不会再压住箭头。
- 更新 `tools/selftest.js` 的九页返回按钮断言：CSS 箭头、`back-pressed`、156×56 胶囊。

**校验**

- `node tools/selftest.js`：**PASS 1600 / FAIL 0**。
- `python tools/validate_miniprogram.py`：`OK: 13 pages, JSON/assets/WXML checks passed.`
- `node tools/build_preview.js` 成功；`node tools/preview_shots.js` **28 张截图全部成功**。
- 已核对 `06-period-tang.png`、`12-person-sushi.png`、`22-archive-list.png`、`23-archive-detail.png` 的返回按钮；宽度已收窄，箭头/文字比例正常。
- 仍需真机确认：楷体回退、微信原生胶囊间距、320px 窄屏下的顶栏三者避让。

---

## 2026-10-23 · 第三十六轮：时间轴朝代总览卡片排版

**用户反馈**：时间轴顶部红圈里的「夏—清」数据挤在一段灰色文字里，纪年、朝代混排，阅读和版式都需要优化。

**调整**

- 把头卡拆成三层：标题印章行 / 纪年行 / 朝代行，标题右侧补「23 朝」计数。
- 纪年与朝代各用固定宽度的小标签（楷体赭金），值用宋体墨色，左侧加一条赭金细线，形成清晰的键值层级。
- 朝代不再用一整串文本，改为 `eraList` 动态渲染：每个朝代是独立词元，词元内部带分隔点，换行时不会出现行首孤立「·」。
- 收紧头卡内边距、字号与行高；近现代只有 3 个时代时自动收成单行，不为古代列表留空。
- `timeline.js` 的 `eraMeta` 拆成 `eraRange` / `eraList` / `eraCount`，并移除未使用的 `years` 变量。

**校验**

- `node tools/selftest.js`：**PASS 1600 / FAIL 0**；时间轴断言改为校验 23 个朝代、纪年区间与首尾朝代序列。
- `python tools/validate_miniprogram.py`：`OK: 13 pages, JSON/assets/WXML checks passed.`
- `node tools/build_preview.js` 成功；`node tools/preview_shots.js` **28 张截图全部成功**。
- 已核对 `03-timeline-ancient.png`、`04-timeline-modern.png`：古代 23 朝完整展示且无行首分隔点，近现代 3 朝单行。
- 仍需真机确认：320px 窄屏下「晚清—新中国」标题与小印/计数的避让，以及楷体回退后的行宽。

## 2026-10-24 · 整体加载提速：启动空闲预热远端数据 + 列表图片 lazy-load

- **数据**：`app.js` onLaunch 后 3s 静默 `hd.refresh()` 预热远端热更 JSON——首屏仍只靠本地种子秒开，但用户进任何详情页/列表时的 refresh 命中 24h 缓存零网络等待（此前首次进详情页才发请求）。
- **图片**：收藏/足迹/我的行图、人物页相关史事行图、事件页其时其人远端图、发现页朝代卡、资料库分类题图全部加 `lazy-load`——首屏只加载可视区图片，弱网下首屏渲染更快，也避免 60 行列表一次性并发几十张图触发 jsDelivr 限流（与上轮 403 教训同源）。头卡/hero 等首屏大图不加（在可视区内本就立即加载）。
- AGENTS 代码约定新增「列表图片一律 lazy-load」条目。回归：selftest **PASS 1672 / FAIL 0**；validate 通过；build_preview 重打包；28 张截图全过。

## 2026-10-24 · 资料库条目配图全量抓取完成（6,406 张，仅 7 失败）

- `tools/add_archive_art.py` 后台全量跑完：figures 4,868 / emperors 373 / events 700 / wars 465（360×360 q55，合计约 101MB，仓库 `data/img/archive/`，主包不受影响，jsDelivr 提供）。失败仅 7 条（多为生僻事件词无可用图，如「马日事变」「《国内和平协定》」），已记录在日志不再重试。
- 抽验 60 张 PIL 校验全部有效；`archiveArtRemote.js` 清单由脚本自动重建。
- 加上主站图匹配的 131 条，资料详情页 figures/emperors/events/wars 四类条目**基本全覆盖配图**（未命中的 7 条只显示分类题图）。
- 回归：selftest **PASS 1672 / FAIL 0**；validate 通过；build_preview 重打包。授权状态：全部未确认，上线前需审校（见 paintings/SOURCES.md）。
- 遗留：7 条失败条目如需补图需手选搜索词重跑 `python tools/add_archive_art.py events`（已存在的自动跳过）；自抓图质量未逐张目检。

## 2026-10-24 · 主包超限修复（2062→1969KB）+「我的」页精简 + 全页面交互自测

- **主包超限（2062KB > 2048KB 限额，开发者工具将无法预览/上传）**：无单一大文件，属累积漂移。处理：
  - `assets/palace.jpg` 760→560px q62（30→9KB）、`paper-bg.jpg` 750→560px 宽 q62（25→9KB）——截图目检宣纸纹理与宫阙画观感无碍；
  - `seal.png` RGBA→128 色调色板量化（45→9KB，印章仅红黑双色无损观感）；
  - 16 张 25KB+ 朝代画 q62 重压（净省 ~30KB）；liao/ming/qing/xixia 重压后反而变大，回退保留原文件；
  - 主包实测 **1969KB / 2048KB**（余量 79KB）。注意：后续新增主包资产前先量体积。
- **「我的」页精简**：删「千古长卷」装饰横幅卡（及 plate 系列样式与 onAboutBanner）；「数据与史料说明/素材与授权说明/关于史页」三行合并为一行「关于史页」，弹层三段（关于 + 数据统计 + 素材来源一句话声明）。菜单剩：搜索、检查内容更新、关于史页、清除缓存。
- **全页面交互自测**：`node tools/selftest.js` **PASS 1672 / FAIL 0**（弹层/收藏/足迹/搜索/翻页/预取/清缓存等逻辑全覆盖）；`preview_shots` 28 张全过并抽查朝代选择弹层、清缓存确认弹层、「我的」新精简版式，均正常。
- 遗留：资料库条目自抓图后台继续（emperors 373 完成、events 677/705），完成后重建清单补提交。

## 2026-10-24 · 发现页「精选史事」只展示一条

- 发现页精选史事由最新 6 条改为**单条精选**（最新史事「圆明园罹劫」），与首页「今日史事」单条精选版式呼应；WXML 结构不变（列表渲染 1 项）。
- selftest 断言同步（picks 长度 1、仍为最新史事）；**PASS 1674 / FAIL 0**；`build_preview` 重打包；28 张截图全过。

## 2026-10-24 · 「我的」页素材授权说明改一句话声明

- 用户要求：素材授权说明只保留一句「本应用素材来源于公开网络，如有侵权请联系我们删除。」，去掉原型演示与 SOURCES.md 指引两段（来源明细表仍保留在工程 `assets/paintings/SOURCES.md` 供内部审校用，只是不再向用户展示）。
- selftest 断言同步（素材说明为一句话来源声明）；**PASS 1674 / FAIL 0**；`build_preview` 重打包。

## 2026-10-24 · 资料详情页条目画片：主站图匹配 + 缺图自动搜图（并修复 part 行未规范化重大 bug）

- 需求：资料详情页（archive-detail）展示对应人物/事件图片；缺图的自动上网找。
- **条目画片接线**：`utils/archiveArt.js` 取图优先级——主站人物/事件专属图标题匹配 > 资料库自抓图 > 无图（辞条/名句/诗文类不配图）。详情页头卡改为「标题行 + 右侧 164rpx 装裱画片」，`binderror` 用 `altArt` 换备用域名重试一次、仍失败隐藏画片。build_preview 登记 `archiveArt/archiveArtMatch/archiveArtRemote` 三模块。
- **主站图匹配（零下载）**：`tools/match_archive_art.js` 按标题（含庙号/别名表）把资料库条目匹配到主站 172 张专属图，生成 `utils/archiveArtMatch.js`——命中 131 条（figures 60 / emperors 15 / events 40 / wars 16）。
- **缺图搜图管线**：`tools/add_archive_art.py`（复用 add_all_art 的百度 flip 抓取，断点可续跑、每 50 条重建清单），自动查询词：人物类「<名> 画像/古画 画像」、事件类「<名> 古画/历史 场景」；输出 `data/img/archive/<栏目>/<id>.jpg`（360×360 q55）。后台全量跑：帝王 373 张完成 0 失败，事件/战争/人物随后；SOURCES.md 已登记（未确认授权，上线前审校）。
- **⚠️ 顺带修复重大 bug**：`apkData.fetchParts` 把 head 的规范化对象行与 part 的**原始数组行**直接拼接——200 条以后所有条目没有 `.id/.title`，**搜索、翻页、按 id 找详情在 200 条之后全部失效**（列表页因 total 取自 head、首屏 60 条取自 head 区段，此前测试全部没暴露）。修复为 part 行入列前 `normalizeIndex`；selftest 加「完整索引全量对象行 + part 区段条目可找到」回归断言。此 bug 影响上一轮 head/part 提交后的线上行为，务必随本次一并发布。
- 自检：`node tools/selftest.js` **PASS 1674 / FAIL 0**（新增条目配图 8 条断言）；`validate_miniprogram.py` 通过；`build_preview` 重打包；28 张截图全过；harness 实测苏轼（主站匹配图）与曹丕（自抓图）详情页画片。
- 遗留：figures 4,813 张自抓图仍在后台跑（约 2–3h），完成后重建 `archiveArtRemote.js` 清单再提交；自抓图质量未逐张目检，正式上线前需审校；push 后 jsDelivr 需几分钟生效新文件。

## 2026-10-24 · 修复开发者工具 part-22.json 403（jsDelivr 限流）：分块请求限流 + 失败重试

- 现象：开发者工具报 `GET .../apk/figures/part-22.json 403`——40 个 part 请求瞬间并发打向 jsDelivr 触发限流（403），失败的块被静默丢弃，列表停在 partial 状态。
- 处理：
  - **分块加大**：`tools/split_apk_index.js` STEP 120→200 并清理多余旧块（figures 40→24 块，poems/shi 15→14，wenyan 32→19 等，总请求数近减半）；重跑生成。
  - **限流抓取**：`apkData.fetchParts` 改 4 并发 worker 池（按块序号归位保证顺序），不再一次性全发。
  - **失败重试**：`loadFile` / `loadHead` 请求失败、HTTP ≥400（含 403）或载荷异常时自动延迟 600ms 重试一次；`loadHead` 同样补上 statusCode 检查。
  - **可重试 UI**：列表页 partial 分「进行中」（spinner「正在载入完整目录…」）与「部分分卷载入失败 · 点按重试」（朱砂字、点按整条重新 fetch）两态——以二次回调仍为 partial 识别失败。
  - **缓存版本 v2→v3**：分块布局变更，旧缓存整体失效（`cleanupLegacyCache` 启动时清 v2 key）。
- 自检：断言更新为 v3 key、head 200 条、cards/12 补齐 1 块；**PASS 1664 / FAIL 0**。`validate_miniprogram.py` 通过；`build_preview` 重打包；28 张截图全过。
- 遗留：数据仍走 `cdn.jsdelivr.net`（JSON 文本直出正常，未换域名避免 request 白名单变更）；若真机仍偶发 403，可把 `apkData.js` 的 `BASE` 一行切到 `gcore.jsdelivr.net` 并把该域名加入小程序后台 request 合法域名。

## 2026-10-24 · 资料库点击进列表仍慢：预取前移（首页空闲预取 head + 点击即发请求 + 条目预取分卷）

- 用户反馈：从资料库首页点进列表仍慢——head 虽只 ~12KB，但点击后才发起请求，首字节延迟（DNS/TLS/RTT）省不掉。本轮把请求**整体前移到点击之前**：
  - **`utils/apkData.js` 新增 `prefetchHead(kind, type)` / `prefetchShard(kind, type, shard)`**：静默预取进内存 + 7 天缓存，失败忽略；真正的加载走同一套缓存，命中即零等待。
  - **资料库首页空闲预取**：`onShow` 后 800ms 预取全部 22 个栏目入口的 head（一次会话只做一轮，约 264KB；已缓存栏目自动跳过）。用户在首页浏览折叠分组的时间里，数据已悄悄拉好。
  - **点击入口即发请求**：`onCategory` / `onSection` 在 `navigateTo` 前先 `prefetchHead`——即使首页预取还没跑到该栏目，转场动画（~300ms）期间请求也已在路上。
  - **列表点条目预取详情分卷**：`onItem` 在跳转前 `prefetchShard`（~50–320KB），详情页命中缓存秒开。
- `tools/selftest.js` +3 断言（点击分类的请求窗口覆盖 tap 预取的 head、onItem 预取 01 分卷、prefetchHeads 覆盖未缓存栏目 emperors）；`prefetchHeads` 改为同步循环（并发交给 wx.request 内部队列，链式 setTimeout 在同步自测中不可测）；**PASS 1664 / FAIL 0**。`validate_miniprogram.py` 通过；`build_preview` 重打包；28 张截图全过。
- 遗留：预取约 264KB（7 天一次）在蜂窝网络下的流量消耗可接受但可再讨论（如只在 WiFi 预取）；真机验证预取后进列表是否体感秒开。

## 2026-10-24 · 资料库首屏真分批：head.json 轻量包秒开 + 后台补齐分块

- **数据拆分**：新增 `tools/split_apk_index.js`（幂等），把 22 个栏目的 `index.json` 拆成 `head.json`（`{total, step:120, parts, items}`，前 120 条固定列，实测 ~12KB/栏目）+ `part-N.json`（剩余条目每 120 条一块）。`index.json` 保留作拆分输入与旧版回退，共新增 22 份 head + 266 份 part。
  - 收益：figures 索引 493KB、poems/shi 562KB → 首屏只拉 ~12KB（约 1/40），弱网/首次打开首屏等待大幅缩短。
- **`utils/apkData.js` 加载流程重做**：`load()` 改为三段——①完整索引已在内存/7 天缓存 → 一次回调全量；②否则先拉 `head.json` 回调首屏（`info.partial=true`、`info.total` 为全量条数），随即后台**并行**拉全部 `part-N.json` 合并成完整索引，写回 index.json 的内存与缓存后二次回调（`partial=false`）；个别分块失败保持 partial（列表可用）；③head 不可用（旧数据/请求失败）回退整份 `index.json`。新增 `loadHead`/`fetchParts`/`assembling` 去重守卫；head items 也单独缓存，完整索引被 5MB 预算淘汰后二次打开仍能秒出首屏。
- **`pages/archive-list/` 接双段回调**：partial 阶段渲染首屏 60 条、题图/总数直接显示 head 带来的全量 total（如「246 条」不等补齐）；底部显示「迷你 spinner + 正在载入完整目录…」；补齐完成后自动重跑筛选（保留当前关键词与翻页进度）。搜索在 partial 阶段先覆盖已载入部分，全量到位后自动刷新结果。`onReachBottom` 在 partial 期间不触发。
- 自检：`tools/selftest.js` 更新请求断言（拉 `head.json` + 2 个 part、不再拉整份 index.json）+ 新增分批契约 3 条（wars 栏目：两次回调、首屏 120 条带全量 total 466、补齐后 466）；**PASS 1659 / FAIL 0**。`validate_miniprogram.py` 通过；`build_preview` 重打包；28 张截图全过（列表页 head-first 流程实测正常）。
- 遗留：真机实测首屏 head 加载耗时与 jsDelivr 并发 40 个 part 请求的表现（微信 request 有并发上限，内部排队）；poems-* 分块同样生效但未单独截图核对。

## 2026-10-24 · 资料库列表页：骨架屏 loading + 滚动自动分页

- `pages/archive-list/` 首屏加载体验优化（数据侧本就是「索引全量 + 首屏 60 条分页」，本轮补齐加载提示与自动分页）：
  - **loading 态重做**：原「正在打开资料库」纯文字卡改为淡墨环形 spinner（`#E8E0D2` 底环 + `#8C857A` 旋转弧）+ 宋体标题 + 3 行宣纸色骨架屏（`linear-gradient` 扫光动画），风格与全站宣纸卡片一致；`prefers-reduced-motion` 下停用动画。
  - **滚动到底自动加载**：新增 `onReachBottom()`——非加载中/非出错且还有剩余时自动 `onMore()` 追加下一批 60 条（本地切片瞬时完成）；「加载更多」按钮保留为手动入口，下方加「滑到底部也会自动加载」提示。
  - 错误重试、搜索过滤、空态逻辑未动。
- `tools/selftest.js` +2 断言：`onReachBottom` 自动追加 60 条、已到末尾不再追加；**PASS 1654 / FAIL 0**。`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包；`preview_shots` 28 张全过。loading 卡另做临时 HTML 目检（spinner + 骨架条观感确认，临时文件未入库）。
- 遗留：harness 内 apk 请求即时返回截不到 loading 态，真机首次打开（无缓存、索引 ~500KB）时骨架屏实际观感待确认。

## 2026-10-24 · 修复远端专属图真机全挂（jsDelivr 图片 301）+ 搜索相关性排序

- **远端图域名修复（关键）**：抽查发现 `cdn.jsdelivr.net` 已改为对**图片二进制一律 301 跳 `raw.githubusercontent.com`**（JS/JSON 文本仍直出）——raw 域名国内真机不可达也不在白名单，162 张远端专属图（68 人物 + 94 事件）会全部加载失败，只剩垫底图。
  - 实测 162 张图在 `gcore.jsdelivr.net` 全部 200 直出（个别 403 为本机连续请求触发限流，退避后恢复）；`testingcf.jsdelivr.net` 也可直出。
  - `utils/eraImages.js`：`IMG_BASE` 切到 `https://gcore.jsdelivr.net/gh/webzol/history@main/...`；新增 `altArt(src)`——远端图 URL 换算成 `testingcf.jsdelivr.net` 备用域名，非远端图或已重试过返回 `''`。
  - **五页远端图槽位接 `<image binderror>` 兜底**：事件页（头卡装裱画片 + 其时其人行图）、人物页（头卡垫底 + 相关史事行图）、收藏/足迹/我的（行图）。失败先换备用域名重试一次；其时其人行图最终落回本地时代垫底图（`img === fallback` 时上层自动隐藏），其余隐藏图露出槽底。
  - 数据/资料库 JSON 留在 `cdn.jsdelivr.net` 不动（实测 `data/history.json`、`apk/*/index.json`、分卷均 200 直出）。
- **搜索相关性排序**：搜「汉武帝」时孔子（正文提及）排在汉武帝本人之前。`pages/search/search.js` 人物/事件结果按**标题（姓名/事件名）直接命中排前**稳定排序，正文命中靠后。
- 自检：`tools/selftest.js` 更新远端 URL 前缀断言 + 新增 3 条（司马迁 gcore 命中、altArt 换域、本地图不二次兜底）+ 搜索排序 2 条（汉武帝本人/同名事件排第一）；**PASS 1652 / FAIL 0**。`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包；`preview_shots` 28 张全过（14/15/19 等差异为远端图真实加载 + 当日日期/随机身份所致）。
- 遗留：gcore 在国内部分地区的可达性需真机确认（备用 testingcf 已接）；8 个详情页顶栏「居中标题 + seal.png」统一仍待定。

## 2026-10-25 · 首页「今日」内容改为每日随机（今日史事 hero + 60s 板块精选）

- **需求**：用户指出首页「今日史事」卡（10月25日 · 今天）点击进去永远是同一条——10-25 不在 16 组日期库里，走固定 `dailyFallback`（han-wudi 汉武帝即位），一年 349 天都显示同一条；且明确「每天或者每周随机，而不是每次点击都需要随机」。
- **`utils/api.js` 新增 `pickDaily(items, seed?)`**：以日期字符串（默认 `dateKey()` = 公历月日）为种子的确定性抽取——`h*31+charCode` 累积哈希对池取模；优先在「有描述」子池里取（信息更丰富），无描述回退全量；同一天所有用户看到同一条，隔天自动换，点击不重随机。纯函数可单测。
- **「今日史事」hero 卡（`pages/home/home.js apply()`）**：日期库 16 组匹配日仍按库显示（真实历史今天语义保留）；其余日子从全部 100 条史事里每日随机抽一条（100 条全带 desc，池即全量；实测种子 10-25 抽中「明朝建立」），`dailyFallback` 仅作抽取异常兜底。点击仍进当前精选的事件详情——同一天点多次是同一条，隔天换新。
- **60s「历史上的今天」板块精选**同步改为 `pickDaily`（原为固定取第一条有描述的条目）；卡片脚注改「共 N 条 · 每日随机精选」，点击弹层展示当前精选。
- 自检：`tools/selftest.js` 新增 pickDaily 单测 6 条（同种子一致、只在描述池取、空数据 null、无描述回退全量、24 个种子出现 ≥2 种精选）+ hero 断言改「纪念日按日期库 / 其余每日随机 + 同一天重复 apply 不变」+ tih 板块同日确定性 2 条；**PASS 1703 / FAIL 0**。`validate_miniprogram.py` 通过；`build_preview` 重打包；28 张截图真全过（01-home 目检：10-25 显示「明朝建立」，不再是汉武帝即位）。
- 遗留：每日随机不保证与当日历史日期相关（用户明确要随机优先）；若后续想要「随机也尽量贴合今天」，可在 pickDaily 前先过滤同月日事件再回退全量——一行改动。

## 2026-10-25 · 资料库条目接入收藏/足迹（39,067 条资料可收藏、浏览留痕）

- **背景**：AGENTS §7.12 遗留——资料库是主要浏览场景却不能收藏、不留足迹，收藏体系不完整。难点：资料条目在远端 39,067 条数据里，收藏/足迹页若回查详情分卷代价太高 → **收藏/足迹时存展示快照**。
- **数据层**：`utils/store.js` 的 `toggleFavorite(type, id, extra)` / `addFootprint(type, id, extra)` 新增第三参 `extra`，`Object.assign` 并入存储条目（人物/事件旧调用不传参、存储形状不变）。
- **解析层**：`utils/entries.js`：
  - `archiveKey(kind, aType, rawId)` → 唯一键 `kind|type|rawId`（各部分均 ASCII，'|' 分隔无歧义）；
  - `resolveEntry` 新增 `archive` 分支：用条目内 `info` 快照（`{kind, aType, shard, rawId, cat, meta, title}`）渲染标题/副标题/行图（`archiveArt.entryImage` 条目配图 > `archiveImages.cover` 分类题图，永不空图）；无快照的残缺条目返回 null 不渲染（兼容防御）；
  - 所有类型的 `resolveEntry` 返回值统一带 `nav`（完整跳转链接），人物/事件/资料三页跳转收敛到一处；`groupByType` 新增「资料」组（人物/史事/资料顺序）。
- **详情页**：`pages/archive-detail/` 头卡与正文之间新增「收藏此资料」ghost 按钮（朱砂已收藏态 + 按压反馈）；`fetch` 成功即 `addFootprint('archive', key, {info})`（重访问自动置顶去重，受 FOOT_MAX=20 约束）；`toggleCollect` 带快照写入；`onShow` 同步收藏态（从收藏页移出后返回详情即刷新）。快照的 `cat` 存分类名（kicker），跳转链接据此还原 `title` 参数，分享链接参数结构与既有约定一致。
- **列表三页**：`favorites` / `footprints` / `profile` 的 `onEntry` 改优先用行数据 `nav` 跳转（dataset 仍传 type/id，长按移出 `onFavLongPress` 对资料条目天然可用）；空态引导文案补「资料」来源。
- **⚠️ 顺带修复 preview_shots 漏报**：`tools/preview_shots.js` 原判断「截图文件存在且 >10KB 即 OK」——预览服务没起时 Chrome 不写文件，**昨天会话的 28 张旧图全部被误报 OK**（本次实测踩中）。修复：起跑前 curl 探测 `127.0.0.1:8137` 未就绪即退出码 2；每张截图要求 mtime 前进 + Chrome 退出码 0。
- 自检：`tools/selftest.js` 新增「资料收藏与足迹」段 22 条断言（足迹快照字段、收藏切换/重进保持、我的页快照渲染与 nav 跳转、长按移出、收藏/足迹页「资料」分组与行图、残缺快照不渲染）；**PASS 1694 / FAIL 0**。`validate_miniprogram.py` 通过；`build_preview` 重打包；`preview_shots` 28 张**真**全过（含详情页「收藏此资料」按钮截图核对 + 点击后「✓ 已收藏」朱砂态目检）。
- 遗留：收藏/足迹页资料行图为远端条目配图，jsDelivr 不可达时由 `binderror`→`altArt` 换备用域名，仍失败则回退分类题图（本地，必显示）——此兜底链路未在 harness 单测（与人物/事件行图同源，真机一并确认）。

## 2026-10-23 · 补全 14 个无专属绘画时代的朝代配画（人物/事件"有事件但缺图"清零回退）

- 背景：72 位有 `relatedEvents` 的人物中 47 位时代有专属绘画，25 位（夏/商/西周/春秋/战国/秦/三国/西晋/隋/五代十国/元/辽/西夏/金）时代无绘画、人物页头卡与相关史事缩略图全部回退 `palace.jpg`。
- 新增 `miniprogram/assets/paintings/` 15 张：shanggu/xia/shang/zhou/chunqiu/zhanguo/qin/sanguo/xijin/sui/wudai/yuan/liao/xixia/jin（百度图搜 thumbURL 直下，PIL 压至 640 内、JPEG q74），每张均经目检验收（换图剔除带水印/大标题条/明显错位的候选）。
- 新增 `miniprogram/assets/thumbs/` 60 张（15 画 × 4 个 160×160 细部，JPEG q72），沿用既有派生裁切约定（`tools/add_era_paintings.py` 可复现；Bing 旧 `m="..."` 接口已失效，改走百度通道）。
- `utils/eraImages.js`：`ERA_IMAGES` / `THUMB_BASE` 补全上述时代映射；未知朝代仍回退 `palace.jpg`。
- `tools/selftest.js`：`辽/秦/元/战国` 专属画图断言、缩略图 22 组 × 4 = 88 张、`qidan-916/fen-shu` 头卡断言同步更新。
- 文档：`SOURCES.md` 登记 15 张新画与 60 张派生缩略图（均为未确认授权，上线前需审校）；`AGENTS.md §5` 回退说明更新。
- 验证：`node tools/selftest.js` PASS / FAIL 0；`python tools/validate_miniprogram.py` 通过。
- 遗留：15 张新画未逐张确认授权（标注"未确认授权"）；`ui/preview/era_refetch_sheet*.jpg` 为目检临时产物，不提交。

## 2026-10-23 · 修复主包超限（新增朝代图压缩）

- 背景：上一步新增 15 张朝代画 + 60 张缩略图（合计约 1.1MB 主包增量）使源码包 2217KB 超出微信 2MB 限制，开发者工具预览报错 `source size exceed max limit`。
- 处理：新 15 张朝代画压至 480px / JPEG q70（824→517KB），60 张新缩略图从压缩后的原画重裁 160×160 / q62（270→252KB）；旧 7 张朝代画与 28 张旧缩略图不动。主包从 2465KB 降到约 1972KB，回到限制内。
- 新增 `tools/compress_new_assets.py`（可复现压缩）；`ui/preview/era_refetch_sheet*.jpg` 目检临时总览图已加入 `.gitignore` 不入库。
- 验证：`node tools/selftest.js` PASS 1604 / FAIL 0；`python tools/validate_miniprogram.py` 通过；包体积实测 1972KB < 2048KB。
- 遗留：若后续继续补朝代图，压完先测包体积再提交。

## 2026-10-23 · 首页「历史上的今天」UI 重设计：3 条 → 单条精选

- 首页 60s 板块由「列表前 3 条」重做为「单条精选」卡（`miniprogram/pages/home/home.js` + `home.wxml` + `home.wxss`）。
  - `loadTih()`：`tih` 数组只保留 1 条精选——优先取「有描述」的条目（信息更丰富），无描述时回退年份最早一条；`tihTotal` 仍为全量，`tihMore = items.length > 1`。
  - WXML：`.tih` 内 `wx:for` 列表 → 单一 `.tih-featured` 卡片（`.tih-featured-top` 年份+类型标签 / 大标题 / 三行截断描述），点击整卡出信息弹层；脚注「共 N 条 · 点击查看」。
  - WXSS：移除旧 `.tih-item`/`.tih-main`（横向 flex 列表）；新增 `.tih-featured` 单卡版式——年份放大为 `34rpx` 醒目行、标题 `29rpx` 宋体、描述三行 `line-clamp`；按压反馈 `.tih-item:active` → `.tih-featured:active`；进场/减动效动画同步换类名。
- `tools/selftest.js`：断言「展示 3 / 总数 4」→「展示 1 条精选 / 总数 4」，精选命中「有描述的 1921 条目」；点击弹层断言由 1881 改 1921。
- 验证：`node tools/selftest.js` PASS 1605 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包。

## 2026-10-23 · 其时其人改人物整幅画 + 事件页顶栏居中标题配史载印

- 用户反馈事件页「其时其人」头像显示的是画的局部碎片（题字/沙地/箭杆），认不出人。
- `utils/eraImages.js` `personImageThumb` 优先级反转：**人物整幅画（本地 `personart/` 480×360 > 远端 `data/img/persons/` 480×360）> 细部裁切（`thumbs/<id>.jpg`，只作兜底）> 朝代细部**——细部是画上抠的局部，可能完全不含人。
- 行图槽位改 `aspectFit` 完整显示：事件页 `.p-thumb-bg/.p-thumb-img`（米色槽底衬留白）、收藏/足迹/我的 `.row-thumb`（3 页）。
- 自检：浏览器 harness 打开 `#event?id=han-wudi` 实测——汉武帝/张骞/卫青/霍去病走 `personart` 整幅画、司马迁走远端画像，全部完整不裁；`naturalWidth` 逐张核对为 480×360/远端图。
- 事件页顶栏：标题「事件」真正居中（`.top-center` 绝对居中，实测中心点 195px=页面正中），右侧紧跟 `assets/seal.png` 古代「史载」印（40×44rpx 微倾）——替换掉原 CSS 手绘红方块字印（违反「印章一律用 seal.png」规范）；`seal-modern` 双色变体随之移除。
- selftest：2 条断言随优先级更新（zhang-qian 小图改断 personart 整幅、5 图不重复文案修正）；PASS 1649 / FAIL 0。
- 验证：`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包。
- 遗留：其余 8 个详情页顶栏仍是「左 54% 标题 + 右 200rpx CSS 印」，如需统一成「居中标题 + seal.png」另行处理。

## 2026-10-23 · 人物图全站不裁人：aspectFit + 修复预览 harness 模块缺失

- 用户反馈人物图被裁成半张。排查：人物页头卡垫底（`.p-bg`）与事件页装裱画片（`.e-fig-img`）槽位与源图比例不符，`aspectFill` 裁切掉人物。
- 改 `aspectFit`（完整显示、等比缩放）：人物页头卡 46% 透明垫底（留白处透出纸底，不突兀）、事件页装裱画片（留白契合装裱美学，槽底已有 `#F3EFE6` 衬色）。方形小缩略图（行图 72/104rpx）源图全为方图无裁切，保持 `aspectFill`；朝代 hero、发现页朝代卡等全幅山水裁切是设计意图，不动。
- **修复预览 harness 自 artRemote 起全挂**：`tools/build_preview.js` 的 utils 打包清单是手写的，漏了新增的 `utils/artRemote.js` / `utils/identity.js`，浏览器预览报 `SRC[full] is not a function`，28 张截图全为错误页。补齐两模块后截图恢复。**教训：往 `utils/` 加新模块要同步登记 `build_preview.js`，selftest 不覆盖这条链路。**
- 自检：`preview_shots` 28 张重拍，抽查苏轼/鲁迅（人物画像完整露出）、澶渊之盟/郑和下西洋（装裱画片整幅不裁）确认人物不被裁。
- 验证：`node tools/selftest.js` PASS 1649 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包。

## 2026-10-23 · 我的页随机身份：20 张历史风格头像变体 + 字号式随机昵称

- 原「我的」页头卡是固定史官头像 + 写死昵称「史页客」；本次改为**随机身份**：
  - **头像**：`tools/gen_avatars.py` 基于 `tools/avatar-scholar.svg` 参数化出 20 张变体（`assets/avatars/avatar-01..20.jpg`）——4 种冠巾（幞头/东坡巾/乌纱帽/纶巾）× 10 种朝代袍色（竹青/黛青/绛红/赭黄/玄墨/藕荷/月白/秋香/豆绿/驼灰）× 胡须（无/短髭/长髯）× 4 种纸底微调，headless Chrome 光栅化后压 120×120 JPEG q60（约 2KB/张，共 38KB，主包余量内；展示 112rpx≈56px，2.1x 密度）。
  - **昵称**：`utils/identity.js` 字号式组名——20 前字（听松/卧云/观澜/抱朴/锄月/青简…）× 10 号尾（居士/山人/主人/先生/散人/道人/行者/书生/叟/翁）共 200 组，另配 6 条座右铭词库（原「以千年为卷轴」保留首位）。
  - **交互**：身份存 `shige_identity`（首次进入随机分配并持久化，不闪变）；点头像或「换一位史客」重掷（昵称+头像+座右铭一起换，不与当前重复）。
- `pages/profile/{js,wxml,wxss}`：head-card 走 `identity.get()`，`onRerollIdentity` 走 `identity.reroll()`；朱砂小字「换一位史客」+ 按压反馈。`assets/avatar-scholar.png` 保留为 data 默认兜底。
- `tools/selftest.js`：+10 断言（20 张变体齐备、头像走变体池、昵称带字号尾、读取稳定、写入存储、重掷生效、onLoad 装配、换一位可点）。
- 验证：`node tools/selftest.js` PASS 1646 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包。
- 遗留：如需更多变体，`python tools/gen_avatars.py N` 可再生（固定种子 20261023，N≤20 时组合已去重采样；扩展冠巾/袍色在脚本顶部词表）。

## 2026-10-23 · 修复开发者工具报「module 'utils/artRemote.js' is not defined」

- 现象：开发者工具（lib 3.17.4）启动即报 `module 'utils/artRemote.js' is not defined`，入口 `entries.js` → `eraImages.js:119` 的 `require('./artRemote.js')` 找不到模块，页面全挂。
- 根因：`project.private.config.json` 开着 `"ignoreDevUnusedFiles": true`，且 `compileHotReLoad` 热重载下 IDE 的文件监听漏掉了 IDE 外脚本新生成的 `utils/artRemote.js`，依赖分析把它当未使用文件剔出了编译包（磁盘上文件存在，selftest 因此测不出来——它不走开发者工具编译）。
- 处理：`ignoreDevUnusedFiles` 改为 `false`。该设置只在开发阶段生效、不影响上传包体；关闭后开发者工具会把全部 JS 打进编译包。
- 用户侧操作：重启微信开发者工具（或菜单「工具 → 清除缓存 → 清除全部」后重新编译）。
- 验证：`node tools/selftest.js` PASS 1636 / FAIL 0；待开发者工具重新编译确认。

## 2026-10-23 · 人物/事件专属图全量覆盖：162 张远端图（data/img + jsDelivr）

- 上一步只给 5 位西汉人物配了本地专属图；本次把**全部 72 人物 + 100 事件**（除已本地化的 10 张外）补齐专属配图，共 162 张（实测 68 人物 480×360 q55 + 94 事件 280×280 q56，合计 2.8MB）。
- **主包放不下** → 图放 `miniprogram/data/img/{persons,events}/`，`project.config.json` 的 `packOptions.ignore` 加 `data/img` 排除出主包，运行时经 jsDelivr 提供：`https://cdn.jsdelivr.net/gh/webzol/history@main/miniprogram/data/img/...`（git push 即生效，jsDelivr 有缓存、必要时 purge）。
- `tools/add_all_art.py`（搜图管线：百度图搜 flip 接口批量下载 + 中心裁切 + 压缩，并生成 id 清单）；`miniprogram/utils/artRemote.js` 为脚本生成的可用 id 清单（勿手改）。
- `miniprogram/utils/eraImages.js`：取图优先级改为 **本地专属（assets/personart|eventart）> 远端专属（artRemote 命中拼 jsDelivr URL）> 朝代级回退**；新增 `remotePerson` / `remoteEvent`。
- 接线：`pages/person/person.js` 相关史事行图由朝代缩略图改走 `eventImage`（专属事件图）；`utils/entries.js` 收藏/足迹行图人物走 `personImageThumb`、事件走 `eventImage`。
- `tools/selftest.js`：新增远端命中/回退断言；修复一处过期样例——「无专属回退朝代细部」原用 `sima-qian`，全量覆盖后司马迁已有远端图，改用不存在 id 测回退，另加 sima-qian 命中远端 URL 断言。
- `SOURCES.md` 登记 162 张远端图（未确认授权，近现代事件多为历史照片/油画，上线前需重点审校）；`AGENTS.md §5` 增补取图优先级与 downloadFile 域名提醒（小程序后台需把 `cdn.jsdelivr.net` 同时加入 **downloadFile** 合法域名）。
- 验证：`node tools/selftest.js` PASS 1636 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`data/img` 已排除，主包体积不变。
- 遗留：162 张图授权未逐张确认；真机需实测 jsDelivr 图片加载（downloadFile 域名白名单）。

## 2026-10-23 · 西汉专属图补齐：汉武帝即位事件图 + 汉武帝/卫青/张骞/霍去病人物图

- 「汉武帝即位」事件（`han-wudi`）原回退朝代级 `han.jpg`；四位西汉人物（汉武帝/卫青/张骞/霍去病）人物页头卡底纹与事件页「其时其人」小图也全回退朝代级。
- 新增：`assets/eventart/han-wudi.jpg`（事件图，280×280 q56）+ `assets/personart/` 4 张人物图（480×360 q58：wudi/wei-qing/zhang-qian/huo-qubing）+ 4 张同名 160×160 细部缩略（q60）。
- `miniprogram/utils/eraImages.js`：`EVENT_ART` 加 `han-wudi`；新增 `PERSON_ART`（480×360 人物图）+ `PERSON_THUMB`（160×160 人物细部）映射 + `personImage(id, era)`（人物页头卡底纹，专属>朝代画）+ `personImageThumb(id, era, index)`（「其时其人」小图，专属细部>朝代细部轮换）。
- `miniprogram/pages/person/person.js` 头卡改走 `personImage`；`miniprogram/pages/event/event.js`「其时其人」改走 `personImageThumb`。
- `tools/add_person_art.py`（可复现搜图管线：百图中心裁 4:3/方图 + 裁细部缩略）；selftest +10 条断言（文件存在 + 命中/回退）。
- 主包：新增资产 ~99KB，主包 1867→1970KB（限额 2048，余量 78KB）。
- 验证：`node tools/selftest.js` PASS / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包。
## 2026-10-23 · 事件页专属配图（5 个标志性史事 + 主包腾余量）

- 事件页头卡装裱画片原走朝代级 `eraImage(event.era)`（同朝代事件共用一张画，如 7 件唐事件都用 tang.jpg）。
- 本次为 5 个标志性事件加事件级专属图（`miniprogram/assets/eventart/`，280×280 q56）：
  赤壁之战（火攻名场面）/ 秦始皇统一六国 / 郑和下西洋（宝船队）/ 隋·开凿大运河 / 虎门销烟。
- `miniprogram/utils/eraImages.js` 新增 `EVENT_ART` 映射 + `eventImage(id, era)`（无专属图回退朝代级）；`miniprogram/pages/event/event.js` 头卡改走 `eventImage`。
- 主包腾余量：9 张偏大旧朝代画（modern/ming/qing/tang/landscape/xixia/liao/han/zhou）重压（460–720px / q56–60，省 249KB），主包 2045 → 1796KB；放 5 张事件图（+71KB）后 1867KB < 2048 限额（余量 181KB）。
- `tools/add_event_art.py`（可复现搜图管线，百图中心裁方 280×280）；`tools/selftest.js` 新增 eventart 文件存在 + eventImage 命中/回退断言。
- 素材授权同「只搜图，不画图」约定，见 `miniprogram/assets/paintings/SOURCES.md`。
- 验证：`node tools/selftest.js` PASS / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包。
## 2026-10-23 · 补齐东晋 / 南北朝专属朝代画（东晋→顾恺之洛神赋图 · 南北朝→云冈石窟/敦煌壁画）

- 上轮「补全 14 个无专属绘画朝代」跳过了**东晋**与**南北朝**，两者仍回退 generic 千里江山图（`landscape.jpg`）与 `republic` 缩略图。
- 本次补全：`tools/add_era_paintings.py` 新增 2 条搜索条目（东晋·洛神赋图 / 南北朝·云冈石窟）；`miniprogram/assets/paintings/dongjin.jpg` + `nanbeichao.jpg` 各配 4 张 160×160 缩略图（`dongjin-1..4` / `nanbeichao-1..4`）。
- `miniprogram/utils/eraImages.js`：ERA_IMAGES 东晋→`dongjin.jpg`、南北朝→`nanbeichao.jpg`；THUMB_BASE 东晋→`dongjin`、南北朝→`nanbeichao`。
- `tools/selftest.js`：thumbCount 88→96（24 组×4）；新增东晋/南北朝 eraImage + personThumb 断言 + goodImg 文件存在校验。
- 压缩：paintings 384px/q63 + thumbs 160px/q56（受 2MB 主包限额约束，比上一轮 480px/q70 更紧凑，主包回到 2045KB < 2048 限内）。
- 验证：`node tools/selftest.js` PASS 1611 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包。

## 2026-10-23 · 首页进场动效（宣纸晕染 + 区块浮入 + 卡片按压）

- `miniprogram/pages/home/home.wxss` 追加克制的水墨进场动效（纯 CSS，不改 WXML 结构、不动 JS）：
  - 宣纸底 `.paper-bg`：墨韵沉降（scale 1.03→1 + 透明度 0→96%，0.9s）。
  - `.screen` 八个区块按文档顺序依次淡入上浮（riseIn 0.55s，阶梯延迟 0.08–0.58s；`fill: backwards` 结束后回自然态，不影响按压反馈；「历史上的今天」异步插入时同样柔和淡入）。
  - hero 底画 `.hero-art`：9s 往复微幅轻漂（Ken Burns，scale 1→1.045），水墨呼吸感。
  - 卡片按压：`.hero/.quick-item/.era-card/.modern-card` 按压缩放 0.98、`.tih-item` 0.99（transition 0.18s）。
  - `@media (prefers-reduced-motion: reduce)` 下关闭全部进场动画（无障碍兜底）。
- 验证：`node tools/selftest.js` PASS 1605 / FAIL 0；`python tools/validate_miniprogram.py` 通过。

## 2026-10-30 · 数据完整性审计与补全：13 条人物引言 + 14 位关联人物，「其时其人」缺口清零

- 全量字段级审计（Node 直载合并后数据）：100 事件 / 86 人物 / 24 朝代 / 2 专题 / daily 16 组字段完整、无重复 id；relatedEvents、daily.eventId、专属图（本地 10 + 远端 162 + artRemote 清单）引用无死链；era 全部能映射 ERA_IMAGES。
- **修复 1｜13 位人物缺 quote/quoteSource（59/72 有引言 → 86/86 全覆盖）**，逐条上网核对原文与出处：
  蔡伦《后汉书·蔡伦传》「尽心敦慎」、司马炎《晋书·武帝纪》「宽惠仁厚」、陈寿《晋书·陈寿传》「良史之才」、隋文帝《贞观政要》萧瑀语「勤劳思政」、武则天《资治通鉴》「明察善断」、朱温 毛泽东读《旧五代史》批语「狡猾过之」、阿保机《辽史》「关弓三百斤」、元昊《宋史·夏国传》「性雄毅，多大略」、郑和《明史·郑和传》「耀兵异域」、朱棣《明史·成祖纪》赞「远迈汉唐」、李时珍 王世贞《本草纲目·序》「博而不繁，详而有要」、康熙/乾隆《清史稿》论赞（「虽曰守成，实同开创焉」「四征不庭」）。
- **修复 2｜17 个事件「其时其人」为空（详情页板块隐藏）**：新增 14 位重量级人物（齐桓公 / 白起 / 陈胜 / 项羽 / 刘邦 / 曹丕 / 刘渊 / 黄巢 / 柴荣 / 崇祯帝 / 多尔衮 / 奕䜣 / 光绪帝 / 蒋介石），每人完整 10 字段（dates/roles/summary/quote/quoteSource/source/details×4/relatedEvents），引言均核实出处；另 3 处关联补链：曹操→黄巾起义（曾镇压颍川黄巾）、康熙→三藩之乱、毛泽东→抗战胜利（重庆谈判）。**100 个事件现全部至少关联 1 位人物（分布 1×75 / 2×20 / 3×4 / 5×1）**。
- **修复 3｜7 条事件 desc 过短（10–19 字）扩写至 20–30 字**：靖康之变 / 陈桥兵变 / 澶渊之盟 / 王安石变法 / 安史之乱 / 鸦片战争 / 开国大典。
- 数量变化：人物 72→**86**；`tools/selftest.js` 同步 4 处断言（86 位、id 唯一 86、首页弹层 86、统计 [24,100,86,2]），并改「圆明园无人物卡」断言为「反查含奕䜣」。
- `data/history.json` 已重建（188.2KB）并随仓库提交（jsDelivr 热更数据源）；`ui/preview/_bundle.js` 已重打包。
- 新增 14 位人物暂无专属配图，按 `eraImages` 回退链走朝代画/缩略图（实测：项羽→qin.jpg、蒋介石→landscape.jpg，无空图）；后续可用 `tools/add_person_art.py` 管线补专属图。
- 验证：`node tools/selftest.js` PASS 1780 / FAIL 0；`python tools/validate_miniprogram.py` 通过（13 页）。
- 遗留：59 条事件 details 仅 3 段（起因/经过/结局完整但偏短，与 4–5 段条目不齐），后续可统一补第 4 段「影响/评价」；新增人物配图未补；全部新增内容仍需正式发布前历史审校。

## 2026-10-31 · 搜索提速与空结果提示：实时检索 + 万级索引预构建（8x）

- **搜索页（pages/search）**：
  - 输入即搜：`onInput` 150ms 防抖后自动检索，不必点「搜索」；清空输入同步回热门页；`flushSearch()` 供键盘确认/热词/自测立即执行；`onHide/onUnload` 清理定时器。
  - 预建检索索引：模块级 `ensureIndex(history)` 一次性拼串 + 小写化（随数据中枢热替换整库重建），检索时对预生成串 `indexOf`，零拼串零分配。
  - 后端式返回提示：结果顶部新增 `.search-meta` 汇总行「已检索 100 史事 · 86 人物 · 26 朝代专题 · 命中 M 条」；空结果空态卡同样显示该汇总（`metaText`）。
- **资料库列表（pages/archive-list）**：
  - `buildIndex(items)` 在 head/全量回调时预生成每条的小写 haystack（标题+分类+摘要）；`applyFilter` 改为对索引做 `indexOf` + 循环收集，消除每按键 13,287 次拼串 + toLowerCase 的分配压力。微基准：每键过滤 12.6ms → 1.5ms（8x，真机差距更大）。
  - 空结果提示改为「已在 {{totalText}} 条资料中检索完毕，无匹配内容；换个关键词试试。」
- selftest +8 断言：检索汇总带库规模与命中数、空态命中 0 条、输入即排队（防抖）+ `flushSearch` 实时命中苏轼、资料库 haystack 预构建、检索无结果进空态、清空恢复全量。
- 说明：当前无真实后端，提示为前端模拟的「返回汇总」；`utils/remote.js` 注释已预留 09B NestJS 接入点，届时可替换为真实接口返回。
- 验证：`node tools/selftest.js` PASS 1788 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包。

## 2026-10-31 · 资料库「不断层」交付：连续前缀合并 + 残缺不落盘 + 退避重试逐块续传

- **修复断层根因**（`utils/apkData.js` `fetchParts`）：旧逻辑 `rows.filter(Boolean)` 拼接——part-2 失败时 part-3 顶上，列表中段直接少 200 条；且带洞合并结果会 `writeCache` 写入 index.json 缓存，7 天内重进页面都读残缺数据还被当完整数据（`partial:false`）。
- **新交付契约**：
  - 只合并「head + 连续成功前缀」：交付点永远落在完整块边界上（200/400/600…），绝不跳块开洞；
  - 残缺数据绝不落盘：全部分块到齐才写内存与 index.json 缓存，partial 数据只留在回调里；
  - 失败分块按 1.5s/4s 退避自动重试两轮（避开 jsDelivr 403 限流窗口），每接上一块立即再回调一次，列表平滑生长；两轮用尽仍缺则保持 partial，下次进入页面自动再补（head/已成功分块均命中内存，只重拉缺失块）；
  - 回调 info 增 `loaded`（已载入条数），`load()` 同步透传。
- **列表页适配**（`pages/archive-list`）：底部提示改「已载入 X / Y 条 · 正在补齐…」；`stalled` 判定从「第二次 partial 回调」改为「载入量较上次无进展」（旧判定在渐进交付下会误报），文案「分块补齐受阻 · 点按重试」；`haystack` 随每次渐进回调重建。
- selftest：mock `wx.request` 加 `mockRequest.apkFail(rel)` 注入点；quotes（677=200+200+200+77）模拟 part-2 首轮失败——断言首屏 200 → 连续前缀 400（且 `loaded=400`、条目全规范化）→ 绝不出现 477 开洞数据 → partial 时点缓存快照为空 → 重试后 677 完整交付且才写缓存；wars 契约断言更新为渐进交付（长度单调不减、块边界对齐）。PASS 1801 / FAIL 0。
- 验证：`node tools/selftest.js` PASS 1801 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包。

## 2026-10-31 · 全量数据网源对齐审校：yearText 统一 + 7 处跨生卒关联修正 + 新增寇准/唐玄宗/谢安

- **内部一致性脚本**（年份数值 vs 纪年文本、era 区间、人物生卒、relatedEvents 年份交叉）：从 56 项误报收敛到 11 项真实可疑，逐条人工+网源核查。
- **yearText 全量对齐**（100 条）：统一为「公元前N年 / 公元前N年（约）/ 公元N年」三种格式——修复 2 处缺「年」（公元前138、公元前119），37 处裸数字补「公元N年」前缀（25/73 原本已是公元N年格式）；「1860年10月18日」作为精确日期保留。事件页大字年份、时间轴卡片、首页今日史事文案自此格式一致。
- **事件年份逐条核对**：100 条全部与权威记载一致（武王伐纣 前1046、澶渊之盟 1005、郾城大捷 1140、虎门销烟 1839 等）；《授时历》1280 下诏颁行维持不变。86 位既有人物生卒年逐条核对无错（王羲之 303–361 等争议项取主流说法）。
- **relatedEvents 跨生卒修正（7 处）**：苏轼删去陈桥兵变/澶渊之盟/靖康之变（生卒 1037–1101 均不相干，仅留王安石变法）；王安石删澶渊之盟；成吉思汗删忽必烈定国号元（卒 1227）；宋应星删《本草纲目》成书（生于 1587）；武则天删进士科始设（605，未出生）；李世民删开元盛世（卒 649）；陶渊明删兰亭雅集（353，未出生）。
- **新增 3 位「正主」人物**（89 位），补上被修正事件的主角位：
  - **谢安**（320–385，东晋）→ 兰亭雅集（42 人名单确认与会）+ 淝水之战统帅；引言「小儿辈大破贼」《晋书·谢安传》；
  - **唐玄宗**（685–762，唐）→ 开元盛世缔造者 + 安史之乱当事人；引言 杜甫《忆昔》「忆昔开元全盛日」；
  - **寇准**（961–1023，北宋）→ 澶渊之盟力主亲征者；引言《咏华山》「只有天在上」。
  岳飞增联靖康之变（《满江红》「靖康耻，犹未雪」，1127 年时 24 岁从军背景成立）。
- **保留 2 处合理例外**并在脚本中标注：刘渊（卒 310）→永嘉之乱（316，其所建汉赵灭西晋）；徐光启（卒 1633）→《农政全书》成书（1639 遗著刊行）。
- 数据规模：人物 86→**89**；`data/history.json` 重建 192.4KB；selftest 数量断言 86→89（4 处）+ 苏轼/王安石/澶渊其时其人 3 处关联断言对齐。
- 验证：`node tools/selftest.js` PASS 1810 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包；对齐审计脚本复跑仅剩 2 项已标注例外。

## 2026-10-31 · 加载提速（热更链路稳态零开销）+ 无用交互清理

- **热更链路稳态提速**：
  - `utils/remote.js` 加模块级内存缓存：`shige_history_remote`（~192KB JSON）此前每次页面 `onShow` 的 `hd.refresh` 都要 `getStorageSync` 读盘 + 解析，`historyData.sameData` 还要做两次 `JSON.stringify` 对比——实测每次 onShow 隐性开销 ≈5.6ms（低端机更高）。现在首读落内存、引用直达，稳态切 tab 零 IO 零解析；`sameData` 加引用相等短路，稳态不再 stringify。
  - 「清除缓存」（profile `clearStorageSync`）后调用 `remote.resetMemory()`，内存缓存与 storage 同步失效。
  - 启动预热（3s 后 hd.refresh）不变；首读之后进任何页面 refresh 全部零成本。
- **无用交互清理**：
  - 删除发现页尾部占位文案「世纪 · 历史地图 · 更多专题，正在整理中。」（`.tba-note`，wxml+wxss）——对不可用功能的死承诺；
  - 搜索页新增关键词一键清除「×」（与资料库列表页一致）：`clearKeyword` 同步清 keyword/results/metaText 并取消防抖定时器，回到热门检索页。
- 交互盘点结论：13 页全部 bindtap 均有处理与反馈（toast/弹层/导航），无死链按钮；「搜索」按钮保留为显式触发（与输入即搜并存）。
- selftest +3 断言（清除按钮清空关键词/回热门页/汇总同步清空）。
- 验证：`node tools/selftest.js` PASS 1813 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包。

## 2026-11-11 · 更换小程序 AppID

- 将 AppID 由 `wxe61b785946958cc7` 更换为 `wx8abc71167197b4b9`。
- 涉及文件：`miniprogram/project.config.json`（`appid` 字段）、`AGENTS.md`（§4 运行说明 + §7 已知问题第 6 条）、`miniprogram/README.md`（导入说明 + 已知问题）。
- 已全仓 grep 复核：旧 AppID 无残留，新 AppID 5 处一致；`project.private.config.json` 不含 appid，无需改动。
- 遗留：新 AppID 归属与权限需在微信公众平台/开发者工具确认；正式发布前核对。

## 2026-11-11 · 首页字标「史页」改为「阅史记」

- 首页顶部字标文案变更：`pages/home/home.wxml` 的 `.brand` 由「史页」改为「阅史记」；同步 `pages/home/home.json` 的 `navigationBarTitleText`（自定义导航栏虽不显示，仍保持一致，避免分享/调试标题不符）。
- 网页预览同步：`ui/reference/home-v3.html` 顶部字标同改「阅史记」。
- 说明：仅改首页字标；其余页面（时间轴/发现/我的）顶部字标仍为各自页面名，`app.js` `globalData.appName`、分享标题、资料库/关于等其它「史页」文案未动（如需品牌全面更名请另行说明）。
- 验证：`node tools/build_preview.js` 重打包 OK；`node tools/selftest.js` PASS 1813 / FAIL 0。

## 2026-11-11 · 「我的」页新增开发者版权署名

- 页脚署名（`pages/profile/profile.wxml` + `.wxss`）：菜单卡之后新增居中竖排页脚——56rpx 细分隔线、「设计开发」疏排淡墨 + `@DING` 朱砂描边小印（楷体，呼应全站印章语言）、`© 2026 阅史记 · 版权所有`；字号均走 `calc(Nrpx * var(--fs, 1))` 随阅读字号缩放；`margin-top 46rpx` / `margin-bottom 72rpx` 留白，避免贴底。
- 「关于史页」弹层文案追加一段「设计开发：@DING　© 2026 阅史记 · 版权所有。」（`profile.js` onAbout）。
- selftest +1 断言（关于弹层含 `@DING` 与 `2026`）。
- 验证：`node tools/selftest.js` PASS 1814 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包。
- 遗留：真机核对页脚与固定 tabbar / 底部安全区的间距。

## 2026-11-13 · 品牌更名「阅史记」全量同步（分享标题 + 页面内文案）

- 背景：2026-11-11 仅改了首页字标，远端日志留口「如需品牌全面更名请另行说明」；本次拉取后全仓排查，确认 12 处分享标题与 7 处页面内文案仍为「史页」，首页分享卡片标题与首页字标不一致，故全量同步（用户确认）。
- 分享标题 11 文件 12 处改「阅史记」：home（一页一页读历史）/ timeline（时间轴上的中国）/ discover / person / event / period（`xx · 阅史记`）/ favorites / footprints（`我的xx · 阅史记`）/ archive 三页（`阅史记 · 资料库`等）。
- 页面内文案：资料库首页 hero「阅史记资料库」、列表页 cover-kicker、详情页来源行、发现页入口 kicker、「关于史页」菜单行与弹层标题改「关于阅史记」。
- 生成文案微调（保持节奏，非机械替换）：默认昵称「史页客」→「阅史客」（三字）；座右铭「一卷千年，灯下史页」→「一卷千年，灯下阅史」（保持 4+4 对仗）。
- 其他：`app.js` `globalData.appName` 死字段同步改「阅史记」（全仓无引用，仅保持一致）；`utils/entries.js` 资料足迹 sub 兜底改「阅史记资料库」；AGENTS.md §0 顶部加品牌更名说明（内部文档与 `shige_*` 存储 key 沿用旧名，新增面向用户文案一律「阅史记」）。
- selftest 同步：mock `appName` 与「关于史页」弹层断言改「关于阅史记」。
- 不动项：时间轴/发现/我的页顶部字标（远端有意保留各页名）、`shige_*` 存储 key、AGENTS.md 通篇旧称、`ui/neo/` 归档。
- 验证：`node tools/selftest.js` PASS 1814 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包 OK；全仓 grep 小程序目录无「史页」残留。
- 遗留：分享标题为纯文案变更无需热更 JSON；真机确认分享卡片展示正常。

## 2026-11-14 · 详情页新增「共此卷」分享卡片（海报 + 二维码，纯前端）

- 需求：详情页进入后新增分享面板，生成带二维码、含当前页面内容的分享卡片可保存转发。命名按用户要求弃用「分享」二字，采用「**共此卷**」（呼应「一卷千年，灯下阅史」座右铭，卷=史卷）。
- 覆盖四详情页：人物 / 事件 / 朝代 / 资料详情。入口在各页底部按钮区（person/event 的 foot-actions 加第三个按钮「共此卷」，event 页「回时间轴再看一眼」收字为「回时间轴」避免三按钮溢出；period 新增 foot-actions（样式对齐 event）；archive-detail 的 fav-row 改 flex 双按钮）。
- 面板（`app.wxss` 全局 `.ss-*`，视觉对齐 profile 的 info sheet）：grip + 标题「共此卷」+ 260×372px 海报 canvas + 提示行 + 「转寄好友」（button open-type=share 触发各页 onShareAppMessage）+ 「保存卡片到相册」。
- 海报（`utils/qrshare.js` drawPoster，旧版 canvas 接口）：题图（远端专属图按 360×360 裁中带防变形，本地图直接铺，加载失败画占位底）+ 朱砂 kicker（人物 · 北宋 / 史事 · 民国 / 大汉气象 / 资料 kicker）+ 宋体标题（超宽截断）+ 摘要两行折行 + 二维码 + 品牌行「阅史记 · 一页一页读历史」。各页 sharePayload() 提供 kicker/title/desc/img/path，onShareAppMessage 复用同源 path。
- 二维码：`utils/qrcode.js` 引入 qrcode-generator@1.4.4（kazuhikoarase，MIT，原样引入含 UTF-8 中文支持），本地编码绘制（66px、纠错 M、模块间 +0.3px 消白缝）。内容 = QR_BASE（`https://yueshiji.cn` 占位）+ 页面路径。
- **官方小程序码（太阳码）不可行说明**：生成必须 access_token（微信硬约束），云开发 / GitHub Actions / 自建后端均需额外开通或服务；按用户「只用当前环境、零开通、零第三方」约束，曾实现 GitHub Actions 预生成链路（gen_wxacode.js + workflow）后撤除。好友直达分享由「转寄好友」微信原生卡片承担；QR_BASE 将来若在公众平台配置「扫普通链接二维码打开小程序」（需已备案域名）后替换常量即扫码直达，无需改其他代码。
- 保存：canvasToTempFilePath 3 倍分辨率导出 → saveImageToPhotosAlbum；授权被拒 showModal 引导 → openSetting 回来自动重试一次。
- harness 升级：`setData` 支持 `a.b.c` 点路径（qrshare 依赖，真机语义一致）；`downloadFile` 远端专属图映射仓库本地文件（预览离线可画真图）；旧版 canvas 接口 mock（setFillStyle/setFontSize/setTextAlign/fillRect/fillText/drawImage→2d context）+ `canvas-id` 属性保留。
- selftest：mock createCanvasContext/downloadFile/saveImageToPhotosAlbum/openSetting + `assertSharePanel` 四页共用断言（打开/内容/绘制/保存/授权拒绝重试/关闭），+56 断言。
- 验证：`node tools/selftest.js` PASS 1870 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包；截图 29-person-share / 30-event-share / 31-period-share 核对（题图、kicker、标题、摘要、码、品牌行、面板文案全部正确）。
- 遗留：① QR_BASE 为占位域名，扫码暂不能直达（转发卡片不受影响），配置跳转规则后改一行生效；② downloadFile 合法域名需加 `gcore.jsdelivr.net`（海报远端题图拉取）；③ 真机核对旧版 canvas 绘制效果与 3x 导出清晰度；④ 小屏面板海报下「保存卡片」按钮需滚动可见（max-height 86vh + overflow）。

## 2026-11-14 · 分享海报新增农历日期与每日历史名句

- 需求：海报里加当前日期（农历）+ 有吸引力的历史句子，增强内容感。
- **每日历史名句**：数据源直接用项目内 89 位人物引文库（`data/history.js` 的 quote/quoteSource，全员有值）；`qrshare.dailyQuote()` 以公历年月日做种子确定性抽取（`y*10000+m*100+d` 模池长）——同一天所有用户/所有页面同一句、隔天自动换，与首页 `api.pickDaily` 同一设计思路。海报楷体两行折行显示 + 「—— 出处」淡墨小字。
- **农历日期**：引入 `utils/solarlunar.js`（solarlunar@2.0.1，yize/solarlunar，MIT，min 版原样引入；API 需三参数字调用）。海报底部信息区左二维码（54px）右双行日期：公历「2026年11月14日」+ 农历「农历丙午年 十月初六」（干支年 + 中文月日）。
- 海报复排版（260×424，原 372 加高）：题图 140（压缩）→ kicker → 宋体标题（`ctx.font` 设宋体）→ 摘要两行 → 细线 → 名句区（楷体 + 出处）→ 细线 → 底部信息区（码 + 公历/农历）→ 品牌行。按钮间距 20→14rpx 压缩面板高度。
- harness：canvas mock 的 `font` 属性用 defineProperty 穿透到 2d context（海报宋体/楷体生效）；build_preview 注册 solarlunar.js。
- selftest +20 断言：share.quote/quoteSource/lunarText/dateText 存在性与格式、dailyQuote 同日确定性 + 固定日期可复现、海报文字层计数提到 ≥8。
- 验证：`node tools/selftest.js` PASS 1890 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包；截图 29/30/31 核对——名句、出处、公历农历、二维码布局全部正确，同日跨页名句一致。
- 遗留：真机核对楷体（KaiTi）在旧版 canvas ctx.font 的实际渲染；名句池随人物库扩充自动扩容（historyData 热更即生效）。

## 2026-11-14 · 分享海报改版「宣纸笺」风格（对齐全站视觉语言）

- 需求：海报整体风格要贴合小程序的历史风格，之前白底海报偏现代。
- 改版要点（`utils/qrshare.js` drawPoster 重写）：白底 → **宣纸底 `#F6F1EA`**；顶部/底部**朱砂界格细线**（rgba 朱砂 55%，仿笺纸界格）；题图改**装裱式**——暖白 `#FCFBF8` 圆角裱底（quadraticCurveTo 模拟圆角，旧 canvas 无 arcTo）内嵌画心；落款区升级为「二维码（左）+ 公历/农历（中）+ **「史载」朱砂印章（右，`assets/seal.png` 114×197 竖长按比例 52px 高）**」——古籍落款押印布局；品牌行移至底线之上。
- mock 补齐：selftest 与 harness 的 canvas mock 加 `beginPath/moveTo/lineTo/quadraticCurveTo/closePath/fill`（roundRect 依赖；漏 lineTo 曾致绘制中断被 catch 吞掉，已在 catch 加 `console.error` 便于真机 vConsole 排查）。
- 验证：`node tools/selftest.js` PASS 1890 / FAIL 0；截图 29/30/31 核对——宣纸底、界格线、裱框题图、「史载」印、楷体名句、农历日期全部正确呈现，历史视觉语言与全站一致。
- 遗留：真机核对旧 canvas 圆角 path 渲染与印章 drawImage 清晰度。

## 2026-11-14 · 分享海报异常兜底固定图 + 多机型兼容自测

- 需求：① 自测多机型兼容；② 调用异常时展示预置的固定图（提前准备好），任何情况下用户看到的都是完整卡片。
- **兜底固定图**：`tools/gen_share_fallback.py`（PIL，simkai 楷体 + seal 印合成）生成 `assets/share-fallback.jpg`（780×1272 = 海报 260×424 的 3 倍，与 canvas destWidth 同倍率）——宣纸底、朱砂界格、裱框占位画心、「共此卷」楷体大字、通用名句「以千年为卷轴，读万古事」、「史载」印，全站风格一致；改文案重跑脚本即可复现。
- **降级链路（utils/qrshare.js）**：① drawPoster 抛异常 → catch 里 `share.fallback=true`，面板 canvas 自动切 `<image src="/assets/share-fallback.jpg">`（四页 wxml `wx:if/wx:else`）；② `canvasToTempFilePath` 导出失败或已降级 → `saveFallback()`：FileSystemManager 读包内兜底图（`/assets/...` 与 `assets/...` 两级路径尝试，兼容各基础库版本）→ 写 `wx.env.USER_DATA_PATH` → saveImageToPhotosAlbum 转存相册（saveImageToPhotosAlbum 不接受代码包路径，必须 FSM 中转）；授权引导逻辑抽为 `writeAlbum` 共用。
- **多机型兼容自测**：preview_shots 支持 per-shot 视口（第三列），新增 4 场景——32-person-share-se（iPhone SE 375×667）/ 33-period-share-se / 34-person-share-max（430×932）/ 35-archive-share-max。核对：三档机型面板均无破版，小屏靠 `max-height 86vh + overflow-y` 滚动可达「保存卡片」按钮，大屏一屏放下全部元素。
- selftest +12 断言：导出失败 → 兜底图经用户目录转存相册；降级态直接保存兜底图；harness/selftest mock 补 `wx.env`、`getFileSystemManager`（readFile/writeFile）与 `canvasToTempFilePath` fail 开关。
- 验证：`node tools/selftest.js` PASS 1902 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包；35 张截图全部成功。
- **离线不可自测、需真机验证的兼容项**（微信开发者工具多机型真机预览时核对）：旧版 canvas 接口圆角 path 与楷体（部分安卓无 KaiTi 回退默认字体）、seal.png 透明通道绘制、destWidth 3x 导出在低端机内存、FSM 代码包路径两级尝试的实际命中、分享面板与各机型底部安全区。

## 2026-11-14 · 分享链路零依赖改造（去 downloadFile 白名单 / 去占位域名）

- 约束重申：所有方案只用当前环境可自测完成，不需要额外开通、不引入第三方服务。据此清掉分享链路残留的两处「待配置」依赖。
- **远端题图：downloadFile → wx.getImageInfo**。downloadFile 受 downloadFile 合法域名限制（需公众平台配置）；getImageInfo 官方明确不受域名白名单限制，零配置可用，且顺带返回真实宽高——drawCover 改为按真实尺寸动态裁中带（cover），横幅画/方图都能精准裁切（未知尺寸的远端专属图仍按 360×360 估计兜底）。
- **二维码内容：占位域名 → 页内路径文本**。原 QR_BASE=`https://yueshiji.cn` 是「等待公众平台配置」状态；改为编码「阅史记：pages/person/person?id=su-shi」——扫码即可读出页面位置，零依赖。onShareAppMessage 与 qrText 仍同源（转发 path = 码文本去「阅史记：」前缀）。QR_BASE 常量删除。
- mock 同步：selftest/harness 删 downloadFile mock，加 getImageInfo mock（harness 继续映射仓库本地文件保证离线截图有真图；selftest 用 netFail 开关覆盖失败场景）。
- 验证：`node tools/selftest.js` PASS 1902 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包；35 张截图（含 SE/标准/ProMax 三档机型）全部成功。
- 遗留：仅剩真机项（旧 canvas 渲染细节），分享功能全链路已无任何需开通/第三方依赖。

## 2026-11-14 · 主包瘦身 123KB（修复 80051 超限 2152KB > 2MB）

- 现象：微信开发者工具预览/上传报「错误码 80051，source size 2152KB exceed max limit 2MB」——分享功能三轮新增（qrcode.js 56KB + solarlunar 14KB + share-fallback.jpg 56KB + qrshare 16KB）把主包顶过了 2MB 上限。
- **① 资料库自抓图清单移出主包（-176KB，最大头）**：`utils/archiveArtRemote.js`（176KB 纯 id 数据，6,406 条）→ `data/img/archive/art-remote.json`（在 packOptions.ignore 的 data/img 下，jsDelivr 提供）；`utils/archiveArt.js` 改远端按需加载（内存 + `shige_art_remote` 7 天本地缓存 + app.js onLaunch 3s 静默预取）；清单未就绪/无网时 `remoteImage` 返回 ''（画片隐藏）——与远端图本身无网不可用的降级一致。`archive-detail.js` apply 后 `archiveArt.ensure` 重算 art（清单就绪后头卡画片补显）；selftest 加 `_setRemote` 注入口（从仓库 JSON 读入）。
- **② qrcode.js 裁剪（56→38KB）**：删 DOM/GIF 输出区块（_this.createTableTag/SvgTag/DataURL/ImgTag/ASCII/renderTo2dContext、qrKanji、byteArrayOutputStream/base64/gifImage 工具），保留编码核心 + UTF-8 支持 + UMD。首轮裁剪误伤内层工厂闭合（`return _this; };` 在 734-735），用括号深度追踪定位后从 git 恢复原版按正确边界（459-733、1755-2245）重裁，node 验证中文/长文本编码完整。
- **③ share-fallback.jpg 重生成（56→19KB）**：PIL 尺寸 3 倍降 2 倍（520×848）+ q75 optimize。
- **④ 两张无透明 PNG 转 JPG（72→13KB）**：scroll-accent.png（40KB，资料库分类题图）/ avatar-scholar.png（32KB，默认兜底头像）均为 RGB 无 alpha → JPG q82/85，引用同步（archiveImages.js/profile.js），selftest 两处断言同步。
- 体积核对：主包估算 2152KB → **2029KB**（余量 19KB；估算口径与微信报错数字差 1KB，可信）。paintings 24 张已高度优化（重压反而 +124KB，不再动）。
- 验证：`node tools/selftest.js` PASS 1903 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包；35 张截图全过。
- 遗留：主包余量仅 19KB——**后续往主包加内容/素材前必须先核对体积**（数据 minify 化是下轮备选，但 history.js/history-extra.js 是手工内容种子，压缩会破坏维护 diff，暂不动）；开发者工具重新预览确认 80051 消失。

## 2026-11-14 · 分享面板按钮同行历史化 + 海报题图贴顶 + 修复面板被 tabbar 遮挡

- 需求：① 两枚按钮大小一致、同一行；② 按钮设计为历史风格；③ 海报最顶部为当前页相关图。
- **按钮同行 + 历史风格**：四页 `.ss-actions` flex 行内两枚等宽按钮（`flex:1`，78rpx 高，39rpx 圆角胶囊），文案「转 寄 好 友」/「保 存 卡 片」（疏排楷体）；风格对齐返回胶囊语言——主按钮墨色渐变底 + 赭金细边 + 内高光，次按钮暖纸渐变底 + 赭金细边（app.wxss）。
- **海报题图贴顶**：题图从「28px 边距 + 暖白裱框」改为贴顶全幅 bleed（0,0,260,150），朱砂界格线改压题图底边；内容区（kicker/标题/摘要/名句/落款）坐标整体上移重排；删除与按钮语义重复的面板提示行。
- **顶部相关图保障链**：远端题图 `getImageInfo` 失败时回退 `sharePayload().imgFallback`（person/event 用本地朝代画 PERSON_ART/eraImage，period/archive 用 palace/cover 本地图），再失败才画占位底——最顶部始终是当前相关图。
- **修复面板被 tabbar 遮挡（真机+预览同因）**：面板原在 `.screen` 容器内，而各页 `.screen { z-index: 2 }` 创建层叠上下文，把面板 z-120 封印在内——custom-tab-bar(z-10) / harness tabshell(z-10) 在外层恒压面板（按钮被盖）。修复：ss-layer 移出 `.screen` 挂到 page 根直下，z-120 全局生效盖过 tabbar。用浏览器 elementsFromPoint + z-index 动态实验定位（先疑似 harness 失真，后证实真机同因）。
- 验证：`node tools/selftest.js` PASS 1903 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包；截图核对——SE/标准/ProMax 三档按钮同行等宽可见、题图贴顶、面板盖 tabbar 全部正确。
- 遗留：真机确认楷体按钮字与渐变渲染；小屏面板滚动余量已足够（删提示行后单屏容纳）。

## 2026-11-14 · 海报卷轴化：轴杆 + 竖排透背字（历史背景风格）

- 需求：海报背景设计为历史卷轴或历史背景文字风格。
- **卷轴形态（drawPoster）**：海报顶/底各加一根**深木墨色轴杆**（8px，纯色分段模拟圆柱高光/阴影——旧 canvas 无渐变 API，两端轴头深色端块），题图成为「卷首展开图」，宣纸底为展开卷面；底部朱砂界格线移至底轴杆上缘。
- **背景历史文字**：内容区右缘竖排「阅史记」三字淡墨透背字（楷体 17px，rgba 0.055，逐字 fillText 竖排）——宣纸透背书法质感，呼应全站 paper-bg 暗纹语言，不占内容空间。
- 兜底固定图同步：`tools/gen_share_fallback.py` 加同款轴杆 + 竖排透背字，元素 y 随卷轴结构整体下移，重生成。
- 验证：`node tools/selftest.js` PASS 1903 / FAIL 0；`node tools/build_preview.js` 重打包；截图核对——苏轼卷首画/西汉卷首图 + 顶底轴杆 + 右缘透背字 + 同行按钮全部正确，卷轴意象成立。
- 遗留：真机核对轴杆纯色分段高光的观感（若发实可改图片轴杆材质）。

## 2026-11-14 · 海报题图兜底卷首图（灰块占位升级为预置历史视觉图）

- 需求：当前图获取不到时放一张预置兜底图，不留灰块。
- **新增 `assets/share-cover-fallback.jpg`（7.6KB，520×284 = 题图区 2 倍）**：PIL 生成（`tools/gen_share_fallback.py` 一次输出两张）——宣纸底 + 居中「史载」朱砂大印（卷首钤印）+「阅史记 · 卷首」楷体题字 + 上下界格线，全站视觉一致。
- **接入（qrshare.drawPoster）**：题图全链路（远端 getImageInfo → imgFallback 本地朝代画）都未取到时，原「灰底 + 阅史记字样」占位改为 `drawImage(FALLBACK_COVER)` 卷首兜底图——海报顶部任何异常下都是完整历史视觉。包内资源 drawImage 几乎不会失败，兜底链至此闭环：远端图 → 本地朝代画 → 卷首兜底图。
- 体积：主包 2029→2039KB（余量 9KB，2 倍分辨率控制住体积；3 倍版曾 13.5KB）。
- 验证：`node tools/selftest.js` PASS 1903 / FAIL 0；`node tools/build_preview.js` 重打包；35 张截图全过；兜底图视觉单独核对。
- 遗留：主包余量 9KB——新增主包资产前必须先核对体积（见 AGENTS 体积预算条款）。

## 2026-11-14 · 海报改版立轴挂画：人物图完整展示 + 底部虚化渐隐 + 绫边天地杆

- 需求：更古风；人物图不要变形，改成完整展示 + 底部虚化的状态；海报边缘做出卷轴质感。
- **立轴挂画形态（drawPoster 重排）**：天杆/地杆（深木色横杆，地杆两端轴头圆点 `ctx.arc`）+ 左右绫边（暗褐绢色 12px + 内侧赭金线）+ 宣纸卷面（236px 宽）——传统立轴结构。
- **人物图完整展示不变形**：drawCover 从 cover 裁中带改为 **contain 完整展示**（`scale = min(dw/iw, dh/ih)` 居中），人物全身可见；`loadImg` 统一走 getImageInfo 拿真实宽高（本地图/远端图都支持），imgFallback 回调同步带宽高。
- **底部虚化渐隐**：题图下缘 24 行逐行覆盖宣纸色（rgba alpha 0→0.95 递增，旧 canvas 无渐变 API 的替代实现），图片底部融入卷面——同人物页头卡「暖白渐隐」语言。
- 内容区坐标整体适配卷面（236 宽），落款/印章/透背字对齐绫边内缘。
- mock 补齐：selftest/harness 的 canvas mock 加 `arc`（轴头依赖；漏加曾致绘制中断）。
- 验证：`node tools/selftest.js` PASS 1903 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包；截图核对——立轴形态/人物完整/渐隐/按钮同行全部正确。
- 遗留：真机核对 24 行渐隐的渲染平滑度（若出现条纹可改为图片蒙版方案）。

## 2026-11-14 · 分享码升级官方太阳码：Actions 预生成 + jsDelivr 分发（解封「零第三方」决策）

- 需求：用户要求分享海报改为官方太阳码（小程序码）。此前的「零开通、零第三方」约束由用户主动解封，选择 **GitHub Actions 自动生成** 通道；小程序**已正式发布**；覆盖全部 4 类详情页（含资料库全量）。
- **架构**：数据变更 push main → Actions 跑 `tools/gen_wxacode.js`（stable_token → getwxacodeunlimit，width=280/check_path/env_version=release）→ 码图提交 `data/img/wxacode/<分组>/<id>.jpg`（主包外，与远端图同模式）→ jsDelivr（gcore）分发 → 海报落款区 `drawImage` 直绘码图；主域名失败换 testingcf 重试一次（仿 eraImages.altArt），仍未取到保持**本地编码二维码兜底**（qrTextOf 不动）——离线/CDN 失败零劣化。
- **新增 `utils/wxacode.js`（共享编码模块，Node 可直接 require，两端单一样式来源）**：
  - scene 规范（≤32 可见字符）：`p=<id>` / `e=<id>` / `d=<id>` 三主库页直存；archive 页 `g=<栏目短码>&i=<id>`，短码表 f/m/v/w/y/q/n/p/c + ps/pc/pw/pq/pf（poems 五体裁），cards 另带 `&t=<分类key>`；
  - **超限 id 方案**：figures 2023 条 + emperors 344 条 id 超 26 字符（含 4 条带 `·` 不在 scene 字符集）→ `g=<短码>&h=<sha1 前 12 位 base36>`，扫码后拉 `idx/<栏目>.json`（{hash: id} 清单，7 天 storage 缓存 + 失败重试一次）还原 id 再走 apk.find。**hash 对不变 id 恒定 → scene 永不漂移 → skip-if-exists 增量生成恒安全**（曾评估序号 rank 方案，因数据插入会漂移弃用）；
  - `mergeScene(options)`：页面 onLoad 一行接入，普通跳转原样透传；`codeUrlOf(path)`/`altCodeUrl()` 海报码图 URL；`resolveIndex(kind, hash, cb)` idx 还原。
- **页面接入（各 1-2 行）**：person/event/period onLoad `this.curId = wxacode.mergeScene(options || {}).id`；archive-detail onLoad 拆 boot()——`wxacodeHash` 存在时先异步还原 id 再 fetch（cards 的 type 由 scene `t` 恢复，poems/标准栏目无 shard 走索引定位，复用既有回退链）。
- **qrshare.js**：open() 并行装载码图（主→备域名，静默失败），drawPoster 落款区 `share.codeImg ? drawImage : 本地编码`分支，其余海报结构不动。
- **`tools/gen_wxacode.js`**：清单构建（history.js 三库 213 + data/apk 全栏目 39,067，共 39,280 张，`--dry` 全量校验 scene 非法 0）；stable_token 普通模式；skip-if-exists 增量 + 并发 4 × 150ms 节流；错误阶梯：40001 重取 token / 45009 退避 30s / 40129·41030 记录继续 / **89503 提示管理员确认并 30s 轮询重试** / 40164 白名单指引后退出；`--only / --force / --prune`；idx 清单随生成写入。
- **`.github/workflows/wxacode.yml`**：push main 触发（paths 限数据文件 + wxacode.js，天然免疫码图自触发）+ workflow_dispatch（--force 输入）；commit 用 github-actions[bot] + [skip ci]。全量首跑约 50-65 分钟，增量秒级。
- **IP 白名单现实**：stable_token 同样校验（40164），Actions 出口 IP 动态无法加白 → 依赖 89503 管理员确认流程（微信推送给管理员确认后放行，换 IP 再确认）。退路：同一脚本本地跑（仅生成时需要）。
- **体积**：wxacode.js 9.2KB 进主包 → 2039→2041KB（余量 7KB，2MB 上限）；码图 ~39,280 × 4-6KB ≈ 仓库增重约 180MB（包外，不影响小程序包体）。
- selftest：canvas mock getImageInfo 加 wxacode URL 分支（codeFail 开关）+ wx.request 加 idx 清单桩；新增 37 断言——scene 编解码 round-trip（含超限 hash、非法拒绝）、mergeScene 透传/补参、codeUrlOf 四页分组、altCodeUrl、resolveIndex 命中/缓存/未命中、person 页扫码 onLoad 等价、drawPoster 双分支（码图 drawImage / 本地二维码模块填充）。
- 验证：`node tools/gen_wxacode.js --dry` 清单 39,280 张与资料库统计逐项吻合；`node tools/selftest.js` PASS 1940 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包。
- 遗留：① 用户需在 GitHub Secrets 配 `WX_APPSECRET` 并手动触发 workflow 完成真码生成（首跑按日志提示完成管理员确认）；② 真机扫海报太阳码验收四类页面直达（重点抽验 figures/emperors 超限 hash 条目与 cards 分类条目）；③ 主包余量仅 7KB，新增主包内容前必须先核对体积；④ 数据下线的码图需 `--prune` 清理（workflow 默认不带）。

## 2026-11-14 · 分享海报高清化：canvas 2d 迁移 + 宣纸纹理统一

- 需求：用户反馈海报模糊、文字与界面元素需高清；背景要与小程序整体一致用宣纸。
- **模糊根因**：旧版 canvas 的绘制缓冲 = 元素 CSS 尺寸 × 设备像素比，随设备浮动——低像素比设备/工具上 260×424 缓冲被 3 倍拉伸导出成 780px，必然发虚。
- **canvas 2d 迁移（utils/qrshare.js 重构）**：`type="2d"` + 固定 4.5 倍缓冲（1170×1908，与 dpr 无关），全部绘制坐标按 260×424 逻辑书写、`ctx.scale(4.5)` 一次放大；导出传节点本身按缓冲原生分辨率（相册里 1170×1908 全高清）。旧 API 的 setFillStyle/setFontSize/setTextAlign → fillStyle/font/textAlign 属性（fontSize 并入 font 字符串，字体栈与 app.wxss 同源：标题宋体/名句楷体），删除 ctx.draw()（2d 即时渲染）。
- **节点获取改为每次绘制重新查询**：`getCanvasNode`（SelectorQuery node）→ `frameCanvas`（设缓冲+scale）。不做跨绘制缓存——真机 wx:if 节点持久、查询开销可忽略；**harness 的 setData 是整页 innerHTML 重建，canvas 元素会被换掉**，缓存节点会画到已分离元素上（曾致预览白板）。save() 同样查询节点，缓冲尺寸不符时先重画一帧再导出，避免导出空白。
- **图像装载**：2d drawImage 需要 image 对象 → `loadCanvasImg` 走 `canvas.createImage()`（本地图/远端图均支持，不受域名白名单限制），模块级按 src 缓存（失败记 ok:false 不重试）+ `resetImgs` 供测试重置；题图/太阳码/印章/宣纸/兜底卷首五类图统一走它。绘制中只读缓存（`peekImg`），加载统一在 `preloadPosterImgs` 预取步骤发起、就绪后触发下一轮重绘——消除"同步加载回调→递归重绘"导致的同帧多层互相覆盖。
- **宣纸纹理统一**：卷面先铺 #F6F1EA 底色，再 aspectFill 居中裁切绘入与全站页面同源的 `assets/paper-bg.jpg`（clip 防溢出）——海报卷面与各页 `<image class="paper-bg">` 同一张图同一铺法，零新增资产零体积成本。
- **四页 wxml**：`<canvas canvas-id>` → `<canvas type="2d" id>`（person/event/period/archive-detail）。
- **mock/harness 升级**：selftest 的 createCanvasContext 旧桩 → createSelectorQuery + mock 节点（计数 ctx：fillRect→fills/fillText→texts/drawImage→images 逐次更新 mockPoster，2d 无 draw()）+ createImage 同步 onload（netFail 远端失败 / codeFail 太阳码失败开关）；canvasToTempFilePath 桩改校验 {canvas} 签名。浏览器 harness 桥从「旧 API→DOM canvas」改为「SelectorQuery→真实 canvas 节点 + createImage 包装原生 Image（实例上拦截 src 做仓库路径映射；包装对象会被原生 drawImage 拒绝，曾致预览降级）」。
- **兜底图 2× 重生成——评估后跳过**：share-cover-fallback 1.7× 放大可接受；主包余量仅 7KB 且本机无 KaiTi 字体（Songti 代替会改变定稿视觉），收益不抵风险。
- 验证：`node tools/selftest.js` PASS 1940 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包；`preview_shots.js` 35 张全过——浏览器实测海报：立轴/宣纸纹理（像素方差确认）/题图 contain/楷体名句/二维码/史载印全部正确，canvas 缓冲 1170×1908 零报错；主包 2044KB / 2048KB（余量 4KB）。
- 遗留：① 真机核对 4.5 倍缓冲的绘制性能与导出清晰度（低端机首绘 1170×1908 内存约 9MB，可接受）；② 主包余量仅 4KB——新增主包内容前必须先核对体积；③ 太阳码图就绪后海报自动由本地二维码切换为太阳码（Actions 码图合入后生效）。

## 2026-11-15 · 海报定稿「无码纯卡片」：移除二维码/太阳码绘制

- 需求：用户定稿「取消二维码只要卡片」——海报不再绘制任何码（太阳码与本地编码二维码都不画），只保留卡片本体。
- **qrshare.js 瘦身**：删除太阳码装载链（startCodeChain/codeImg）与本地二维码绘制分支（encode/qrTextOf），`utils/qrcode.js`（qrcode-generator@1.4.4，38KB）随之整体移出主包并删除文件；落款区改为「公历/农历日期（左）+『史载』朱砂印（右）」，日期从 x=90 移到 x=36 对齐分隔线。`utils/wxacode.js` 与四页 onLoad 的 `mergeScene` 扫码进入支持**保留**（历史流传的太阳码仍可扫入）；Actions 太阳码生成链路（workflow + gen_wxacode.js）保留但已无 UI 消费方，不需要时可删 `.github/workflows/wxacode.yml` + `tools/gen_wxacode.js` 停用。
- selftest：断言随码废弃 8 条（qrText×3、二维码模块填充、太阳码 drawImage 分支×4），改为「基础绘制层 fills>30 + 题图/印章 images≥2 + 转发 path 与 sharePayload 同源」；新增「海报无码定稿：面板不再有 codeImg/qrText 状态」断言；mock 清理 codeFail 开关。
- 验证：`node tools/selftest.js` PASS 1932 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包；preview_shots 35 张全过——海报无码、日期落款左移对齐、宣纸纹理/题图/名句/印章全部正确；主包 2044→2005KB（余量 4→43KB）。
- 遗留：真机核对无码版海报视觉与保存导出；若确认永久不要太阳码可删除 Actions 链路（workflow、gen_wxacode.js、GitHub Secrets 里的 WX_APPSECRET）。

## 2026-11-15 · 停用太阳码 Actions 触发（链路脚本保留）

- 需求：海报定稿无码后，用户在「保持现状/删除链路/停用触发」三选一里选**停用触发**。
- `.github/workflows/wxacode.yml` 的 `on:` 触发块（push paths + workflow_dispatch）整段注释，workflow 不再自动/手动运行；`tools/gen_wxacode.js` 与 `utils/wxacode.js` 原样保留。重新启用：取消注释并 push（secret `WX_APPSECRET` 与 89503 管理员确认流程照旧）。
- AGENTS.md 太阳码条目同步更新。无需跑 selftest（无小程序代码改动）。

## 2026-11-15 · 海报去边框定稿：整张宣纸 + 古风文字背景

- 需求：用户要求「海报边框取消，跟当前程序一样使用宣纸背景，增加一些文字背景进去看着有古风特色」。
- **去边框（paintPoster 重排）**：删除立轴形态的天/地木杆、地杆轴头、左右绫边与内金线；宣纸改为**整张全幅**（底色 + `assets/paper-bg.jpg` aspectFill 全画布，与各页背景同一张图同一铺法）；题图/水印/印章坐标同步去 RIB 偏移（题图 x=14 宽 232，右缘水印 x=W-12，印章 x=W-14-w）。
- **古风文字背景三组（2026-11-15 定稿新增）**：①右缘竖排「阅史记」淡墨透背字（原有，去框后 x 调整）；②右缘增两列竖排座右铭「一卷千年」「灯下阅史」（Kaiti 15px，alpha 0.075，古籍竖读右起与「阅史记」连成一组）；③「史」字 96px 淡朱砂大水印（alpha 0.05）压名句区右侧。
- selftest：fills 阈值随去框调整（>30→>20，纸底/渐隐/细线共 27 次）。
- 验证：`node tools/selftest.js` PASS 1932 / FAIL 0；`python tools/validate_miniprogram.py` 通过；`node tools/build_preview.js` 重打包；preview_shots 35 张全过；浏览器实测——无边框宣纸、三列古风竖字、「史」水印、日期落款、史载印全部正确；主包 2005KB 不变。
- 遗留：①兜底静态卡（share-fallback.jpg）仍带旧卷轴杆视觉，仅在 canvas 异常降级时出现；本机无 KaiTi 字体（改用 Songti 会变定稿视觉）+ 主包余量 43KB，重新生成需权衡；②真机核对文字背景在 4.5 倍缓冲下的淡墨层次。

## 2026-11-15 · 海报题图重设计：装裱式画心（用户反馈「图片感觉不太好」）

- 需求：用户觉得海报顶部图片观感不好，要求再设计。旧版题图 contain 直接画在宣纸上，方图/横图留白两侧，像「图浮在纸上」。
- **装裱式重设计（paintPoster）**：暖白裱底卡（#FCFBF8，18,16 起 224×132 圆角 8）+ 墨色外框线（rgba 墨 0.16）+ 朱砂内框线（rgba 朱砂 0.22，双线装裱语言）+ 画心 contain 完整展示（28,24 起 204×116，不变形不裁切）——contain 留白成为装裱留白；删除原底部虚化渐隐（裱框取代其过渡职能）。新增 `roundRectPath` 助手（quadraticCurveTo 模拟 arcTo，兼容旧 webview）。
- selftest：mock ctx 补 stroke()（漏加曾致绘制中断被 catch 降级）；fills 断言改 >= 3（纸底/装裱/分隔细线）。
- 验证：`node tools/selftest.js` PASS 1932 / FAIL 0；build_preview 重打包；preview_shots 35 张全过，苏轼题图入裱、古风文字背景、日期/印章视觉核对正确。
- 遗留：真机核对裱框线宽（逻辑 1px × 4.5 缓冲）渲染粗细；兜底静态卡仍带旧卷轴视觉（同前条遗留）。

## 2026-11-15 · 海报按用户参考稿 1:1 重排版（260×563）

- 需求：用户提供参考稿（history_poster_yueshiji.png，1125×2436），要求按该风格 1:1 设计海报。
- **画布改比例**：260×424 → **260×563**（与参考稿同比例；缓冲 4.5×=1170×2534，导出原生分辨率；app.wxss .ss-canvas 高度同步 563px，面板 86vh 内滚动）。
- **版式复刻（paintPoster 重写）**：①顶部朱砂「阅史记」品牌题字 + 小红横线；②大幅圆角卷首画卡（纸白卡底 + 画心 cover 裁切铺满不变形——参考稿即裁切铺满，替代此前 contain 装裱方案）+ 左上朱砂竖排画名签（白字，取标题前 4 字，仿参考稿「大禹治水」签）；③两侧古风竖排：右「读史可以明智/知古可以鉴今」、左「以史为鉴/与古为新」（宋体 8px 淡褐）；④史事 kicker 朱砂 + 两侧短线（2d measureText 量宽定位，mock 补 measureText）；⑤宋体大标题 24px；⑥摘要两行；⑦名句卡（纸白圆角 + 楷体名句 + 出处 +「史载」印入卡右，仿参考稿）；⑧手绘日历小图标 + 公历/农历落款；⑨底部千里江山淡彩晕染带（landscape.jpg alpha 0.16 cover 填充 + 顶缘 24 行纸色渐隐）；品牌行删除（顶部题字承担品牌，参考稿无品牌行）。古风竖排/「史」水印/座右铭列被参考稿元素取代。
- 验证：`node tools/selftest.js` PASS 1932 / FAIL 0（断言更新：fills>6 版式基础层、images≥4 纸纹/题图/山水/史载印）；validate 通过；build_preview 重打包；preview_shots 35 张全过——辛亥革命事件海报与参考稿逐层对照：题字/画签/竖排/短线/标题/名句卡/日期/山水带全部对位。
- **追改（同日）**：用户对照参考稿反馈「差别太大」——底部山水几乎不可见。定位：landscape.jpg 左半段多为水面，整图 cover 填充后带内上段是空水面。改法：源裁切千里江山图右段山势密集区（sx=300,sw=420 源像素）+ alpha 0.16→0.32 + 渐隐带 24→36 行——底部山水密度与参考稿对齐（色彩为青绿淡彩，参考稿为灰墨，素材所限）。
- 遗留：①真机核对 563px 画布在 SE 小屏面板的滚动体验；②兜底静态卡比例仍为旧 260×424 版式（仅降级可见，已列权衡）；③cover 裁切铺满对极窄竖图会裁两侧（现库内图均为横/方图，无实际影响）。

## 2026-11-15 · 海报底图换用户定稿参考图（题字/山水烧图，底部加落款文字）

- 需求：用户提供新参考底图（history_landscape_background_with_title.png，1440×2560——「阅史记」题字、顶部水墨瀑布山水、中部留白、底部群山均已烧在图内），要求换此背景并在底部加当前程序的文字。
- **底图资产**：PNG 7.6MB → sips 转 JPG 936×1664 q58（292KB）→ `data/img/poster/poster-bg.jpg`（主包外，与配图同模式）经 jsDelivr 远端加载（createImage 不受域名白名单限制）；离线未装载时回退纸底纹理（paper-bg.jpg）打底，功能零劣化。
- **paintPoster 改造**：①底图整幅 aspectFill 铺底（侧边裁 28px，题字/山水居中保留）；②删除手绘「阅史记」题字+红横线（底图已烧，曾致重影）；③正文下移进底图留白区（kicker 226→296、标题 254→324、摘要 280→350、名句卡 306→368，避免压在底图山水上不可读）；④**底部落款**：日历图标+公历/农历移至 y≈500（压底图群山）+ 品牌行「阅史记 · 一页一页读历史」y=549；⑤删除千里江山晕染带（底图自带山水）。
- 验证：`node tools/selftest.js` PASS 1932 / FAIL 0；validate 通过；build_preview 重打包；preview_shots 35 张全过；浏览器实测商汤灭夏事件海报——底图题字/瀑布山水/留白排版/群山落款全部对位，无重影。
- 遗留：①底图走 jsDelivr，首次打开海报需网络（未装载时为纸底兜底版式）；②真实设备核对底图清晰度（936 宽对 1170 缓冲为 1.25 倍放大，水墨画可接受）。

## 2026-11-15 · 海报回退定稿「宣纸笺初版」（无码，1:1 还原）

- 需求：参考底图版式体验后，用户定稿「还是使用之前的版本最早的海报版本」；经确认指**宣纸笺初版**（2026-11-14 d1dcf4a 那版），且延续无码决定（不恢复二维码）。
- **版式 1:1 还原（paintPoster 按 d1dcf4a 原坐标移植到 canvas 2d 架构）**：画布 260×563 → **260×424**（app.wxss 同步）；宣纸底 + 顶/底朱砂界格细线（rgba 朱砂 0.55，y18/H-16）+ 装裱式题图（暖白裱底 16,28,228×130 r6 + 画心 24,36,212×114 cover 裁中铺满，首绘未就绪画米色占位）+ kicker（IMG_H+44）+ 宋体标题（IMG_H+70）+ 摘要两行（IMG_H+92）+ 分隔细线 + 每日名句两行+出处（IMG_H+144）+ 分隔细线 + 落款区（公历/农历 x=30 左对齐——无码版去掉原二维码槽位后的自然对齐 + 「史载」印右侧 52px 高）+ 品牌行（H-24）。删除：参考底图整幅铺底、两侧古风竖排、「史」水印、底部山水晕染带（data/img/poster/poster-bg.jpg 资产保留在仓库备用）。保留：canvas 2d 高清架构、wxacode 扫码进入支持、createImage 预取/缓存机制。
- selftest：断言随版式调整（fills≥5 宣纸/界格/装裱/细线、images≥2 题图+史载印）。
- 验证：`node tools/selftest.js` PASS 1932 / FAIL 0；validate 通过；build_preview 重打包；preview_shots 35 张全过——宣纸底/界格线/装裱题图/名句/落款/品牌行与初版逐项对位。
- 遗留：真机核对 424 高画布与导出清晰度（2d 固定缓冲 1170×1908 不受本次回退影响）。

## 2026-11-16 · 微信隐私提示与海报保存授权

- 需求：根据微信《用户隐私保护指引》完善通知与官方开发指南，增加隐私提示弹窗。
- 新增全页面共用原生组件 `components/privacy-popup/`，13 页全部挂载，包括分享直达的详情页。暖白圆角卡、朱砂同意按钮、既有史载小印；字号跟随设置，正文滚动，按钮在正文外固定可达。我的页新增正式指引入口。
- `utils/privacy.js` 在应用启动时只注册一次 `onNeedPrivacyAuthorization`，避免覆盖式监听被常驻 tab 抢占。首次查询微信 `getPrivacySetting`，仅待授权时提示；同意仅由 `agreePrivacyAuthorization` 原生事件同步，不以本地 storage 记录代替平台状态。
- 拒绝仍允许普通阅读，同会话切页不重复打扰；保存海报统一先 `requirePrivacyAuthorize`，拒绝仅取消保存，同意后继续。隐私拒绝不误导至相册设置。多个待授权请求合并响应，换页/卸载结算旧回调；先 resolve 再卸载同意按钮。异步初查防止覆盖用户刚作出的拒绝。
- 网页 harness 新增原生组件生命周期与授权模拟，`?privacy=1` 可预览待同意状态。截图新增 36 首页、37 小屏特大字号详情、38 拒绝后继续阅读，共 38 张。
- 验证：`node tools/selftest.js` PASS 1932 / FAIL 0；`node tools/privacy_selftest.js` 13 组通过（含真实海报保存调用链）；13 页静态校验通过；38 张截图生成并核对新弹窗。浏览器实测「拒绝 → 正常阅读 → 共此卷 → 保存再次提示 → 同意模拟保存成功」。
- 后台待办：TD 在公众平台现网与提审版本的隐私指引中声明「使用你的相册（仅写入）权限」，用途为保存用户主动生成的分享海报；如实填写主体与联系方式。代码弹窗无法替代后台声明，详见 `docs/PRIVACY_SETUP.md`。本轮未操作后台或部署发版。
- 遗留：微信开发者工具/真机核对原生授权事件、正式隐私指引打开后返回、相册授权及小屏滚动；当前平台真实同意状态无法由网页验证。
- 工作区保护：开工前已有 archive-list WXML/WXSS 的两处未提交调整；保留且不并入本次提交，生成预览 bundle 也排除这些预存改动。

## 2026-11-16 · 真机隐私弹框不出现排查与加固

- 反馈：真机（开发者工具/体验版）上隐私弹框不出现，网页预览与自测均正常。
- **根因定位（官方文档）**：`wx.getPrivacySetting` 的 `needAuthorization` 有四种取值——未在「MP 后台-设置-服务内容声明-用户隐私保护指引」声明隐私收集类型 → **false**；已声明且已同意 → false；已声明且未同意 → true；已同意后又新增类型 → true。据此，真机不弹框且日志 `needAuthorization=false`，**在没有"已同意"的前提下即等于后台未声明**，代码无法绕过，必须先由 TD 在公众平台声明「使用你的相册（仅写入）权限」（见 `docs/PRIVACY_SETUP.md`）。此外 `onNeedPrivacyAuthorization` 只在真正调用隐私接口/组件、且微信侧无同意记录时才触发，不会因进入页面而触发——首次弹窗依赖 `getPrivacySetting` 主动查询这条路径。
- **加固（代码）**：`utils/privacy.js` 的可用性检测去掉 `wx.canIUse('button.open-type.agreePrivacyAuthorization')` 一票否决。canIUse 数据文件随基础库更新、可能漏报新版 open-type，一旦误判 return，`initialized` 恒为 false、`activate` 又会置 `checked=true`，**整条自定义弹窗链路被静默禁用**（正是真机无弹框且无报错的形态）。改为只判断 `wx.getPrivacySetting`/`wx.onNeedPrivacyAuthorization` 是否为函数（二者与原生同意按钮同为 2.32.3 起支持）。同时给 `getPrivacySetting` 的 success/fail 加 `[privacy]` 日志，便于真机上直接区分"已同意"与"未声明"。
- 验证：`node tools/privacy_selftest.js` PASS 14 / FAIL 0（新增两条：缺接口时不注册监听；不依赖 canIUse）；`node tools/selftest.js` PASS 1932 / FAIL 0；`python tools/validate_miniprogram.py` 通过；重建预览 bundle。
- 遗留（真机侧，代码层已无可做项）：①后台声明与审核状态需 TD 确认（补充声明约 5 分钟生效；开发版/体验版绑定的是「提审版本」声明，与现网声明入口不同，需分别确认）；②真机基础库需 ≥2.32.3；③如曾点「拒绝」，微信侧可能短时间内抑制再次触发，需删除小程序重进或「清除授权数据」复测。

## 2026-11-16 · 后台隐私指引审核通过，落实真机验证

- 公众平台「用户隐私保护指引」审核通过（提审 13:52 / 审核 14:07）。此前定位的「真机不弹框＝后台未声明」根因随之解除，代码侧无需改动。
- 复核首次进入弹框逻辑（`utils/privacy.js` 的 `activate` → `getPrivacySetting` → `needAuthorization` 为真才 `show()`）：逻辑正确，首次进入会弹，**只要该微信号没有同意过**。若测试机此前已同意（或点过同意），`needAuthorization=false` 不再弹——这是微信平台既定行为，需删除小程序重进或换未同意账号才能复现，非代码缺陷。
- 文档同步：`docs/PRIVACY_SETUP.md` 后台声明段标记已完成（保留「提审入口 vs 现网入口」待确认项），「真机不弹排查」清单把「已同意」上调为首位、把「未声明」下调并标注已排除；`AGENTS.md` 隐私条目更新。
- 验证：仅文档变更；`node tools/privacy_selftest.js` PASS 14 / FAIL 0，逻辑未动。
- 遗留：①TD 确认本次通过的是现网入口还是提审入口（两者独立，发版前都要有）；②真机（未同意账号）确认首次弹窗、同意后不再弹、保存海报前拒绝/同意两条路径。

## 2026-11-18 · 性能优化：今日接口请求去重

**改动**

- `miniprogram/utils/api.js` 增加按日期的请求中状态。
- 同一日期的并发调用共享一个网络请求，所有回调在请求结束时统一收到结果。
- 成功、空数据和网络失败路径都会清理请求状态，避免后续调用被卡住。

**验证**

- `node tools/selftest.js`：PASS 1932，FAIL 0。
- `python tools/validate_miniprogram.py`：通过。

**待验证**

- 微信开发者工具与真机网络环境下的连续 onShow 和并发请求表现。

## 2026-11-18 · 性能优化：历史数据刷新请求合并

**改动**

- `miniprogram/utils/remote.js` 增加普通刷新请求的等待队列。
- 多个页面在同一时间刷新历史数据时共享一次网络请求，减少首屏网络并发和重复解析。
- 用户主动检查更新的强制刷新流程保持原有行为。

**验证**

- `node tools/selftest.js`：PASS 1932，FAIL 0。
- `python tools/validate_miniprogram.py`：通过。

## 2026-11-21 · 例行回归：全链路自测 + 数据完整性对比 + 包体积余量修复

- 背景：`git pull` 远端无新提交（HEAD=f8dfbdd「今日接口请求去重」），按交接说明跑全链路验证，并对数据完整性与访问速度做对比检查。
- **全链路验证结果**：`node tools/selftest.js` PASS 1932 / FAIL 0；`node tools/privacy_selftest.js` PASS 14 / FAIL 0；`python tools/validate_miniprogram.py` 通过；重建 preview bundle 后 38 张截图全过。
- **数据完整性对比（重写 `tools/content_audit.py`）**：
  - 旧版用正则扫 `history.js` 源码，在 history-extra.js 并入种子后**只覆盖 41 事件 / 23 人物**，与真实数据量（100/89/24）脱节，工具已失效。
  - 新版改为 node require 种子数据全量审计：①事件/人物/朝代 details、desc、source 字段齐备性；②重复 id；③事件 era 必须命中朝代名或近现代别名（规则与 `pages/period/period.js` 的 `MODERN_ERAS`/`PERIOD_ERAS` 一致，晚清并入清页收录）；④人物 `relatedEvents`、日期库 `daily`/`dailyFallback.eventId` 引用存在性；⑤**新增 history.js ↔ history.json 逐键一致性对比**（改种子忘记 `node tools/build_data_json.js` 即报错，退出码 1，可直接挂 CI）。
  - 本次对比结果：PASS——100 事件 / 89 人物 / 24 朝代 / 2 专题 / 16 日期组全部齐备，引用无悬空；种子与远端热更 JSON 数据本体一致（重建仅 `meta.builtAt` 时间戳变化，不提交噪音）。
- **性能 / 包体积**：
  - 主包复核 **2027.3KB / 2048KB，余量仅 20.7KB**（隐私组件落地后再收紧，逼近上限）。
  - 发现 `README.md`（4.1KB）与 `assets/paintings/SOURCES.md`（11KB）两个**非运行时文件被计入上传体积**；加入 `project.config.json` 的 `packOptions.ignore` 后主包降至 **2012.3KB，余量 35.7KB**。
  - 列表行图 lazy-load 全站复查：person/event/favorites/footprints/profile/discover 均已合规；补上 event.wxml「其时其人」行兜底缩略图 `p-thumb-bg` 的漏项。
  - 访问速度链路复核（无需改动）：今日 60s API 已做请求去重 + 天级 6h 缓存；app.js onLaunch 3s 预热远端热更 JSON；资料库 head.json 首屏 + 4 并发补齐 + 残缺索引不写缓存；搜索用预建小写 haystack 索引。
- 遗留：主包余量 35.7KB 仍偏紧，后续往主包加数据/素材前先复核体积；真机项（隐私弹窗首弹、海报清晰度、请求去重的弱网表现）沿用前几轮记录。

## 2026-11-21 · 性能深化：setData 载荷瘦身（5 页）+ 死资产清理 + 体积预算纳入常规校验

- 背景：继续上一轮的优化方向，做一轮更深的静态分析（未引用资产 / wx:key / setData 载荷 / 加载链路），只落地有实测收益且可回归验证的改动。
- **setData 载荷瘦身（本次核心收益）**：列表类 setData 曾用 `...item` 全量展开或直接透传完整数据对象，把每条 3–4 段的 `details` 正文也跨 JS↔native 桥序列化给视图层，而行模板根本不渲染正文。逐页交叉核对 WXML 实际引用的字段集合后精简：
  - `timeline.js`：古代 32.0KB → **15.7KB（-51%）**、近现代 9.0KB → **3.5KB（-61%）**；时代带（eraName/eraRange/eraList）改为在全量排序数组上先推导再瘦身（推导依赖 era，瘦身 map 不再携带）；行卡保留 `year` 数字供 selftest 排序断言。
  - `period.js`：清 6.9KB → **1.5KB（-78%）**；span 跨度计算同样改为 map 前基于全量数组。
  - `person.js` 相关史事：0.5KB → 0.1KB（保留 mode 供近现代配色）。
  - `event.js` 其时其人：人物 details/quote 不再进 setData（保留 img/fallback 供 altArt 失败重试链路）。
  - `discover.js`：朝代卡砍掉朝代简介 desc（保留 title——PERIOD_META 无此字段，原靠 `...item` 带入）；精选史事单条瘦身。
  - 载荷数字为 JSON 字符长度；实际桥上传输为 UTF-8，中文字节再放大，收益略高于上述比例。
- **死资产清理**：`assets/icons/search.png`（2.3KB）/ `menu.png`（0.3KB）在全仓源码、tools 复现链路、tabBar 配置中零引用（首页 2026-10-19 移除搜索/菜单入口后的遗留），已 `git rm`。未引用资产复查：thumbs/avatars 为动态路径拼接（目录前缀兜底匹配），全部在用，不可删。
- **体积预算纳入常规校验**：`tools/validate_miniprogram.py` 新增主包体积检查（按 `packOptions.ignore` 计算非排除文件总量，超 2048KB 即 FAIL，OK 行输出当前体积）——「加素材前先核对体积」从口头约定固化为退出码。当前 **2011.1KB / 2048KB，余量 36.9KB**。
- **验证**：`node tools/selftest.js` PASS 1932 / FAIL 0（首轮 7 条断言失败——timeline/period 断言依赖 data.events[].year 与 era 推导，按上述调整后全过）；`privacy_selftest` 14/0；validate 通过（含新体积行）；重建 bundle 后 38 张截图全过。
- 遗留：真机核对时间轴切换流畅度；主包余量仍偏紧（图片素材占 1438KB，若再需空间可评估 paintings 部分图转远端 data/img 模式，但会引入首屏网络依赖，未动）。

## 2026-11-23 · 数据完整性、重点史实及资料库访问回归

- 主库全量审计覆盖 100 条史事、89 位人物、24 个朝代、2 个专题和 16 个日期节点，包括展示字段、实际公历日期、数字年份与纪年文本、人物生卒与关联、来源字段，以及种子与热更 JSON 一致性。三条有正文依据的跨生卒关联继续作为历史背景保留。资料库逐项核对 22 栏目、39,067 条记录、363 个详情分卷，检查目录对账、分块顺序、重复 ID、对应条目、正文及来源字段。
- 首页日期节点可覆盖详情条目的默认年份和摘要。8 月 29 日显示 1842 年《南京条约》，4 月 17 日显示 1895 年《马关条约》，9 月 3 日区分抗战胜利纪念日与前一天签降。另核对圆明园连续两日焚烧、黄海海战及《青年杂志》创刊节点。[外交部《南京条约》](https://www.fmprc.gov.cn/ziliao_674904/historytoday_674971/200308/t20030829_7949137.shtml)、[外交部《马关条约》](https://www.fmprc.gov.cn/diaoyudao/chn/flfg/gjty/201510/t20151009_8560614.htm)、[国家档案局受降档案](https://www.saac.gov.cn/daj/yaow/201409/88a746e8d79648b39e486ae7041fdced.shtml)、[圆明园遗址公园](https://www.yuanmingyuanpark.cn/ymsbn/201012/t20101223_229285.html)、[黄海海战史料](https://www.weihai.gov.cn/art/2019/12/25/art_58903_3536303.html)、[北京大学图书馆](https://www.lib.pku.edu.cn/portal/cn/node/2025)
- 修正齐桓公即位与称霸、311 年永嘉之乱与 316 年西晋灭亡的表述。核对进士科出处和年代，分清金太祖起兵与金太宗时期灭辽，修正张居正任首辅年份，区分《农政全书》刊行与徐光启著述，以及《石头记》甲戌再评与后四十回作者争议。去掉霍去病参与汉武帝即位、隋文帝参与隋炀帝始设进士科的关联。[《史记·齐太公世家》](https://www.shidianguji.com/zh/book/SK0698/chapter/1l9z5y4r21btz)、[《晋书》卷五](https://zh.wikisource.org/zh/%E6%99%89%E6%9B%B8/%E5%8D%B7005)、[《唐摭言》卷一](https://ctext.org/wiki.pl?chapter=110337&if=gb)、[《金史》卷三](https://donglishuzhai.net/chapter/6093.html)、[《明史·张居正传》](https://www.shidianguji.com/book/LS0024/chapter/LS0024_1031)、[《农政全书》书目](https://spacelib.huznu.edu.cn/mspace/searchDetailLocal/m78a4e60bd67fda854906dd429437def1)、[甲戌本版本说明](https://www.nlcpress.com/ProductView.aspx?Id=10908)
- 补齐刘䶮、高从诲、宇文肱、宇文阐、元宏、元钊、姬骄、姬定 8 条帝王资料的正文和史籍出处，纠正「高从海」等原有字段。保留原条目 ID 和分卷号，已重建栏目索引。用户设备原有的资料库缓存仍按 7 天时限刷新，重新导入 APK 时需保留这些修订。[《新五代史·南汉世家》](https://www.shidianguji.com/zh/book/LS0019/chapter/LS0019_430)、[《新五代史·南平世家》](https://www.gujitop.com/book/1933.html)、[《周书》卷一](https://zh.wikisource.org/zh-hant/%E5%91%A8%E6%9B%B8/%E5%8D%B701)、[《周书》卷八](https://zh.wikisource.org/zh-hans/%E5%91%A8%E6%9B%B8/%E5%8D%B708)、[《魏书》高祖纪](https://www.shidianguji.com/zh/book/SK0717/chapter/1kfk7crg2e4gq)、[《魏书》孝庄纪](https://www.shidianguji.com/book/SK0717/chapter/1kfk7d2y6liqj)、[《史记·周本纪》](https://www.shidianguji.com/zh/book/SK0698/chapter/1mee78t5khfee)
- 修复资料库冷启动读取首屏缓存、整份索引回退成功后误报、自动重试耗尽后无法手动补齐，以及搜索后分页计数错误。分块在途也能翻阅已到达的条目。资料库首页空闲请求从 22 个降为 0，少传约 668 KiB 原始 JSON。用同一份历代人物数据模拟冷启动，列表 `setData` 序列化载荷由 211,589 字节降至 12,491 字节，视图更新由 54 次降为 27 次。宿主机单次 CDN 下载首屏 19,309 字节耗时 1.53 秒，整份 493,054 字节耗时 2.35 秒。
- 交互自测 1,957 项、隐私自测 14 项、全量数据审计和 13 页静态校验通过。主包 2007.4 KB。资料库交互修改后跑过 38 张浏览器回归截图。后续数据修订已重建浏览器 bundle，并通过交互自测。
- 留到下一轮：微信开发者工具 CLI 服务端口关闭，真机编译、弱网访问验证和资料库其余正文的逐条史料对照尚待进行。

## 2026-11-27 · 文物目录扩到 60 件 + 详情图改 CDN 按需加载

- **目录 36 → 60 件**（青铜 / 陶瓷 / 玉器 / 书画各 15），新增 24 件全部来自克利夫兰艺术博物馆开放数据（CC0），馆藏号、材质、尺寸、纪年逐条按馆方记录核对。重点补齐此前空档：汉（二桃杀三士画像砖、绿釉陶楼、规矩纹镜、神兽镜、玉剑珌）、魏晋南北朝（越窑虎首罐、莲瓣纹盖罐、鸡首壶、螭纹玉环、鎏金铺首）、五代（南方白瓷碗、绢本释迦三尊像）；宋补巨然《溪山兰若图》、《溪山无尽图》、米友仁《云山图》、刘松年《听琴图》、牧溪《龙虎图》对轴；另入西周青铜镈钟（118 字铭文）、唐海兽葡萄镜、金银平脱镜、二里头玉钺、商玉琮、西周玉鹿、清初玉雕卧牛。时代筛选项 11 → 13（新增「魏晋南北朝」「五代」），每个时代都有藏品。
- **加载改造（性能主线）**：详情大图移出分包，放 `miniprogram/data/img/relics/<id>.jpg` 经 jsDelivr 分发（`data/img` 整目录本就排除出包）；详情页按 `catalog.detailUrls(id)` 双域依次加载——testingcf 主域 → gcore 备用域（`binderror` 步进），双域失败降级显示包内缩略图并在注释行提示「详情大图离线暂不可用」。缩略图（200×144）留在分包，列表离线可读。共此卷海报题图同源：CDN 主域 + 缩略图兜底（`sharePayload.imgFallback`，走 qrshare 既有题图链）。**分包体积 602.6KB → 222.5KB（媒体 557.9KB → 164KB）**，进栏目白下的字节少了约 380KB；加件成本降为每件约 2.8KB 缩略图，详情图不再占包体。
- 列表触底自动续载（`onReachBottom` 逐屏 8 条追加，「加载更多」按钮保留兜底），行卡仍只传 5 个展示字段；`app.json` 加 `preloadRule` 在 wifi 下从首页预下载文物分包，压低首次点入等待。
- 候选挖掘：Met 旧检索接口 2026-10-01 已下线（410），新 `v1.1/search` 分页可用但对象记录接口对突发请求回 403（WAF），批量抓取需退避重试；本轮新增全部改用克利夫兰（列表接口一次给全量记录，含说明文字与图片尺寸）。新增 `tools/discover_relics.js` 把两家馆的候选（克利夫兰 2,293 件 / 大都会按材质分组）缓存到 `tmp/relic-discovery/` 供人工挑选，`fetch_relic_assets.js` 补 403/429 退避重试。
- `docs/relic-sources.json` 重写为 60 条（35 CC0 / 25 公有领域），顺序与目录一致；既有 36 件复跑抓取生成，70/72 张图逐字节一致，仅杜堇《陪月闲行图》馆方换了重摄版原图（比例不变），已采用新版。生成脚本对 23 件新图按实测比例回写 `imageRatio`（缩略重采样取整所致，最大差 0.066）。
- `validate_miniprogram.py` 文物一致性检查改为：缩略图必须在分包、详情图必须在 `data/img/relics` 且 `imageRatio` 与实测一致（退出码不变）。`selftest.js` 文物段更新：目录 60 件 / 四类各 15、双域 URL、详情降级链（主域→备用域→缩略图、降级后不重复步进）、触底续载、海报 `imgFallback`，时代组合索引按新筛选项修正（弹层带「不限」偏移）。
- 验证：`node tools/selftest.js` PASS 2441 / FAIL 0；`python tools/validate_miniprogram.py` 通过（主包 754.4KB / 媒体 174.3KB；文物分包 222.5KB / 媒体 164.0KB）；`python tools/content_audit.py` 通过；隐私自测 14 项通过；`node tools/preview_shots.js` 42 张全过，人工核对列表（60 件、新条目按年代插入）、杜堇详情（新版原图渲染）与共此卷海报（CDN 题图 + 固定码完整）。
- 待验证：微信真机分包预下载与首次进入速度、详情图 CDN 弱网降级链、触底续载滚动流畅度；新 24 件简介为按馆方记录改写的通稿文案，尚未逐条史实审校。jsDelivr 对个别冷请求偶发 403/回源失败，详情页已有双域 + 缩略图降级兜底。

## 2026-11-27 · 文物栏目三项收尾验证（交互 / 性能 / 数据完整性）

- **交互自测**：`node tools/selftest.js` PASS 2441 / FAIL 0；隐私自测 14 项通过。
- **性能实测**（新增 `tools/relic_perf_probe.js`，加载真实页面代码量 setData）：
  - 分包 222.7KB / 媒体 164KB（改造前 602.6KB / 557.9KB），wifi 预下载已配；
  - 列表首屏 onLoad 仅 1 次 setData 0.90KB（8 行 × 约 115 字节/行），一次渲染 60 行需 6.27KB，分页省 86%；筛选切换 1 次 874 字节；
  - **修正续载追加方式**：`setData({'rows[8]': 批数组})` 在微信里是把该下标设成整个数组（自测立即暴露 9===16），改为 `rows[8+i]` 逐项路径键，每屏只传新 8 行（约 0.9KB）；整组重发的旧写法滚到 60 行累计约 30KB，新写法全程约 6KB；
  - 详情 onLoad 1 次 setData 0.53KB；列表与详情全流程 `wx.request` 均为 0（缩略图包内、详情图走 `<image>` 按需）。
- **CDN 可用性**：60 张详情图 testingcf 主域全量探测，4 并发下 47/60 返回 403（jsDelivr 对单 IP 突发限流），**改串行复测 13 张全部 200**（610–1433ms，单图 6–30KB），即 60/60 在线；gcore 备用域抽样同样受突发限流影响但可用。真实用户单次详情只取 1 张，远低于限流阈值；应用内另有双域步进 + 包内缩略图兜底。
- **数据完整性**：`content_audit.py` 全量通过（主库 100/89/24/2/16 + 资料库 22 栏 39,067 条 363 分卷 + 种子与热更 JSON 一致）；`validate_miniprogram.py` 通过（含文物一致性：60 缩略图在分包、60 详情图在 data/img/relics、imageRatio 与实测一致）；catalog ↔ 分包缩略图 ↔ CDN 详情图 ↔ relic-sources.json 四方对账：数量、id 集合、排列顺序完全一致（60/60/60/60）。

## 2026-11-28 · 文物目录全量拉取：2,003 件 + 远端分片架构

- **目录 60 → 2,003 件**：接入克利夫兰艺术博物馆中国藏品开放数据全量（CC0、有图、1911 年前），扣除已精修 60 件与成组件部件号后批量 1,943 件。器类筛选扩为 8 类（青铜 229 / 陶瓷 540 / 玉器 171 / 书画 610 / 雕塑 140 / 漆器 27 / 玻璃珐琅 54 / 其他 172 + 精修 60），时代 13 个筛选项对全量生效，年代从新石器排到清末。
- **远端分片架构**（批量件不再进包）：`data/relics/index.json` 全量索引（2,003 行 175KB，jsDelivr 分发、packOptions 排除出包）+ `detail-NN.json` 每 200 件一卷（~80KB×11）；`relics/relicData.js` 双域请求 + 内存 + 7 天 storage 缓存。列表冷启动 1 次请求出首屏，筛选分页全本地；详情精修件包内快路径（0 请求），批量件按索引定位加载所在分卷（缓存后 0 请求）。批量缩略图（200×144）与详情大图全走 `data/img/relics/` CDN（列表 binderror 换备用域一次），批量件离线降级为「图像暂不可用」占位。
- **生成管线**：`tools/discover_relics.js` 重抓馆方全字段记录（补回 `title_in_original_language`，753 件自带中文原题名，zhconv 繁转简）→ `tools/fetch_relics_full.js` 拉全量原图（2,258 张，1 张馆方 404 自动跳过）→ `prepare_relic_images.py` 出双图（35.4MB→缩略 1943 组 + 详情 1943 组）→ `tools/build_relics_full.py` 生成目录分卷 + 同步配图 + 重写 `docs/relic-sources.json`（精修段逐条 + 批量段 CC0 说明）。批量简介按馆方记录模板化（年代/材质/尺寸/馆藏号，简介自带「未经史实审校」标注，条目带 `t:1`）；题名优先馆方中文原题名，其次词表英译（ASCII 短语词边界替换，防 `an` 命中 `jian` 这类误伤），仍覆盖不了约四成保留馆方英文原题，待精修替换。`validate_miniprogram.py` 新增分片三方对账（索引行↔分卷条目↔CDN 双图 + imageRatio 实测）；`selftest.js` 文物段重写（精修/批量双路径详情、降级链、模板标记、批量分享直达、零交集组合动态寻找）；`relic_perf_probe.js` 适配新架构。
- **性能实测**（`node tools/relic_perf_probe.js`）：列表首屏 onLoad 1 次 setData 1.40KB（8 行，约 179 字节/行），一次渲染 2,003 行需 145KB、分页省 99%；续载约 1.3KB/屏；筛选切换 1 次 1.5KB；列表冷启动 wx.request 仅 1 次（index.json，7 天缓存后 0 次）；详情精修 0 请求 / 批量 1 次分卷。分包 230.9KB（媒体 164KB 不变，批量图全在包外）。
- 验证：`node tools/selftest.js` PASS **10326** / FAIL 0（断言数因批量件逐件校验从 2,441 涨到 10,326）；`python tools/validate_miniprogram.py` 通过（含分片对账 2,003 件）；content_audit、隐私自测 14 项通过；42 张截图全过，人工核对列表（2,003 件计数、新石器起步、CDN 缩略图）、精修详情与共此卷海报。
- 待验证/待办：微信真机 index.json 首次加载（175KB gzip 后传输量）与批量详情分卷弱网表现；批量条目为模板生成**未经史实审校**，按批次精修替换（含约四成英文题名的中文化）；大都会开放数据候选（接口有 WAF 限流，本轮未批量拉取）留作下一批扩充。

## 2026-11-28 · 文物索引 v2：head + part 分块（首屏 18KB，不断层交付）

- **动机**：上一轮整份 `index.json` 175KB，列表冷启动要等完整索引到达才能出首屏，且 jsDelivr 单文件大请求弱网下失败即整页失败。照搬资料库 2026-10-24「head 首屏 + 分块补齐」的成熟架构（同源：`utils/apkData.js` 的不断层交付）。
- **数据布局（`tools/build_relics_full.py`）**：`data/relics/index-head.json`（v2，前 200 行 + total/step/parts + **预计算筛选计数 typeCounts/eraCounts/joint**，18.7KB）+ `index-part-NN.json`（其余行每 200 行一块，10 块 ~17KB/块）；**part NN 与详情分卷 NN 对齐**（part NN 的行 = detail NN 的条目，按行位置 floor(pos/step) 互推）。旧整份 `index.json` 删除——已确认 60 件版本（d4d9344）尚无 relicData.js、不会请求它，发布序列安全。ERA_ALIAS 挪到使用点前并与列表页 ERA_MATCH 注释互指。
- **运行时（`relics/relicData.js` 重写）**：`loadIndex(cb)` 改为 `(rows, info)` 多次回调——head 首屏先回调（partial=true, total/loaded），后台 4 并发拉 part，**只合并「head + 连续成功前缀」**，每接上一块再回调一次，全部到齐 partial=false；失败分块按 1.5s/4s 退避重试两轮，耗尽后回调 stalled=true。缓存分两层：head/part 各自落盘（key `shige_relic_index_v2_*`，分块可复用续传），**全量合并结果只有到齐才写** `shige_relic_index_v2_full`（残缺绝不落盘）；v1 整份索引缓存在模块加载时清理。`loadDetail` 语义增强：`cb(payload, err)`，**err.stalled=true 区分「网络受阻」与「未知条目」**；详情分卷条目不含 type，从命中索引行随路携带。
- **页面**：列表页增量消费——首屏回调渲染 8 行，补齐回调只刷新计数/进度/hasMore（不动已渲染行，滚动不跳），底部新增「已载入 X / Y 件 · 正在补齐…」与「分块补齐受阻 · 点按重试」（同资料库文案）；计数行 partial 时显示 `count / total 件`；requestId 防旧装配串页。详情页新增 failed 态 + 「重新加载」重试（`retryLoad` 重放当前 id，已到分块直接命中缓存）；旧分享页仅在完整索引仍未见时才判「未知条目回列表」，部分索引先等补齐。
- **工具链**：`validate_miniprogram.py` 分片对账改为 head+parts（head 结构/计数与全量行重算比对、part 行数、id 去重、三方配图对账保留）；`selftest.js` 文物段重写装载逻辑（head+parts 合并）并新增断言：head 轻量（<30KB）/计数重算一致/不断层交付（part-03 首轮全败只交付连续前缀 600、绝不出现 800 开洞、残缺不写全量缓存、分块各自缓存可复用）/v1 旧缓存清理/列表页受阻→重试恢复全量/详情页受阻 failed→重试渲染/旧分享页部分索引等待语义；`relic_perf_probe.js` 适配 head+parts 输出。自测请求桩新增 `relicFail(rel)`——注意 fetchJson 是双域名轮替，失败注入计数要按「尝试 × 2 域名」给（首轮全败需 4）。
- **性能实测**（`node tools/relic_perf_probe.js`）：首屏只拉 head **18KB**（原 175KB，-90%）即可渲染 8 行；后台补齐 10 次分块请求（4 并发限流，jsDelivr 突发 403 面更小）；onLoad 11 次 setData = 1 次渲染 1.43KB + 10 次补齐进度（每次 ~150B）；行卡 183 字节/行不变；7 天缓存全量命中后冷启动 0 请求。整体字节不变（head+parts ≈ 原整份索引），拆的是首屏等待与失败半径。
- 验证：`node tools/selftest.js` PASS **10358** / FAIL 0；privacy_selftest 14 项；content_audit 通过；validate 通过（含新分片对账 2,003 件、分包 240.1KB / 预算 1536KB）；`build_preview.js` + 42 张截图全过，人工核对文物列表（2003 件计数、新石器起步、CDN 缩略图）无回归。
- 遗留/待验证：真机弱网下的补齐节奏与受阻重试体验；批量条目仍为模板生成**未经史实审校**（约四成英文题名待中文化）；后续若发布序列出现「读过 index.json 的历史版本」，需保留过渡 index.json（当前无需）。

## 2026-11-28 · 文物页改两级分类结构（用户反馈列表直铺 2,003 件太卡）

- **问题**：文物列表直铺全部文物，滚动深了节点与 CDN 图堆积卡顿；且分类信息（有什么类、各类多少件）要自己筛才知道。
- **两级结构（`relic-list` 页内两视图，不新增路由）**：首屏为**分类视图**——「器类 / 时代」分段卡（样式同时间轴 seg）+ 8/13 张分类卡（封面 + 件数角标）；点分类卡进**网格视图**——该类文物 8 条分页 + 触底续载，网格内保留器类×时代双筛选（叠加第二维）、顶部「‹ 全部分类」面包屑回首屏；筛选两维都清空 / 空态「返回分类」/ 清除筛选均回分类视图。
- **秒开与精确计数**：分类卡的计数与封面全部来自 head 预计算（`typeCounts`/`eraCounts`/新增 `typeCovers`/`eraCovers`），**head 19KB 一请求即出完整首屏，不等 2,003 行补齐**。封面规则：该类第一件精修件优先（包内缩略图、离线可读、人工挑过），否则该类第一件（CDN 缩略图）；构建端与运行时同一规则（`relicData.cateMetaFromRows`，全量缓存命中时行集重算，两路径封面一致，validate 三方对账锁定契约）。`ERA_MATCH` 收敛进 `catalog.js` 单一来源（列表筛选、relicData 归组共用；构建端 ERA_ALIAS 为 Python 镜像）。
- **部分索引下的正确性**：尾部分类（如清 827 件）先于所在分块到达时——计数显示 head 精确值（`displayCount` 按维度取 typeCounts/eraCounts/joint），首屏空但显示「该分类的藏品正在补齐」而非假空态；分块到齐后首屏自动补足 8 行。受阻语义不变（分类视图不受影响，卡片照常可用）。
- **性能**（`node tools/relic_perf_probe.js`）：分类首屏 onLoad 12 次 setData / 2.30KB（补齐进度回调各 ~100B，卡片只建一次）；点分类进网格 1 次 setData 1.5KB（8 行）；一次渲染 2,003 行的反事实 145KB 不变。首屏视觉节点从 8 张文物卡（CDN 图）变为 8 张分类卡（4 张包内图 + 4 张 CDN 图）。
- **验证**：selftest PASS **10375** / FAIL 0（新增：分类卡计数/封面与 head 对账、tab 切换、点分类进网格、部分索引精确计数 + 自动补屏、清除筛选回分类）；validate 通过（新增 typeCovers/eraCovers 契约对账：精修优先规则重算 + 封面归属类目校验）；privacy 14 项、content_audit 通过；42 张截图全过（40 号场景改为「点分类卡 → 点筛选」两步，人工核对分类首屏与青铜网格）。
- 遗留：真机核对分类封面 CDN 图加载与网格滚动流畅度；分类卡封面暂无专门裁图（用现有 200×144 缩略图 aspectFill），后续可按需出专用封面图。

## 2026-11-29 · 馆藏界面与文物卡片排版

- 馆藏首页新增山水题图和器类、时代分类配图。分类网格用「寻物」面板同时选择两项筛选条件，点「查看结果」后应用。网格顶部可返回全部分类。
- 文物卡片标题按实际行数排版，长标题最多两行，年代紧随其后。卡片下部加入浅米渐变，年代前加小朱砂菱形，减少「瓶」等单行器名下方的留白。
- 返回按钮样式统一到全局，分享面板更新「转寄好友」和「保存卡片」按钮。已同步浏览器预览。
- 16 页静态校验通过。浏览器核对了陶瓷网格的标准字号与小屏特大字号。交互自测通过 10,374 项，9 项原有断言仍在页面样式中检查固定返回按钮尺寸，待同步到全局样式并在真机验证导航布局。

## 2026-11-29 · 文物数据加载提示

- 馆藏目录、尚未就绪的分类和文物详情显示朱砂色加载转圈。已有内容可继续浏览，目录后台补齐时显示已载入件数。失败后停止转圈，目录可点按重试。
- 已重建浏览器预览。模拟延迟和请求失败，检查了目录首屏、后台补齐、晚到分类、详情和重试。16 页静态校验通过。交互自测仍为 10,374 项通过和 9 项已有返回样式断言失败。真机加载体验待确认。

## 2026-11-29 · 文物数据说明与共此卷按钮

- 批量文物详情将「条目按馆方开放数据生成，未经史实审校。」单独放在资料卡下方。旧分卷和缓存里的同句从简介去重，精修文物照常显示原简介。
- 「共此卷」按钮改为暖纸渐变、赭金双线边框和对称回纹。浏览器核对了特大字号下的说明与按钮，点击可正常打开分享面板。
- 16 页静态校验通过，预览包已重建。交互自测 10,378 项通过，仍有 9 项已有返回样式断言失败。真机显示待确认。

## 2026-11-29 · 发现、馆藏与全站图片加载

- 发现页汉、唐两张首屏封面随主包，合计 15.5 KB。其余四张按卡片比例生成并延迟加载，失败后依次使用原画与包内宫阙。首页和发现页的盛唐专题图按需加载。
- 馆藏分类先用分包内配图渲染，目录返回后补数值与备用配图。目录补齐降到 2 并发，继续按连续前缀发布，详情可立即复用正在补齐的前缀。网格首排优先加载，图片双域失败时保留固定尺寸占位。
- 文物详情的包内及远端缩略图可先显示，清晰图到达后原位替换。清晰图双域失败时保留缩略图，海报复用当前可用图。原分享链接兼容，冷启动分享直达仍使用索引分块定位详情。
- 相关条目、收藏、足迹和我的共用 162 张人物与史事缩略图。人物图中位体积从 18.1 KB 降到 5.9 KB，史事图从 12.6 KB 降到 6.4 KB。资料库列表和详情共用 5 张横幅，条目配图清单按需获取。新增包外变体使用版本化路径，生成入口为 `python tools/build_image_variants.py`。
- 交互自测 10,391 项通过，其中返回按钮断言已同步到全局样式。隐私自测 14 项、内容审计、16 页静态校验和 42 个浏览器截图场景通过。浏览器注入目录延迟、清晰图延迟和双域 403，核对了分类先出、缩略图先出、清晰图原位替换和失败保留缩略图。主包媒体 189.8 KB / 200 KB。微信真机首图耗时与长滚动仍待测。

## 2026-11-30 · 文物目录接入大都会全量批量件（8,037 件）

- **目录 2,003 → 8,037 件**：跑通大都会艺术博物馆 Open Access 全量批量（CC0 公有领域、有图、culture=China、≤1911）。搜索阶段 7,438 个去重对象，逐条取记录后过滤出 **6,062 件候选**（56 条馆方 404/超时跳过）；扣除已精修 60 件、成组件部件号（accession 后缀去重）与 4 张馆方永久 404 原图后，**大都会净入 5,723 件**，目录总量 = 精修 60 + 克利夫兰批量 2,254 + 大都会批量 5,723 = **8,037 件**（42 分片）。分类分布：陶瓷 3,707 / 书画 1,854 / 玉器 1,125 / 青铜 775 / 雕塑 231 / 其他 187 / 玻璃珐琅 65 / 漆器 33；时代从新石器排到清末（清 3,567 / 明 721 为主力）。`data/img/relics` 新增 6,034 组配图（约 119MB，包外 jsDelivr 分发）。
- **限流工程（discover_relics.js）**：馆方 API 的 WAF 对持续抓取会整段拉黑（首轮 5 并发无间隔，几分钟内几十条 retries exhausted）。新增**全局共享冷却门**：多 worker 任一 lane 连续 6 次终局失败即判定被拉黑，所有 lane 一起暂停 90s；重试退避延长为 2s→60s 共 7 轮；对象抓取降到 4 lane + 每条 200ms 空隙。改后重跑全程 0 拉黑、仅 2 条终局 skip（脚本断点续跑，重跑只补缺缓存）。
- **双馆管线**：`fetch_relics_full.js` 同时读 `cma.json` + `met.json`（id 带 `cma-` 前缀 / 纯数字），馆方差异收敛到 MUSEUMS 表（图床白名单、藏品页、记录 API、授权标注，大都会 Open Access 同为 CC0），并发 4→10（图床是 CDN，全程零失败零限流；单图 web-large 约 200–500KB，10 lane 实测 ~150 张/分钟）。`build_relics_full.py` 新增 `normalize_met()` 把大都会记录归一到克利夫兰候选同形：classification→8 类映射（Jade/Hardstone/Soapstone/Seals(玉质)→玉器、Mirrors→青铜、Cloisonné→玻璃珐琅、Tomb Pottery→陶瓷，Snuff Bottles/Cricket cages 等混合类按 medium 关键词分流，兜底「其他」）；dynasty/period/reign 拼进 collection 供 DYNASTY_MAP 匹配；medium 进 materials；`「H. 20 3/4 in. (52.7 cm)」`式尺寸转「高52.7厘米」（限定词 Diam.(base)→底径，词表未收回退主标签）；日期「B.C.」归一并修复 zh_date 的 `\bB\.C\.E?\.` 尾点缺陷，新增公元前世纪段/千年纪（「2nd–1st century B.C.」→「公元前2–前1世纪」）、「dated/ca./circa」清理、「late 18th–early 19th century」→「18世纪晚期–19世纪早期」（数字前 \b 防吞前导空格）、未译英文残留清理；简介模板按馆名分流（「大都会艺术博物馆藏…」）；`docs/relic-sources.json` 批量段改为按馆分列。
- **prepare 并行化**：`prepare_relic_images.py` 改 ProcessPool 多进程（--jobs，默认 min(8, CPU)）+ mtime 跳过（产物比原图新且齐全即跳过）——6,034 张新图 4 进程 2 分 24 秒跑完，2,259 张克利夫兰存量 6 秒跳过（旧逻辑重算全部约 8 分钟）。
- **缓存版本升级（relicData.js）**：全量行按年代重排后索引分块内容整体变化，缓存 key 升级 `shige_relic_index_v3_*` / `shige_relic_det_v2_<n>`；模块加载时用 `wx.getStorageInfoSync().keys` 按前缀清扫 v1 整份索引、v2 分块索引、v1 详情分卷（老用户下次启动即拉新目录，不会滞留 7 天旧数据）。
- **selftest 更新**：批量件馆方断言改按 `catalog.sourceFor(id)` 推导（旧断言写死克利夫兰，对大都会件误报）；新增大都会批量件详情路径断言（馆名「大都会艺术博物馆」、授权「公有领域」、CDN 主图路径、简介馆方前缀、分享面板）与 v2/v1 旧缓存清理断言。逐件校验随目录扩容，断言数 10,393 → 34,585。
- **验证**：`validate_miniprogram.py` 通过（分片三方对账 8,037 件、head 计数重算一致；主包 771.6KB / 1536KB，主包媒体 196.6KB / 200KB；文物分包 477.5KB 含昨日另一会话提交的分类封面配图）；`node tools/selftest.js` PASS **34,585** / FAIL 0；`content_audit.py` 通过；42 张截图全过，目检馆藏分类首屏（8,037 件计数、8 类卡封面、CDN 配图正常）。
- **题名说明**：大都会无中文原题名字段，批量题名走词表英译（实测命中率约 38%），其余保留英文原题——中文题名比例低于克利夫兰批量的六成，均带 `t:1` 模板标记与「未经史实审校」标注，按批次精修替换。4 条馆方 404（cma-2025.52 上一批即缺，54080/45663/42560 大都会撤图）按缺配图跳过，与既有行为一致。
- **仓库协同**：工作区内另一会话的在途改动（`utils/backToTop.js` + 四个文物页的 backToTop mixin 一行）未纳入本次提交，保持原样待其自行收尾。
- 待验证/待办：微信真机核对 8,037 件分类首屏、大都会缩略图加载与滚动流畅度；大都会英文题名的批量中文化；器类卡封面暂用现有缩略图，可按需出专用裁图。

## 2026-11-30 · 馆藏 8,037 件同步与加载优化

- 从 main 的 0660eeb6 同步两馆 8,037 件目录，包含精修 60 件及原试点 12 件。分类首页总数和分类卡计数随文物分包提供，打开首页无需请求目录数据。
- 按分类和页码只读所需索引分片，翻页只追加 8 个行卡。在线详情及旧分享入口使用包内 ID 定位，冷启动直取一个详情分卷。同文件并发请求共用一次下载，弱网失败可重试。
- JSON 请求统一用已有白名单 cdn.jsdelivr.net，并绑定同一 Git 数据提交。内存和七天缓存分别限制为 12 个分片。保留旧目录路径供已发布客户端使用。
- 更新馆藏时先发布数据提交，再执行 `node tools/build_relic_routes.js <数据提交 SHA>`，用同一命令加 `--check` 验证路由和总数。更新预览需执行 `node tools/build_preview.js`。
- 模拟请求计数：分类首屏 0，青铜首屏 1，清代首屏 4，在线详情 1。抽查 CDN 目录头、尾部分片和尾部详情均返回 200。微信真机弱网和长列表体验待复测。

## 2026-11-30 · 馆藏页回到顶部

- 馆藏分类与网格按实际窗口高度判断首屏。滚动超过一屏显示右下角暖白「顶部」按钮，点击直接回到页首。筛选弹层打开时隐藏按钮。
- 仅在跨过阈值时调用 setData。按钮使用 WXSS 绘制箭头，未增加图片或请求。浏览器预览场景通过首屏内隐藏、越过首屏出现和回到页首后的隐藏检查。
- 交互自测 34,575 项通过，16 页静态校验通过。馆藏分类首屏仍为零数据请求。

## 2026-11-30 · 馆藏总数随入库自动同步

- 馆藏页先显示最近有效清单或包内版本，后台从 cdn.jsdelivr.net 检查在线清单。总数、分类件数和分片路由同源。分类网格在一次浏览中锁定版本，回到分类页后切换到新目录。
- `python tools/build_relics_full.py` 写完索引、详情、配图后自动调用 `node tools/build_relic_routes.js --publish`。快照分片先写齐，随后生成 `miniprogram/data/relics/catalog-current.json`。把本次数据和清单一并提交到 main，现有 CDN 同步后客户端自动更新。后续增量馆藏无需改前端代码或重新打包。历史快照保留供旧缓存继续读取。
- `node tools/build_relic_routes.js --check-published` 校验当前清单、分类计数、定位路由和快照文件一致性。模拟新增一件验证 8,037 → 8,038、分类计数、列表尾部分片、详情直达及错误清单回退。分类首屏不等待网络，后台仅检查一次约 8 KB 的清单，同会话限频五分钟。
- 首次启用本机制仍需将本次前端合入并按正常流程发布。独立开发分支仅做本地与浏览器验证，线上 CDN 同步和真机待确认。

## 2026-11-30 · 真机馆藏返回顶部按钮缩小

- 真机截图中原生按钮在未定宽时展开至半列。按确认稿将触控区明确固定为 44 × 44 px，内置 36 px 暖白圆面与淡墨箭头，保留「回到顶部」无障碍标签和底部安全区。
- 浏览器预览实测触控区和圆面尺寸，验证超首屏显示，点击后滚动归零并隐藏。34,582 项交互自测、16 页静态校验通过。无新增媒体、请求或滚动逻辑。

## 2026-11-30 · 馆藏分片并行与详情直达

- 分类页按最终要显示的 8 件规划分片，每轮最多 3 个并发，按目录顺序交付。清代首屏仍查 4 个分片，等待从 4 轮降为 2 轮；青铜仍查 1 个。失败时保留重试，成功分片缓存可复用。
- 在线新目录的列表及分享链接携带快照版本和分卷位置。详情首开只取目标分卷，即使全量定位文件不可用也能打开。无位置的 ID 仍走原查找路径；在线目录内容与随包版本一致时复用原分片缓存。
- 回归覆盖并行及乱序回包、重试、模拟新增藏品的单请求直达与分享路径。34,588 项交互自测和 16 页静态校验通过。真实网络耗时和无分卷信息的新增 ID 在生产 CDN 的可用性待验证。

## 2026-11-30 · 资料库 CDN 403 回退

- 保留 head 首屏和渐进分页。分片收到 CDN 403 后，暂停发起新分片并尝试同源完整索引。服务明确返回仓库容量限制时跳过单分片的立即重试。
- 完整索引需达到声明条数、ID 唯一，并逐条匹配已收到的 head 与分片。校验通过时一次性交付全量给列表和搜索，按原策略缓存。回退失败时继续分片重试，仍受阻则保留已验证的连续前缀。
- 抽测人物与战争两个栏目的完整索引均返回 HTTP 200。交互自测模拟第一个分片返回容量限制，验证 200 条首屏之后交付完整数据、保持目录顺序并写入缓存。真机效果待复测。

## 2026-11-30 · 馆藏年代和分馆数量校正

- 按大都会馆方记录校正 Belt Buckle（1994.605.95）的年代范围。另有 1,662 条此前按时代推测的「××藏品」年代改为「年代未详」，详情字段和简介同步处理。
- 生成器对空白或无法解析的馆方日期使用「年代未详」。详情加载兼容旧快照和缓存，静态校验会拦截模板回退重新生成「××藏品」。
- 保持分类索引及 8,037 件目录总数，分馆按实际入库记录核对。大都会 6,059 件（批量 6,034、精修 25），克利夫兰 1,978 件（批量 1,943、精修 35）。生成新的在线快照并保留旧链接所指的历史快照。
- 这次校正针对已识别的年代兜底。剩余馆方年代和分类仍需逐条审校。开发分支待合入，生产 CDN 与真机尚待验证。
