# Chinese (China) glossary

How the site speaks Simplified Chinese (zh-CN). Every Chinese string follows it, and a new term is added here before a
page uses it. MDN's Simplified Chinese translation guide (mdn/translated-content, docs/zh-cn/translation-guide.md) sets
the address and the typography; its glossary (docs/zh-cn/glossary.md) and zh-hans.react.dev's (its issue #2) are the
base for terms where they overlap.

## Voice

- The reader is 你, never 您, as MDN's and React's Chinese docs write. A button or link that invites the reader is a verb
  phrase with no pronoun: 开始使用, 阅读说明, 试一试.
- A control that acts in a tool is the bare verb, as an app's buttons are: 运行, 复制, 关闭, 重置, 登录.
- Code is never translated, its comments and strings included. Commands, file names, package names, API names and
  config keys stay as they are, and so does the hero's terminal.
- Chinese attaches no grammar to a name or an English term: it is written as is, with one half-width space between it
  and a Han character and none beside full-width punctuation: 使用 crossbind 构建, 在 worker 中运行, SQLite 数据库,
  打包工具（bundler）. A link follows the same rule by its visible text: 参见[线程与 worker](/guide/threads/).
- A placeholder that holds a number, a name or a version is spaced the same way, and a count takes its measure word
  after it, so no word depends on the value: 共 {count} 个库, {name} 的版本. A placeholder that holds Chinese (a
  translated phrase) takes no space.
- Chinese has one plural form: a counted noun's English singular and plural ({count} day, {count} days) both read
  {count} 天. zh-CN's plural rule has no `one`, so the site shows the plural entry, and the singular mirrors it.
- A sentence with release data in it (a version, a count, the npm tag, a row only a published package brings) is a
  template in the page's source, `fill('…', values)`, and the catalog keys the template: translate the template, keep
  every placeholder, and translate the sentence a stable release shows as well as the beta one.
- Numbers keep half-width digits and the zh-CN grouping, as Intl writes them: 1,234.5, 1.2 MB, 65.4%. Dates read
  2026年11月30日. Punctuation is full-width (，。：；？！（）), quotation marks are “” with ‘’ inside, the items of a list
  are separated by 、 and the last by 和 (Web、Android 和 iOS), a dash is —— and an ellipsis …….
- The headline is "无需绑定，用 C++ 和 Rust \n创建 JavaScript 应用": one sentence in two parts, as the English's, the line break
  where the accent starts. The hero keeps each part whole, so a line breaks between them first. At the eight widths
  `check-overflow.mjs` measures (320, 375, 768, 1024, 1280, 1366, 1440 and 1920 px) it takes 4 3 2 2 2 2 2 2 lines, the
  English 4 4 2 2 3 2 2 2, and the hero's platform band stays on the first screen at 1280 × 800 and 1366 × 768. It keeps
  Chinese word order, so the accent falls on the app, not on C++ and Rust as in the English. Chinese puts no space
  between words, so its two parts meet with the space the first ends with, beside the Latin Rust (Hero.jsx), and a part
  breaks only at its spaces. The page title and the share image's text read it as written: "crossbind · 无需绑定，用 C++ 和
  Rust 创建 JavaScript 应用", "crossbind：无需绑定，用 C++ 和 Rust 创建 JavaScript 应用".
- The three claims under it, for Any framework, Every platform and Every app store, are "任意框架", "全平台" and "所有应用商店": one
  line with a dot between each two where they fit, and a claim that does not fit starts the next line whole. The share
  image draws them on one line.
- The three claims under it, for Any framework, Every platform and Every app store, are "任意框架", "全平台" and "所有应用商店": one
  line with a dot between each two where they fit, and a claim that does not fit starts the next line whole. The share
  image draws them on one line.
- Upper case goes through the page's language (`toLocaleUpperCase(lang)`). Han characters have no case: a Latin word
  inside an upper-case label is upper-cased with it.
- A link to a guide page names the page as its Chinese title does: [线程与 worker](/guide/threads/).
- Product UI labels stay as the product shows them in English: Settings › Accounts, "Release apps to testing tracks".
- Privacy, Terms and License are translated for information: each says 本译文仅供参考，以英文原文为准。 (DocumentPage,
  from the page's `bindingInEnglish`), and its dates and periods are translated as written. The MIT License has no
  official Chinese translation; its copyright line keeps the notice and the names as written and says the rest as the
  footer does: Copyright (c) 2026 Buğra Sarı 及 crossbind 贡献者.
- Geist has no Han characters, and a Chinese web font is several megabytes: a zh-CN page names system fonts for them
  (styles.css: PingFang SC, Microsoft YaHei, Noto Sans CJK SC), and its `lang` picks the Simplified Chinese glyphs.

## Terms

On first use the English stays in full-width parentheses when a reader may know only it: 打包工具（bundler）. The
parentheses go in the first body sentence of a page that uses the term, never in a heading, a table cell or the
page's description. A term React's or MDN's Chinese docs keep in English stays English: bundle, Effect, Promise.

| English | Chinese (China) |
|---|---|
| accelerator (a menu item's) | 快捷键 |
| addon (Node-API) | 插件：Node-API 插件 |
| agent (coding) | 编程智能体；智能体 |
| amplification (XML entities) | 放大：放大上限 |
| app | 应用 |
| App Review, TestFlight | as Apple names them: “通过 App Review 后”，“通过 TestFlight” |
| area of use (a CRS's) | 适用范围 |
| as is (a license's) | 按“原样”：“本软件按‘原样’提供” |
| attack names (billion laughs, quadratic blowup) | as written: “billion laughs 攻击” |
| attribute (Rust; a GIS feature's; XML) | 属性；属性（attribute） on first use for Rust |
| Back (Android's) | 返回键：“Android 的返回键”；a page takes it: 接管 |
| band (a raster's) | 波段 |
| bind, bound (a C++ or Rust name) | 绑定到 JavaScript：“public 成员会绑定到 JavaScript” |
| binding | 绑定：“生成的绑定” |
| blob | blob |
| bridge (generated) | 桥接层 |
| budget (an error budget) | 误差上限 |
| buffer (memory) | 缓冲区；in a title, 内存：“指针与内存” |
| build (verb) | 构建 |
| build (noun) | 构建；what it writes: 构建产物 |
| bundle (a bundler's output), bundle id (Apple) | bundle, Bundle ID：“bundle 步骤” |
| bundler | 打包工具（bundler） |
| cache | 缓存 |
| callback | 回调函数；回调 for short |
| Changelog | 更新日志 |
| certificate, certificate signing request (CSR) | 证书，证书签名请求（CSR） |
| check (one `crossbind doctor` runs); it passes | 检查；通过（VS Code、GitHub Docs） |
| checksum | 校验和 |
| chroma subsampling | 色度子采样；（chroma subsampling） on first use |
| client component (React) | 客户端组件（Client Component） |
| compile (noun), compiler | 编译，编译器 |
| config (a tool's) | 配置：“工具的配置” |
| conformal, equal-area (projections) | 等角，等积 |
| console | 控制台 |
| constructor | 构造函数 |
| container | 容器 |
| contour lines | 等高线 |
| contract (an extension's) | 约定：“扩展约定” |
| copyright notice, permission notice | 版权声明，许可声明 |
| coverage (GEOS, polygons that share borders) | 覆盖；（coverage） on first use |
| crate | crate |
| data files (assets) | 数据文件 |
| decompress | 解压：“压缩后再解压” |
| deep copy | 深拷贝 |
| descriptor (an extension's) | 描述符；never 描述文件, which is a provisioning profile |
| destructor | 析构函数 |
| dev server | 开发服务器 |
| digest (a hash function's output) | 摘要；the function by its name: 摘要算法 |
| dictionary (compression) | 字典 |
| Dock (macOS) | 程序坞：“程序坞菜单” |
| Docs | 文档 |
| effect (React) | Effect |
| element (XML) | 元素 |
| encoding (text), code page | 编码，代码页 |
| entitlement (Apple) | 权利（entitlement）at its first use on a page, then 权利 |
| entity (XML) | 实体：外部实体，参数实体 |
| enum | 枚举：“`GEOSBufCapStyles` 枚举” |
| exception | 异常 |
| executable | 可执行文件 |
| exit code | 退出代码（VS Code） |
| extension | 扩展 |
| feature (a GIS vector record) | 要素 |
| Finder (macOS) | 访达 |
| flag (compiler) | 选项：编译器选项 |
| frame (zstd) | 帧 |
| framework | 框架 |
| free (a license's: "free under the MIT license") | 免费且自由, both, as the MIT license grants both: “依据 MIT 许可证，可免费、自由地使用”; beside "open source", 免费 alone: “免费开源” |
| free (a price: a Free plan, a free Personal Team) | 免费 |
| free (memory) | 释放 |
| garbage collector | 垃圾回收器 |
| geodesic, rhumb line | 测地线，恒向线 |
| glue code | 胶水代码 |
| graticule | 经纬网 |
| Guide | 指南 |
| handle (a native object's) | 句柄 |
| handler (a parser's callback) | 处理器：开始处理器 |
| Handoff (Apple) | 接力（Handoff） |
| handshake (TLS) | 握手 |
| hash | 哈希 |
| header (a file format's: JPEG, gzip, a blob's) | 头：“JPEG 文件头” |
| header (C, C++) | 头文件 |
| header (HTTP) | 标头 (MDN); a named one: COOP/COEP 标头 |
| heap (memory) | 堆；the stack is 栈 |
| held event (one the host keeps until a page asks) | 被保留的事件；hold: 保留 |
| hillshade | 山体阴影 |
| holder (of a role), owner (of a request) | 承担者；所有者 |
| hook | 钩子；a React Hook stays Hook |
| idempotent | 幂等 |
| image (a container's) | 镜像：工具链镜像 |
| host (the app's native side) | 宿主 |
| host (a server that serves the site) | 服务器 |
| host (a URL's part) | 主机 |
| hot reload | 热重载 |
| import (verb) | 导入 |
| installer | 安装程序；a setup program: 安装包 |
| integration (a tool's) | 集成 |
| issue (GitHub) | issue：“提交一个 issue” |
| keychain | 钥匙串 |
| layer (GIS) | 图层 |
| legacy provider (OpenSSL) | legacy provider, as OpenSSL names it |
| lesson, step (the tutorial's) | 课，步骤 |
| liability, liable | 责任，承担责任 |
| library | 库 |
| link (native code), linker | 链接，链接器 |
| listing (a store's) | 商店详情页 |
| loader (JavaScript) | 加载器：JavaScript 加载器 |
| log (what a program writes) | 日志；a log callback: 日志回调 |
| macro | 宏 |
| metadata | 元数据 |
| mount | 挂载 |
| multithreaded, single-threaded | 多线程，单线程 |
| namespace (XML) | 命名空间 |
| native | 原生 |
| notarize (Apple) | 公证 |
| notices (the license texts an app carries) | 许可声明 |
| notification center, silent push, push token | 通知中心、静默推送、推送令牌 |
| optional (`std::optional`) | 可选值；in a sample's title, optional: “错误与 optional” |
| origin (the web's), served origin | 源；被提供的源 |
| out-parameter | 输出参数 |
| output (a run's) | 输出 |
| overlay (GEOS: intersection, union, difference) | 叠加 |
| overload | 重载 |
| overview (a raster's) | 概视图；（overview） on first use |
| package | 包 |
| package source (an extension that brings packages) | 包来源 |
| page thread | 页面线程 |
| parse, parser | 解析，解析器 |
| plain Rust | 纯 Rust |
| playground | 演练场, the page's name too, as Vue's Chinese docs name theirs; its address stays /zh-CN/playground/ |
| playbook (docs/playbooks) | playbook |
| plugin | 插件 |
| pointer | 指针；a Git LFS pointer file: Git LFS 指针文件 |
| port (a crossbind port) | Not used since ADR-0021 (8 Dec 2026): 库，"crossbind 的库" where it must be told from another's. The guide page "Prebuilt libraries" is 预编译库. |
| post-quantum | 后量子 |
| prebuilt | 预编译 |
| predictor (compression) | 预测器；（predictor） on first use |
| prerelease | 预发布版本（prerelease） |
| privacy manifest, required reason API (Apple) | 隐私清单；需要理由的 API |
| private key, public key | 私钥，公钥 |
| production | 生产环境 |
| progressive, baseline (JPEG) | 渐进式，基线 |
| projection, projected CRS | 投影，投影坐标系 |
| promise | Promise |
| prompt (the line a reader pastes into their agent) | the reader's own words to the agent, a request with no pronoun: “阅读并按照 {url} 上的说明，把 crossbind 添加到这个项目中。”; the page around it keeps 你; the word itself: 提示词 |
| provisioning profile (Apple) | 描述文件；开发描述文件 |
| publish (to an app store) | 上架：“上架应用商店”；发布 for the rest (npm, a release) |
| public (a package's headers or API) | 公开：“公开头文件”；public and private stay as C++ keywords for members |
| publisher (an extension's) | 发布器 |
| recipe | 配方 |
| registry (npm, crates.io, container images) | 注册表；a container image registry: 镜像仓库 |
| release (a version) | 版本 |
| release (putting one out), GitHub release | 发布；GitHub Release |
| release train | 发布火车 |
| relief, shaded relief | 地形起伏，晕渲 |
| repository | 仓库 |
| reproject, reprojection | 重投影 |
| role (an extension's) | 角色：“承担 `tray` 角色” |
| rollout, staged rollout | 发布，分阶段发布 |
| round trip (to the worker) | 往返 |
| route (an extension's) | 路由 |
| runner | 运行器 |
| runtime (where code runs: a browser, Node.js) | 运行环境 |
| runtime (the layer, run time) | 运行时 |
| Runtime API (the page) | Runtime API |
| sample (the playground's) | 示例; the Samples menu reads 示例 |
| sandbox | 沙盒；App Sandbox as Apple names it |
| save panel, export sheet, save picker | 存储面板 (macOS)、导出面板 (iOS)、保存选择器 (Android) |
| SBOM | SBOM |
| secret (CI) | secret |
| second (a run's time) | 秒：“用时 1.2 秒” |
| self-signed | 自签名 |
| service account | 服务账号 |
| share extension, widget (iOS app extensions) | 共享扩展；小组件 |
| sheet (macOS) | 表单（sheet） |
| ship | 发布；附带 for files a package carries |
| sign in, sign out | 登录，退出登录 |
| sign-in (a way to sign in: GitHub, Apple) | 登录方式 |
| Simulator (Apple's), emulator (Android's) | Simulator, as Xcode names it: iOS Simulator；Android 模拟器 |
| skill | skill |
| slice (Rust) | 切片（slice） |
| sliver (a thin gap or overlap) | 狭长碎片 |
| slot (a pointer's, a module's) | 槽位：指针槽位 |
| snapshot (a preview's web build) | 快照 |
| spatial index, spatial filter | 空间索引，空间过滤 |
| specifier (an import's) | 模块说明符 (MDN) |
| stack (memory) | 栈 |
| static export (Next.js) | 静态导出 |
| stream (data) | 流：“以流的方式” |
| streaming compile (wasm) | 流式编译 |
| string | 字符串 |
| struct (C, C++) | 结构体：“C 结构体”；a class is 类 |
| sublicense | 再许可 |
| submission (a store's) | 提交 |
| tarball | tarball |
| target | 目标 |
| template (C++) | 模板 |
| template (create-crossbind) | 模板：“从模板开始” |
| tester | 测试人员 |
| third-party | 第三方 |
| thread, main thread | 线程，主线程 |
| tiepoint (GeoTIFF) | 连接点 |
| tile (an image's, a map's) | 瓦片 |
| token | 令牌 |
| tool (a project's: Vite, Rsbuild, webpack…) | 工具：“项目的工具” |
| toolchain | 工具链 |
| track (Google Play) | 轨道：测试轨道，正式版轨道 |
| track (GPS, GPX) | 轨迹；a route is 路线, a waypoint 航点 |
| transliterate | 转写 |
| tray (the system's) | 托盘；系统托盘 |
| Try it (the tutorial's) | 试一试 |
| Tutorial | 教程 |
| union (C) | 联合体：“`PJ_COORD` 联合体” |
| upload, upload key | 上传，上传密钥 |
| updater | 更新程序 |
| upstream | 上游 |
| variadic | 可变参数 |
| variant (a library's) | 变体 |
| viewshed | 可视域 |
| warning; problem (what a check finds) | 警告；问题（VS Code） |
| warranty | 担保 |
| webview (the system's) | webview：“系统的 webview” |
| well-formed (XML) | 格式良好 |
| worker, worker mode | worker，worker 模式 |
| workflow, job (GitHub Actions) | 工作流，作业 |
| workspace (npm, pnpm) | 工作空间 |
| wrapper | 包装器 |

## Release notes

A translated note, releases/crossbind/zh-CN/<version>.md, keeps its English block for block: the same headings,
paragraphs, list items and code blocks, and each inline code span and link target as written (test/changelog.test.mjs
checks). A bold lead-in is translated with its sentence. The headings read:

| English | Chinese (China) |
|---|---|
| Highlights | 亮点 |
| Breaking changes | 破坏性变更 |
| Migration notes | 迁移说明 |
| Fixes | 修复 |
| Known limitations | 已知限制 |
| None. / None known. | 无。/ 暂无已知限制。 |
| What is in it, Upgrading (entries before the notes) | 包含内容，升级 |
