// The guide's "Publishing packages" page (src/guide/pages/publishing.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Publishing packages': '發布套件',
    "Ship your own C, C++ or Rust to npm as prebuilt packages for every platform, the way crossbind's libraries are built.":
        '像建置 crossbind 的函式庫那樣，把你自己的 C、C++ 或 Rust 程式碼發布到 npm，成為適用於各平台的預編譯套件。',
    'A crossbind package is an npm package that apps list in their `extensions`, by the function its `crossbind.extension.js` exports. You build it once per platform and publish the libraries; apps link them without compiling your code. Every `@crossbind/extension-<name>` package is made this way.':
        'crossbind 套件是應用程式透過其 `crossbind.extension.js` 匯出的函式列在 `extensions` 中的 npm 套件。你為每個平台建置一次並發布這些函式庫；應用程式不必編譯你的程式碼就能連結它們。每個 `@crossbind/extension-<name>` 套件都是這樣做的。',
    'Package types': '套件類型',
    "The default. Compiled libraries per platform under `dist/prebuilt/`, so the app compiles nothing of yours. crossbind's libraries are prebuilt, and so is what the rest of this page builds.":
        '預設類型。依平台編譯好的函式庫放在 `dist/prebuilt/` 下，所以應用程式不需要編譯你的任何程式碼。crossbind 的函式庫都是預編譯的，本頁其餘部分建置的也是。',
    "Your headers and sources, compiled in the app's own build.": '你的標頭檔和原始碼，在應用程式自己的建置中編譯。',
    "Your own `CMakeLists.txt`, with `paths.output: '.'`: the app adds it with `add_subdirectory` and builds it. Name the library target after the `CROSSBIND_LIB_NAME` the app's build passes in, since only that target's `PUBLIC` include directories reach the app.":
        "你自己的 `CMakeLists.txt`，並設定 `paths.output: '.'`：應用程式會用 `add_subdirectory` 加入並建置它。請以應用程式建置傳入的 `CROSSBIND_LIB_NAME` 為函式庫目標命名，因為只有該目標的 `PUBLIC` include 目錄會傳到應用程式。",
    'A Rust crate built per platform; see [Rust crates](#rust).': '依平台建置的 Rust crate；請參閱 [Rust crate](#rust)。',
    'Each C++ type has a template: `{create} -- my-lib Library Prebuilt`, with `Source` or `CMake` in place of `Prebuilt`.':
        '每種 C++ 類型都有對應的範本：`{create} -- my-lib Library Prebuilt`，把 `Prebuilt` 換成 `Source` 或 `CMake` 即可。',
    'The package config': '套件的設定',
    "`export.libName` lists the archives the package ships, one per library (`['ssl', 'crypto']` for OpenSSL); it defaults to `general.name`. `paths.output` is the folder you publish. `cpp()` installs the package's headers beside them, and `cpp({ types: true })` writes one declaration file for them and points `package.json`'s `types` at it, so imports of `mylib/<header>.h` get types. The other `export` fields are in [Configuration](/guide/configuration/#export).":
        "`export.libName` 列出套件附帶的封存檔，每個函式庫一個（OpenSSL 為 `['ssl', 'crypto']`）；預設為 `general.name`。`paths.output` 是你要發布的資料夾。`cpp()` 會把套件的標頭檔安裝在它們旁邊，`cpp({ types: true })` 會為這些標頭檔寫出一個宣告檔，並讓 `package.json` 的 `types` 指向它，這樣 `mylib/<header>.h` 的匯入就有型別。其他 `export` 欄位請參閱[設定](/guide/configuration/#export)。",
    "A package's `targetSpecs` reach every app that depends on it: the `data` and `env` it declares ([Data files](/guide/assets/#packages)), and flags such as `binary.addonFlags` for a system library a Node.js addon must link, or `cmake.compileOptions` for a define your headers expect.":
        '套件的 `targetSpecs` 會作用到每個依賴它的應用程式：它宣告的 `data` 和 `env`（[資料檔案](/guide/assets/#packages)），以及各種選項，例如 Node.js 附加元件必須連結某個系統函式庫時使用的 `binary.addonFlags`，或你的標頭檔需要某個巨集定義時使用的 `cmake.compileOptions`。',
    'Beside it, `crossbind.extension.js` makes the package a library apps list: its name, the contract it is written for, the package each platform links, here the package itself, and cpp, which its headers need in the apps that list it.':
        '在它旁邊，`crossbind.extension.js` 讓這個套件成為應用程式列出的函式庫：函式庫的名稱、它所針對的約定、每個平台連結的套件（這裡就是這個套件本身），以及列出它的應用程式中其標頭檔所需的 cpp。',
    'Point `package.json`\'s `crossbind.extension` at it, as `"crossbind": { "extension": "./crossbind.extension.js" }`, so `crossbind add mylib` finds it, and give the package the npm keyword `crossbind-extension`.':
        '把 `package.json` 的 `crossbind.extension` 指向它，例如 `"crossbind": { "extension": "./crossbind.extension.js" }`，讓 `crossbind add mylib` 能找到它，並為套件加上 npm 關鍵字 `crossbind-extension`。',
    'Build once per platform': '每個平台建置一次',
    'Without `-e`, `crossbind build` makes only the libraries, which is what a package publishes: static archives, and shared libraries on Android. Run it for each platform you support; iOS and macOS build on a Mac, the rest in the toolchain images:':
        '不加 `-e` 時，`crossbind build` 只產生函式庫，這正是套件要發布的內容：靜態封存檔，在 Android 上則是共用函式庫。請為你支援的每個平台執行它；iOS 和 macOS 在 Mac 上建置，其他平台則在工具鏈映像檔中建置：',
    'Each target gets a folder named `<platform>-<arch>-<runtime>-<buildType>`:':
        '每個目標都會得到一個名為 `<platform>-<arch>-<runtime>-<buildType>` 的資料夾：',
    "`dist/prebuilt/CMakeLists.txt` is how an app's build finds your libraries, and an import path after your package name resolves in the target's `include/`. An iOS build also writes `<libName>.xcframework` at the package root, and a `.podspec` beside it when the package has none.":
        '應用程式的建置透過 `dist/prebuilt/CMakeLists.txt` 找到你的函式庫，套件名稱之後的匯入路徑會在目標的 `include/` 中解析。iOS 建置還會在套件根目錄寫出 `<libName>.xcframework`；如果套件沒有 `.podspec`，也會在它旁邊寫出一個。',
    "Publish `dist/`, the xcframework and the podspec, and keep `.crossbind/` out, as the `.npmignore` of crossbind's libraries does. A `prepublishOnly` script that runs the build keeps `npm publish` from shipping stale libraries.":
        '發布 `dist/`、xcframework 和 podspec，並像 crossbind 函式庫的 `.npmignore` 那樣排除 `.crossbind/`。用一個會執行建置的 `prepublishOnly` 腳本，就能避免 `npm publish` 發布過時的函式庫。',
    'One package, or a family': '單一套件，還是套件系列',
    'One package can carry every platform, as [lib-prebuilt-matrix](https://github.com/crossbind/crossbind/tree/main/examples/lib-prebuilt-matrix) does, but then every app downloads all of them. crossbind splits each of its libraries into a family instead: a meta package, `@crossbind/extension-zlib`, with the shared recipe and config and the `crossbind.extension.js` apps list, whose `library.platforms` names one package per platform (`-wasm`, `-android`, `-ios`, `-darwin`, `-linux`, `-linuxmusl`, `-win32`, `-wasi`), each depending on the meta package and built with its own `crossbind build -p <platform>`.':
        '一個套件可以包含所有平台，[lib-prebuilt-matrix](https://github.com/crossbind/crossbind/tree/main/examples/lib-prebuilt-matrix) 就是這樣做的，但這樣每個應用程式都會下載全部平台。crossbind 則把每個函式庫拆成一個套件家族：中繼套件 `@crossbind/extension-zlib` 包含共用的配方和設定，以及應用程式列出的 `crossbind.extension.js`，其 `library.platforms` 為每個平台指定一個套件（`-wasm`、`-android`、`-ios`、`-darwin`、`-linux`、`-linuxmusl`、`-win32`、`-wasi`），每個套件都依賴中繼套件，並以各自的 `crossbind build -p <platform>` 建置。',
    "`general.alias` makes the variants one library to an app: every variant names the meta package there, so `@crossbind/extension-zlib/zlib.h` resolves to the variant the target links. The config of zlib's wasm variant comes down to:":
        '`general.alias` 讓各變體在應用程式看來是同一個函式庫：每個變體都在這裡寫上中繼套件名稱，因此 `@crossbind/extension-zlib/zlib.h` 會解析到目標所連結的變體。zlib 的 wasm 變體設定歸結為：',
    "zlib writes the shared part once, in the meta package's `mergeConfig.mjs`, and each variant's config calls it; each variant's `crossbind.build.js` is one line, `export { default } from '@crossbind/extension-zlib/build.mjs';`, re-exporting the recipe.":
        "zlib 把共用的部分寫在中繼套件的 `mergeConfig.mjs` 中，只寫一次，每個變體的設定都呼叫它；每個變體的 `crossbind.build.js` 只有一行 `export { default } from '@crossbind/extension-zlib/build.mjs';`，用來重新匯出配方。",
    "The meta package's `crossbind.extension.js` brings cpp with what SWIG needs to read zlib's headers: the public ones an app binds whole, and for a library whose headers are not self-contained the headers each needs first. They reach zlib's own headers alone ([C and C++ headers](/guide/configuration/#cpp)).":
        '中繼套件的 `crossbind.extension.js` 會帶上 cpp，以及 SWIG 讀取 zlib 標頭檔所需的內容：應用程式完整公開的公開標頭檔，以及對於標頭檔不自足的函式庫，每個標頭檔需要先引入的標頭檔。這些只套用於 zlib 自己的標頭檔（[C 和 C++ 標頭檔](/guide/configuration/#cpp)）。',
    'Wrapping an upstream project': '包裝上游專案',
    "To package a library you do not maintain, put a `crossbind.build.js` next to the config. `crossbind build` then downloads the tarball of the `nativeVersion` in `package.json`, checks its SHA-256, applies your patches and builds it with the upstream's own build system for each target. zlib's recipe, shortened:":
        '要把不是由你維護的函式庫做成套件，請在設定檔旁放一個 `crossbind.build.js`。之後 `crossbind build` 會下載 `package.json` 中 `nativeVersion` 對應的 tarball，檢查它的 SHA-256，套用你的修補程式，並為每個目標用上游自己的建置系統建置它。zlib 的配方（節錄）：',
    'Name the upstream tarball and pin it; a different download refuses to build.': '指定上游 tarball 並固定它；下載到的內容不同時會拒絕建置。',
    "`'cmake'` (the default) or `'configure'` for autotools; `configureProgram` and `makePhases` adjust the two steps.":
        "`'cmake'`（預設）或用於 autotools 的 `'configure'`；`configureProgram` 和 `makePhases` 用來調整這兩個步驟。",
    '`-D` flags or configure arguments, per target.': '`-D` 選項或 configure 引數，依目標設定。',
    '`CFLAGS`, `LDFLAGS` and the like for the upstream build, as a list or a function of the target.':
        '上游建置使用的 `CFLAGS`、`LDFLAGS` 等，可以是清單，也可以是以目標為參數的函式。',
    'Upstream fixes the pinned release lacks, as the diffs upstream published; one that no longer applies stops the build.':
        '固定的版本中缺少的上游修正，以上游發布的 diff 形式提供；無法再套用的修補程式會讓建置停止。',
    "Patch the extracted source once, or each target's copy.": '修補解壓縮後的原始碼一次，或修補每個目標的副本。',
    "Add a file to the source before the build, or ship one in each target's folder.":
        '在建置之前把檔案加入原始碼，或在每個目標的資料夾中附上一個檔案。',
    'Commands to run first, such as `autoreconf -fi`.': '要先執行的指令，例如 `autoreconf -fi`。',
    'Link libraries the dependencies do not bring.': '連結依賴套件沒有帶來的函式庫。',
    'Third-party code the upstream compiles in, per platform, so its license is listed and shipped.':
        '上游編譯進去的第三方程式碼（依平台），讓它的授權條款被列出並一併附上。',
    "The build already puts your native dependencies' include and library folders on `CFLAGS` and `LDFLAGS`; `depPaths.<libName>.header` and `.lib` name them per target for flags like GDAL's `-DZLIB_INCLUDE_DIR`. When a recipe builds a static library on Android, say so in the config with `targetSpecs: [{ platform: 'android', specs: { libType: 'static' } }]`, as zlib does, so apps link the archive instead of looking for a `.so`. Every argument: [crossbind-build.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-build.md).":
        "建置已經把原生依賴套件的 include 和函式庫資料夾加入 `CFLAGS` 和 `LDFLAGS`；`depPaths.<libName>.header` 和 `.lib` 會依目標給出這些路徑，供 GDAL 的 `-DZLIB_INCLUDE_DIR` 這類選項使用。如果配方在 Android 上建置的是靜態函式庫，請像 zlib 那樣在設定中用 `targetSpecs: [{ platform: 'android', specs: { libType: 'static' } }]` 說明，讓應用程式連結這個封存檔，而不是去找 `.so`。所有引數：[crossbind-build.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-build.md)。",
    'Native dependencies': '原生依賴套件',
    'A package that links another names it once, in the `dependencies` of its `package.json`, with the variant that matches its own (a `-wasm` package depends on `-wasm` packages). That installs it with your package, builds it before yours in a workspace, and is what crossbind links and puts on the include path: a dependency with a `crossbind.config.js` is a library it links. Its config names none.':
        '連結另一個套件的套件會在自己 `package.json` 的 `dependencies` 中列出它一次，並使用與自己相符的變體（`-wasm` 套件依賴 `-wasm` 套件）。這樣它會與你的套件一起安裝，在 workspace 中先於你的套件建置，crossbind 連結並加入 include 路徑的也正是它：帶有 `crossbind.config.js` 的相依套件就是 crossbind 要連結的函式庫。它的設定不列出任何函式庫。',
    'Rust crates': 'Rust crate',
    "A Rust crate ships as one package for every platform. List `rust({ crate: '.' })` in its config's `extensions`, with the folder holding `Cargo.toml`, and `rust()` in its `crossbind.extension.js`'s `extensions`, so the apps that link it bind Rust. The crate stays plain Rust: crossbind generates the bindings from the public items of its `src/lib.rs`.":
        "Rust crate 以一個套件發布到所有平台。在其設定的 `extensions` 中列出帶有 `Cargo.toml` 所在資料夾的 `rust({ crate: '.' })`，並在其 `crossbind.extension.js` 的 `extensions` 中列出 `rust()`，讓連結它的應用程式綁定 Rust。crate 仍是一般的 Rust：crossbind 會根據其 `src/lib.rs` 的公開項目產生綁定。",
    "`crossbind build -p <platform>` builds the crate for each target and puts the static library in `dist/prebuilt/<target>/lib/`, like any prebuilt; `-p wasi` stops, as Rust has no WASI target yet. `crossbind add @crossbind/extension-rust` installs Rust's extension. `vectors` declares standalone `Vec<T>` classes of `i32`, `f64` or `bool`.":
        '`crossbind build -p <platform>` 會為每個目標建置 crate，並像任何預編譯函式庫一樣把靜態函式庫放到 `dist/prebuilt/<target>/lib/` 中；`-p wasi` 會停止，因為 Rust 還沒有 WASI 目標。`crossbind add @crossbind/extension-rust` 會安裝 Rust 擴充功能。`vectors` 宣告 `i32`、`f64` 或 `bool` 的獨立 `Vec<T>` 類別。',
    "Apps import the package by name, as in `import { initNative, RustyCounter } from '@crossbind/embind-rust-demo'`, with types mapped as on the [Rust](/guide/rust/#mapping) page. An app that finds no prebuilt for its target, or one built against another embind-rs, builds it first, with the toolchain any Rust build needs ([Rust](/guide/rust/#setup)).":
        "應用程式會依名稱匯入這個套件，例如 `import { initNative, RustyCounter } from '@crossbind/embind-rust-demo'`，型別對應方式和 [Rust](/guide/rust/#mapping) 頁面相同。如果應用程式找不到適合其目標的預編譯版本，或找到的版本是針對另一個 embind-rs 建置的，它會先用任何 Rust 建置都需要的工具鏈建置這個套件（[Rust](/guide/rust/#setup)）。",
    Licenses: '授權條款',
    "An app that ships your package takes on its license and those of everything linked in, so make that checkable, as crossbind's libraries do:":
        '發布你的套件的應用程式，必須遵守它的授權條款，以及所有連結進來的內容的授權條款，所以請像 crossbind 的函式庫那樣，讓這些都可以查核：',
    'Pin the upstream source with `sha256` in the recipe. A mismatch refuses the build; without a pin the download is not checked.':
        '在配方中用 `sha256` 固定上游原始碼。不相符時會拒絕建置；沒有固定時，下載的內容不會受到檢查。',
    "Ship the upstream license text as `LICENSE` in every package that carries binaries, and set the npm `license` field to the wrapped library's license as an SPDX expression.":
        '在每個帶有二進位檔的套件中，以 `LICENSE` 附上上游的授權條款全文，並把 npm 的 `license` 欄位設為被包裝函式庫的授權條款（使用 SPDX 運算式）。',
    "In a family, record the upstream license once, in the meta package's `package.json` under `crossbind.upstream.license`: `declared`, `selected` for your pick of an `OR` expression, `files` and `copyright`. `crossbind licenses` reads it there; a package outside a family it lists from its `license` field and `LICENSE` file.":
        '在套件系列中，只要在中繼套件 `package.json` 的 `crossbind.upstream.license` 下記錄一次上游授權條款：`declared`、`selected`（你在 `OR` 運算式中選擇的那一項）、`files` 和 `copyright`。`crossbind licenses` 會從那裡讀取；不屬於套件系列的套件，則會根據它的 `license` 欄位和 `LICENSE` 檔案列出。',
    'Declare third-party code the upstream compiles in under `bundled` in the recipe. The build copies its license texts to `dist/licenses/<name>/`, and `crossbind licenses --platform <platform>` lists it.':
        '在配方的 `bundled` 下宣告上游編譯進去的第三方程式碼。建置會把它們的授權條款全文複製到 `dist/licenses/<name>/`，`crossbind licenses --platform <platform>` 則會列出它們。',
    'Run `crossbind licenses --check` in each platform package before you publish. Apps then write notices and an SBOM for everything they link with `--notices` and `--sbom` ([CLI](/guide/cli/#licenses)).':
        '發布之前，請在每個平台套件中執行 `crossbind licenses --check`。之後，應用程式可以用 `--notices` 和 `--sbom`，為它們連結的所有內容寫出授權聲明和 SBOM（[CLI](/guide/cli/#licenses)）。',
};
