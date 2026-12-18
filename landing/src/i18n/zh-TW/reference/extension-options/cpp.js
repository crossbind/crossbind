// The reference's "cpp()" page (src/reference/pages/extension-options/cpp.js) in Chinese (Taiwan), keyed by its English.
export default {
    'cpp()': 'cpp()',
    'Every option of cpp(), the extension that binds C and C++ headers.': '綁定 C 和 C++ 標頭檔的擴充功能 cpp() 的每個選項。',
    '`cpp()` of `@crossbind/extension-cpp` builds C and C++ sources and binds their headers. Its options say where the headers and sources are.':
        '`@crossbind/extension-cpp` 的 `cpp()` 會建置 C 和 C++ 原始碼並綁定其標頭檔。它的選項說明標頭檔和原始碼在哪裡。',
    "`cpp({ … })`, from `@crossbind/extension-cpp`, binds C and C++ headers through SWIG. A project with headers of its own lists it, with where they are and what it binds; a library that ships headers brings it from its descriptor, with what SWIG needs to read them. What a library gives reaches its own headers alone: a project never reads the `extensions` a dependency's own config lists.":
        '來自 `@crossbind/extension-cpp` 的 `cpp({ … })` 透過 SWIG 綁定 C 和 C++ 標頭檔。有自己標頭檔的專案會列出它，並寫明標頭檔在哪裡以及要綁定什麼；附帶標頭檔的函式庫則從其描述元帶入它，並寫明 SWIG 讀取這些標頭檔所需的內容。函式庫給出的設定只作用於它自己的標頭檔：專案永遠不會讀取依賴套件自身設定中列出的 `extensions`。',
    'Every option, with its default:': '每個選項及其預設值：',
    "The project's headers": '專案的標頭檔',
    "The folders of the project's headers, relative to `crossbind.config.js`. A library gives its own, relative to its descriptor's package.":
        '專案標頭檔所在的資料夾，相對於 `crossbind.config.js`。函式庫給出它自己的資料夾，相對於其描述元所在的套件。',
    'The folders of its SWIG modules, the `.i` files of [Custom bindings](/guide/custom-bindings/).':
        '它的 SWIG 模組所在的資料夾，即[自訂綁定](/guide/custom-bindings/)中的 `.i` 檔案。',
    "The path to the project's `CMakeLists.txt`, relative to `crossbind.config.js`. For example, `cpp({ paths: { cmake: 'code/CMakeLists.txt' } })` selects the file in `code`. By default crossbind checks only the root of the project.":
        "專案的 `CMakeLists.txt` 的路徑，相對於 `crossbind.config.js`。例如，`cpp({ paths: { cmake: 'code/CMakeLists.txt' } })` 選擇 `code` 中的檔案。預設情況下，crossbind 只檢查專案的根目錄。",
    '`CMakeLists.txt` if present': '`CMakeLists.txt`（如果存在）',
    'The endings of C and C++ source files.': 'C 和 C++ 原始檔的副檔名。',
    'The endings of header files.': '標頭檔的副檔名。',
    'The endings of SWIG modules.': 'SWIG 模組的副檔名。',
    "Publishes the package's types: one `.d.ts` over every public header, in `<output>/types/index.d.ts`, with `types` and a `typesVersions` map of `*.h` in `package.json`, so an app that imports `<package>/<any>.h` gets full types. A package meant for worker mode adds `dts: 'promise'`.":
        "發布套件的型別：一個涵蓋所有公開標頭檔的 `.d.ts`，位於 `<output>/types/index.d.ts`，並在 `package.json` 中寫入 `types` 和一個 `*.h` 的 `typesVersions` 對應，因此匯入 `<package>/<any>.h` 的應用程式能取得完整的型別。供 worker 模式使用的套件要加上 `dts: 'promise'`。",
    "Headers of dependencies bound into the package's Node.js addons with every function and constant, as `import * as` binds them in an app: a header's path, as `'@crossbind/extension-zlib/zlib.h'`, or a package's name, for the headers its library gives as `publicHeaders`. Their names join the project's own in `<output>/node/napi.mjs`, which exports each once `initNative()` resolves, with its declarations in `napi.d.mts`; the `@crossbind/extension-<name>-standalone-napi` packages export it as their root. Addons in `<package>-<platform>-<arch>` packages listed as `optionalDependencies` are found there.":
        "連同每個函式和常數一起綁定到套件之 Node.js 附加元件中的依賴套件標頭檔，就像 `import * as` 在應用程式中綁定它們那樣：標頭檔的路徑，例如 `'@crossbind/extension-zlib/zlib.h'`，或套件的名稱，表示其函式庫以 `publicHeaders` 給出的標頭檔。它們的名稱會與專案自己的名稱一起放進 `<output>/node/napi.mjs`，該檔案會在 `initNative()` 完成之後匯出每個名稱，其宣告位於 `napi.d.mts`；`@crossbind/extension-<name>-standalone-napi` 套件會把它當作套件的根匯出。列在 `optionalDependencies` 中的 `<package>-<platform>-<arch>` 套件裡的附加元件，會在那裡被找到。",
    'Public headers': '公開標頭檔',
    'A library sets these for its own headers, and a project for its own.': '函式庫為它自己的標頭檔設定這些選項，專案則為它自己的標頭檔設定。',
    "The headers of the library's public API, by include path, as `['zlib.h']`. A project that names the library's package in `bindings.headers` binds these.":
        "函式庫公開 API 的標頭檔，依 include 路徑給出，例如 `['zlib.h']`。在 `bindings.headers` 中指名該函式庫套件的專案會綁定這些標頭檔。",
    "Headers included ahead of a public header of the library when JavaScript imports it, for a library whose headers are not self-contained: spatialite needs `sqlite3.h` first. An array applies to every header; an object lists them by include path, `'*'` for all: `{ '*': ['cpl_port.h'], 'gdal_multidim.h': ['gdal_rat.h'] }`. SWIG still wraps only the imported header. The headers that define the classes it holds in `std::unique_ptr` are found in the package and included after it, and the headers that define the classes and enums the imported names reach are bound into the same module.":
        "當 JavaScript 匯入函式庫的某個公開標頭檔時，要先於它引入的標頭檔，適用於標頭檔無法獨立使用的函式庫：spatialite 需要先引入 `sqlite3.h`。陣列適用於每個標頭檔；物件則依 include 路徑列出，`'*'` 表示全部：`{ '*': ['cpl_port.h'], 'gdal_multidim.h': ['gdal_rat.h'] }`。SWIG 仍然只包裝被匯入的標頭檔。定義它以 `std::unique_ptr` 持有之類別的標頭檔，會在套件中找到並在它之後引入，定義被匯入名稱所觸及之類別和列舉的標頭檔，則會綁定到同一個模組中。",
    "Declarations of the library's public headers that its bindings leave out, for those the library never defines: GDAL declares `VRTAverageFilteredSource` but never implements it, so its bindings could not link. Entries are SWIG `%ignore` names, in the forms of `headerPrelude`: `{ 'vrtdataset.h': ['VRTAverageFilteredSource'] }`.":
        "函式庫公開標頭檔中、其綁定要略過的宣告，適用於函式庫從未定義的那些宣告：GDAL 宣告了 `VRTAverageFilteredSource` 卻從未實作它，因此它的綁定無法連結。各項是 SWIG 的 `%ignore` 名稱，寫法與 `headerPrelude` 相同：`{ 'vrtdataset.h': ['VRTAverageFilteredSource'] }`。",
    "SWIG preprocessor lines put right before a public header of the library, in the forms of `headerPrelude`. GDAL keeps its C SRS API behind `#ifndef SWIG` for its own bindings (`'ogr_srs_api.h': ['#undef SWIG']`), and makes `VSIStatBufL` a typedef or a macro by whether the platform defines `VSI_STAT64_T`: defining it as itself (`'cpl_vsi.h': ['#define VSI_STAT64_T VSI_STAT64_T']`) keeps the name, so each platform's compiler resolves it.":
        "緊接在函式庫某個公開標頭檔之前放入的 SWIG 前置處理器指令行，寫法與 `headerPrelude` 相同。GDAL 為了自己的綁定，把它的 C SRS API 藏在 `#ifndef SWIG` 之後（`'ogr_srs_api.h': ['#undef SWIG']`），並依平台是否定義了 `VSI_STAT64_T`，把 `VSIStatBufL` 定義為 typedef 或巨集：把它定義為它自身（`'cpl_vsi.h': ['#define VSI_STAT64_T VSI_STAT64_T']`）就能保留這個名稱，讓每個平台的編譯器自行解析它。",
    "Files SWIG reads inline in a public header of the library, by the header's include path. SWIG follows no `#include`, so libgeotiff, which fills its key and code enums from `.inc` files included inside the enum bodies, lists `{ 'geokeys.h': ['geokeys.inc', 'geokeys_v1_1.inc'] }`. SWIG reads a copy with each listed `#include` line replaced by that file's text, so its warnings give the copy's line numbers; the compiler still includes the real header. A listed file the header does not include fails the build.":
        "SWIG 在函式庫某個公開標頭檔中內嵌讀取的檔案，依標頭檔的 include 路徑給出。SWIG 不會跟隨任何 `#include`，因此 libgeotiff（它的鍵和代碼列舉，由列舉主體內引入的 `.inc` 檔案填入）會列出 `{ 'geokeys.h': ['geokeys.inc', 'geokeys_v1_1.inc'] }`。SWIG 讀取的是一份副本，其中每個列出的 `#include` 行都被替換成對應檔案的文字，因此它的警告給出的是副本的行號；編譯器仍然會引入真正的標頭檔。標頭檔沒有引入的已列出檔案會讓建置失敗。",
};
