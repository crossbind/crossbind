// The guide's "Configuration" page (src/guide/pages/configuration.js) in Chinese (Taiwan), keyed by its English.
export default {
    Configuration: '設定',
    'Everything crossbind.config.js can declare, and how its paths resolve.':
        'crossbind.config.js 中可以宣告的一切，以及其中的路徑如何解析。',
    '`crossbind.config.js` sits at your project root and configures the build. Runtime options go to `initNative(opts)` instead. Most projects need only the lines below.':
        '`crossbind.config.js` 位於專案根目錄，用來設定建置。執行時的選項則要傳給 `initNative(opts)`。大多數專案只需要下面這幾行。',
    'The minimum': '最少的設定',
    'Always set paths.config': '一定要設定 paths.config',
    'Relative paths resolve from this file. Without it, a build started from another folder looks for your sources in the wrong place.':
        '相對路徑會以這個檔案為基準解析。沒有它，從其他資料夾啟動的建置會到錯誤的位置尋找你的原始碼。',
    'Identity and extensions': '身分與擴充功能',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        '決定產物的名稱（`lib<name>.a`）和瀏覽器中的資料夾 `/opfs/<name>/`。',
    'your package name': '你的套件名稱',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/).":
        '函式庫、套件來源、語言和應用程式的擴充功能，每一項都是其套件的 `crossbind.extension.js` 以選項呼叫的結果，由 `crossbind add` 安裝並列出。函式庫自己的函式庫會隨之而來，多執行緒的函式庫會讓你的建置成為 `mt`（[執行緒與 worker](/guide/threading/#mt)）。`cpp({ … })` 把你自己的 C 和 C++ 標頭檔公開給 JavaScript（[見下文](#cpp)），`cargo({ … })` 寫的是 `cargo:` 匯入的 crate，`conan({ … })` 寫的是 `conan:` 匯入的套件：請參閱 [Rust](/guide/rust/) 和 [Conan](/guide/conan/)。',
    'A library rebuilt from source with other flags, and the libraries and extensions left out, read in the project being built alone: see [Rebuilding from source](/guide/libraries/#rebuild).':
        '以其他選項從原始碼重新建置的函式庫，以及被移除的函式庫和擴充功能，只會在正在建置的專案中讀取：請參閱[從原始碼重新建置](/guide/libraries/#rebuild)。',
    Paths: '路徑',
    'Always `import.meta.url`.': '一律為 `import.meta.url`。',
    'The project root.': '專案根目錄。',
    'the folder of `config`': '`config` 所在的資料夾',
    'A root above the project, for a monorepo (see below).': '專案之上的根目錄，用於 monorepo（見下文）。',
    'The C++ source roots, **an array**. Their order sets include precedence.':
        'C++ 原始碼的根目錄，**是一個陣列**。它們的順序決定 include 的優先順序。',
    'The build cache.': '建置快取。',
    'The staging folder.': '暫存資料夾。',
    'Where the built files go.': '建置出的檔案存放的位置。',
    'the same as `build`': '與 `build` 相同',
    'Set it only when your layout differs.': '只有在你的目錄結構不同時才需要設定它。',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker 看不到專案資料夾以上的任何內容。在 monorepo 中，請把 `base` 指向儲存庫根目錄：',
    'C and C++ headers': 'C 和 C++ 標頭檔',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        '你自己的標頭檔透過 `@crossbind/extension-cpp` 的 `cpp` 公開給 JavaScript，`crossbind add @crossbind/extension-cpp` 會安裝並列出它。附帶標頭檔的函式庫會自行帶上它，因此只匯入其函式庫標頭檔的專案不必再列出任何東西。它的設定就是呼叫時傳入的選項：',
    'The folders of your headers and of your SWIG modules (`.i`), relative to this file.': '你的標頭檔和 SWIG 模組（`.i`）所在的資料夾，相對於此檔案。',
    'The endings of headers and of SWIG modules.': '標頭檔和 SWIG 模組的副檔名。',
    "Your libraries' headers a package binds whole into its Node.js addons, by path or by package name.":
        '套件在其 Node.js 附加元件中完整公開的、你的函式庫的標頭檔，以路徑或套件名稱指定。',
    "What SWIG needs to read a library's headers, which the library gives cpp in its own `crossbind.extension.js` and which reach its headers alone: see [Publishing](/guide/publishing/#family).":
        'SWIG 讀取函式庫標頭檔所需的內容，由該函式庫在自己的 `crossbind.extension.js` 中交給 cpp，且只套用於它自己的標頭檔：請參閱[發布套件](/guide/publishing/#family)。',
    Target: '目標',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target` 用來縮小建置的範圍。大多數專案只設定 `runtime`：`'st'`（預設）或 `'mt'`。`mt` 對託管環境的要求比較高；請參閱[執行緒與 worker](/guide/threading/)。",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        '只適用於部分目標的設定。當項目設定的每個欄位（`platform`、`arch`、`runtime`、`buildType`、`runtimeEnv`）都與目標相符時，該項目才會生效。',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        '它最常見的用途是附上資料檔案，這部分有專門的頁面：[資料檔案](/guide/assets/)。',
    App: '應用程式',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [Apps](/guide/apps/#config) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`extensions` 中的 `app()` 以其選項描述一個應用程式（`target: { runtimeEnv: 'app' }`）：它的名稱、id、圖示和視窗、開啟它的連結，以及它對裝置說明的理由。[應用程式](/guide/apps/#config)列出了每個選項。`extensions` 也會列出應用程式的其他擴充功能，每個都以其選項呼叫，例如 `updater({ url, publicKey })`。",
    Export: '匯出',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` 只在你發布套件時才有意義：它描述套件的使用者會得到什麼。',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing/#rust)).":
        "C 和 C++ 使用 `'cmake'`。Rust crate 則在其 `extensions` 中列出 `rust({ crate: '.' })`（[發布套件](/guide/publishing/#rust)）。",
    'The `.a` basenames the build makes, one per entry.': '建置產生的 `.a` 檔案的主檔名，每個項目一個。',
    'The include and library folder names inside `dist`.': '`dist` 中 include 資料夾和函式庫資料夾的名稱。',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        '完整連結每個封存檔，而不是捨棄未使用的程式碼。只有在成員透過靜態初始設定式自行註冊時才使用它。',
    'TypeScript output': 'TypeScript 輸出',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'` 會把每個產生的回傳型別包裝成 `Promise<...>`，供 worker 模式使用。",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        '給套件作者：為公開的標頭檔寫出一個 `.d.ts`，並設定好 `package.json`，這樣 `<pkg>/<any>.h` 的匯入就有型別。',
    'The rest': '其他',
    "Which file extensions count as C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        '哪些副檔名會被視為 C 和 C++ 原始檔；標頭檔和 SWIG 模組的副檔名由 cpp 決定（[見上文](#cpp)）。',
    'Do not set it here: build hooks live in `crossbind.build.js`, which is merged in.':
        '不要在這裡設定：建置 hook 位於 `crossbind.build.js` 中，它會被合併進來。',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        '覆寫判斷目標是否啟用的檢查；這項檢查預設會看目標的產物是否存在。',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see the [override hierarchy](/guide/architecture/#overrides).':
        '本機設定（執行器、Xcode 團隊、本機的 wasi-sdk）位於 `~/.crossbind/config.json` 中，從不放在專案設定中。當有多個層級可以修改同一項設定時，請使用最高的那一層：請參閱[覆寫的層級](/guide/architecture/#overrides)。',
    'Not in this file: runtime options': '不在這個檔案中：執行時的選項',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '在 `crossbind.config.js` 中寫 `useWorker: true` 不會有任何效果。執行時的選項要傳給 `initNative`：',
    'Every option is in [Runtime API](/guide/runtime-api/#options). The ones that change behavior most: [Threads and workers](/guide/threading/) and [Files](/guide/filesystem/).':
        '所有選項都在 [Runtime API](/guide/runtime-api/#options) 中。對行為影響最大的是：[執行緒與 worker](/guide/threading/) 和[檔案](/guide/filesystem/)。',
};
