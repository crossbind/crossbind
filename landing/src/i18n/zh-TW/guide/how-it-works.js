// The guide's "How it works" page (src/guide/pages/how-it-works.js) in Chinese (Taiwan), keyed by its English.
export default {
    'How it works': '運作原理',
    'What runs when you build: targets, bridges, the toolchain boundary, and the cache.': '建置時會執行什麼：目標、橋接層、工具鏈的邊界和快取。',
    'You never call the compiler yourself, so it helps to know what a crossbind build does, from `crossbind build` to the files your bundler picks up.':
        '你從來不需要自己呼叫編譯器，所以了解一次 crossbind 建置做了什麼會很有幫助：從 `crossbind build`，一直到你的打包工具取用的檔案。',
    'The pipeline': '建置流程',
    '**Config.** `crossbind.config.js` is read and merged with `crossbind.build.js` (packages only) and the machine settings in `~/.crossbind/config.json`. Dependencies of dependencies come along; if any is multithreaded, the project builds `mt`.':
        '**設定。**讀取 `crossbind.config.js`，並與 `crossbind.build.js`（僅限套件）以及 `~/.crossbind/config.json` 中的本機設定合併。依賴套件的依賴套件也會一併帶入；只要其中任何一個是多執行緒的，專案就會以 `mt` 建置。',
    '**Targets.** CLI options narrow the target matrix to the `{platform, arch, runtime, runtimeEnv, buildType}` combinations this machine can build.':
        '**目標。**CLI 選項會把目標矩陣縮小到這台機器能建置的 `{platform, arch, runtime, runtimeEnv, buildType}` 組合。',
    '**Library.** Per target, your C++ compiles to a static library with CMake or configure: in Docker for wasm, Android and WASI, through Xcode for iOS.':
        '**函式庫。**針對每個目標，你的 C++ 會用 CMake 或 configure 編譯成靜態函式庫：wasm、Android 和 WASI 在 Docker 中編譯，iOS 則透過 Xcode 編譯。',
    '**Bridges.** Each imported header becomes a bridge source that registers its bindings; that is what makes classes and functions appear in JavaScript.':
        '**橋接層。**每個匯入的標頭檔都會變成一個註冊其綁定的橋接原始檔；正是它讓類別和函式出現在 JavaScript 中。',
    "**Link.** The archives link into the wasm module or the WASI command, a Rust crate's archive is staged, and the iOS slices become an xcframework.":
        '**連結。**封存檔會連結成 wasm 模組或 WASI 指令，Rust crate 的封存檔會放到暫存位置，iOS 的各個切片則組成一個 xcframework。',
    '**Loader.** The JavaScript loader for the runtime environment is written next to the binary.':
        '**載入器。**適用於該執行環境的 JavaScript 載入器會寫在二進位檔旁邊。',
    'Targets are the unit of work': '目標是工作的單位',
    'Everything after the config is per target, and the target is in every file name: `myapp-wasm-wasm32-st-release.browser.js` is platform, arch, runtime, build type and runtime environment. So `st` and `mt` builds cannot be confused, and mixing them in one bundle fails loudly.':
        '設定之後的一切都依目標進行，而且每個檔名中都包含目標：`myapp-wasm-wasm32-st-release.browser.js` 依序表示平台、架構、執行階段、建置類型和執行環境。所以 `st` 和 `mt` 建置不會搞混，在一個 bundle 中混用它們會明確地報錯。',
    'The JavaScript runtime layer': 'JavaScript 執行階段',
    'The loader is one core with a small adapter per environment: how files are found (URLs in the browser, the filesystem in Node.js and on the edge), OPFS and file mounting in the browser, and the bridge to a worker. So `initNative()` behaves the same everywhere.':
        '載入器由一個核心，以及每種環境各一個小型轉接器組成：如何找到檔案（在瀏覽器中透過 URL，在 Node.js 和邊緣執行環境中透過檔案系統）、瀏覽器中的 OPFS 和檔案掛載，以及與 worker 之間的橋接。所以 `initNative()` 在任何地方的行為都相同。',
    'Where the toolchain lives': '工具鏈在哪裡',
    Target: '目標',
    'Runs in': '執行位置',
    Needs: '需要',
    'wasm, Android': 'wasm, Android',
    'the digest-pinned Docker image': '以摘要值固定的 Docker 映像檔',
    Docker: 'Docker',
    WASI: 'WASI',
    'Docker, or a local wasi-sdk when configured': 'Docker，或在設定後使用本機的 wasi-sdk',
    'Docker or wasi-sdk 34+': 'Docker 或 wasi-sdk 34+',
    iOS: 'iOS',
    'the host': '主機',
    'macOS, Xcode, CocoaPods': 'macOS, Xcode, CocoaPods',
    Rust: 'Rust',
    "Rust's tool image beside the platform's; the host for iOS and macOS": '與平台映像檔並列的 Rust 工具映像檔；iOS 和 macOS 則使用主機',
    'Docker; on a Mac, the cargo toolchain': 'Docker；在 Mac 上使用 cargo 工具鏈',
    'Docker sees nothing above the project folder; in a monorepo, set `paths.base` ([Configuration](/reference/config/crossbind-config/#paths)).':
        'Docker 看不到專案資料夾以上的任何內容；在 monorepo 中，請設定 `paths.base`（[設定](/reference/config/crossbind-config/#paths)）。',
    'Cache and rebuilds': '快取與重新建置',
    Path: '路徑',
    'What it holds': '內容',
    'Safe to delete': '可否安全刪除',
    'build cache: CMake output, generated bridges, generated types': '建置快取：CMake 產物、產生的橋接層、產生的型別',
    'yes; the next build remakes it': '可以；下次建置會重新產生',
    'the static library and headers other packages link against': '供其他套件連結的靜態函式庫和標頭檔',
    'yes, but dependents must rebuild': '可以，但依賴它的套件必須重新建置',
    'what your app loads': '你的應用程式載入的內容',
    yes: '可以',
    'A build is skipped when its output is newer than the sources. In dev, the bundler plugins rebuild when a `.h` or `.cpp` changes.':
        '如果產物比原始碼新，就會略過建置。在開發模式下，打包工具外掛會在 `.h` 或 `.cpp` 變更時重新建置。',
    'When a change is not picked up': '修改沒有生效時',
    'Restart the dev server first. A stale artifact almost always means the source is older than the output, or `paths.native` does not point where you think it does.':
        '請先重新啟動開發伺服器。建置產物過時，幾乎都是因為原始碼比產物舊，或 `paths.native` 並沒有指向你以為的位置。',
    'The override hierarchy': '覆寫的層級',
    'To change what the build does, use the **highest** layer that works: the higher the layer, the less of the build you own.':
        '要改變建置的行為，請使用能達成目的的**最高**層級：層級越高，你需要自己負責的建置部分就越少。',
    'Narrow which targets build: `target.{platform, arch, runtime, buildType}`.':
        '縮小要建置的目標範圍：`target.{platform, arch, runtime, buildType}`。',
    'Per-target flags and data, declaratively: `targetSpecs[].specs.{cmake.compileOptions, binary.emccFlags, env, data, ignoreLibName, binary.wasiFlags}`.':
        '以宣告的方式設定每個目標的選項和資料：`targetSpecs[].specs.{cmake.compileOptions, binary.emccFlags, env, data, ignoreLibName, binary.wasiFlags}`。',
    'Project-wide: `extensions`, `overrides`, `without`, `functions.isEnabled`, `paths.cmake`.':
        '整個專案：`extensions`、`overrides`、`without`、`functions.isEnabled`、`paths.cmake`。',
    'Package authoring: `crossbind.build.js` hooks - source fetch, patches, build parameters, extra libs.':
        '製作套件：`crossbind.build.js` hook——取得原始碼、修補程式、建置參數、額外的函式庫。',
    'Machine-wide: `~/.crossbind/config.json` (runner, Xcode team, local wasi-sdk).':
        '整台機器：`~/.crossbind/config.json`（執行器、Xcode 團隊、本機的 wasi-sdk）。',
    'Layers one to three are in [Configuration](/reference/config/crossbind-config/), the fourth in [Publishing packages](/guide/publishing-a-library/#build-hooks). Every layer in full: [Override points](/reference/config/overrides/).':
        '第一到第三層請見[設定](/reference/config/crossbind-config/)，第四層請見[發布套件](/guide/publishing-a-library/#build-hooks)。所有層級的完整說明：[覆寫點](/reference/config/overrides/)。',
};
