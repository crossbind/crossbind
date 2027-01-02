// The guide's "Prebuilt libraries" page (src/guide/pages/prebuilt-libraries.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Prebuilt libraries': '預編譯函式庫',
    'Use a prebuilt C or C++ library from npm: add it, import its headers.': '使用 npm 上預編譯的 C 或 C++ 函式庫：加入它，匯入它的標頭檔。',
    "18 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. `crossbind add` installs one with its package for each platform you build and lists it in `crossbind.config.js`; then import the library's own headers.":
        '18 個原生函式庫以預編譯 npm 套件的形式發布：GDAL、OpenSSL、SQLite、GEOS、PROJ、libTIFF 等。`crossbind add` 會連同你建置的每個平台對應的套件一起安裝函式庫，並把它列在 `crossbind.config.js` 中；然後匯入該函式庫自己的標頭檔。',
    'Add, import': '加入，匯入',
    '`crossbind add` installs the library with its packages for the platforms the project builds, the web, Android and iOS unless `-p` names others, and lists it in `extensions`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        '`crossbind add` 會連同專案所建置平台（除非 `-p` 指定了其他平台，否則為 Web、Android 和 iOS）的套件一起安裝函式庫，並把它列在 `extensions` 中。你的建置只會編譯所匯入標頭檔的綁定，並連結預編譯的函式庫。',
    "The path after `@crossbind/extension-gdal/` is relative to the library's include folder: `@crossbind/extension-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/cpp/#imports).":
        '`@crossbind/extension-gdal/` 之後的路徑是相對於該函式庫的 include 資料夾：`@crossbind/extension-gdal/gdal.h` 就是 GDAL 自己的 `gdal.h`。只有你匯入的內容才會被綁定；請參閱[函式庫的標頭檔會綁定什麼](/guide/cpp/#imports)。',
    'Meta package and platform variants': '中繼套件與平台變體',
    'Each library is a family. The meta package, `@crossbind/extension-gdal`, holds the recipe and the license metadata, gives the name you import headers by and is what your config lists; every platform package depends on it. Each build links the platform package of its target: `-p` installs those of other platforms, and a build for a platform whose package is missing stops, naming it.':
        '每個函式庫都是一個套件家族。中繼套件 `@crossbind/extension-gdal` 包含配方和授權中繼資料，提供你匯入標頭檔時使用的名稱，也是你的設定列出的那個套件；每個平台套件都依賴它。每次建置都會連結符合目標的平台套件：`-p` 會安裝其他平台的套件，而為缺少套件的平台建置時會停止並指出套件名稱。',
    'The recipe, the license metadata, the header name and what your config lists. Installed with every variant.':
        '配方、授權中繼資料、標頭檔名稱，以及你的設定列出的內容。隨每個變體一起安裝。',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'wasm32 函式庫（`st` 和 `mt`），用於瀏覽器、Node.js 和邊緣環境。',
    'arm64-v8a and x86_64 libraries, and armeabi-v7a ones for TVs, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        'arm64-v8a 和 x86_64 函式庫，以及適用於電視的 armeabi-v7a 函式庫，用於[應用程式](/guide/apps/)和 [React Native](/guide/react-native/)。',
    'Device and simulator libraries, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        '實機和模擬器函式庫，用於[應用程式](/guide/apps/)和 [React Native](/guide/react-native/)。',
    'arm64 and x64 libraries, for [Apps](/guide/apps/) (all but `-linuxmusl`), [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        'arm64 和 x64 函式庫，用於[應用程式](/guide/apps/)（`-linuxmusl` 除外）、[Node.js 附加元件](/guide/node/#addon)、[Electron](/guide/electron/) 和[原生執行檔](/guide/executables/#native)。',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        '`wasm32-wasip3` 函式庫，用於 [WASI](/guide/executables/#wasi) 指令和元件。',
    'Prebuilt Node-API addons: Node.js with nothing to build.': '預編譯的 Node-API 附加元件：在 Node.js 中不需要任何建置。',
    'The upstream command-line tools, as npm commands that run on wasmtime.': '上游的命令列工具，以在 wasmtime 上執行的 npm 指令形式提供。',
    Licenses: '授權條款',
    "A library's npm `license` field is its upstream license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/reference/cli/licenses/)).":
        '函式庫在 npm 上的 `license` 欄位就是其上游的授權條款，每個平台套件都以 `LICENSE` 檔案附上授權條款全文（GDAL 的套件還在 `dist/licenses/` 中附上它所編譯進來之函式庫的授權條款）。套件中不含聲明檔案或 SBOM：請用 `crossbind licenses --notices --sbom` 為你的建置所連結的內容產生它們，這個指令也會標出 copyleft 授權條款，例如 GEOS 和 libiconv 的 LGPL（[CLI](/reference/cli/licenses/)）。',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing-a-library/).':
        '你自己的函式庫也可以用同樣的方式發布：請參閱[發布套件](/guide/publishing-a-library/)。',
    'The catalog': '目錄',
    "[The catalog](/extensions/#libraries) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[目錄](/extensions/#libraries)列出了每個函式庫及其上游版本和授權條款。每個函式庫的頁面都有適用於各平台的安裝指令；如果有的話，還有在瀏覽器中執行的即時應用程式、完整範例和命令列工具。',
    'Nothing to build': '不需要建置',
    'Two kinds of package need no crossbind build. Every library but Apache Arrow has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} libraries, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        '有兩類套件不需要 crossbind 建置。除了 Apache Arrow，每個函式庫都有一個適用於 Node.js 的 `-standalone-napi` 套件：npm 會為你的電腦安裝預編譯的附加元件，這個套件會匯出公開標頭檔中的所有函式、類別和常數（[Node.js](/guide/node/#addon)）。其中 {count} 個函式庫另有 `-standalone-wasi` 套件，把上游命令列工具發布成在 wasmtime 上執行的 npm 指令（`gdalinfo-wasi`、`ogr2ogr-wasi`、`sqlite3-wasi`）（[執行檔](/guide/executables/#tools)）。兩者都附有 SBOM，以及涵蓋所有連結內容的 `license` 欄位。',
    'Rebuilding from source': '從原始碼重新建置',
    "A library's features turn on what its prebuilt leaves out, or off what it has: `gdal({ features: { jpeg2000: true, curl: false } })`. A library asked for features other than its prebuilt's, or named in `overrides` to change its version, a flag or a patch, is rebuilt from source into `.crossbind/deps/` for each platform you build, and linked instead.":
        '函式庫的 feature 可以開啟預編譯版本省略的功能，或關閉其中已有的功能：`gdal({ features: { jpeg2000: true, curl: false } })`。被要求使用與預編譯版本不同 feature 的函式庫，或在 `overrides` 中列出以變更其版本、選項或修補程式的函式庫，會為你建置的每個平台從原始碼重新建置到 `.crossbind/deps/` 中，並改為連結它。',
    "A feature can bring a library of its own, whose platform packages your project installs: GDAL's `parquet` takes `@crossbind/extension-arrow-wasm` on the web. A build that misses one stops and names it.":
        'feature 可能會帶入自己的函式庫，其平台套件由你的專案安裝：GDAL 的 `parquet` 在 Web 上需要 `@crossbind/extension-arrow-wasm`。缺少其中某個套件時，建置會停止並指出它的名稱。',
    '`without` leaves a library out wherever the graph links it. `overrides` and `without` are read in the project being built alone, and stop the publish of a library that has them. `crossbind build --rebuild-deps <names>` rebuilds once without an override. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`without` 會在相依圖連結某個函式庫的所有位置移除它。`overrides` 和 `without` 只會在正在建置的專案中讀取，並會停止含有它們的函式庫的發布。`crossbind build --rebuild-deps <names>` 會在沒有覆寫的情況下重新建置一次。iOS 在 `pod install` 時讀取覆寫，因此變更後請重新執行它。',
};
