// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Chinese (Taiwan), keyed by its English.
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
    'Names the output, `lib<name>.a` and `<name>.xcframework`, and the browser folders `/opfs/<name>/` and `/memfs/<name>/`.':
        '決定輸出的名稱（`lib<name>.a` 和 `<name>.xcframework`），以及瀏覽器中的資料夾 `/opfs/<name>/` 和 `/memfs/<name>/`。',
    'your package name, else `crossbindsample`': '你的套件名稱，沒有時為 `crossbindsample`',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threads/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/). An extension may also be written in the config itself, as an object of the shape a package's `crossbind.extension.js` gives ([Descriptor and roles](/reference/extension-api/descriptor/)).":
        '函式庫、套件來源、語言和應用程式的擴充功能，每一項都是其套件的 `crossbind.extension.js` 以選項呼叫的結果，由 `crossbind add` 安裝並列出。函式庫自己的函式庫會隨之而來，多執行緒的函式庫會讓你的建置成為 `mt`（[執行緒與 worker](/guide/threads/#mt)）。`cpp({ … })` 綁定你自己的 C 和 C++ 標頭檔（[見下文](#cpp)），`cargo({ … })` 寫的是 `cargo:` 匯入的 crate，`conan({ … })` 寫的是 `conan:` 匯入的套件：請參閱 [Rust](/guide/rust/) 和 [Conan](/guide/conan/)。擴充功能也可以直接寫在設定中，寫成套件的 `crossbind.extension.js` 所給出之結構的物件（[描述元與角色](/reference/extension-api/descriptor/)）。',
    "The libraries and extensions the project leaves out, by name: a library its graph would link, an extension the graph brings, or one of crossbind's own an app has, as `menu`, with what the page calls of it, its commands, stores and installers. An app option one of them reads stops the build. Read in the project being built alone.":
        '專案依名稱排除的函式庫和擴充功能：依賴關係圖原本會連結的函式庫、依賴關係圖帶來的擴充功能，或應用程式內建的 crossbind 擴充功能之一（例如 `menu`），連同頁面對它的呼叫、它的指令、商店和安裝程式。如果某個應用程式選項由被排除的擴充功能讀取，建置會停止。只在被建置的專案中讀取。',
    none: '無',
    "The libraries the project builds from source otherwise than their recipes say, by name, with the recipe's keys, as `zlib: { rebuild: true }` or `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: see [Rebuilding from source](/guide/prebuilt-libraries/#rebuild) and [Customizing a build](/guide/customizing-a-build/). A library's feature its author left out goes here too, as `gdal: { features: { gpsbabel: { getBuildParams } } }`, which the project turns on in gdal's call. Read in the project being built alone: in a library's own build, one that changes a dependency is reported, and stops the build npm runs before publishing.":
        "專案以不同於配方的方式從原始碼建置的函式庫，依名稱列出，使用配方的鍵，例如 `zlib: { rebuild: true }` 或 `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`：請參閱[從原始碼重新建置](/guide/prebuilt-libraries/#rebuild)和[自訂建置](/guide/customizing-a-build/)。函式庫作者未包含的 feature 也寫在這裡，例如 `gdal: { features: { gpsbabel: { getBuildParams } } }`，專案再在 gdal 的呼叫中開啟它。只在被建置的專案中讀取：在函式庫自己的建置中，變更依賴的設定會被回報，並讓 npm 在發布前執行的建置停止。",
    "`crossbind add <package>` installs an extension and lists it in `extensions`; for a library it also installs the platform packages of the project's targets. The extensions an extension brings come with it, in one graph from this list, whose rules are in [The graph](/reference/extension-api/libraries/#the-graph).":
        '`crossbind add <package>` 會安裝擴充功能並把它列入 `extensions`；對於函式庫，它還會安裝專案各目標的平台套件。擴充功能帶來的擴充功能會隨之而來，它們與這份清單構成一個依賴關係圖，其規則請見[依賴關係圖](/reference/extension-api/libraries/#the-graph)。',
    "A library's features are its optional parts: a list turns them on, as `gdal({ features: ['jpeg2000'] })`, and `{ curl: false }` turns one off. A prebuilt that lacks what the graph asks for builds from source once, with what every declarer asked for.":
        "函式庫的 feature 是它的選用部分：用清單開啟它們，例如 `gdal({ features: ['jpeg2000'] })`，用 `{ curl: false }` 關閉某一個。如果預編譯版本缺少依賴關係圖所要求的內容，會依所有宣告者的要求從原始碼建置一次。",
    "A package source takes its packages as its call's parameters: `conan` a version, a Conan range such as `'[>=1.3 <2]'` or `{ version, options }`, and `cargo` a version or `{ version, features, defaultFeatures }`, bringing `rust` with it. A library or an extension declares its own packages the same way, each source merges what it is handed, and the project decides where two disagree. An undeclared `conan:` or `cargo:` import stops the build. Their options: [conan()](/reference/extension-options/conan/) and [rust() and cargo()](/reference/extension-options/rust/).":
        "套件來源以其呼叫的參數接收它的套件：`conan` 接受版本、Conan 範圍（例如 `'[>=1.3 <2]'`）或 `{ version, options }`，`cargo` 接受版本或 `{ version, features, defaultFeatures }`，並會帶上 `rust`。函式庫或擴充功能以同樣的方式宣告自己的套件，每個來源會合併交給它的內容，兩者衝突時由專案決定。未宣告的 `conan:` 或 `cargo:` 匯入會讓建置停止。它們的選項：[conan()](/reference/extension-options/conan/) 和 [rust() 與 cargo()](/reference/extension-options/rust/)。",
    Paths: '路徑',
    'Always `import.meta.url`.': '一律為 `import.meta.url`。',
    'The project root.': '專案根目錄。',
    'the folder of `config`, else the current folder': '`config` 所在的資料夾，沒有時為目前的資料夾',
    'A root above the project, for a monorepo (see below).': '專案之上的根目錄，用於 monorepo（見下文）。',
    'The C++ source roots, **an array**. Their order sets include precedence. `cpp()` finds headers and SWIG modules here unless its `paths` say otherwise.':
        'C++ 原始碼的根目錄，**是一個陣列**。它們的順序決定 include 的優先順序。除非 `cpp()` 的 `paths` 另有指定，它會在這裡尋找標頭檔和 SWIG 模組。',
    'The build cache.': '建置快取。',
    'The staging folder.': '暫存資料夾。',
    'Where the built files go.': '建置出的檔案存放的位置。',
    'the same as `build`': '與 `build` 相同',
    'The path of `CMakeLists.txt`. Set it only when your layout differs.': '`CMakeLists.txt` 的路徑。只有在你的目錄結構不同時才需要設定它。',
    'They resolve in this order:': '它們依下列順序解析：',
    'With `paths.config`, `paths.project` defaults to its folder.': '設定了 `paths.config` 時，`paths.project` 預設為其所在的資料夾。',
    'A `paths.project` given resolves to an absolute path.': '給出的 `paths.project` 會解析為絕對路徑。',
    'With neither, the project is the current folder.': '兩者都沒有時，專案就是目前的資料夾。',
    'Every other path, `base`, `cache`, `build`, `output`, `native` and `cmake`, then resolves against `paths.project`.':
        '其他所有路徑（`base`、`cache`、`build`、`output`、`native` 和 `cmake`）接著都會以 `paths.project` 為基準解析。',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker 看不到專案資料夾以上的任何內容。在 monorepo 中，請把 `base` 指向儲存庫根目錄：',
    'C and C++ headers': 'C 和 C++ 標頭檔',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        '你自己的標頭檔透過 `@crossbind/extension-cpp` 的 `cpp` 公開給 JavaScript，`crossbind add @crossbind/extension-cpp` 會安裝並列出它。附帶標頭檔的函式庫會自行帶上它，因此只匯入其函式庫標頭檔的專案不必再列出任何東西。它的設定就是呼叫時傳入的選項：',
    '[cpp()](/reference/extension-options/cpp/) lists every option, with its default.':
        '[cpp()](/reference/extension-options/cpp/) 列出了每個選項及其預設值。',
    Target: '目標',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threads/).":
        "`target` 用來縮小建置的範圍。大多數專案只設定 `runtime`：`'st'`（預設）或 `'mt'`。`mt` 對託管環境的要求比較高；請參閱[執行緒與 worker](/guide/threads/)。",
    "`'st'`, single-threaded, or `'mt'`, multithreaded wasm, which needs `SharedArrayBuffer`, and so COOP/COEP headers, in a browser's production ([Threads and workers](/guide/threads/)). A library of `extensions` that is `'mt'` makes it `'mt'`.":
        "`'st'` 表示單執行緒，`'mt'` 表示多執行緒 wasm，後者在瀏覽器的正式環境中需要 `SharedArrayBuffer`，因而需要 COOP/COEP 標頭（[執行緒與 worker](/guide/threads/)）。`extensions` 中只要有一個函式庫是 `'mt'`，它就會成為 `'mt'`。",
    "The binary a build makes: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` or `'app'`. Usually unset: the bundler plugins pick their own, and on the command line `-e` picks one or more and wins over this. With neither, `crossbind build` makes only the static archives in `<paths.output>/prebuilt/<target>/`. `'node'` is a wasm module under `-p wasm` and a Node-API addon under `-p darwin`, `linux`, `linuxmusl` or `win32`, and `'native'` an executable on those four. Under `-p wasi`, `'wasi'` is a command and `'http'` a wasi:http service component ([Executables and WASI](/guide/executables/)). `'app'` is an app's host under `-p darwin` or `linux`, an Xcode project under `-p ios` and a Gradle project under `-p android`; set here, it also makes the Vite plugin's build the app's ([Apps](/guide/apps/)).":
        "建置產生的二進位檔：`'browser'`、`'edge'`、`'node'`、`'native'`、`'wasi'`、`'http'` 或 `'app'`。通常不設定：打包工具外掛會自行選擇，在命令列上則由 `-e` 選擇一個或多個，並優先於這裡的設定。兩者都沒有時，`crossbind build` 只會在 `<paths.output>/prebuilt/<target>/` 中產生靜態封存檔。`'node'` 在 `-p wasm` 下是 wasm 模組，在 `-p darwin`、`linux`、`linuxmusl` 或 `win32` 下是 Node-API 附加元件，`'native'` 在這四個平台上是執行檔。在 `-p wasi` 下，`'wasi'` 是指令，`'http'` 是 wasi:http 服務元件（[執行檔與 WASI](/guide/executables/)）。`'app'` 在 `-p darwin` 或 `linux` 下是應用程式的宿主，在 `-p ios` 下是 Xcode 專案，在 `-p android` 下是 Gradle 專案；在這裡設定時，它還會讓 Vite 外掛的建置成為應用程式的建置（[應用程式](/guide/apps/)）。",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        '只適用於部分目標的設定。當項目設定的每個欄位（`platform`、`arch`、`runtime`、`buildType`、`runtimeEnv`）都與目標相符時，該項目才會生效。',
    'An entry applies where each of these it sets matches:': '項目在它所設定的每一項都相符時套用：',
    "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` or `'win32'`":
        "`'wasm'`、`'wasi'`、`'android'`、`'ios'`、`'darwin'`、`'linux'`、`'linuxmusl'` 或 `'win32'`",
    "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` or `'x64'`":
        "`'wasm32'`、`'wasm64'`、`'arm64-v8a'`、`'x86_64'`、`'iphoneos'`、`'iphonesimulator'`、`'arm64'` 或 `'x64'`",
    "`'st'` or `'mt'`": "`'st'` 或 `'mt'`",
    "`'release'` or `'debug'`": "`'release'` 或 `'debug'`",
    "`'browser'`, `'node'` or `'edge'`": "`'browser'`、`'node'` 或 `'edge'`",
    'And its `specs`:': '以及它的 `specs`：',
    'Compiler flags for the sources crossbind compiles itself ([Override points](/reference/config/overrides/)).':
        'crossbind 自行編譯之原始碼的編譯器選項（[覆寫點](/reference/config/overrides/)）。',
    '`-s` and `-O` flags for emcc, on wasm alone. They follow the default `-O3`, so `-Oz` or `-Os` wins.':
        'emcc 的 `-s` 和 `-O` 選項，僅限 wasm。它們排在預設的 `-O3` 之後，因此 `-Oz` 或 `-Os` 會生效。',
    "Flags added to the link of a wasi command, on platform `'wasi'` alone ([Executables and WASI](/guide/executables/)).":
        "加入 wasi 指令之連結的選項，僅限 `'wasi'` 平台（[執行檔與 WASI](/guide/executables/)）。",
    "The system libraries the native link of an addon, an executable or an app needs, on every platform but `'wasm'` and `'wasi'`. Dependencies' flags add up.":
        "附加元件、執行檔或應用程式的原生連結所需的系統函式庫，適用於 `'wasm'` 和 `'wasi'` 以外的所有平台。各依賴套件的選項會累加。",
    "Environment variables of the running module. A value may be a function of `(state, target)`, and the app's value wins over a dependency's.":
        '執行中模組的環境變數。值可以是 `(state, target)` 的函式，應用程式的值優先於依賴套件的值。',
    "Data files bundled into the `.data` preload, as `{ 'src-dir': 'dest-dir' }`.":
        "封裝進 `.data` 預先載入的資料檔案，寫成 `{ 'src-dir': 'dest-dir' }`。",
    '`.a` names left off the link line.': '從連結命令列中省略的 `.a` 名稱。',
    "On platform `'wasi'`, `env` and `data` are also the runtime contract of a `-bin` command's runner: data folders become `--dir` preopens, and `env` the guest's environment, where `_CROSSBIND_DATA_PATH_` stands for the mounted `/data`.":
        "在 `'wasi'` 平台上，`env` 和 `data` 也是 `-bin` 指令之執行器的執行階段約定：資料目錄會成為 `--dir` 預先開啟的目錄，`env` 則成為客體（guest）的環境，其中 `_CROSSBIND_DATA_PATH_` 代表掛載的 `/data`。",
    'Its most common use, shipping data files, has its own page: [Data files](/guide/data-files/).':
        '它最常見的用途是附上資料檔案，這部分有專門的頁面：[資料檔案](/guide/data-files/)。',
    App: '應用程式',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [App settings](/reference/app/window/) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`extensions` 中的 `app()` 以其選項描述一個應用程式（`target: { runtimeEnv: 'app' }`）：它的名稱、id、圖示和視窗、開啟它的連結，以及它對裝置說明的理由。[應用程式設定](/reference/app/window/)列出了每個選項。`extensions` 也會列出應用程式的其他擴充功能，每個都以其選項呼叫，例如 `updater({ url, publicKey })`。",
    'An option given to `app()` that neither crossbind nor an extension the config lists reads stops the build.':
        '傳給 `app()` 的選項，如果 crossbind 和設定中列出的擴充功能都不讀取，建置就會停止。',
    Export: '匯出',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` 只在你發布套件時才有意義：它描述套件的使用者會得到什麼。',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing-a-library/#rust)).":
        "C 和 C++ 使用 `'cmake'`。Rust crate 則在其 `extensions` 中列出 `rust({ crate: '.' })`（[發布套件](/guide/publishing-a-library/#rust)）。",
    'The `.a` basenames the build makes, one per entry.': '建置產生的 `.a` 檔案的主檔名，每個項目一個。',
    'The include and library folder names inside `dist`.': '`dist` 中 include 資料夾和函式庫資料夾的名稱。',
    "By default only the generated bridge archive links whole, and every other archive is cut down to what the bridge reaches. `true` links every archive whole: on an app, the older layout; in a package's own config, for members that register themselves from static initializers and must never be dropped.":
        '預設情況下，只有產生的橋接層封存檔會整體連結，其他每個封存檔都會縮減為橋接層用到的部分。`true` 會整體連結每個封存檔：在應用程式中，這就是舊的配置方式；在套件自己的設定中，則用於那些從靜態初始設定式自行註冊、絕不能被捨棄的成員。',
    'A library of its own C++:': '一個包含自己 C++ 程式碼的函式庫：',
    'TypeScript output': 'TypeScript 輸出',
    "`'sync'` types the bindings as they are. `'promise'` wraps every generated return type in `Promise<...>`, for an app that runs with `initNative({ useWorker: true })`, or another async bridge, where every call resolves later. Constructors stay typed as sync either way: write `await new X(...)`, which does nothing on a sync runtime and is needed under a worker ([TypeScript](/reference/js/typescript/)).":
        "`'sync'` 依綁定原本的樣子標註型別。`'promise'` 會把每個產生的回傳型別包裝在 `Promise<...>` 中，用於以 `initNative({ useWorker: true })` 執行的應用程式或其他非同步橋接層，在這些情況下，每個呼叫都會在稍後才完成。無論哪種方式，建構子的型別都保持同步：請寫 `await new X(...)`，它在同步的執行階段中不起任何作用，在 worker 下則是必要的（[TypeScript](/reference/js/typescript/)）。",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        '給套件作者：為公開的標頭檔寫出一個 `.d.ts`，並設定好 `package.json`，這樣 `<pkg>/<any>.h` 的匯入就有型別。',
    'The rest': '其他',
    "The endings of C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'C 和 C++ 原始檔的副檔名；標頭檔和 SWIG 模組的副檔名由 cpp 決定（[見上文](#cpp)）。',
    'Do not set it here: build hooks live in [crossbind.build.js](/reference/config/crossbind-build/), which is merged in.':
        '不要在這裡設定：建置 hook 位於 [crossbind.build.js](/reference/config/crossbind-build/) 中，它會被合併進來。',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        '覆寫判斷目標是否啟用的檢查；這項檢查預設會看目標的產物是否存在。',
    "The git tag a published package's source is at, which the relinking steps of an LGPL library link to, as `{repository}/tree/{tag}`. `{name}` and `{version}` are the package's own; a project that tags each release once writes `'v{version}'`. The tag must exist where the repository is public.":
        "已發布套件的原始碼所在的 git 標籤，LGPL 函式庫的重新連結步驟會以 `{repository}/tree/{tag}` 的形式連結到它。`{name}` 和 `{version}` 是套件自己的；每個版本只打一次標籤的專案寫成 `'v{version}'`。在儲存庫公開的地方，該標籤必須存在。",
    'The project\'s own WASI command as an npm command: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` makes the `main()` of `src/native`, which `crossbind build -p wasi -e wasi` builds, the npm command `wordfreq-wasi`. It needs `paths: { output: \'dist\' }` and, in `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Executables and WASI](/guide/executables/)).':
        '把專案自己的 WASI 指令作為 npm 指令：`bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` 會讓 `src/native` 的 `main()`（由 `crossbind build -p wasi -e wasi` 建置）成為 npm 指令 `wordfreq-wasi`。它需要 `paths: { output: \'dist\' }`，以及 `package.json` 中的 `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }`（[執行檔與 WASI](/guide/executables/)）。',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see [Override points](/reference/config/overrides/).':
        '本機設定（執行器、Xcode 團隊、本機的 wasi-sdk）位於 `~/.crossbind/config.json` 中，從不放在專案設定中。當有多個層級可以變更同一項設定時，請使用最高的那一層：請參閱[覆寫點](/reference/config/overrides/)。',
    'Not in this file: runtime options': '不在這個檔案中：執行時的選項',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '在 `crossbind.config.js` 中寫 `useWorker: true` 不會有任何效果。執行時的選項要傳給 `initNative`：',
    'Every option is in [Runtime API](/reference/js/init-native/#options). The ones that change behavior most: [Threads and workers](/guide/threads/) and [Files](/guide/files/).':
        '所有選項都在 [Runtime API](/reference/js/init-native/#options) 中。對行為影響最大的是：[執行緒與 worker](/guide/threads/) 和[檔案](/guide/files/)。',
};
