// The reference's "Libraries and package sources" page (src/reference/pages/extension-api/libraries.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Libraries and package sources': '函式庫與套件來源',
    'How a library extension is linked, the graph of extensions, and package sources.':
        '函式庫擴充功能如何被連結、擴充功能的依賴關係圖，以及套件來源。',
    'How a library extension gives a project what it links, how extensions name the ones they need, and how a package source gives the packages of another package manager.':
        '函式庫擴充功能如何為專案提供要連結的內容、擴充功能如何寫明它們需要的擴充功能，以及套件來源如何提供另一個套件管理員的套件。',
    "A library is an extension whose `library` names its platform packages: what a build links for each platform, its headers, archives and the licenses of what it carries, built as crossbind's own libraries build them. `@crossbind/extension-gdal` is one:":
        '函式庫是 `library` 寫明了其平台套件的擴充功能：建置為每個平台連結的內容，包括它的標頭檔、封存檔以及它所附帶內容的授權，依 crossbind 自己的函式庫的建置方式建置。`@crossbind/extension-gdal` 就是一個函式庫：',
    '`library.platforms`: The platform package of each platform it builds, by its npm name, or `library.package`, one package serving every platform. Its `package.json` names it in `"crossbind": { "extension": … }`, as any extension\'s does.':
        '`library.platforms`：它所建置之每個平台的平台套件，使用 npm 名稱；或 `library.package`，一個服務所有平台的套件。它的 `package.json` 在 `"crossbind": { "extension": … }` 中指明它，與任何擴充功能相同。',
    "What a platform package links is what its `package.json` lists among its `dependencies` that has a crossbind config: pnpm installs and builds them in that order ([ADR-0002](https://github.com/crossbind/crossbind/blob/main/docs/adr/0002-pnpm-topological-build-order.md)), and the graph brings each one's library. A linked package outside the range the one that links it was built against is said in a line, naming what to rebuild.":
        '平台套件連結的內容，是其 `package.json` 的 `dependencies` 中帶有 crossbind 設定的套件：pnpm 依這個順序安裝和建置它們（[ADR-0002](https://github.com/crossbind/crossbind/blob/main/docs/adr/0002-pnpm-topological-build-order.md)），依賴關係圖會帶來每個套件的函式庫。被連結的套件若超出連結它的套件建置時所針對的範圍，建置會以一行輸出說明，並指出需要重新建置什麼。',
    "`crossbind add @crossbind/extension-gdal` installs the library and its platform packages for the project's platforms: an app's web build and those it builds, else every platform but the desktop ones and WASI, which `-p` adds, as `crossbind add @crossbind/extension-gdal -p wasm,darwin`. A library builds the platforms its packages are installed for: a build `-p` asks for another stops, naming the package to install.":
        '`crossbind add @crossbind/extension-gdal` 會為專案的平台安裝該函式庫及其平台套件：對於應用程式，是它的網頁建置以及它所建置的平台；否則是桌面平台和 WASI 以外的所有平台，這些平台可以用 `-p` 加入，例如 `crossbind add @crossbind/extension-gdal -p wasm,darwin`。函式庫會為其套件已安裝的平台建置：`-p` 要求其他平台的建置會停止，並指出要安裝的套件。',
    "`features`: Its optional parts. `default` lists those its prebuilts are built with; each other key names one, with `extensions`, a function that gives what it brings, as a source with the packages it needs, `getBuildParams(target, depPaths)`, the params that build the library with it, and `getOffBuildParams`, those that build it without one of `default`. A project turns them on and off in the library's call, as `gdal({ features: ['jpeg2000'] })` or `gdal({ features: { jpeg2000: true, curl: false } })`: a library whose features the graph asks otherwise than its prebuilt is built builds from source in the project, once, with what every declarer asked for, and says so. One that any declarer asks on stays on, said in a line. A feature the library's author left out the project defines in `overrides.<name>.features` with the same keys and turns on in the call, said at each build, and over the library's own where the library defines one of that name.":
        "`features`：它的選用部分。`default` 列出其預編譯版本建置時包含的部分；其他每個鍵定義一個部分，帶有 `extensions`（回傳它所帶來內容的函式，例如帶有它所需套件的套件來源）、`getBuildParams(target, depPaths)`（建置包含它之函式庫所用的參數）和 `getOffBuildParams`（建置不包含 `default` 中某一項之函式庫所用的參數）。專案在函式庫的呼叫中開啟或關閉它們，例如 `gdal({ features: ['jpeg2000'] })` 或 `gdal({ features: { jpeg2000: true, curl: false } })`：依賴關係圖要求的 feature 與函式庫預編譯版本的建置方式不同時，函式庫會依所有宣告者的要求，在專案中從原始碼建置一次，並給出提示。只要有任何宣告者要求開啟，feature 就會保持開啟，並以一行輸出說明。函式庫作者未包含的 feature，由專案在 `overrides.<name>.features` 中以相同的鍵定義，並在呼叫中開啟，每次建置都會給出提示；如果函式庫定義了同名的 feature，則以專案的定義為準。",
    "A library's call takes `features` alone. Its own `crossbind.config.js`, with the `extensions` its own build lists, serves that build: a project that links it reads its descriptor.":
        '函式庫的呼叫只接受 `features`。它自己的 `crossbind.config.js`，連同其自身建置所列出的 `extensions`，只為那個建置服務：連結它的專案讀取的是它的描述元。',
    'The graph': '依賴關係圖',
    "The extensions a build has are a graph from the project's list: each brings those its descriptor's `extensions` give, and a library those its platform packages link, breadth first. Its rules:":
        '建置所擁有的擴充功能構成一個從專案清單出發的依賴關係圖：每個擴充功能帶來其描述元的 `extensions` 所給出的擴充功能，函式庫還會帶來其平台套件所連結的函式庫，以廣度優先展開。其規則如下：',
    "One extension of a name: the project's own listing wins, and a name it lists twice stops the build. Others of one package are one, the highest version, which a line says where they differ; two packages that give one name stop the build unless the project lists the one to use. The package manager's `overrides` forces an older one.":
        '每個名稱只有一個擴充功能：以專案自己列出的為準，專案把同一個名稱列出兩次會讓建置停止。來自同一個套件的其他擴充功能視為一個，取最高版本，版本不同時以一行輸出說明；給出同一個名稱的兩個套件會讓建置停止，除非專案列出了要使用的那一個。套件管理員的 `overrides` 可以強制使用較舊的版本。',
    'Extensions that bring each other stop the build, naming the way round: a static link has no order for them.':
        '互相帶來對方的擴充功能會讓建置停止，並指出循環的路徑：靜態連結無法為它們決定順序。',
    "`without` leaves out those it names, wherever the graph reaches them, and `overrides` changes how a library builds: both are read in the project being built alone. In a library's own build, one that changes a dependency is said, and stops the build npm runs before publishing (`prepublishOnly` or `prepack`), which would publish what was never tested.":
        '`without` 會排除它指名的擴充功能，無論依賴關係圖在何處到達它們；`overrides` 會變更函式庫的建置方式：兩者都只在被建置的專案中讀取。在函式庫自己的建置中，變更依賴套件的設定會被回報，並讓 npm 在發布前執行的建置（`prepublishOnly` 或 `prepack`）停止，否則會發布從未測試過的內容。',
    'What the graph declares to a package source is merged, as [Package sources](/reference/extension-api/libraries/#package-sources) says, and the features it asks of a library, as [Libraries](/reference/extension-api/libraries/#libraries) says.':
        '依賴關係圖向套件來源宣告的內容會被合併，如[套件來源](/reference/extension-api/libraries/#package-sources)所述；它向函式庫要求的 feature 也是如此，如[函式庫](/reference/extension-api/libraries/#libraries)所述。',
    'An extension that brings another has its package as a dependency, as `cargo` has `rust`, so that it installs with it.':
        '帶來另一個擴充功能的擴充功能，要把那個擴充功能的套件列為依賴套件，例如 `cargo` 依賴 `rust`，這樣它們會一起安裝。',
    'Package sources': '套件來源',
    "An extension's `packageSource` gives a project the packages of another package manager: the project declares them and imports their headers, and crossbind installs them with the source's tool for each target of a build, checks what the tool reports and links them like a prebuilt library. crossbind's own are `conan`, for ConanCenter's packages ([ConanCenter](/guide/conan/)), and `cargo`, for crates.io's ([Rust](/guide/rust/)), which a project adds as any extension, `crossbind add @crossbind/extension-conan`, and calls with its packages. A source needs no app, so every kind of project takes one. It names `contract: 11`, as [Versions](/reference/extension-api/descriptor/#versions) says.":
        '擴充功能的 `packageSource` 為專案提供另一個套件管理員的套件：專案宣告這些套件並匯入它們的標頭檔，crossbind 會為建置的每個目標以該來源的工具安裝它們、檢查工具回報的內容，並像預編譯函式庫一樣連結它們。crossbind 自己的套件來源有 `conan`，用於 ConanCenter 的套件（[ConanCenter](/guide/conan/)），以及 `cargo`，用於 crates.io 的套件（[Rust](/guide/rust/)），專案像加入任何擴充功能一樣加入它們（`crossbind add @crossbind/extension-conan`），並以其套件呼叫它們。套件來源不需要應用程式，因此每種專案都可以使用。它寫明 `contract: 11`，如[版本](/reference/extension-api/descriptor/#versions)所述。',
    "The extension's `name` is the source's: one word of lowercase letters and digits, and none that means something already, which a build names: an import scheme of a bundler or a runtime, as `node`, `npm` or `bun`, a folder of crossbind's, or a device's name on Windows. All that is the source's goes by it, as `conan`'s does:":
        '擴充功能的 `name` 就是套件來源的名稱：一個由小寫字母和數字組成的單字，而且不能是已有意義的名稱，建置會指出這樣的名稱：打包工具或執行環境的匯入 scheme（例如 `node`、`npm` 或 `bun`）、crossbind 的資料夾名稱，或 Windows 上的裝置名稱。屬於該來源的一切都以它命名，`conan` 就是如此：',
    What: '內容',
    Where: '位置',
    'The packages a project declares': '專案宣告的套件',
    '`conan({ … })` in `crossbind.config.js`, and in the descriptors of the libraries and extensions that need them':
        '`crossbind.config.js` 中的 `conan({ … })`，以及需要它們的函式庫和擴充功能的描述元中',
    "An import of a package's header": '對套件標頭檔的匯入',
    'The versions it resolved': '它解析出的版本',
    '`conan.lock`, beside `crossbind.config.js`': '`crossbind.config.js` 旁邊的 `conan.lock`',
    "What a build staged, its logs and the editor's types": '建置暫存的內容、它的日誌以及編輯器使用的型別',
    'Its store, which every project of the machine shares': '它的存放區，這台機器上的所有專案共用',
    '`~/.crossbind/cache/conan/`, and `~/.crossbind/cache/conan-local/` where its tool runs on the machine itself':
        '`~/.crossbind/cache/conan/`；其工具直接在本機上執行時為 `~/.crossbind/cache/conan-local/`',
    "A header imported by a scheme no extension of the project takes, as `conan:zlib/zlib.h` where conan is not listed, stops the build, naming `@crossbind/extension-<scheme>`, crossbind's own where it has one; an import of a JS module by a scheme, as `virtual:`, is the bundler's.":
        '透過專案中沒有任何擴充功能接手的 scheme 匯入的標頭檔（例如沒有列出 conan 時的 `conan:zlib/zlib.h`）會讓建置停止，並指出 `@crossbind/extension-<scheme>`（crossbind 有自己的擴充功能時指出它）；透過 scheme 匯入 JS 模組（例如 `virtual:`）則由打包工具處理。',
    "The packages are the source's call's: its function takes them and gives them back as the extension's `packages`. A library or an extension declares its own the same way, as `gdal`'s feature `jpeg2000` brings `conan({ openjpeg: '2.5.3' })`, and the source gets what the whole graph declares to it, one entry a package. Where two declarers ask for one package otherwise, the source's `combine(pkg, declarations)` settles it from each declaration, `{ spec, via, isRoot }`, where `via` names the declarer and `isRoot` is true for the project's own, and what it throws stops the build: `conan` takes the project's own where it declares the package, else the highest version where the options agree, and `cargo` the project's version, else the highest one caret meets, with every feature any declarer turns on. A source without `combine` takes the project's, and stops the build where the project declares none, naming each declarer. Each settled package is said in a line. The `packages` key of `crossbind.config.js` and `crossbind.overrides.js` are no longer read, and stop the config as it loads, naming where they go now.":
        "套件來自套件來源的呼叫：它的函式接收這些套件，並以擴充功能的 `packages` 回傳。函式庫或擴充功能以同樣的方式宣告自己的套件，例如 `gdal` 的 feature `jpeg2000` 會帶來 `conan({ openjpeg: '2.5.3' })`，套件來源會得到整個依賴關係圖向它宣告的內容，每個套件一個項目。兩個宣告者對同一個套件的要求不同時，由套件來源的 `combine(pkg, declarations)` 依據每個宣告 `{ spec, via, isRoot }` 做出決定，其中 `via` 指出宣告者，專案自己的宣告其 `isRoot` 為 true；它拋出的錯誤會讓建置停止：`conan` 在專案宣告了該套件時採用專案的宣告，否則在選項一致時採用最高版本；`cargo` 採用專案的版本，否則採用 caret 範圍所滿足的最高版本，並包含任一宣告者開啟的每個 feature。沒有 `combine` 的套件來源採用專案的宣告，專案沒有宣告時建置會停止，並指出每個宣告者。每個確定下來的套件都會以一行輸出說明。`crossbind.config.js` 的 `packages` 鍵和 `crossbind.overrides.js` 不再被讀取，它們會在設定載入時讓設定停止，並指出它們現在該放在哪裡。",
    "Takes what the graph declares to the source, settled, undefined where nothing declares any, and returns the packages to install: a map of package names to what each asks for, in plain JSON. A package's name is of lowercase letters, digits and `_ + . -`, the first of them a letter, a digit or `_`, which crossbind checks; what each asks for is the source's to check, as a version its tool would take for an option. What it throws stops the config as it loads.":
        '接收依賴關係圖向該來源宣告並已確定的內容（沒有任何宣告時為 undefined），回傳要安裝的套件：從套件名稱到各自要求之內容的對應，使用純 JSON。套件名稱由小寫字母、數字和 `_ + . -` 組成，第一個字元為字母、數字或 `_`，由 crossbind 檢查；各自要求的內容則由套件來源檢查，例如其工具會把某個版本誤當成選項的情況。它拋出的錯誤會在設定載入時讓設定停止。',
    "Installs one target's packages with the source's tool and returns `{ packages, lock }`, or a promise of it. `dependencies` is what `check` returned, `toolchain` what crossbind builds the target with, and `lock` the text of `<name>.lock`, or null without one. The `lock` it returns is the text crossbind writes there, of 8 MiB at most, or null, which leaves the file: it comes back from where recipes ran, so the source returns what it has read as a lock alone.":
        '以該來源的工具安裝一個目標的套件，並回傳 `{ packages, lock }` 或其 Promise。`dependencies` 是 `check` 回傳的內容，`toolchain` 是 crossbind 建置該目標所用的工具鏈，`lock` 是 `<name>.lock` 的文字，沒有時為 null。它回傳的 `lock` 是 crossbind 要寫入那裡的文字，最多 8 MiB，或為 null，此時檔案保持不變：它來自配方執行的地方，因此套件來源只回傳它當作鎖定檔讀取的內容。',
    'Whatever else its packages are made from, as a JSON value, such as the profile it writes, the version of a tool of the machine, and a number it raises when its own way of installing changes: a target is installed again once it changes. It runs as every build starts, for each target, so it runs no build and keeps what it asked a tool. Optional.':
        '其套件所依據的其他任何內容，以 JSON 值給出，例如它寫出的設定檔（profile）、本機某個工具的版本，以及它自己的安裝方式變更時會遞增的數字：這些內容變更後，目標會重新安裝。它在每次建置開始時為每個目標執行，因此它不執行任何建置，並保存它向工具詢問的結果。選用。',
    "The folders of its store that never change once written, each a path with `*` for a folder's name, as `'p/*/p'`: all a remote runner sends back of the store, so `RUNNER=REMOTE` refuses a source that names none. Optional elsewhere.":
        "其存放區中一旦寫入就不再變更的資料夾，每個都是以 `*` 代表資料夾名稱的路徑，例如 `'p/*/p'`：遠端執行器只會傳回存放區中的這些資料夾，因此 `RUNNER=REMOTE` 會拒絕沒有寫明任何資料夾的套件來源。在其他情況下為選用。",
    "A target is installed again only when what it was made from changes: the declared packages, the toolchain, the image its tool runs in or the compiler of the machine, the lock, and the source's `inputs`. Each install writes what its tool printed to stderr to `.crossbind/<name>/logs/<target>.log`, and a failed one also prints the end of it.":
        '只有當目標所依據的內容變更時，它才會重新安裝：宣告的套件、工具鏈、其工具執行所在的映像檔或本機的編譯器、鎖定檔，以及套件來源的 `inputs`。每次安裝都會把工具輸出到 stderr 的內容寫入 `.crossbind/<name>/logs/<target>.log`，安裝失敗時還會印出其結尾部分。',
    "The `toolchain` is what crossbind builds the target's own archives with, which a package matches, as it links into the same module:":
        '`toolchain` 是 crossbind 建置目標自己的封存檔所用的工具鏈，套件要與它相符，因為它們會連結進同一個模組：',
    'The target: `wasm`, `android`, `ios`, `linux`, `linuxmusl`, `darwin` or `win32`, its architecture as crossbind names it, and `st` or `mt`. A source names the platforms it builds in its `platforms`, as `conan` names every one but `wasi`: a build that `-p` asks for another stops before anything installs.':
        '目標：`wasm`、`android`、`ios`、`linux`、`linuxmusl`、`darwin` 或 `win32`，crossbind 所稱的架構，以及 `st` 或 `mt`。套件來源在其 `platforms` 中寫明它建置的平台，例如 `conan` 寫明了 `wasi` 以外的所有平台：`-p` 要求其他平台的建置會在安裝任何內容之前停止。',
    "The C++ standard the project's own sources compile as, `'20'`.": "專案自己的原始碼編譯時所用的 C++ 標準，`'20'`。",
    'What every archive of the target compiles and links with, as `-fwasm-exceptions`, `-pthread` and `-fPIC`.':
        '目標的每個封存檔編譯和連結時都使用的選項，例如 `-fwasm-exceptions`、`-pthread` 和 `-fPIC`。',
    "`{ c, cpp }`, and `rc` on Windows, as the image or the machine has them. None on iOS, where Xcode's are found with `xcrun` for the SDK that `arch` names.":
        '`{ c, cpp }`，在 Windows 上還有 `rc`，取自映像檔或本機。iOS 上沒有，那裡以 `xcrun` 為 `arch` 指定的 SDK 尋找 Xcode 的編譯器。',
    "The environment the target's library archives build in, as `CC`, `AR` and `PKG_CONFIG_LIBDIR`.":
        '建置目標的函式庫封存檔時所用的環境，例如 `CC`、`AR` 和 `PKG_CONFIG_LIBDIR`。',
    "Linux and Windows: the image's CMake toolchain file and the target's triple.":
        'Linux 和 Windows：映像檔的 CMake 工具鏈檔案，以及目標三元組。',
    'Linux: `glibc` or `musl`.': 'Linux：`glibc` 或 `musl`。',
    "Android: the NDK's folder in the image, and the API level.": 'Android：映像檔中 NDK 的資料夾，以及 API 層級。',
    'iOS and macOS: the oldest system the target runs on.': 'iOS 和 macOS：目標能執行的最舊系統。',
    "macOS: the prefixes of the machine's own packages, which a build keeps out of reach.": 'macOS：本機自己套件的前綴，建置會避開它們。',
    'Each package `install` returns:': '`install` 回傳的每個套件：',
    'Its name, as a package name is, and a plain version of letters, digits and `_ . + -`.':
        '它的名稱（與套件名稱的規則相同），以及由字母、數字和 `_ . + -` 組成的純版本號。',
    '`<name>/<version>`, which a `@user/channel` and a `#` with a revision of hexadecimal digits may follow: what a moved revision changes, so that headers bind again.':
        '`<name>/<version>`，後面可以接 `@user/channel` 以及帶有十六進位修訂版本的 `#`：修訂版本變動時它會改變，讓標頭檔重新綁定。',
    'For the license report: an SPDX expression, or a list of them where each applies, a web address, and `{ url, sha256 }` of the source it was built from, or null.':
        '用於授權報告：一個 SPDX 運算式（或在各自適用時給出它們的清單）、一個網址，以及建置它所用原始碼的 `{ url, sha256 }`，或為 null。',
    'The static libraries it gives, each `lib<name>.a` in one of its `libdirs`.':
        '它提供的靜態函式庫，每個都是其某個 `libdirs` 中的 `lib<name>.a`。',
    'The names of the packages among those returned that it links against: crossbind links each before what it requires.':
        '回傳的套件中它所連結的那些套件的名稱：crossbind 會把每個套件連結在它所需的套件之前。',
    "What its recipe asks of what uses it: libraries of the system and Apple frameworks a Node.js addon or a native executable links, and the macros the project's code compiles with.":
        '它的配方對使用它的一方的要求：Node.js 附加元件或原生執行檔要連結的系統函式庫和 Apple 框架，以及專案程式碼編譯時使用的巨集。',
    'Where the tool put it, as the tool names the paths: its own folder in the store, and the folders of its headers and archives, absolute or relative to it.':
        '工具把它放在哪裡，使用工具給出的路徑：它在存放區中自己的資料夾，以及其標頭檔和封存檔所在的資料夾（絕對路徑，或相對於前者的路徑）。',
    'What a tool reports comes from recipes, which are code, so crossbind checks it before anything is copied: names and library names are plain names, a define that is no plain name with a plain value is left out, with a notice, and every path, links followed, stays inside the folder the package reports as its own, a folder of the store below its top level. It then copies each package to `.crossbind/<name>/packages/<package>/dist/prebuilt/<target>/`, the layout a prebuilt library ships, with the `licenses/` its folder holds, and for iOS makes each library an xcframework. `crossbind licenses` lists each package, and the SBOM names it `pkg:<name>/<package>@<version>`.':
        '工具回報的內容來自配方，而配方是程式碼，因此 crossbind 會在複製任何內容之前檢查它：名稱和函式庫名稱必須是單純的名稱；不是「單純名稱加單純值」的巨集定義會被略過，並給出提示；每個路徑（跟隨連結之後）都必須位於套件回報為自己所有的資料夾內，也就是存放區頂層以下的某個資料夾。接著，crossbind 會把每個套件複製到 `.crossbind/<name>/packages/<package>/dist/prebuilt/<target>/`（預編譯函式庫發布時的配置），連同其資料夾中的 `licenses/`，並為 iOS 把每個函式庫做成 xcframework。`crossbind licenses` 會列出每個套件，SBOM 則把它命名為 `pkg:<name>/<package>@<version>`。',
    "A source's steps import nothing of crossbind's: each gets an `api` of its own, frozen.":
        '套件來源的步驟不匯入 crossbind 的任何內容：每個步驟都會得到一個屬於它自己、已凍結的 `api`。',
    "The source's name.": '套件來源的名稱。',
    'Whether its tool runs on the machine itself, from the `PATH`, as under `RUNNER=LOCAL` and for iOS and macOS always, and not in an image.':
        '它的工具是否直接在本機上從 `PATH` 執行，而不是在映像檔中執行，例如在 `RUNNER=LOCAL` 下，以及對於 iOS 和 macOS 一律如此。',
    "`{ dir, path(...segments), read(...segments) }`: the run's work directory, new for each install and deleted with it. `dir` is where the extension's own code writes the tool's inputs, and `path()` names a file of it as the tool sees it, which in a container is another path. `read()` gives a file the tool left there as text, or null where there is none.":
        '`{ dir, path(...segments), read(...segments) }`：本次執行的工作目錄，每次安裝都會新建，並隨安裝一起刪除。`dir` 是擴充功能自己的程式碼寫入工具輸入的位置，`path()` 指名其中某個檔案在工具看來的路徑，在容器中這是另一個路徑。`read()` 以文字形式給出工具留在那裡的檔案，沒有時為 null。',
    "`{ dir, path(...segments) }`: the source's store, which outlives every run, named the same two ways.":
        '`{ dir, path(...segments) }`：套件來源的存放區，比每次執行都存在得更久，同樣以這兩種方式指名。',
    "Runs the tool to its end where the target's packages build, in the work directory: `command` is the program and its arguments, and `env` the variables it adds. It returns `{ stdout, stderr }`, and a failure throws with the end of what the tool printed. On the machine the tool's environment is rebuilt from a short list, as `PATH`, `HOME`, the proxy and certificate variables and Emscripten's, and `env` is laid over it. A container's and a remote runner's command line shows `env`, so it carries no secret.":
        '在建置目標套件的地方，於工作目錄中執行工具直到結束：`command` 是程式及其引數，`env` 是它加入的變數。它回傳 `{ stdout, stderr }`，失敗時會拋出錯誤，並附上工具輸出的結尾部分。在本機上，工具的環境由一份簡短的清單重新建立，例如 `PATH`、`HOME`、代理伺服器和憑證變數以及 Emscripten 的變數，再在其上疊加 `env`。容器和遠端執行器的命令列會顯示 `env`，因此其中不能有任何機密資訊。',
    "The file an install's log is written to, for a message to name. Null in `inputs`.":
        '安裝日誌寫入的檔案，供訊息指出。在 `inputs` 中為 null。',
    "A line of crossbind's output.": 'crossbind 輸出中的一行。',
    "In `inputs`, where `isLocal` is true, the work directory is a folder of the source's that stays and `run` runs a tool of the machine in it. Elsewhere the image says what runs: there is nothing to ask, `run` refuses, and the folder is only named.":
        '在 `inputs` 中，如果 `isLocal` 為 true，工作目錄是套件來源一個會保留下來的資料夾，`run` 會在其中執行本機的工具。在其他情況下，由映像檔決定執行什麼：沒有什麼需要詢問的，`run` 會拒絕，資料夾也只是被指名而已。',
    "Recipes run inside `run`, and write to the work directory and the store as the tool does. So a source reads what the tool left with `work.read()`, which follows no link a recipe planted to a file of the developer's, and keeps the text of such a file out of its messages; crossbind takes the control characters out of a failure that is not its own. A tool that keeps settings, plugins or logins in a home of its own gets one in the work directory, as `conan` does with `CONAN_HOME`: on the machine `HOME` is the developer's, and a recipe would meet theirs.":
        '配方在 `run` 中執行，並像工具一樣寫入工作目錄和存放區。因此，套件來源以 `work.read()` 讀取工具留下的內容，它不會跟隨配方放置的、指向開發者檔案的連結，並且套件來源不會讓這類檔案的文字出現在它的訊息中；對於不是 crossbind 自己產生的失敗，crossbind 會移除其中的控制字元。在自己的主目錄中保存設定、外掛或登入資訊的工具，會在工作目錄中得到一個主目錄，`conan` 就是以 `CONAN_HOME` 這樣做的：在本機上，`HOME` 是開發者的主目錄，配方會碰到開發者的這些內容。',
    "crossbind downloads no tool. Its images carry Conan; another source's tool runs from the `PATH` where `isLocal` is true, and elsewhere takes an image of your own that has it, which `DOCKER_IMAGE_WEB` and its like name ([Override points](/reference/config/overrides/)). With the default `RUNNER=DOCKER_RUN` a container sees the store and the work directory, not the project. The editor's types of a source's imports are ambient modules under `.crossbind/<name>/types/`: `@crossbind/typescript-config` includes `conan`'s, and a project with another source adds that folder to its own `include`.":
        'crossbind 不會下載任何工具。它的映像檔附帶 Conan；其他套件來源的工具在 `isLocal` 為 true 時從 `PATH` 執行，在其他情況下則需要一個包含該工具的你自己的映像檔，由 `DOCKER_IMAGE_WEB` 等變數指定（[覆寫點](/reference/config/overrides/)）。在預設的 `RUNNER=DOCKER_RUN` 下，容器看得到存放區和工作目錄，但看不到專案。套件來源之匯入在編輯器中使用的型別，是 `.crossbind/<name>/types/` 下的環境模組：`@crossbind/typescript-config` 包含了 `conan` 的型別，使用其他套件來源的專案要把那個資料夾加入自己的 `include`。',
};
