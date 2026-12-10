// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Chinese (Taiwan), keyed by its English.
export default {
    'crossbind.build.js': 'crossbind.build.js',
    "Every export of a package's build hooks file, and when the CLI calls each.": '套件的建置 hook 檔案的所有匯出，以及 CLI 何時呼叫它們。',
    "A package author's file: how to fetch and build the upstream library a package wraps. Apps never write it. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        '供套件作者使用的檔案：說明如何取得並建置套件所包裝的上游函式庫。應用程式從不撰寫它。建置會把它的匯出合併到同一資料夾中 `crossbind.config.js` 的 `config.build`。',
    Shape: '結構',
    Source: '來源',
    'The URL of the upstream tarball, which the CLI downloads and extracts into `state.config.paths.build`. `version` is the `nativeVersion` field of `package.json`.':
        '上游 tarball 的 URL，CLI 會下載它並解壓縮到 `state.config.paths.build`。`version` 是 `package.json` 的 `nativeVersion` 欄位。',
    'Other https URLs that serve the same tarball. When the download from `getURL` fails, or its bytes miss `sha256`, the CLI tries these in order. License and SBOM rows still name `getURL`.':
        '提供同一個 tarball 的其他 https URL。當從 `getURL` 下載失敗，或其位元組與 `sha256` 不符時，CLI 會依序嘗試這些 URL。授權和 SBOM 列中仍然寫的是 `getURL`。',
    'The checksum of the tarball `getURL` returns, checked on download. License and SBOM rows and the provenance block of a `-bin` package take it from here, and a package that publishes binaries needs it.':
        '`getURL` 回傳之 tarball 的檢查碼，下載時會驗證。授權和 SBOM 列，以及 `-bin` 套件的出處資訊區塊都從這裡取得它，發布二進位檔的套件必須提供它。',
    'Build system': '建置系統',
    "`'cmake'` runs CMake's configure and build steps. `'configure'` runs `./configure && make`, for an autotools project, as [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl) does.":
        "`'cmake'` 執行 CMake 的設定和建置步驟。`'configure'` 執行 `./configure && make`，用於 autotools 專案，例如 [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl)。",
    "With `buildType: 'configure'`: the configure script to run. OpenSSL's is `./Configure`, with a capital C.":
        "使用 `buildType: 'configure'` 時：要執行的設定指令碼。OpenSSL 的是 `./Configure`，C 為大寫。",
    "With `buildType: 'configure'`: the make step split into phases, where one `make` is not enough, as OpenSSL needs `make all` and then `make install`.":
        "使用 `buildType: 'configure'` 時：在一次 `make` 不夠用的情況下，把 make 步驟拆分成多個階段，例如 OpenSSL 需要先 `make all` 再 `make install`。",
    'Tools and vendored copies': '工具與內附的副本',
    'In a `-bin` package alone: the map of its tools. From it the build derives the npm command shims, `.npmignore`, `crossbind-bin.json` and the multicall tool, and writes `crossbind.provenance` and the compound license into `package.json`. Its schema is in [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).':
        '僅限 `-bin` 套件：它的工具對應表。建置會據此產生 npm 指令 shim、`.npmignore`、`crossbind-bin.json` 和 multicall 工具，並把 `crossbind.provenance` 和複合授權寫入 `package.json`。其結構描述請見 [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema)。',
    "Third-party code the upstream compiles into the artifact, by platform, as GDAL's built-in codecs. `crossbind licenses` makes notice and SBOM rows of them, with license texts from the source tree, which the build copies to `dist/licenses/<name>/`, so a package installed from npm still has them.":
        '上游依平台編譯進產物的第三方程式碼，例如 GDAL 的內建編解碼器。`crossbind licenses` 會為它們產生授權聲明和 SBOM 列，授權文字來自原始碼樹，建置會把這些文字複製到 `dist/licenses/<name>/`，因此從 npm 安裝的套件中仍然有它們。',
    'Configure step': '設定步驟',
    "Extra CMake `-D` flags, or arguments of `configure`. `target` is the build target, `{ platform, arch, runtime, … }`; `depPaths` the paths of this target's dependencies, `depPaths.<libName>.header` and `.lib`; `ext` `'so'` on Android and `'a'` elsewhere; and `buildPath` the target's build folder. Branch on `target.platform`, as `'wasm'`, `'android'` or `'ios'`, and on `target.runtime`, `'st'` or `'mt'`.":
        "額外的 CMake `-D` 選項，或 `configure` 的引數。`target` 是建置目標 `{ platform, arch, runtime, … }`；`depPaths` 是該目標的依賴路徑，也就是 `depPaths.<libName>.header` 和 `.lib`；`ext` 在 Android 上為 `'so'`，其他平台為 `'a'`；`buildPath` 是該目標的建置資料夾。可以依 `target.platform`（例如 `'wasm'`、`'android'` 或 `'ios'`）以及 `target.runtime`（`'st'` 或 `'mt'`）分支。",
    'Environment variables of the build, as `CFLAGS`, `CXXFLAGS` and `LDFLAGS`, each a `NAME=value` string. Not `targetSpecs[].specs.env` of `crossbind.config.js`, which sets the environment the code runs in.':
        '建置的環境變數，例如 `CFLAGS`、`CXXFLAGS` 和 `LDFLAGS`，每個都是 `NAME=value` 字串。不同於 `crossbind.config.js` 的 `targetSpecs[].specs.env`，後者設定的是程式碼執行時的環境。',
    'Libraries added to the link line beyond those `dependencies` link. Rarely needed: most upstream libraries declare their own.':
        '在 `dependencies` 所連結的函式庫之外，額外加入連結命令列的函式庫。很少需要：大多數上游函式庫會宣告自己的依賴。',
    'Changing the source': '修改原始碼',
    "Changes the extracted source before configure: `regex` is matched against the files `paths` names, globs relative to `state.config.paths.build`, and replaced with `replacement`. GDAL's wasm build gates a CPU intrinsic this way, curl's swaps in Emscripten's Fetch API, and SQLite's Android build fixes its Makefile.":
        '在設定步驟之前修改解壓縮後的原始碼：`regex` 會在 `paths` 指定的檔案（相對於 `state.config.paths.build` 的 glob）中比對，並取代為 `replacement`。GDAL 的 wasm 建置就是這樣封鎖某個 CPU 內建函式的，curl 的則以此換上 Emscripten 的 Fetch API，SQLite 的 Android 建置則以此修正其 Makefile。',
    "`replaceList` as a function, for a regex or a replacement made from the target and its dependencies' paths.":
        '函式形式的 `replaceList`，用於根據目標及其依賴的路徑產生規則運算式或取代內容。',
    'Unified diffs against the released source, with paths relative to its root, applied once with `git apply` before `replaceList`, so git must be on the `PATH`. A patch that does not apply stops the build, and adding, changing or dropping one extracts the source again and rebuilds every target. `advisories` names what a patch fixes, so the dependency bot stops reporting those advisories against the pinned release. A patch goes once a release includes it. zlib, jpegturbo and expat carry upstream security fixes this way.':
        '針對已發布原始碼的統一格式 diff，路徑相對於其根目錄，會在 `replaceList` 之前用 `git apply` 套用一次，因此 `PATH` 中必須有 git。無法套用的修補程式會讓建置停止；加入、變更或移除修補程式會重新解壓縮原始碼並重新建置所有目標。`advisories` 寫明修補程式修正了什麼，這樣依賴機器人就不會再針對所固定的版本回報這些安全公告。一旦某個版本包含了該修補程式，就應移除它。zlib、jpegturbo 和 expat 就是這樣附帶上游安全性修正的。',
    'Files copied into the build folder before configure, each to the paths it lists. GDAL adds an empty `.cpp` this way, which makes the linker include object files it would miss.':
        '在設定步驟之前複製到建置資料夾中的檔案，每個檔案複製到它列出的路徑。GDAL 就是這樣加入一個空的 `.cpp`，讓連結器包含它原本會遺漏的目的檔。',
    'Files shipped beside the built artifacts, each to the paths it lists under the output folder. OpenSSL ships its CA bundle this way.':
        '隨建置產物一起發布的檔案，每個檔案放到輸出資料夾下它列出的路徑。OpenSSL 就是這樣附帶它的 CA 憑證組合。',
    Lifecycle: '生命週期',
    'Changes `state` once, after the configuration loads and before any target builds. Most packages never need it.':
        '在設定載入之後、任何目標建置之前修改一次 `state`。大多數套件都不需要它。',
    "Commands run before CMake's configure step, as an autotools project regenerates its configure script after `replaceList` changes it.":
        '在 CMake 設定步驟之前執行的指令，例如 autotools 專案在 `replaceList` 修改設定指令碼之後重新產生它。',
    'How the CLI uses these hooks': 'CLI 如何使用這些 hook',
    'For each platform package (`-wasm`, `-android`, `-ios` and the rest), the build:':
        '對於每個平台套件（`-wasm`、`-android`、`-ios` 等），建置會：',
    "Reads the package's `nativeVersion` from `package.json`.": '從 `package.json` 讀取套件的 `nativeVersion`。',
    'Calls `getURL(version)` to populate `state.config.paths.build`, then each of `getMirrors(version)` in turn while a download fails or misses the `sha256`.':
        '呼叫 `getURL(version)` 填入 `state.config.paths.build`；下載失敗或與 `sha256` 不符時，依序嘗試 `getMirrors(version)` 中的每一個。',
    "Builds it: with `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; with `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.":
        "建置它：使用 `buildType: 'cmake'` 時，執行 `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`；使用 `buildType: 'configure'` 時，執行 `[configureProgram || './configure'] [getBuildParams flags] && make && make install`。",
    'Collects artifacts (`.a`, `include/`, …) into `state.config.paths.output`.':
        '把產物（`.a`、`include/` 等）收集到 `state.config.paths.output`。',
};
