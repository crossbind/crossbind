# Chinese (Taiwan) glossary

How the site speaks Traditional Chinese as Taiwan writes it (zh-TW). Every Chinese (Taiwan) string follows it, and a new
term is added here before a page uses it. MDN's Traditional Chinese translation guide (mdn/translated-content,
docs/zh-tw/translation-guide.md) sets the address, the typography and the Taiwanese words it lists against the
mainland's; a term it lacks is written as Taiwan's developer documentation writes it (MDN's Traditional Chinese pages,
zh-hant.react.dev), and only where those have none, as Microsoft's Traditional Chinese terminology does.

## Voice

- The site writes Taiwan's Traditional Chinese, with Taiwan's words: 程式碼, 原始碼, 檔案, 資料, 預設, 設定, 支援, 網路,
  伺服器, 記憶體, 執行緒, 專案, 使用者, 元件, 物件, 陣列, 字串, 函式, 變數, 介面, 載入, 儲存, 搜尋, 選單, 視窗, 螢幕,
  行動裝置, 影片, 資訊, 品質, 效能, 相容, 最佳化. Never the mainland's: 代碼, 文件 for a file, 默認, 支持, 網絡, 服務器,
  內存, 線程, 項目, 用戶, 組件, 對象, 數組, 字符串, 函數, 變量, 接口, 加載, 保存, 搜索, 菜單, 窗口, 屏幕, 移動端, 視頻,
  信息, 質量, 性能, 兼容, 優化. 文件 is a document or documentation (the navbar's Docs); a file is 檔案. A Hong Kong
  reader reads the same text.
- The reader is 你, never 您, as MDN's Traditional Chinese guide asks of documentation and zh-hant.react.dev writes. A
  button or link that invites the reader is a verb phrase with no pronoun: 開始使用, 閱讀指南, 試試看.
- A control that acts in a tool is the bare verb, as an app's buttons are: 執行, 複製, 關閉, 重設, 登入. Prose names a
  control by its label in 「」: 再按一次「執行」.
- Code is never translated, its comments and strings included. Commands, file names, package names, API names and
  config keys stay as they are, and so does the hero's terminal.
- Chinese attaches no grammar to a name or an English term: it is written as is, with one half-width space between it
  and a Han character and none beside full-width punctuation, as MDN's guide, Microsoft's style guide and Mozilla's ask:
  使用 crossbind 建置, 在 worker 中執行, SQLite 資料庫, 打包工具（bundler）. A link follows the same rule by its
  visible text: 參見[執行緒與 worker](/guide/threads/).
- A placeholder that holds a number, a name or a version is spaced the same way, and a count takes its measure word
  after it, so no word depends on the value: 共 {count} 個函式庫, {name} 的版本. A placeholder that holds Chinese (a
  translated phrase) takes no space.
- Chinese has one plural form: a counted noun's English singular and plural ({count} day, {count} days) both read
  {count} 天. zh-TW's plural rule has no `one`, so the site shows the plural entry, and the singular mirrors it.
- A sentence with release data in it (a version, a count, the npm tag, a row only a published package brings) is a
  template in the page's source, `fill('…', values)`, and the catalog keys the template: translate the template, keep
  every placeholder, and translate the sentence a stable release shows as well as the beta one.
- Numbers keep half-width digits and the zh-TW grouping, as Intl writes them: 1,234.5, 1.2 MB, 65.4%. Dates read
  2026年11月30日, as Intl writes them. Punctuation is full-width (，。：；？！（）), as the Ministry of Education's
  《重訂標點符號手冊》 and MDN's guide write it; quotation marks are 「」 with 『』 inside, never “” or ""; the items of
  a list are separated by 、 and the last by 和 (Web、Android 和 iOS); a dash is —— and an ellipsis …….
- The headline reads "JavaScript 的\n跨平台工具鏈".
- The three claims are "沿用現有技術棧", "C++ 和 Rust 免寫繫結程式碼" and "上架應用程式商店".
- A comparison's title keeps "crossbind vs <tool>", as developers write and search it. A reason to pick a tool starts
  with the need, with no pronoun: 「想讓同一個應用程式也支援手機。」. The check and the cross of its tables read 支援 and
  不支援.
- An agent is an AI 代理, as Taiwan's IT press tags it (iThome: AI代理, AI程式代理); a coding agent is an AI 程式代理.
- Upper case goes through the page's language (`toLocaleUpperCase(lang)`). Han characters have no case: a Latin word
  inside an upper-case label is upper-cased with it.
- A link to a guide page names the page as its Chinese title does: [執行緒與 worker](/guide/threads/).
- Product UI labels stay as the product shows them in English, quoted as a control is: 「Settings」 › 「Accounts」,
  「Release apps to testing tracks」.
- Privacy, Terms and License are translated for information: each says 本譯文僅供參考，以英文原文為準。 (DocumentPage,
  from the page's `bindingInEnglish`), and its dates and periods are translated as written. The MIT License has no
  official Chinese translation; its copyright line keeps the notice and the names as written and says the rest as the
  footer does: Copyright (c) 2026 Buğra Sarı 及 crossbind 貢獻者.
- Geist has no Han characters, and a Chinese web font is several megabytes: a zh-TW page names system fonts for them
  (theme.js: PingFang TC, Microsoft JhengHei, Noto Sans CJK TC), and its `lang` picks Taiwan's glyph forms.
- The language menu names it 繁體中文, beside 简体中文.

## Terms

On first use the English stays in full-width parentheses when a reader may know only it: 打包工具（bundler）. The
parentheses go in the first body sentence of a page that uses the term, never in a heading, a table cell or the
page's description. A term Taiwan's developer documentation keeps in English stays English: bundle, Effect, Promise,
worker.

| English | Chinese (Taiwan) |
|---|---|
| accelerator (a menu item's) | 快速鍵 |
| access key (a storage's) | 存取金鑰 |
| accessor (C++) | 存取子：存取子方法 |
| account (a reader's, a store's) | 帳號；a service account is 服務帳戶 |
| action sheet (Apple) | 動作表單 |
| active (the app in front) | 作用中：作用中的應用程式 |
| ad hoc (signing) | 臨時（ad hoc）：以臨時方式簽署 |
| adapter (runtime) | 轉接器：執行階段轉接器 |
| Add, New (buttons) | 加入，新增：「加入套件」「新增檔案」 |
| addon (Node-API) | 附加元件：Node-API 附加元件 |
| agent (coding) | AI 程式代理；AI 代理 |
| alias | 別名 |
| allocate (memory) | 配置：「為它配置的記憶體」 |
| amplification (XML entities) | 放大：放大上限 |
| app | 應用程式；a store's name as it is: App Store |
| App Review, TestFlight | as Apple names them: 「通過 App Review 後」，「透過 TestFlight」 |
| archive (a static library) | 封存檔：「連結整個封存檔」 |
| archive (zip, tar.gz) | 壓縮檔 |
| area of use (a CRS's) | 適用範圍 |
| argument, parameter | 引數 (what a call passes), 參數 (what a function declares) |
| as is (a license's) | 依「現狀」：「本軟體係依『現狀』提供」 |
| asset catalog (Apple) | 素材目錄（asset catalog） |
| attack names (billion laughs, quadratic blowup) | as written: 「billion laughs 攻擊」 |
| attestation, provenance | 出處證明 |
| attribute (Rust; a GIS feature's; XML) | 屬性；屬性（attribute） on first use for Rust |
| Back (Android's) | 返回鍵：「Android 的返回鍵」；a page takes it: 接管 |
| band (a raster's) | 波段 |
| banner (a notification's) | 橫幅 |
| base class | 基底類別 |
| binary | 二進位檔 |
| bind mount (Docker) | 綁定掛載 |
| bind, bound (a C++ or Rust name) | 綁定到 JavaScript：「public 成員會綁定到 JavaScript」 |
| binding | 綁定：「產生的綁定」 |
| blob | blob |
| bridge (generated) | 橋接層 |
| browser engine, web engine | 瀏覽器引擎 |
| bucket (R2's) | 儲存貯體 |
| budget (an error budget) | 誤差上限 |
| buffer (GEOS: a geometry grown by a distance) | 環域, as Taiwan's GIS names buffer analysis (環域分析) |
| buffer (memory) | 緩衝區；in a title, 記憶體：「指標與記憶體」 |
| build (noun) | 建置；what it writes: 建置產物 |
| build (verb) | 建置 |
| build system | 建置系統 |
| bundle (a bundler's output), bundle id (Apple) | bundle, Bundle ID：「bundle 步驟」 |
| bundler | 打包工具（bundler） |
| cache | 快取 |
| callback | 回呼函式；回呼 for short |
| camera, microphone, sensor | 相機、麥克風、感應器 |
| certificate authority | 憑證授權單位 |
| certificate, certificate signing request (CSR) | 憑證，憑證簽署要求（CSR） |
| certification (Microsoft Store) | 認證 |
| Changelog | 更新紀錄 |
| channel (an extension's: `app:part`, opened by the app) | 通道：「`app:part` 通道」 |
| check (one `crossbind doctor` runs); it passes | 檢查；通過（VS Code） |
| checksum | 檢查碼 |
| chroma subsampling | 色度子取樣；（chroma subsampling） on first use |
| click | 點按 |
| client component (React) | 用戶端元件（Client Component） |
| closure | 閉包 |
| column, row (a table's) | 欄，列 (Taiwan's order; the mainland writes 列，行)：「{count} 列」 |
| command (a shell's, a WASI command) | 指令：「crossbind build 指令」 |
| command line | 命令列：命令列工具 |
| commit (git) | 提交 |
| common name (a certificate's) | 一般名稱 |
| compile (noun), compiler | 編譯，編譯器 |
| config (a tool's) | 設定：「工具的設定」；a config file: 設定檔 |
| conformal, equal-area (projections) | 正形，等積 |
| connect (a third-party tool) | 串接：「串接第三方工具」 |
| console | 主控台 |
| constructor | 建構子 |
| consumer (a project that uses a library) | 使用該函式庫的專案 |
| container | 容器 |
| context (zstd's CCtx, OpenSSL's ctx) | context, as written |
| context menu | 內容選單 |
| contour lines | 等高線 |
| contract (the extension contract) | 約定：擴充功能約定 |
| contribution (to a channel) | 貢獻：「對通道的貢獻」 |
| copyright notice, permission notice | 著作權聲明，許可聲明 |
| coverage (GEOS, polygons that share borders) | 覆蓋；（coverage） on first use |
| crash report | 當機報告, as the stores' consoles name it; a crash in prose is 程式崩潰 |
| crash | 程式崩潰 |
| crate | crate |
| cross-origin | 跨來源：跨來源隔離 |
| daemon (Gradle's) | 常駐程式 |
| data files (assets) | 資料檔案 |
| Data safety (Google Play) | 資料安全性 |
| debug | 除錯：除錯建置、除錯符號 |
| declaration file | 宣告檔 |
| decompress | 解壓縮：「壓縮後再解壓縮」 |
| deep copy | 深層複製 |
| define (C) | 巨集定義；a `#define` value: `#define` 值 |
| dependency | 依賴；a package one needs: 依賴套件；the graph: 依賴關係圖 |
| descriptor (an extension's) | 描述元；never 描述檔, which is a provisioning profile |
| destructor | 解構子 |
| dev dependency | 開發依賴套件 |
| dev server | 開發伺服器 |
| device (a real one, beside a simulator) | 實機 |
| dialog | 對話框：開啟對話框 |
| dictionary (compression) | 字典 |
| digest (a hash function's output) | 摘要；the function by its name: 摘要演算法 |
| discard (changes) | 捨棄 |
| Dock, Finder (macOS) | Dock、Finder (as Apple's Taiwan pages keep them)：Dock 選單 |
| Docs | 文件 |
| ecosystem | 生態系 |
| effect (React) | Effect |
| element (XML) | 元素 |
| emulator (Android), Simulator (iOS) | 模擬器：iOS 模擬器 |
| encoding (text), code page | 編碼，字碼頁 |
| entitlement (Apple) | 權利（entitlement）at its first use on a page, then 權利 |
| entity (XML) | 實體：外部實體，參數實體 |
| entry (a list's) | 項目 |
| entry (a package's) | 進入點 |
| enum | 列舉：「`GEOSBufCapStyles` 列舉」 |
| escape hatch | 應急方案 |
| exception | 例外 |
| executable | 執行檔 |
| exit code | 結束代碼（VS Code） |
| extension (a file name's) | 副檔名 |
| extension | 擴充功能 |
| extension point (iOS) | 延伸點 |
| family (a library's packages) | 系列：GDAL 系列；套件系列 |
| feature (a GIS vector record) | 圖徵 |
| feature (Cargo) | feature, as written |
| feature graphic (Google Play) | 主題圖片 |
| field (C++, a struct's) | 欄位 |
| file manager | 檔案管理員 |
| flag (compiler) | 選項：編譯器選項 |
| folder, directory | 資料夾 (a user's, a build's), 目錄 (a path's): 資料目錄 |
| font | 字型 |
| frame (zstd) | 訊框 |
| framework | 框架 |
| free (a license's: "free under the MIT license") | 免費且自由, both, as the MIT license grants both: 「依 MIT 授權條款，可免費、自由地使用」；beside "open source", 免費 alone: 「免費開源」 |
| free (a price: a Free plan, a free Personal Team) | 免費 |
| free (memory) | 釋放 |
| garbage collector | 垃圾回收器 |
| gate (a preview's) | 存取控管 |
| geocoding | 地理編碼 |
| geodesic, rhumb line | 測地線，恆向線 |
| global shortcut | 全域快速鍵 |
| glue code | 膠水程式碼 |
| graticule | 經緯網 |
| guard page | 保護頁 |
| Guide | 指南 |
| handle (a native object's) | handle：「原生物件的 handle」；handle（控制代碼） on first use |
| handler (a parser's callback) | 處理器：開始處理器 |
| Handoff (Apple) | 「接力」 |
| handshake (TLS) | 交握 |
| hardened runtime | 強化執行階段（hardened runtime） |
| hash | 雜湊 |
| header (a file format's: JPEG, gzip, a blob's) | 標頭：「JPEG 檔案標頭」 |
| header (C, C++) | 標頭檔 |
| header (HTTP) | 標頭；a named one: COOP/COEP 標頭 |
| heap (memory) | 堆積；the stack is 堆疊 |
| held event (one the host keeps until a page asks) | 被保留的事件；hold: 保留 |
| helper (function) | 輔助函式 |
| hillshade | 山體陰影 |
| history (a page's) | 瀏覽記錄 |
| holder (of a role), owner (of a request) | 擔任者；所有者 |
| hook (Node.js import hooks, Conan) | hook, as written |
| hook | hook；a React Hook stays Hook |
| host (a server that serves the site) | 伺服器 |
| host (a URL's part) | 主機 |
| host (the app's native side) | 宿主 |
| hot reload | 熱重新載入；（hot reload） on first use |
| idempotent | 冪等 |
| identifier (C) | 識別字 |
| image (a container's) | 映像檔：工具鏈映像檔 |
| import (verb) | 匯入 |
| initializer (C++) | 初始設定式 |
| inline table (TOML) | 內嵌表格 |
| installer | 安裝程式；a setup program: 安裝檔 |
| instance | 實例；a cloud container's: 執行個體 |
| instantiation (C++ template) | 具現化：明確具現化 |
| issue (GitHub) | issue：「回報 issue」 |
| key (signing, upload) | 金鑰：上傳金鑰 |
| key pair | 金鑰組 |
| keychain | 鑰匙圈 |
| keyword (a package's) | 關鍵字 |
| launcher (a program that starts another) | 啟動器 |
| layer (GIS) | 圖層 |
| legacy provider (OpenSSL) | legacy provider, as OpenSSL names it |
| lesson, step (the tutorial's) | 課，步驟 |
| liability, liable | 責任，負擔責任 |
| library | 函式庫 |
| license | 授權條款；its whole text 授權條款全文；where a field or a list names it, 授權: 授權欄位、開放原始碼授權 |
| link (native code), linker | 連結，連結器 |
| listener | 監聽器 |
| listing (a store's) | 商店資訊頁 |
| little-endian | 小端序 |
| loader (JavaScript) | 載入器：JavaScript 載入器 |
| local, remote | 本機，遠端 |
| lockfile | 鎖定檔 |
| log (what a program writes) | 日誌；a log callback: 日誌回呼 |
| macro | 巨集 |
| main export (a package's) | 主要匯出；預設匯出 is the default export |
| manifest | 資訊清單 |
| message box | 訊息方塊 |
| meta package | 中繼套件 |
| metadata | 中繼資料 |
| middleware | 中介軟體 |
| mirror (a download's) | 鏡像 |
| modal | 強制回應：強制回應視窗 |
| mount | 掛載 |
| multithreaded, single-threaded | 多執行緒，單執行緒 |
| mutex | 互斥鎖 |
| namespace (XML) | 命名空間 |
| native | 原生 |
| native view | 原生檢視 |
| notarize (Apple) | 公證 |
| notice (a license's) | 聲明：授權聲明 |
| notification center, push, silent push, push token | 通知中心、推播、靜默推播、推播權杖 |
| operator | 運算子 |
| optional (`std::optional`) | 可選值；in a sample's title, optional：「錯誤與 optional」 |
| optional | 選用：「所有鍵都是選用的」 |
| organization (Google Cloud) | 機構 |
| origin (the web's) | 來源（origin） |
| out-parameter | 輸出參數 |
| output (a run's) | 輸出 |
| overlay (GEOS: intersection, union, difference) | 套疊 |
| overload | 多載 |
| override | 覆寫 |
| overview (a raster's) | 概觀；（overview） on first use |
| ownership | 擁有權 |
| package (an app, for a store) | 封裝 (bundling is 打包) |
| package | 套件 |
| package source (an extension that brings packages) | 套件來源 |
| packager (an extension's: it makes a form, as a `.dmg` or an MSIX package, from an output) | 封裝器, as 封裝 is packaging an app; never 打包工具, which is the bundler |
| page thread | 頁面執行緒 |
| page update, update of the page | 頁面更新 |
| panic (Rust) | panic, as written |
| parse, parser | 解析，解析器 |
| part (an app's, `app:part`) | 部分, as the mobile page names an extension's `ios` part：「應用程式的原生部分」 |
| patch (a source change) | 修補程式 |
| payload | 酬載 |
| peer dependency | 對等依賴套件（peer dependency） |
| picker | 選擇器 |
| pipeline | 建置流程 (CI)，處理流程 (data) |
| plain JavaScript (no framework) | 純 JavaScript |
| plain Rust | 純 Rust |
| playbook (docs/playbooks) | playbook |
| playground | Playground, the page's name too, as Taiwan's developer documentation writes it; its address stays /zh-TW/playground/ |
| plugin | 外掛：Vite 外掛 |
| pointer | 指標；a Git LFS pointer file: Git LFS 指標檔 |
| poll, queue | 輪詢、佇列 |
| pool, provider (Workload Identity) | 集區，提供者 |
| popup menu | 快顯選單 |
| port (a crossbind port) | Not used since ADR-0021 (8 Dec 2026): 函式庫，"crossbind 的函式庫" where it must be told from another's. The guide page "Prebuilt libraries" is 預編譯函式庫. |
| post-quantum | 後量子 |
| prebuilt | 預編譯 |
| predicate (GEOS) | 述詞 |
| predictor (compression) | 預測器；（predictor） on first use |
| preprocessor | 前置處理器 |
| prerelease | 發行前版本（prerelease） |
| prerequisites | 必要條件 |
| primitive (type) | 基本型別 |
| principal class (Apple) | 主類別 |
| privacy manifest | 隱私權資訊清單 |
| private key, public key | 私鑰，公鑰 |
| procedural macro (Rust) | 程序式巨集 |
| process (an OS's) | 行程：主行程 |
| production | 正式環境 |
| progressive, baseline (JPEG) | 漸進式，基線 |
| projection, projected CRS | 投影，投影座標系統 |
| promise | Promise |
| prompt (the line a reader pastes into their agent) | the reader's own words to the agent, a request with no pronoun: 「閱讀 {url} 上的說明，並依照說明把 crossbind 加入這個專案。」；the page around it keeps 你; the word itself: 提示詞 |
| property (JavaScript) | 屬性 |
| provisioning profile (Apple) | 描述檔；開發用描述檔 |
| proxy (object) | 代理物件 |
| public (a package's headers or API) | 公開：「公開標頭檔」；public and private stay as C++ keywords for members |
| publish (to an app store) | 上架：「上架應用程式商店」；發布 for the rest (npm, a release) |
| publisher (an extension's role) | 發布器 |
| quick actions | 快速動作 |
| quit (an app) | 結束：結束應用程式 |
| raster, vector (GIS data) | 網格，向量 |
| re-export | 重新匯出 |
| recipe | 配方 |
| redirect | 重新導向 |
| reference (C++) | 參考 |
| registry (npm, crates.io, container images) | registry, as written：「npm registry」；a container image registry: 映像檔 registry |
| release (a version) | 版本 |
| release (putting one out), GitHub release | 發布；GitHub Release |
| release notes | 版本資訊, as Apple's and Google Play's Taiwanese pages name them |
| release train | 發布列車 |
| relief, shaded relief | 地形起伏，暈渲 |
| reload (a page) | 重新載入, as a tool or the page does it: 「重新載入頁面」；the reader's own action: 重新整理：「請重新整理頁面」 |
| renew, renewal (a certificate) | 續約 |
| repository (apt's) | 套件庫 |
| repository | 儲存庫 |
| reproject, reprojection | 重新投影 |
| request (HTTP) | 請求 |
| required reason API (Apple) | 要求說明理由的 API |
| return (a function's) | 回傳；sending something back is 傳回 |
| revocation | 撤銷 |
| role (an extension's) | 角色：擔任 `tray` 角色；take a role: 接手 `tray` 角色 |
| rollout, staged rollout | 推出，分階段推出 |
| round trip (to the worker) | 往返 |
| route (an extension's), route handler | 路由；路由處理器 |
| runner | 執行器 |
| runtime (the layer, run time) | 執行階段 |
| runtime (where code runs: a browser, Node.js) | 執行環境 |
| Runtime API (the page) | Runtime API |
| sample (the playground's) | 範例；the Samples menu reads 範例 |
| sandbox | 沙箱；App Sandbox as Apple names it |
| save panel, export sheet | 儲存面板、匯出表單 |
| SBOM | SBOM |
| scaffolder (create-crossbind) | 專案產生器 |
| scope (OAuth) | 範圍 |
| screenshot | 螢幕截圖 |
| script (JavaScript, a shell's) | 腳本 |
| second (a run's time) | 秒：「耗時 1.2 秒」 |
| secret (CI) | secret |
| secure context | 安全環境（secure context） |
| self-signed | 自我簽署 |
| separator (a menu's) | 分隔線 |
| service account | 服務帳戶 |
| session (a browser's) | 工作階段 |
| share extension, widget (iOS app extensions) | 分享延伸功能；小工具；App 延伸功能 |
| share sheet | 分享表單 |
| shared library, static library | 共用函式庫，靜態函式庫 |
| sheet (macOS) | 表單（sheet） |
| ship | 發布；附帶 for files a package carries |
| sign in, sign out | 登入，登出 |
| sign, signature | 簽署 (the act), 簽章 (what it makes) |
| sign-in (a way to sign in: GitHub, Apple) | 登入方式 |
| skill | skill |
| slice (Rust) | 切片（slice） |
| sliver (a thin gap or overlap) | 狹長碎片 |
| slot (a pointer's, a module's) | 槽位：指標槽位 |
| smart pointer | 智慧指標 |
| snapshot (a preview's web build) | 快照 |
| socket | socket, as written |
| spatial index, spatial filter | 空間索引，空間篩選 |
| SPDX expression | SPDX 運算式 |
| spec (a Nitro Module's) | spec：「TypeScript spec」 |
| specifier (an import's) | 匯入路徑：「套件的匯入路徑」 |
| stack (a technology stack) | 技術堆疊 |
| stack (memory) | 堆疊 |
| standalone package | 獨立套件 |
| staple (a notarization ticket) | 裝訂：裝訂公證票證 |
| start at login | 登入時自動啟動 |
| Start menu, Settings, Uninstall (Windows) | 「開始」功能表、「設定」、「解除安裝」 |
| static export (Next.js) | 靜態匯出 |
| store (a key's) | 存放區：金鑰存放區 |
| store review | 商店審查 |
| stream (data) | 串流：「以串流方式」 |
| streaming compile (wasm) | 串流編譯 |
| string | 字串 |
| struct (C, C++) | 結構：「C 結構」；a class is 類別 |
| stub (a function) | stub, as written |
| sublicense | 再授權 |
| submission (a store's) | 送審 |
| sysroot | sysroot, as written |
| tab (a browser's) | 分頁 |
| tarball | tarball |
| target | 目標 |
| template (C++) | 樣板 |
| template (create-crossbind) | 範本：「從範本開始」 |
| tenant (Entra ID) | 租用戶 |
| terminal | 終端機 |
| tester | 測試人員 |
| third-party | 第三方 |
| thread, main thread | 執行緒，主執行緒 |
| throw (an exception) | 拋出：「拋出 `TypeError`」 |
| tiepoint (GeoTIFF) | 連結點 |
| tile (an image's, a map's) | 圖磚 |
| timed out, timeout | 逾時 |
| timestamp | 時間戳記 |
| title bar | 標題列 |
| token | 權杖：「存取權杖」 |
| tool (a project's: Vite, Rsbuild, webpack…) | 工具：「專案的工具」 |
| toolchain | 工具鏈 |
| tooltip | 工具提示 |
| top frame | 頂層框架 |
| track (Google Play) | 測試群組：內部測試群組；the production track: 正式版 |
| track (GPS, GPX) | 軌跡；a route is 路線, a waypoint 航點 |
| trait (Rust) | trait, as written |
| transliterate | 轉寫 |
| trash | 垃圾桶 |
| tray (system) | 系統匣 |
| Try it (the tutorial's) | 試試看 |
| tuple | 元組 |
| Tutorial | 教學 |
| type (TypeScript, C++) | 型別 |
| typed array | 型別陣列 |
| underscore, hyphen | 底線，連字號 |
| union (C) | 聯合：「`PJ_COORD` 聯合」 |
| universal purchase | 通用購買 |
| unsigned | 無號：無號形式 |
| updater | 更新程式 |
| upload, upload key | 上傳，上傳金鑰 |
| upstream | 上游 |
| user activity (Apple) | 使用者活動 |
| variadic | 可變參數 |
| variant (a library's) | 變體 |
| vendored copy | 內附的副本 |
| view controller (Apple) | 檢視控制器 |
| viewshed | 視域 |
| warning; problem (what a check finds) | 警告；問題（VS Code） |
| warranty | 擔保 |
| watch (a bundler's) | 監看 |
| webview (the system's) | webview：「系統的 webview」 |
| well-formed (XML) | 格式正確 |
| workaround | 因應做法 |
| worker, worker mode | worker，worker 模式 |
| workflow, job (GitHub Actions) | 工作流程，作業 |
| workspace (npm, pnpm) | 工作區 |
| workspace root | 工作區根目錄 |
| wrap, wrapper | 包裝，包裝類別：「把 API 包裝起來」 |

## Release notes

A translated note, releases/crossbind/zh-TW/<version>.md, keeps its English block for block: the same headings,
paragraphs, list items and code blocks, and each inline code span and link target as written (test/changelog.test.mjs
checks). A bold lead-in is translated with its sentence. The headings read:

| English | Chinese (Taiwan) |
|---|---|
| Highlights | 亮點 |
| Breaking changes | 破壞性變更 |
| Migration notes | 遷移說明 |
| Fixes | 修正 |
| Known limitations | 已知限制 |
| None. / None known. | 無。／目前沒有已知限制。 |
| What is in it, Upgrading (entries before the notes) | 內容，升級 |
