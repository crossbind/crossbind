// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Build state and targets': '建置狀態與目標',
    'The state and target objects a build hook receives, and every built-in target.':
        '建置 hook 接收的 state 和 target 物件，以及所有內建目標。',
    'A `crossbind.build.js` hook receives a `state` object and a `target` object. This page lists every key of both and the built-in targets.':
        '`crossbind.build.js` hook 會接收一個 `state` 物件和一個 `target` 物件。本頁列出兩者的所有鍵以及內建目標。',
    'The state object': 'state 物件',
    'state.config (the resolved configuration)': 'state.config（解析後的設定）',
    'The output of `loadConfig()` in `src/state/loadConfig.js`. Every key:':
        '`src/state/loadConfig.js` 中 `loadConfig()` 的輸出。所有鍵：',
    'state.cache': 'state.cache',
    'Persisted to `.crossbind/cache.json` between builds:': '在建置之間持久保存到 `.crossbind/cache.json`：',
    '`isSourceNewer` checks mtime against this cache to decide whether to rebuild a target.':
        '`isSourceNewer` 會對照這個快取檢查 mtime，以決定是否重新建置某個目標。',
    'Alongside `cache.json`, the build writes fingerprint files next to its artifacts and treats a mismatch as a cache miss even when the artifact exists:':
        '除了 `cache.json`，建置還會在其產物旁寫出指紋檔案，即使產物存在，只要指紋不符就視為快取未命中：',
    "The Bridge lib's bridge-file set (names + contents, and each bridge's `.key`: the hash of what it was made from, its header included), so a lib built from a smaller bridge set, or from a header that has changed since, cannot satisfy later builds.":
        'Bridge 函式庫的橋接檔案集合（名稱 + 內容，以及每個橋接檔案的 `.key`：產生它所用內容的雜湊值，包括其標頭檔），因此由較小的橋接檔案集合、或由之後已變更的標頭檔建置的函式庫，無法滿足後續的建置。',
    'The config `emccFlags`, which also feed compile-time state (`CROSSBIND_JSPI`).':
        '設定中的 `emccFlags`，它也會影響編譯時期的狀態（`CROSSBIND_JSPI`）。',
    "The final link's inputs: resolved `emccFlags`, the lib list with each archive's size+mtime, the preloaded data map, the runtime assets bundled into the artifact (`assets/js-runtime` + `assets/cpp-runtime`, content-hashed), and the link layout (which archives are `--whole-archive`d, so flipping `export.wholeArchive` relinks automatically).":
        '最終連結的輸入：解析後的 `emccFlags`、帶有每個封存檔大小 + mtime 的函式庫清單、預先載入的資料對應、封裝進產物的執行階段資源（`assets/js-runtime` + `assets/cpp-runtime`，依內容雜湊），以及連結配置（哪些封存檔使用了 `--whole-archive`，因此切換 `export.wholeArchive` 會自動重新連結）。',
    'So changing `emccFlags`, adding or removing a `.h` import, rebuilding a dependency package or editing the crossbind runtime relinks by itself, with no `.crossbind` clear. `crossbind build` does not stop at an existing dist file either: the link fingerprint decides, and a wiped dist forces a fresh link. Clear `.crossbind` only when the toolchain itself changes (the Docker image or emsdk).':
        '因此，變更 `emccFlags`、加入或移除 `.h` 匯入、重新建置依賴套件或編輯 crossbind 執行階段，都會自動重新連結，不需要清除 `.crossbind`。`crossbind build` 也不會因為已有的 dist 檔案而停止：由連結指紋決定，清除 dist 會強制重新連結。只有在工具鏈本身變更時（Docker 映像檔或 emsdk），才需要清除 `.crossbind`。',
    'state.system': 'state.system',
    'Loaded from `~/.crossbind/config.json`, merged with defaults from `core/crossbind/src/utils/systemKeys.js`:':
        '從 `~/.crossbind/config.json` 載入，並與 `core/crossbind/src/utils/systemKeys.js` 中的預設值合併：',
    'The target object': 'target 物件',
    'A single entry from `state.targets[]`. Every key:': '`state.targets[]` 中的一個項目。所有鍵：',
    'The 32 built-in targets': '32 個內建目標',
    'From `core/crossbind/src/utils/targets.js` (the single source; state and the wasi bin runner both read it):':
        '來自 `core/crossbind/src/utils/targets.js`（唯一的來源；state 和 wasi bin 執行器都會讀取它）：',
    Wasm32: 'Wasm32',
    platform: 'platform',
    arch: 'arch',
    runtime: 'runtime',
    buildType: 'buildType',
    runtimeEnv: 'runtimeEnv',
    wasm: 'wasm',
    wasm32: 'wasm32',
    st: 'st',
    release: 'release',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    debug: 'debug',
    mt: 'mt',
    "**mt has no `edge` runtimeEnv.** Edge runtimes (Cloudflare Workers, Deno Deploy) don't expose Web Workers / SharedArrayBuffer. See [Edge](/guide/edge/#limits).":
        '**mt 沒有 `edge` runtimeEnv。**邊緣執行環境（Cloudflare Workers、Deno Deploy）不提供 Web Workers / SharedArrayBuffer。請參閱[邊緣](/guide/edge/#limits)。',
    'Wasm64 (memory-64; same axes)': 'Wasm64（memory-64；維度相同）',
    "Same shape as wasm32 above, but `arch: 'wasm64'`. Used when you need >4GB linear memory. Browser support is partial (Chrome 119+).":
        "結構與上面的 wasm32 相同，但 `arch: 'wasm64'`。在需要超過 4GB 線性記憶體時使用。瀏覽器支援有限（Chrome 119+）。",
    WASI: 'WASI',
    wasi: 'wasi',
    http: 'http',
    '**Single-module builds** (`wasm32-wasip3`): `wasi` makes a command and `http` an HTTP component (a `wasi:http/handler` export) of the same archives; both run under a WASI runtime like wasmtime, not a JS host. See [Executables and WASI](/guide/executables/#wasi).':
        '**單一模組建置**（`wasm32-wasip3`）：`wasi` 用同一批封存檔產生一個指令，`http` 產生一個 HTTP 元件（匯出 `wasi:http/handler`）；兩者都在 wasmtime 等 WASI 執行環境下執行，而不是在 JS 宿主中。請參閱[執行檔與 WASI](/guide/executables/#wasi)。',
    Android: 'Android',
    android: 'android',
    'arm64-v8a': 'arm64-v8a',
    x86_64: 'x86_64',
    '**Android is always `mt`.** No single-thread variant. NDK API 33, NDK {ndk}.':
        '**Android 一律為 `mt`。**沒有單執行緒版本。NDK API 33，NDK {ndk}。',
    iOS: 'iOS',
    ios: 'ios',
    iphoneos: 'iphoneos',
    iphonesimulator: 'iphonesimulator',
    "**iOS is always `mt`.** No single-thread variant. iOS deployment target 15.1 (Xcode 27 accepts nothing below 15.0; React Native's floor is 15.1); bitcode embedded.":
        '**iOS 一律為 `mt`。**沒有單執行緒版本。iOS 部署目標為 15.1（Xcode 27 不接受低於 15.0 的版本；React Native 的下限是 15.1）；內嵌 bitcode。',
    targetSpecs: 'targetSpecs',
    'The entries of `targetSpecs[]` are on the configuration page: [targetSpecs](/reference/config/crossbind-config/#target-specs).':
        '`targetSpecs[]` 的項目在設定頁面上：[targetSpecs](/reference/config/crossbind-config/#target-specs)。',
    "When you write a hook, here's what to do": '撰寫 hook 時該怎麼做',
    'You want to': '你想要',
    'Use this': '使用這個',
    'Read which target is being built': '讀取正在建置的目標',
    'Find where source code is': '找出原始碼所在的位置',
    '`state.config.paths.build` (extracted upstream sources land here)': '`state.config.paths.build`（解壓縮後的上游原始碼放在這裡）',
    'Find where artifacts go': '找出產物的輸出位置',
    "Find a dep's installed headers/libs": '找出依賴套件已安裝的標頭檔/函式庫',
    '`state.allDependencyPaths[target.path][libName].header` / `.lib`':
        '`state.allDependencyPaths[target.path][libName].header` / `.lib`',
    'Add a CMake configure flag (`-D…`) to a recipe build': '為配方建置加入 CMake 設定選項（`-D…`）',
    '`getBuildParams` return value': '`getBuildParams` 的回傳值',
    'Add a compiler flag to the sources crossbind compiles itself': '為 crossbind 自行編譯的原始碼加入編譯器選項',
    'Add an emcc flag': '加入 emcc 選項',
    'Inject env to the running Wasm': '向執行中的 Wasm 注入環境變數',
    'Patch upstream source': '修補上游原始碼',
    '`crossbind.build.js` `replaceList` or `sourceReplaceList(target, depPaths)` hook':
        '`crossbind.build.js` 的 `replaceList` 或 `sourceReplaceList(target, depPaths)` hook',
    'Bundle data files into the .data preload': '把資料檔案封裝進 .data 預先載入',
    '`targetSpecs[].specs.data` or platform-variant `data: {}`': '`targetSpecs[].specs.data` 或平台變體的 `data: {}`',
    'Run something before cmake': '在 cmake 之前執行某些指令',
};
