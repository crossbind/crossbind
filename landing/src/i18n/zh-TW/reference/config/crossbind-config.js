// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Chinese (Taiwan), keyed by its English.
export default {
    Configuration: '設定',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        '在專案根目錄的 crossbind.config.js 或 crossbind.config.mjs 中設定建置預設值。',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        '在專案根目錄的 `crossbind.config.js` 或 `crossbind.config.mjs` 中設定建置預設值。該檔案匯出一個物件。執行階段選項屬於 [initNative](/reference/js/init-native/)。',
    'A browser project': '瀏覽器專案',
    'Project and extensions': '專案和擴充功能',
    'Base name for files. Defaults to the package name without its scope.': '檔案的基本名稱，預設為去掉範圍的套件名稱。',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        '擴充功能描述元的陣列，或以 `{ platform }` 為參數並傳回這樣一個陣列的函式。匯入套件，並用它的選項呼叫它的預設匯出。',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "要移除的擴充功能名稱，例如 `['deb', 'zip']`。必要的套件可能會使這個選擇無效。",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        '依擴充功能名稱修改[函式庫設定](/reference/config/overrides/)。',
    Directories: '目錄',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        '包含原生原始碼的一個資料夾或資料夾清單。路徑相對於專案。',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        '存放最終檔案的資料夾，預設為 `dist`。如果應用程式的 Web 工具寫入 `dist`，請使用 `release`。兩個目錄必須分開，透過符號連結也不能重疊。',
    'C++ sources': 'C++ 原始碼',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "把任何額外的目錄交給 [C++ 擴充功能](/reference/extension-options/cpp/)，例如 `cpp({ headerDir: ['include'] })`。",
    Targets: '目標',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        '一個名稱或清單。內建選項包括 `browser`、`edge`、`node`、`node-addon`、`executable`、`wasi-cli` 和 `wasi-http`。擴充功能可以加入 `app` 和 `react-native` 等輸出。',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        '平台清單。用 `host` 表示這台機器，或選擇 `macos`、`windows`、`linux`、`linuxmusl`、`ios`、`android`、`wasm` 或 `wasi`。',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        '一個架構、一個陣列，或選擇架構的函式。macOS 應用程式預設合併 arm64 和 x64。',
    'Select `st` or `mt`, or an array, for outputs that support a choice.': '對於可以選擇的輸出，選擇 `st` 或 `mt`，或者一個陣列。',
    'Settings that vary by target': '隨目標變化的設定',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        '以下設定也接受以目標為參數的函式。傳回 `null` 或 `undefined` 會讓該目標的設定保持預設值。直接寫出的設定要給出宣告型別的值。',
    'List of compiler arguments for project sources.': '用於專案原始碼的編譯器參數清單。',
    'List of linker arguments.': '連結器參數清單。',
    'Map environment names to string values.': '把環境變數名稱對應到字串值。',
    'Map data files to their destinations in the build.': '把資料檔案對應到它們在建置中的目的地。',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "要轉送給 WASI 程式的名稱，或以 `*` 結尾的前綴。只有應用程式專案可以用 `['*']` 選擇全部變數。",
    'Apps and stores': '應用程式和商店',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "有多個工具都有設定檔時，依名稱選擇一個工具。自訂建置請給出指令陣列，例如 `['node', 'build.mjs']`。",
    'List of store names to use by default for upload, release and store commands.': '上傳、發布和商店指令預設使用的商店名稱清單。',
    'An explicit `page` applies to all page outputs. Omit it to let each static output use its own `source` alongside your bundler. In `files`, list exact relative paths with stable ASCII filenames and no spaces.':
        '明確設定的 `page` 適用於所有頁面輸出。省略後，各靜態輸出可與打包工具並用，並使用各自的 `source`。在 `files` 中列出確切的相對路徑，使用不含空格的固定 ASCII 檔名。',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        '輸出擴充功能宣告它產生的內容。應用程式的身分和顯示選項在 [app()](/reference/app/window/) 上設定。函式庫的封存檔和配方細節在 [library](/reference/extension-api/libraries/) 上設定。',
    QuickJS: 'QuickJS',
    'Use the [QuickJS extension](/extensions/quickjs/) to build a release executable on macOS or for Linux ARM64. Supply a Rust file, a C++ header with declarations in `quickjs_api`, or both. This example uses Rust on an Apple silicon Mac.':
        '使用 [QuickJS 擴充功能](/extensions/quickjs/)在 macOS 上建置發行版執行檔，也可以為 Linux ARM64 建置。請提供 Rust 檔案或在 `quickjs_api` 命名空間中包含宣告的 C++ 標頭檔，也可以同時提供兩者。本例在搭載 Apple 晶片的 Mac 上使用 Rust。',
    'The script prints `42`. Each script runs in its own context. For C++ add `header` to `quickjs()` and list the source folders in `nativeDir`.':
        '指令碼會輸出 `42`。每個指令碼都有獨立的執行環境。若要使用 C++，請將 `header` 加入 `quickjs()`，並在 `nativeDir` 中列出原始碼資料夾。',
    'QuickJS runs queued promise jobs. Top-level `await` must finish without external events.':
        'QuickJS 會執行佇列中的 Promise 工作。頂層 `await` 必須能在沒有外部事件的情況下完成。',
    'Set `CROSSBIND_QUICKJS_CACHE` to an absolute directory outside `node_modules` to store the QuickJS source archive. The default is `~/.crossbind/cache/quickjs`.':
        '若要儲存 QuickJS 原始碼壓縮檔，請將 `CROSSBIND_QUICKJS_CACHE` 設為 `node_modules` 以外的目錄的絕對路徑。預設路徑為 `~/.crossbind/cache/quickjs`。',
    'AWS Lambda': 'AWS Lambda',
    'The [Lambda extension](/extensions/lambda/) packages `index.mjs` as `index.handler`. Use `handler` to select a different source file. Omit `prebuilt` to [build from source](/guide/node/#functions).':
        '[Lambda 擴充套件](/extensions/lambda/)將 `index.mjs` 打包，進入點為 `index.handler`。用 `handler` 選擇其他原始檔。若要[從原始碼建置](/guide/node/#functions)，請省略 `prebuilt`。',
    'For Lambda and Vercel, `prebuilt` is a directory relative to the project root. For each `{arch}`, include `<name>.linux-<arch>.node`, `<name>.native.cjs` and any `data/` files. Replace `<name>` with the project name.':
        '在 Lambda 和 Vercel 中，`prebuilt` 以相對於專案根目錄的路徑指定目錄。每個 `{arch}` 目錄都要包含 `<name>.linux-<arch>.node`、`<name>.native.cjs`，以及 `data/` 中的所有檔案（如有）。將 `<name>` 換成專案名稱。',
    'Lambda and Vercel dependencies': 'Lambda 和 Vercel 相依項目',
    'In installed dependencies, the build bundles JavaScript and JSON loaded by `import` or `require` with literal paths. `#imports` must resolve to files inside the same package. Project code cannot import relative `.json` files.':
        '對於已安裝的相依套件，建置時會打包透過 `import` 或 `require` 使用字串常值路徑載入的 JavaScript 和 JSON。`#imports` 必須指向同一套件內的檔案。專案程式碼不能透過相對路徑匯入 `.json` 檔案。',
    'Use `runtimePackages` for packages that read files at runtime, compute `require` paths or use `__dirname` or `__filename`. Map each direct dependency to package-relative files. The build includes `package.json` automatically and expands `{arch}` to the target CPU.':
        '對於在執行階段讀取檔案、動態計算 `require` 路徑或使用 `__dirname` 或 `__filename` 的套件，請使用 `runtimePackages`。將每個直接相依項目對應至相對於套件目錄的檔案路徑。建置時會自動納入 `package.json`，並將 `{arch}` 替換為目標 CPU 架構。',
    'For a JSON file in `runtimePackages`, use `with { type: \'json\' }` in the ESM import. JSON exports only `default`.':
        '透過 ESM 匯入 `runtimePackages` 中的 JSON 檔案時，請使用 `with { type: \'json\' }`。JSON 只會匯出 `default`。',
    'Only handlers built with `prebuilt` can import bindings from the virtual module `crossbind/native`. Node.js cannot load it directly. These examples use an addon that exports `rustDouble`.':
        '只有使用 `prebuilt` 建置的處理函式才能從虛擬模組 `crossbind/native` 匯入綁定。Node.js 無法直接載入這個模組。以下範例使用會匯出 `rustDouble` 的原生附加元件。',
    Vercel: 'Vercel',
    'The [Vercel extension](/extensions/vercel/) bundles the default export of `serve.mjs` for the Node.js runtime. Set `handler` to change the source file. Each architecture gets its own Build Output API v3 directory.':
        '[Vercel 擴充套件](/extensions/vercel/)為 Node.js 執行環境打包 `serve.mjs` 的預設匯出。用 `handler` 變更原始檔。每種架構都有獨立的 Build Output API v3 目錄。',
    'Raspberry Pi': 'Raspberry Pi',
    'The [Raspberry Pi extension](/extensions/raspberry-pi/) builds a fullscreen Linux ARM64 kiosk as a Debian package. `labwc: true` writes a separate `.labwc` snippet and leaves autostart unchanged. For an existing app with a bundler, use `piDeb()` and set `without` to `["deb", "tar-gz"]`.':
        '[Raspberry Pi 擴充套件](/extensions/raspberry-pi/)將 Linux ARM64 全螢幕自助服務機應用程式建置成 Debian 套件。`labwc: true` 會將設定片段寫入獨立的 `.labwc` 檔案，並保留現有的自動啟動設定。如果應用程式已使用打包工具，請呼叫 `piDeb()` 並將 `without` 設為 `["deb", "tar-gz"]`。',
    'In `piKiosk()`, use a synchronous `prepare(directory)` to edit only the listed copies.':
        '在 `piKiosk()` 中使用同步函式 `prepare(directory)`，只修改清單中檔案的副本。',
    FreeBSD: 'FreeBSD',
    'The [FreeBSD extension](/extensions/freebsd/) uses Clang on FreeBSD amd64. To cross-compile, put `clang`, `clang++` and `ld.lld` on `PATH`. Set `CROSSBIND_FREEBSD_SYSROOT` or the `sysroot` option to the absolute path of an extracted FreeBSD 14.4 amd64 base system.':
        '[FreeBSD 擴充套件](/extensions/freebsd/)在 FreeBSD amd64 上使用 Clang。若要交叉編譯，請將 `clang`、`clang++` 和 `ld.lld` 加入 `PATH`。將 `CROSSBIND_FREEBSD_SYSROOT` 或 `sysroot` 選項設為解壓縮後的 FreeBSD 14.4 amd64 基礎系統的絕對路徑。',
    'Fastly Compute': 'Fastly Compute',
    'The [Fastly extension](/extensions/fastly/) packages an HTTP handler locally. Match the project name in `fastly.toml`. A prebuilt Wasm module must export `_start` and import `fastly_http_resp.send_downstream`.':
        '[Fastly 擴充功能](/extensions/fastly/)會在本機封裝 HTTP 處理常式。請確認專案名稱與 `fastly.toml` 中的名稱一致。預先建置的 Wasm 模組必須匯出 `_start` 並匯入 `fastly_http_resp.send_downstream`。',
    'The build downloads missing archives and checks their hashes before running `Fastly CLI 18.0.0` and, for C++, `WASI SDK 35`. Rust builds also fetch the `wasm32-wasip1` standard library.':
        '建置時會下載缺少的壓縮檔並驗證雜湊值，然後執行 `Fastly CLI 18.0.0`。C++ 建置還會執行 `WASI SDK 35`，Rust 建置還會下載 `wasm32-wasip1` 標準函式庫。',
    'Run `npx crossbind build` to create `handler.tar.gz`. To build from source, select `fastly-cpp` for `main.cpp` or `fastly-rust` for `main.rs` with `Cargo.toml` and `Cargo.lock`. Override these paths with `cpp` or `rust` and list additional source files in `inputs`.':
        '執行 `npx crossbind build` 即可產生 `handler.tar.gz`。從原始碼建置時，選擇 `fastly-cpp` 會使用 `main.cpp`，選擇 `fastly-rust` 則會同時使用 `main.rs`、`Cargo.toml` 和 `Cargo.lock`。可以透過 `cpp` 或 `rust` 覆寫預設路徑，並在 `inputs` 中列出其他原始碼檔案。',
    '`fastly-rust` requires Rust 1.99.1. To change the cache directory from `~/.crossbind/cache/fastly`, set `CROSSBIND_FASTLY_CACHE` to an absolute path. With `CROSSBIND_FASTLY_OFFLINE=1`, missing archives stop the build and Cargo uses `--frozen`.':
        '`fastly-rust` 需要 Rust 1.99.1。若要變更預設快取目錄 `~/.crossbind/cache/fastly`，請將 `CROSSBIND_FASTLY_CACHE` 設為絕對路徑。設定 `CROSSBIND_FASTLY_OFFLINE=1` 後，如果缺少必要的壓縮檔，建置就會停止，Cargo 會使用 `--frozen`。',
    'Browser extensions': '瀏覽器擴充功能',
    'The [browser extension package](/extensions/web-extension/) copies the files you list from `source`. Include a Manifest V3 popup and service worker. Firefox uses the worker as a background script. Declare the data your extension actually collects.':
        '[瀏覽器擴充功能套件](/extensions/web-extension/)會從 `source` 複製你列出的檔案。請納入符合 Manifest V3 規範的彈出視窗和 service worker。Firefox 會將這個 worker 當作背景指令碼使用。請聲明擴充功能實際收集的資料。',
    'Put `zip` on `PATH` for Chrome and Firefox. All three browsers use the offline profile. Set `connect-src \'self\'` and `script-src \'self\' \'wasm-unsafe-eval\'` exactly as shown.':
        '請為 Chrome 和 Firefox 將 `zip` 加入 `PATH`。三種瀏覽器都使用離線設定。請依照範例設定 `connect-src \'self\'` 和 `script-src \'self\' \'wasm-unsafe-eval\'`。',
    'Run `npx crossbind build` to create the two ZIPs and a Firefox source archive. On macOS with Xcode, also import `safari`, add `safari` to `output` and add the following call to `extensions`. Supply a 1024 × 1024 PNG at the project root. Both the macOS and iOS apps are unsigned.':
        '執行 `npx crossbind build` 即可產生兩個 ZIP 檔和一個 Firefox 原始碼封存檔。若在已安裝 Xcode 的 macOS 上建置，還要匯入 `safari`，將 `safari` 加入 `output`，再將下列呼叫加入 `extensions`。請在專案根目錄放入一張 1024 × 1024 像素的 PNG 圖片。產生的 macOS 和 iOS 應用程式都尚未簽署。',
    'All three extensions can edit the staged files and manifest in `prepare(directory, context, manifest)`. Return `{ files: [...] }` listing any new files.':
        '三種擴充功能都可以在 `prepare(directory, context, manifest)` 中修改暫存檔案和資訊清單。傳回 `{ files: [...] }`，列出所有新增檔案。',
    Figma: 'Figma',
    'The [Figma extension](/extensions/figma/) copies the listed files to `figma/`. Set `main` to `code.js` and `ui` to `ui.html` in `src/manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in the UI script.':
        '[Figma 擴充功能](/extensions/figma/)會將列出的檔案複製到 `figma/`。在 `src/manifest.json` 中，將 `main` 設為 `code.js`，並將 `ui` 設為 `ui.html`。在介面指令碼中插入一次 `new Uint8Array([/* crossbind.wasm */])`。',
    Obsidian: 'Obsidian',
    'The [Obsidian extension](/extensions/obsidian/) names the plugin folder after the `id` in `manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in `main.js`. Omit `styles.css` from `files` if unused.':
        '[Obsidian 擴充功能](/extensions/obsidian/)會以 `manifest.json` 中的 `id` 值命名外掛程式資料夾。在 `main.js` 中插入一次 `new Uint8Array([/* crossbind.wasm */])`。如果不使用 `styles.css`，請將它從 `files` 中移除。',
    'Figma and Obsidian accept a `wasm` path relative to `root` or a function that takes the build context and returns a `Uint8Array`, optionally through a promise. Omit `wasm` if the script already contains the bytes.':
        '在 Figma 和 Obsidian 中，`wasm` 可以是相對於 `root` 的路徑，也可以是接收建置環境資訊，並直接或透過 Promise 傳回 `Uint8Array` 的函式。如果指令碼已包含這些位元組，請省略 `wasm`。',
    'VS Code': 'VS Code',
    'The [VS Code extension](/extensions/vscode/) uses `vsce` on `PATH` to build two VSIX packages. First bundle the scripts named by `main` and `browser` in `package.json`. Each package includes its script and the shared `files`. List extra assets under `host` or `web`.':
        '[VS Code 擴充功能](/extensions/vscode/)會使用 `PATH` 中的 `vsce` 建立兩個 VSIX 套件。請先打包 `package.json` 中 `main` 和 `browser` 指定的指令碼。每個套件都包含各自的指令碼和 `files` 中的共用檔案。請在 `host` 或 `web` 中列出其他資源。',
    'Build on macOS or Linux with `@vscode/vsce` 4.1.1.':
        '請在 macOS 或 Linux 上使用 `@vscode/vsce` 4.1.1 建置。',
    'Adobe UXP': 'Adobe UXP',
    'On macOS the [Adobe UXP extension](/extensions/uxp/) reads a Photoshop manifest v6. Set `host.app` to `PS`, `host.minVersion` to `24.2.0` or later, `requiredPermissions.enableAddon` to `true` and `addon.name` to `counter.uxpaddon`.':
        '在 macOS 上，[Adobe UXP 擴充功能](/extensions/uxp/)會讀取 Photoshop v6 資訊清單。請將 `host.app` 設為 `PS`、`host.minVersion` 設為 `24.2.0` 或更新版本、`requiredPermissions.enableAddon` 設為 `true`、`addon.name` 設為 `counter.uxpaddon`。',
    'Map each plugin path in `files` to a source under `root`. Set `main` to `main.js`. Guard Node-API registration with `CROSSBIND_NODE_CHECK`. Run `npx crossbind build` to create `dist/counter.node` for local tests. Set `NODE_INCLUDE_DIR` if Node headers are elsewhere.':
        '在 `files` 中，將每個外掛程式路徑對應到 `root` 下的原始檔。請將 `main` 設為 `main.js`，並只在定義了 `CROSSBIND_NODE_CHECK` 時註冊 Node-API 模組。執行 `npx crossbind build` 即可建立供本機測試的 `dist/counter.node`。若 Node 標頭檔位於其他目錄，請設定 `NODE_INCLUDE_DIR`。',
    'For Photoshop, select `uxp` and point `UXP_HYBRID_SDK` at the extracted SDK. Alternatively, replace `cpp`, `headers` and `rust` with `prebuilt: "counter.uxpaddon"`. The local plugin in `dist/<id>/` includes `mac/<arch>/counter.uxpaddon`. Packaging as `.ccx` is separate.':
        '若要為 Photoshop 建置外掛程式，請選擇 `uxp`，並將 `UXP_HYBRID_SDK` 指向解壓縮後的 SDK。也可以用 `prebuilt: "counter.uxpaddon"` 取代 `cpp`、`headers` 和 `rust`。`dist/<id>/` 中的本機外掛程式包含 `mac/<arch>/counter.uxpaddon`。請另行封裝為 `.ccx`。',
    '`uxp-node` tests the native code in Node.js. Verify the plugin separately in Photoshop.':
        '`uxp-node` 會在 Node.js 中測試原生程式碼。請另行在 Photoshop 中驗證外掛程式。',
    'Tizen TV / webOS TV': 'Tizen TV / webOS TV',
    'The [TV extension](/extensions/tv/) packages one page for Samsung and LG. Place `config.xml`, `appinfo.json` and a square PNG at the project root. Both manifests should reference `index.html` and `icon.png`.':
        '[電視擴充功能](/extensions/tv/)會將同一個頁面分別打包供三星和 LG 使用。請將 `config.xml`、`appinfo.json` 和一張正方形 PNG 圖片放在專案根目錄。兩份資訊清單都應參照 `index.html` 和 `icon.png`。',
    'Both outputs accept a custom `manifest` path. Return `{ files: [...] }` from `prepare(directory, context)` for generated assets. On Tizen, `archive` names the widget file.':
        '兩種輸出都可使用 `manifest` 自訂路徑。在 `prepare(directory, context)` 中傳回 `{ files: [...] }`，列出產生的資源。Tizen 使用 `archive` 指定小工具檔名。',
    'With `source: null`, webOS reuses the page selected by `page`. List assets in `files` and omit `exclude` from `appinfo.json`.':
        '設定 `source: null` 後，webOS 會重複使用 `page` 選取的頁面。請在 `files` 中列出資源，並省略 `appinfo.json` 中的 `exclude`。',
    'The unsigned Tizen widget needs `zip` and `unzip`. The webOS IPK requires `ares-package` and the `tv` profile in `ares-config`. Run `npx crossbind build` to create both archives.':
        '未簽署的 Tizen 小工具需要 `zip` 和 `unzip`。webOS 的 IPK 套件需要 `ares-package` 和 `ares-config` 中的 `tv` 設定檔。執行 `npx crossbind build` 即可建立兩個封存檔。',
    'Android TV / Wear OS': 'Android TV / Wear OS',
    'For Android TV and Wear OS, set `ANDROID_HOME` to an SDK with platform 36, Build Tools 37.0.0 and NDK 30.0.16248370. Install JDK 17 or later and Gradle 9.8.1. Gradle runs offline and needs its dependencies cached. Check the tools with `npx crossbind doctor`.':
        '若要為 Android TV 和 Wear OS 建置，請將 `ANDROID_HOME` 設為包含平台 36、Build Tools 37.0.0 和 NDK 30.0.16248370 的 SDK 路徑。安裝 JDK 17 以上版本和 Gradle 9.8.1。Gradle 會離線執行，因此必須先快取相依套件。使用 `npx crossbind doctor` 檢查工具。',
    'On macOS or Linux, run the command for your target once online. `prepare()` downloads the Gradle dependencies to `GRADLE_USER_HOME` (default `~/.gradle`).':
        '在 macOS 或 Linux 上連網執行一次目標平台對應的指令。`prepare()` 會將 Gradle 相依項目下載到 `GRADLE_USER_HOME`（預設為 `~/.gradle`）。',
    'Under `main`, supply `AndroidManifest.xml`, `java/`, `res/` and any `assets/`. Use the Java namespace as `id`. List JNI sources in `cpp` and extra headers in `headers`. The default `library` name is `screen`.':
        '在 `main` 下提供 `AndroidManifest.xml`、`java/`、`res/` 和選用的 `assets/`。使用 Java 命名空間作為 `id`。在 `cpp` 中列出 JNI 原始碼檔，在 `headers` 中列出其他標頭檔。`library` 的預設名稱為 `screen`。',
    'Select `arm64` once to build both ABIs. Each output produces `<name>-<output>.apk` and `<name>-<output>.aab` in `dist/`, signed with a debug key for testing.':
        '只要選取一次 `arm64` 即可為兩種 ABI 建置應用程式。每個輸出都會在 `dist/` 下產生 `<name>-<output>.apk` 和 `<name>-<output>.aab`，並使用偵錯金鑰簽署，以供測試。',
    'Android TV': 'Android TV',
    'Beside [`app()`](/guide/apps/#config), `androidTV({ banner })` gives the app a package of its own for TVs. The banner is a PNG of 320 × 180, by which a TV shows the app.':
        '與 [`app()`](/guide/apps/#config) 一起使用時，`androidTV({ banner })` 會為應用程式提供單獨的電視安裝套件。橫幅是一張 320 × 180 的 PNG，電視用它來顯示應用程式。',
    '`crossbind build -p android -o android-tv` builds that package alone: `<name>-android-tv.apk`, and an `.aab` with an upload key. It runs from Android 12 on and holds 32-bit code too, which many a TV runs alone. Google Play takes it apart from the phone’s, on a TV track and with a build number of its own.':
        '`crossbind build -p android -o android-tv` 只建置這個安裝套件：`<name>-android-tv.apk`，有上傳金鑰時還會產生 `.aab`。它可在 Android 12 以上版本執行，並且包含許多電視唯一能執行的 32 位元程式碼。Google Play 將它與手機安裝套件分開接收，使用 TV 測試群組和單獨的建置編號。',
    'In 32-bit code, `std::fstream` does not seek past 2 GiB in a file and `std::filesystem::resize_file` does not make a file larger than that, a limit of the NDK’s C++ library. Use `fopen` and `fseeko` for such files.':
        '在 32 位元程式碼中，`std::fstream` 無法定位到檔案中 2 GiB 之後的位置，`std::filesystem::resize_file` 也無法把檔案擴大到超過該大小。這是 NDK 的 C++ 函式庫的限制。處理這類檔案時，請使用 `fopen` 和 `fseeko`。',
    'In the page, `takeArrows()` from `@crossbind/extension-android-tv/page` has the arrows of the remote move the focus from control to control. On any other device it does nothing.':
        '在頁面中，`@crossbind/extension-android-tv/page` 的 `takeArrows()` 讓遙控器的方向鍵把焦點從一個控制項移到另一個控制項。在其他任何裝置上，它不會執行任何動作。',
    'Without `app()`, the extension builds a TV app of your own Android sources. Prepare it once:':
        '不使用 `app()` 時，此擴充套件會用你自己的 Android 原始碼建置電視應用程式。只需準備一次：',
    'This one builds for ARMv7 and ARM64 from API 31. Require `android.software.leanback` in the manifest, declare a `LEANBACK_LAUNCHER` activity and a banner, and make `android.hardware.touchscreen` optional.':
        '此應用程式適用於 API 31 以上版本的 ARMv7 和 ARM64 裝置。在資訊清單中將 `android.software.leanback` 設為必要，將 `android.hardware.touchscreen` 設為選用。宣告一個具有 `LEANBACK_LAUNCHER` 類別的 Activity 和一張橫幅。',
    'Wear OS': 'Wear OS',
    'The [Wear OS extension](/extensions/wear-os/) builds for ARM64 and x64 from API 33. Require `android.hardware.type.watch` in the manifest, declare a `LAUNCHER` activity and set `com.google.android.wearable.standalone` to `true`.':
        '[Wear OS 擴充套件](/extensions/wear-os/)為 API 33 以上版本的 ARM64 和 x64 裝置建置應用程式。在資訊清單中將 `android.hardware.type.watch` 設為必要，宣告一個具有 `LAUNCHER` 類別的 Activity，並將 `com.google.android.wearable.standalone` 設為 `true`。',
    SwiftUI: 'SwiftUI',
    'On a Mac, install Xcode, the selected SDKs and XcodeGen. For all three platforms, call `swiftui()` once. List `swift` files, the `cpp` source and the bridging `header` relative to `root`. Use `headers` for extra headers and `resources` for files to copy to the bundle root.':
        '在 Mac 上安裝 Xcode、所選的 SDK 和 XcodeGen。三個平台只需呼叫一次 `swiftui()`。使用相對於 `root` 的路徑指定 `swift` 檔案、`cpp` 原始碼檔和 `header` 橋接標頭檔。在 `headers` 中列出其他標頭檔，在 `resources` 中列出要複製到應用程式套件根目錄的檔案。',
    'The minimum OS defaults to each SDK version. Setting `deployment` overrides it for all platforms. List individual files with unique basenames in `resources`.':
        '最低系統版本預設為各 SDK 的版本。`deployment` 會覆寫所有平台的預設值。請在 `resources` 中逐一列出檔名不重複的檔案。',
    'Optionally set `rust` to a `no_std` crate directory with a `Cargo.lock` file. Its object must have no unresolved symbols. Install Rust nightly with `rust-src` and select the toolchain with `CROSSBIND_APPLE_RUST_TOOLCHAIN`.':
        '可將 `rust` 設為包含 `Cargo.lock` 檔案的 `no_std` crate 目錄。目的檔中不得含有未解析的符號。請安裝 Rust nightly 和 `rust-src`，並使用 `CROSSBIND_APPLE_RUST_TOOLCHAIN` 選擇工具鏈。',
    '`npx crossbind build` writes `Counter.app` and `lib<sdk>-arm64.a` under `dist/<platform>/<arch>/`. Device apps are unsigned. Simulator apps use an ad hoc signature.':
        '`npx crossbind build` 會將 `Counter.app` 和 `lib<sdk>-arm64.a` 寫入 `dist/<platform>/<arch>/`。實機應用程式未簽署，模擬器應用程式使用臨時簽章。',
    visionOS: 'visionOS',
    'The [visionOS extension](/extensions/visionos/) uses `xros` for the device and `xrsimulator` for the simulator.':
        '[visionOS 擴充套件](/extensions/visionos/)在實機使用 `xros`，在模擬器使用 `xrsimulator`。',
    tvOS: 'tvOS',
    'The [tvOS extension](/extensions/tvos/) uses `appletvos` for Apple TV and `appletvsimulator` for the simulator.':
        '[tvOS 擴充套件](/extensions/tvos/)在 Apple TV 使用 `appletvos`，在模擬器使用 `appletvsimulator`。',
    watchOS: 'watchOS',
    'The [watchOS extension](/extensions/watchos/) uses `watchos` for Apple Watch and `watchsimulator` for the simulator. ARM64 device builds require watchOS 26.0 or later.':
        '[watchOS 擴充套件](/extensions/watchos/)在 Apple Watch 使用 `watchos`，在模擬器使用 `watchsimulator`。為 ARM64 實機建置時需要 watchOS 26.0 以上版本。',
    'HarmonyOS NEXT': 'HarmonyOS NEXT',
    'The [HarmonyOS extension](/extensions/harmonyos/) prepares an ARM64 module in `dist/entry/` without an SDK. Each module key names a native library. Import `libcounter.so` and `librustcounter.so` in ArkTS. The bridge receives the module name as `CROSSBIND_HARMONY_NAME`.':
        '[HarmonyOS 擴充功能](/extensions/harmonyos/)無須 SDK 即可在 `dist/entry/` 中準備 ARM64 模組。每個模組的鍵決定原生程式庫的名稱。在 ArkTS 中匯入 `libcounter.so` 和 `librustcounter.so`。橋接程式碼會透過 `CROSSBIND_HARMONY_NAME` 取得模組名稱。',
    'Merge `dist/entry/` into an existing application module.':
        '將 `dist/entry/` 合併至現有應用程式模組中。',
    'To build `dist/arm64-v8a/*.so`, select `harmonyos-native` and set `OHOS_NDK_HOME` to the SDK’s `openharmony/native` directory. Rust needs `aarch64-unknown-linux-ohos`. Set `OHOS_RUST_SYSROOT` for a custom sysroot. Build the HAP separately in DevEco Studio. The app needs a matching `libc++_shared.so` from the SDK.':
        '若要建置 `dist/arm64-v8a/*.so`，請選擇 `harmonyos-native`，並將 `OHOS_NDK_HOME` 指向 SDK 的 `openharmony/native` 目錄。Rust 需要 `aarch64-unknown-linux-ohos` 目標。若使用自訂的 sysroot，請設定 `OHOS_RUST_SYSROOT`。請在 DevEco Studio 中另行建置 HAP。應用程式需包含與 SDK 相符的 `libc++_shared.so`。',
    'To test with Node-API 7, select `harmonyos-node`, platform `macos` or `linux`, and `arch: process.arch`. Use `CROSSBIND_HARMONY_NODE` to select the Node code in the bridge. CMake 3.18 or later builds `dist/host/*.node` for local tests.':
        '若要使用 Node-API 7 測試，請將輸出設為 `harmonyos-node`，平台選為 `macos` 或 `linux`，並指定 `arch: process.arch`。在橋接程式碼中使用 `CROSSBIND_HARMONY_NODE` 選取 Node 程式碼。CMake 3.18 或更新版本會建置供本機測試的 `dist/host/*.node`。',
    Godot: 'Godot',
    'Install the [Godot extension](/extensions/godot/) and matching export templates. Enable the crossbind plugin in Godot. For Gradle and [OpenXR](/reference/js/xr/#godot), keep `godot()` to export an ARM64 APK, or an app bundle for Google Play.':
        '安裝 [Godot 擴充套件](/extensions/godot/)和相符的匯出範本。在 Godot 中啟用 crossbind 外掛程式。使用 Gradle 和 [OpenXR](/reference/js/xr/#godot) 時，保留 `godot()` 即可匯出 ARM64 APK，或適用於 Google Play 的 app bundle。',
    'For Android phones, this configuration includes `arm64-v8a` and `x86_64`. Use the stock APK template, disable Gradle and set `package/unique_name` to an explicit ID such as `com.example.game`.':
        '若目標是 Android 手機，這項設定會包含 `arm64-v8a` 和 `x86_64`。請使用預設 APK 範本，停用 Gradle，並將 `package/unique_name` 設為明確的 ID，例如 `com.example.game`。',
    'Install JDK 17 and `python3`. Point `ANDROID_HOME` at an SDK with Build Tools 35 or later.':
        '安裝 JDK 17 和 `python3`。將 `ANDROID_HOME` 指向包含 Build Tools 35 以上版本的 SDK。',
    'Debug builds and releases without an upload key produce an APK signed for testing. For a release APK and AAB, configure the [upload key](/guide/google-play/#upload-key) and set `BUNDLETOOL_CLASSPATH` to the bundletool JAR and its dependencies.':
        '偵錯組建和未設定上傳金鑰的發行組建會產生使用測試簽章的 APK。若要產生發行用的 APK 和 AAB，請設定[上傳金鑰](/guide/google-play/#upload-key)，並在 `BUNDLETOOL_CLASSPATH` 中指定 bundletool 的 JAR 檔案及其相依項目。',
    'For an AAB, use Godot 4.6.3 with matching templates. The build requires `targetSdkVersion` of at least 36 and `compileSdkVersion` at least as high.':
        '建置 AAB 時，請使用 Godot 4.6.3 及對應範本。建置要求 `targetSdkVersion` 至少為 36，且 `compileSdkVersion` 不低於該目標版本。',
    "For a TV, keep `godot()` and set `arch: ['arm64', 'arm']`, since many a TV runs 32-bit code alone. In the preset, select `arm64-v8a` and `armeabi-v7a`, use the Gradle build, set `gradle_build/min_sdk` to `31` and turn on `package/show_in_android_tv`. For Google Play, add a banner and an optional `android.hardware.touchscreen` to the manifest of the project’s Android build template.":
        "適用於電視時，請保留 `godot()` 並設定 `arch: ['arm64', 'arm']`，因為許多電視只能執行 32 位元程式碼。在預設集中選取 `arm64-v8a` 和 `armeabi-v7a`，使用 Gradle 建置，將 `gradle_build/min_sdk` 設為 `31`，並啟用 `package/show_in_android_tv`。若要發布到 Google Play，請在專案的 Android 建置範本的資訊清單中加入橫幅，並將 `android.hardware.touchscreen` 宣告為選用。",
    'Change `platforms` for other targets. macOS builds are universal by default. On Windows and Linux, each preset selects one CPU with `binary_format/architecture` (`x86_64` or `arm64`).':
        '若要為其他目標建置，請修改 `platforms`。macOS 預設產生通用組建。在 Windows 和 Linux 上，每個預設組態透過 `binary_format/architecture` 選擇一種 CPU 架構（`x86_64` 或 `arm64`）。',
    'Linux and Windows default to x64. For ARM64, pass `-a arm64` and set `binary_format/architecture` to `arm64` in the preset. In a project with a preset for each CPU, `-a` picks the preset.':
        'Linux 和 Windows 預設使用 x64。如需 ARM64，請傳入 `-a arm64`，並在預設組合中將 `binary_format/architecture` 設為 `arm64`。如果專案為每種 CPU 各有一個預設組合，則由 `-a` 選擇預設組合。',
    'On a Mac with Xcode, set `application/export_project_only=true` and `application/bundle_identifier` in the iOS preset. The device build produces an unsigned `.xcarchive` and the simulator build an unsigned `.app`.':
        '在已安裝 Xcode 的 Mac 上，於 iOS 預設組態中設定 `application/export_project_only=true` 和 `application/bundle_identifier`。為實機建置會產生未簽署的 `.xcarchive`，為模擬器建置會產生未簽署的 `.app`。',
    'The iOS simulator template in Godot 4.6.1 contains only `x86_64`. An `arm64` simulator needs a compatible template and GDExtension.':
        'Godot 4.6.1 的 iOS 模擬器範本僅包含 `x86_64`。`arm64` 模擬器需要相容的範本和 GDExtension。',
    'Rust dependencies require an `arm64` simulator template. Use `-a device` to build just the device archive.':
        'Rust 相依項目需要 `arm64` 模擬器範本。若只要建置裝置封存檔，請使用 `-a device`。',
    Unity: 'Unity',
    'On macOS, the [Unity extension](/extensions/unity/) packages C# scripts and native libraries for Unity 6000.3. Each key in `libraries` names a library. Supply a C++ source, a standalone Rust file or a `.dylib` for the host architecture.':
        '在 macOS 上，[Unity 擴充功能](/extensions/unity/)會將 C# 指令碼和原生函式庫打包供 Unity 6000.3 使用。`libraries` 中的每個鍵代表一個函式庫名稱。請提供 C++ 原始碼檔、獨立的 Rust 檔案或符合主機架構的 `.dylib` 檔案。',
    'The package `displayName` defaults to `assembly`.':
        '套件的 `displayName` 預設為 `assembly`。',
    'List extra C++ headers in `headers` and C# tests in `tests`. Run `npx crossbind build` to create `dist/org.example.counter-1.0.0.tgz` with an ad hoc signature on `libcounter.dylib`. Packaging works without Unity Editor.':
        '在 `headers` 中列出額外的 C++ 標頭檔，在 `tests` 中列出 C# 測試。執行 `npx crossbind build` 即可建立 `dist/org.example.counter-1.0.0.tgz`，其中的 `libcounter.dylib` 帶有臨時簽章。打包時不需要 Unity Editor。',
    'Unreal Engine': 'Unreal Engine',
    'The [Unreal Engine extension](/extensions/unreal/) uses `zip` to package plugin sources and prebuilt Win64 DLLs in `Counter-Win64.zip`. Declare the DLLs in `RuntimeDependencies` in the build rules. Packaging skips UnrealBuildTool.':
        '[Unreal Engine 擴充功能](/extensions/unreal/)使用 `zip` 將外掛程式原始碼和預先建置的 Win64 DLL 打包到 `Counter-Win64.zip`。請在建置規則的 `RuntimeDependencies` 中宣告這些 DLL。打包過程不會執行 UnrealBuildTool。',
    'In `Counter.uplugin`, set `FileVersion` to `3` and `SupportedTargetPlatforms` to `["Win64"]`. Declare one `Runtime` module named `Counter` with `PlatformAllowList` set to `["Win64"]`.':
        '在 `Counter.uplugin` 中，將 `FileVersion` 設為 `3`，將 `SupportedTargetPlatforms` 設為 `["Win64"]`。只宣告一個名為 `Counter` 的 `Runtime` 模組，並將 `PlatformAllowList` 設為 `["Win64"]`。',
    Defold: 'Defold',
    'On a Mac with Apple silicon, the [Defold extension](/extensions/defold/) builds `libcounter.a` for `arm64-osx` without calling Extender. Match the name in `ext.manifest` to `DM_DECLARE_EXTENSION` in the C++ bridge.':
        '在搭載 Apple 晶片的 Mac 上，[Defold 擴充功能](/extensions/defold/)無須呼叫 Extender 即可為 `arm64-osx` 建置 `libcounter.a`。`ext.manifest` 中的名稱必須與 C++ 橋接程式碼中透過 `DM_DECLARE_EXTENSION` 宣告的名稱相同。',
    'Supply `cpp`, a standalone `rust` source or both. The `library` option defaults to `name`. Copy either `dist/cpp/counter/` or `dist/rust/counter/` into the game.':
        '在 `cpp` 中指定 C++ 原始碼檔，在 `rust` 中指定獨立的 Rust 原始碼檔。可以只提供其中一個，也可以同時提供兩個。`library` 選項預設使用 `name` 的值。只將 `dist/cpp/counter/` 和 `dist/rust/counter/` 其中一個資料夾複製到遊戲中。',
    'Cocos Creator': 'Cocos Creator',
    'On macOS, the [Cocos Creator extension](/extensions/cocos/) maps each destination in `files` to a source under `root`. It packages the TypeScript, CMake and native sources in `Counter-Creator-3.8.7.zip` without compiling them.':
        '在 macOS 上，[Cocos Creator 擴充功能](/extensions/cocos/)會將 `files` 中的每個目的地對應到 `root` 下的來源檔案。它會將 TypeScript、CMake 和原生原始碼檔直接打包到 `Counter-Creator-3.8.7.zip`，略過編譯。',
    'Each source must be nonempty and at most 1 MiB, with a total limit of 32 MiB. First export the macOS project so that `native/engine/mac/CMakeLists.txt` exists.':
        '每個原始碼檔都必須有內容，大小上限為每個檔案 1 MiB，合計 32 MiB。請先匯出 macOS 專案以產生 `native/engine/mac/CMakeLists.txt`。',
    'Install `zip` and `unzip`. To add a trusted archive to an exported Creator 3.8.7 project, call the named export `install(project, archive, { name: "Counter", files: Object.keys(files) })`. It preserves local edits.':
        '請安裝 `zip` 和 `unzip`。若要將可信任的壓縮檔加入從 Creator 3.8.7 匯出的專案，請呼叫具名匯出的函式 `install(project, archive, { name: "Counter", files: Object.keys(files) })`。本機的修改都會保留。',
    'Steam Deck': 'Steam Deck',
    'The [Steam Deck extension](/extensions/steam-deck/) uses `tar` on macOS or Linux to package the entire `export/` directory. Supply a Linux x64 executable linked statically or against glibc. Exclude symlinks and reserve `launch.sh` for the launcher.':
        '[Steam Deck 擴充功能](/extensions/steam-deck/)在 macOS 或 Linux 上使用 `tar` 打包整個 `export/` 目錄。請提供靜態連結或連結至 glibc 的 Linux x64 執行檔。排除符號連結，並為啟動程式保留 `launch.sh` 檔名。',
    'Replace the sample IDs. The `.steam.tar.gz` archive includes a local SteamPipe preview. The build runs without signing in or uploading files. If your Linux x64 app already declares its executable, use its existing `output` with `steamDeck({ appId, depotId })` and omit `deckGame()`.':
        '請替換範例中的 ID。`.steam.tar.gz` 壓縮檔內含 SteamPipe 本機預覽。建置時不會登入或上傳檔案。如果 Linux x64 應用程式已宣告執行檔，請保留原有的 `output` 和 `steamDeck({ appId, depotId })` 並省略 `deckGame()`。',
    'Type declarations': '型別宣告',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        '用 `sync` 或 `promise` 指定產生的宣告風格。如果 `linkFlags` 中有 `-sJSPI`，它會自動成為 `promise`。',
    'License metadata': '授權中繼資料',
    'Tag identifying the source revision in the license information.': '在授權資訊中識別原始碼修訂版本的標籤。',
    'Runtime settings': '執行階段設定',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        '一次建置可以同時以多個平台為目標。[在命令列中選擇輸出](/reference/cli/build/)可以縮小範圍。worker 和檔案在初始化模組時設定。',
    none: '無',
    App: '應用程式',
    Export: '匯出',
};
