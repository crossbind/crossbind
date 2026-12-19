// The guide's "Migrating from cpp.js 1.x" page (src/guide/pages/migration.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Migrating from cpp.js 1.x': '從 cpp.js 1.x 遷移',
    'What changed between cpp.js 1.0.4 and crossbind 2.0: names, packages, config, CLI and runtime API, with the steps to move a project.':
        '從 cpp.js 1.0.4 到 crossbind 2.0 有哪些變化：名稱、套件、設定、CLI 和 Runtime API，以及遷移專案的步驟。',
    'crossbind is cpp.js under a new name, with the same header-import model. Work through the steps in order; most projects need the first five. The [cpp.js 1.x documentation](https://v1.crossbind.dev) stays online.':
        'crossbind 就是改名後的 cpp.js，沿用相同的標頭檔匯入模型。請依序完成以下步驟；大多數專案只需要前五步。[cpp.js 1.x 文件](https://v1.crossbind.dev)仍然可以瀏覽。',
    'What was renamed': '改名的項目',
    'cpp.js 1.x': 'cpp.js 1.x',
    'crossbind 2.x': 'crossbind 2.x',
    '`cpp.js`, the CLI and core': '`cpp.js`，也就是 CLI 和核心',
    '`@cpp.js/plugin-*`, the seven plugins': '`@cpp.js/plugin-*`，共七個外掛',
    '`crossbind()` from `crossbind`, one plugin for every bundler ([step 4](#bundler))':
        '來自 `crossbind` 的 `crossbind()`，一個外掛適用於所有打包工具（[步驟 4](#bundler)）',
    '`@cpp.js/package-<name>`, every platform in one package': '`@cpp.js/package-<name>`，所有平台都在一個套件中',
    '`@crossbind/extension-<name>`, split per platform: `-wasm`, `-android`, `-ios`, `-wasi`':
        '`@crossbind/extension-<name>`，依平台拆分：`-wasm`、`-android`、`-ios`、`-wasi`',
    '`cppjs.build.js`, package authors only': '`cppjs.build.js`，僅限套件作者',
    '`.cppjs/` cache directory': '`.cppjs/` 快取目錄',
    '`~/.cppjs.json` system config': '`~/.cppjs.json` 系統設定',
    '`_CPPJS_DATA_PATH_` placeholder in `env`': '`env` 中的 `_CPPJS_DATA_PATH_` 佔位符',
    '`org.js.cpp.<name>` iOS bundle and framework identifiers': '`org.js.cpp.<name>` iOS bundle 和 framework 識別碼',
    '`bugra9/cpp.js` Docker image': '`bugra9/cpp.js` Docker 映像檔',
    '`ghcr.io/crossbind/web` and `ghcr.io/crossbind/android`, pinned by digest inside the CLI':
        '`ghcr.io/crossbind/web` 和 `ghcr.io/crossbind/android`，在 CLI 中以摘要值固定版本',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current, on the npm `{tag}` tag; the [changelog](/changelog/) covers both lines.':
        'cpp.js 1.0.4（2025年1月）是 1.x 的最後一個版本。目前的版本是 crossbind {release}，位於 npm 的 `{tag}` 標籤下；[更新紀錄](/changelog/)涵蓋這兩條版本線。',
    'Coming from a cpp.js 2.0 beta?': '從 cpp.js 2.0 beta 版遷移？',
    'The 2.0 betas published as cpp.js already had the config, CLI and runtime API described here; only the renames in the table apply to you: package names, the config file name, the CLI name and the native identifiers. The last cpp.js documentation stays online at [cpp.js.org](https://cpp.js.org/).':
        '以 cpp.js 名義發布的 2.0 beta 版已經具備這裡介紹的設定、CLI 和 Runtime API；對你來說，只有表格中的改名適用：套件名稱、設定檔名稱、CLI 名稱和原生識別碼。cpp.js 的最後一版文件仍可在 [cpp.js.org](https://cpp.js.org/) 上瀏覽。',
    '1. Requirements': '1. 需求',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged. Until the first stable release, crossbind packages are on the npm `{tag}` tag, so install commands carry `{suffix}`.':
        'crossbind 需要 **Node.js 24.20 或更新版本**；cpp.js 需要的是 18。Docker、行動平台所需的 CMake 3.28+，以及 iOS 所需的 Xcode 和 CocoaPods 都沒有改變。在第一個穩定版本發布之前，crossbind 的套件位於 npm 的 `{tag}` 標籤下，所以安裝指令要加上 `{suffix}`。',
    '2. Replace the packages': '2. 替換套件',
    'A 1.x package carried the Web, Android and iOS binaries together. A 2.x library is split per platform: `-wasm` for the browser, Node.js and edge, `-android` and `-ios` for apps and React Native, `-wasi` for WASI. `crossbind add` installs the meta package, `@crossbind/extension-gdal`, with the variant of each platform you build.':
        '1.x 的套件把 Web、Android 和 iOS 的二進位檔放在一起。2.x 的函式庫按平台拆分：`-wasm` 用於瀏覽器、Node.js 和邊緣環境，`-android` 和 `-ios` 用於應用程式和 React Native，`-wasi` 用於 WASI。`crossbind add` 會安裝中繼套件 `@crossbind/extension-gdal`，以及你建置的每個平台的變體。',
    'All eleven 1.x libraries (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP and zlib) are published, with new ones beside them; [Libraries](/extensions/#libraries) lists them.':
        '1.x 的全部十一個函式庫（expat、GDAL、GEOS、GeoTIFF、iconv、PROJ、SpatiaLite、SQLite3、libTIFF、WebP 和 zlib）都已發布，另外還有新的函式庫；[函式庫](/extensions/#libraries)頁面列出了它們。',
    '3. Rename and update the config': '3. 重新命名並更新設定',
    'Rename `cppjs.config.js` to `crossbind.config.js`. Move project settings to the top level and list the extensions the project uses.':
        '把 `cppjs.config.js` 重新命名為 `crossbind.config.js`。把專案設定移到最上層，並列出專案使用的擴充功能。',
    '**Libraries become extensions.** `dependencies: [proj]` becomes `extensions: [proj()]`, imported from `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` installs it with its packages for the platforms you build.':
        '**函式庫變成擴充功能。** `dependencies: [proj]` 變為 `extensions: [proj()]`，從 `@crossbind/extension-proj` 匯入；`crossbind add @crossbind/extension-proj` 會連同你建置的平台對應的套件一起安裝它。',
    '**Per-platform settings move.** Select platforms and outputs in the project. Write data, environment and flags as functions when they vary by target.':
        '**依平台的設定移動了位置。**在專案中選擇平台和輸出。資料、環境變數和選項隨目標變化時，把它們寫成函式。',
    'For the settings available in the new format, see [Configuration](/reference/config/crossbind-config/).':
        '新格式中可用的設定請參閱[設定](/reference/config/crossbind-config/)。',
    '4. Swap the bundler plugin': '4. 更換打包工具外掛',
    "Rollup, Webpack and Rspack take the same `crossbind()` where the cpp.js plugin was; Webpack and Rspack also drop the plugin's `getRule()` and `getDevServerConfig()` lines, as `crossbind()` adds both. Metro's config goes inside `crossbind(...)`, and a React Native app installs `@crossbind/extension-react-native` and `@crossbind/extension-react-native-ios` in place of `@cpp.js/plugin-react-native`. See [Bundler plugins](/reference/extension-options/tools/) and [React Native](/guide/react-native/#metro).":
        'Rollup、Webpack 和 Rspack 在原本放 cpp.js 外掛的位置使用同一個 `crossbind()`；Webpack 和 Rspack 還要刪掉外掛的 `getRule()` 和 `getDevServerConfig()` 這兩行，因為 `crossbind()` 會加入這兩者。Metro 的設定要放進 `crossbind(...)` 中，React Native 應用程式則安裝 `@crossbind/extension-react-native` 和 `@crossbind/extension-react-native-ios`，以取代 `@cpp.js/plugin-react-native`。請參閱[打包工具外掛](/reference/extension-options/tools/)和 [React Native](/guide/react-native/#metro)。',
    '5. Update the JavaScript': '5. 更新 JavaScript',
    'Header imports keep their paths, with the new package names for libraries, such as `@crossbind/extension-gdal/gdal.h`. `initNative()` takes options, which `initCppJs()` did not: worker mode, persistent storage, environment variables ([Runtime API](/reference/js/init-native/#options)).':
        '標頭檔匯入保持原本的路徑，只是函式庫要使用新的套件名稱，例如 `@crossbind/extension-gdal/gdal.h`。`initNative()` 接受選項，而 `initCppJs()` 不接受：worker 模式、永久儲存空間、環境變數（[Runtime API](/reference/js/init-native/#options)）。',
    'The helpers on the returned module keep their names: `toArray`, `toVector`, `getFileBytes`, `getFileList` and `autoMountFiles`. Two things moved:':
        '回傳的模組上的輔助函式保持原名：`toArray`、`toVector`、`getFileBytes`、`getFileList` 和 `autoMountFiles`。有兩處改變：',
    '`generateVirtualPath()` is now `getRandomPath()`.': '`generateVirtualPath()` 現在是 `getRandomPath()`。',
    'Browser files no longer live under `/virtual/`. They mount under `/memfs/<app>/`, or `/opfs/<app>/` with persistent storage ([Files](/guide/files/)). `autoMountFiles` returns the new paths, so code that only uses what it returns keeps working; hard-coded `/virtual/...` paths do not.':
        '瀏覽器中的檔案不再位於 `/virtual/` 下。它們會掛載在 `/memfs/<app>/` 下，使用永久儲存空間時則掛載在 `/opfs/<app>/` 下（[檔案](/guide/files/)）。`autoMountFiles` 回傳的是新的路徑，所以只使用其回傳值的程式碼可以繼續運作；寫死的 `/virtual/...` 路徑則不行。',
    '`process.env.CROSSBIND_APP_PLATFORM`, from earlier 2.0 betas, is now `process.env.CROSSBIND_PLATFORM` ([Page and device](/reference/app/page/#the-device)): the build replaces only the new name.':
        '早期 2.0 beta 版中的 `process.env.CROSSBIND_APP_PLATFORM` 現在是 `process.env.CROSSBIND_PLATFORM`（[頁面與裝置](/reference/app/page/#the-device)）：建置只會替換新名稱。',
    '6. CLI and output names': '6. CLI 和產物名稱',
    'Run `crossbind build`. Use `-p` for platforms, `-a` for architectures, `-t` for threading (`st` or `mt`), `-o` for outputs and `-b` for the build type. For example, `crossbind build -p wasm -o node -t st` builds the single-threaded Node module.':
        '執行 `crossbind build`。用 `-p` 指定平台，`-a` 指定架構，`-t` 指定執行緒模式（`st` 或 `mt`），`-o` 指定輸出，`-b` 指定建置類型。例如，`crossbind build -p wasm -o node -t st` 會建置單執行緒的 Node 模組。',
    'Run `crossbind config` to inspect the settings, `crossbind config set NAME value` to change one or `crossbind config delete NAME` to remove it.':
        '執行 `crossbind config` 檢視設定，執行 `crossbind config set NAME value` 修改其中一項，或執行 `crossbind config delete NAME` 刪除它。',
    'With `CROSSBIND_RUNNER=docker-exec crossbind build` the container starts automatically. `crossbind docker-exec delete` removes the containers for the workspace and interrupts any builds still using them.':
        '使用 `CROSSBIND_RUNNER=docker-exec crossbind build` 時，容器會自動啟動。`crossbind docker-exec delete` 會刪除該工作區的容器，並中斷仍在使用它們的建置。',
    'Earlier versions could save a default runner when you changed another setting. Crossbind reads `DOCKER_RUN`, `DOCKER_EXEC` and `LOCAL` in `~/.crossbind/config.json` as `docker`, `docker-exec` and `local` without rewriting the file. To save the new name, run `crossbind config set RUNNER docker`, for example. For `REMOTE`, choose `remote` for your own server or `cloud` for crossbind cloud. `CROSSBIND_RUNNER` takes precedence over the file and requires the new names.':
        '早期版本在你修改其他設定時可能會儲存一個預設執行器。crossbind 會把 `~/.crossbind/config.json` 中的 `DOCKER_RUN`、`DOCKER_EXEC` 和 `LOCAL` 分別讀作 `docker`、`docker-exec` 和 `local`，而不改寫該檔案。要儲存新名稱，可以執行例如 `crossbind config set RUNNER docker`。對於 `REMOTE`，你自己的伺服器請選 `remote`，crossbind cloud 請選 `cloud`。`CROSSBIND_RUNNER` 優先於該檔案，而且只接受新名稱。',
    'New in 2.x.': '2.x 新增。',
    '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: the target is part of the file name.':
        '`dist/<name>-wasm-wasm32-st-release.browser.js`、`.node.js`、`.edge.js`：目標是檔名的一部分。',
    '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, for example `wasm-wasm32-mt-release` or `android-arm64-v8a-mt-release`. Only a library writes it: an app keeps its own archive in `.crossbind/prebuilt/`, and a `dist/prebuilt/` an earlier version left in an app is no longer used, so delete it.':
        '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`，例如 `wasm-wasm32-mt-release` 或 `android-arm64-v8a-mt-release`。只有函式庫會寫入這個資料夾：應用程式把自己的封存檔放在 `.crossbind/prebuilt/` 中，早期版本留在應用程式中的 `dist/prebuilt/` 已不再使用，請刪除它。',
    'A script or a Cloudflare Worker that imports the built module by file name needs the new path; [Node.js](/guide/node/) and [Edge](/guide/edge/) show the current names.':
        '依檔名匯入建置好之模組的腳本或 Cloudflare Worker 需要使用新的路徑；[Node.js](/guide/node/) 和[邊緣](/guide/edge/)頁面列出了目前的名稱。',
    '7. Rebuild native apps': '7. 重新建置原生應用程式',
    'iOS frameworks are identified as `dev.crossbind.<name>` instead of `org.js.cpp.<name>`. In a React Native project run `pod install` again and rebuild both platforms; the JavaScript side needs nothing beyond step 5.':
        'iOS framework 的識別碼從 `org.js.cpp.<name>` 變為 `dev.crossbind.<name>`。在 React Native 專案中，請再次執行 `pod install` 並重新建置兩個平台；JavaScript 的部分除了步驟 5 之外不需要其他修改。',
    'What you gain, optional': '你可以獲得的新功能（選用）',
    '[Rust](/guide/rust/): `.rs` imports, `cargo({ … })` and `rust({ crate })` packages.':
        '[Rust](/guide/rust/)：`.rs` 匯入、`cargo({ … })` 和 `rust({ crate })` 套件。',
    "[Executables](/guide/executables/): `platform: 'wasi'` builds and the `-standalone-wasi` command tools.":
        "[執行檔](/guide/executables/)：`platform: 'wasi'` 建置和 `-standalone-wasi` 命令列工具。",
    "[Threads and workers](/guide/threads/): `threading: 'mt'` and worker mode.":
        "[執行緒與 worker](/guide/threads/)：`threading: 'mt'` 和 worker 模式。",
    '[Files](/guide/files/): persistent OPFS storage in the browser.': '[檔案](/guide/files/)：瀏覽器中的 OPFS 永久儲存空間。',
    'Generated TypeScript types through `dts`, see [Configuration](/reference/config/crossbind-config/).':
        '透過 `dts` 產生的 TypeScript 型別，請參閱[設定](/reference/config/crossbind-config/)。',
    Checklist: '檢查清單',
    'Node.js 24.20 or newer.': 'Node.js 24.20 或更新版本。',
    'Packages swapped; one library variant per platform.': '已替換套件；每個平台各一個函式庫變體。',
    '`crossbind.config.js` renamed, dependency imports and target settings updated.':
        '已重新命名為 `crossbind.config.js`，並更新了依賴套件的匯入和目標設定。',
    'Bundler plugin import renamed.': '已更改打包工具外掛的匯入名稱。',
    '`initCppJs` is `initNative`; no hard-coded `/virtual/` paths.':
        '`initCppJs` 已改為 `initNative`；沒有寫死的 `/virtual/` 路徑。',
    'Build scripts use the new CLI flags and output names.': '建置腳本使用新的 CLI 選項和產物名稱。',
    'Mobile: pods reinstalled, both apps rebuilt.': '行動平台：已重新安裝 pod，並重新建置了兩個應用程式。',
    Versions: '版本',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current; the [changelog](/changelog/) covers both lines.':
        'cpp.js 1.0.4（2025年1月）是 1.x 的最後一個版本。目前的版本是 crossbind {release}；[更新紀錄](/changelog/)涵蓋這兩條版本線。',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged.':
        'crossbind 需要 **Node.js 24.20 或更新版本**；cpp.js 需要的是 18。Docker、行動平台所需的 CMake 3.28+，以及 iOS 所需的 Xcode 和 CocoaPods 都沒有改變。',
};
