// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Library recipes': '函式庫配方',
    'Describe how to build a library under library.recipe in the extension descriptor.':
        '在擴充功能描述元的 library.recipe 下描述如何建置函式庫。',
    'Describe how to build a library under `library.recipe` in the extension descriptor. Its paths start at the package root.':
        '在擴充功能描述元的 `library.recipe` 下描述如何建置函式庫。其中的路徑從套件的根開始。',
    'A local CMake library': '本機 CMake 函式庫',
    'Source trees': '原始碼樹',
    'A local directory or a download URL. A function can choose a source for a version or platform.':
        '本機目錄或下載 URL。函式可以為某個版本或平台選擇原始碼。',
    'Required for a download. Pin the source version and verify the digest when updating it.':
        '下載時必填。固定原始碼版本，並在更新它時驗證摘要。',
    'A local copy skips `.git`, `node_modules`, `.crossbind`, a `dist` next to a package.json, build, cache and output folders, the library’s own `outDir` and separate projects inside the package. A nested project has its own package.json and crossbind config. This also applies when the package is a subfolder of the source.':
        '本機複製會略過 `.git`、`node_modules`、`.crossbind`、package.json 旁邊的 `dist`、建置、快取和輸出資料夾、函式庫自己的 `outDir`，以及套件內的獨立專案。巢狀專案有自己的 package.json 和 crossbind 設定。當套件是原始碼的子資料夾時，這同樣適用。',
    'Prepare a copy': '準備副本',
    'Patch files applied to the prepared source.': '套用到所準備原始碼上的修補檔。',
    'Text changes, each with `files`, `find` and a string `replace`.': '文字修改，每項都帶有 `files`、`find` 和一個字串 `replace`。',
    'Map files from the package to paths inside the prepared source.': '把套件中的檔案對應到所準備原始碼中的路徑。',
    'Map files to destinations in the package.': '把檔案對應到套件中的目的地。',
    'Build the archive': '建置封存檔',
    'Arguments for the build system. A function can inspect the platform and the paths in `deps`.':
        '建置系統的參數。函式可以檢查平台和 `deps` 中的路徑。',
    'Environment for the build tools.': '建置工具的環境變數。',
    'Use `cmake`, `configure` or `make` from `crossbind/kit`, or supply your own build function.':
        '使用 `crossbind/kit` 中的 `cmake`、`configure` 或 `make`，或者提供你自己的建置函式。',
    'The kit also provides `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` and `iconPng`.':
        'kit 還提供 `download`、`cacheDir`、`withLock`、`withLockSync`、`findFiles`、`writeIfChanged`、`copySource`、`joinPrograms`、`iconIco` 和 `iconPng`。',
    'For page outputs, import `localPage` from `crossbind/kit`. Set `name` and `files`. Supply a `source` directory or let the project build the page. Use `prepare(directory, context)` to edit the staged copy.':
        '若要輸出頁面，請從 `crossbind/kit` 匯入 `localPage`，並設定 `name` 和 `files`。指定 `source` 目錄，或讓專案建置頁面。使用 `prepare(directory, context)` 編輯為打包準備的副本。',
    '`checkProgram(source, { target, machine, loader })` checks an ELF64 executable from a file path or a `Buffer`. Optional settings include `abi`, `libraries` and `allowStatic`.':
        '`checkProgram(source, { target, machine, loader })` 透過檔案路徑或 `Buffer` 檢查 ELF64 執行檔。`abi`、`libraries` 和 `allowStatic` 都是選用設定。',
    '`checkFiles(page, files)` rejects duplicate paths and symbolic links. `copyPage(page, directory, files)` checks and copies the listed files into a new or empty directory. `await embedWasm(file, bytes)` replaces one `/* crossbind.wasm */` marker with the validated Wasm bytes as a list of decimal numbers.':
        '`checkFiles(page, files)` 會拒絕重複的路徑和符號連結。`copyPage(page, directory, files)` 會檢查列出的檔案，並將它們複製到新目錄或空目錄。`await embedWasm(file, bytes)` 會將唯一的 `/* crossbind.wasm */` 標記替換成已驗證的 Wasm 位元組組成的十進位數字清單。',
    'Use `args` for project-specific configuration flags. Resolve dependency paths from `deps`, including packages supplied by package sources.':
        '專案特有的設定選項放在 `args` 中。依賴套件的路徑從 `deps` 中解析，包括套件來源提供的套件。',
    Reuse: '重複使用',
    'Several targets may share one prepared tree. Changes to source or edits create a new tree. Once no target uses the old tree, the build can discard it.':
        '多個目標可以共用同一棵準備好的原始碼樹。原始碼或編輯內容改變時會建立新的樹。一旦沒有目標使用舊樹，建置就可以捨棄它。',
    'Consumer builds': '在使用函式庫的專案中建置',
    '[Override a recipe](/reference/config/overrides/#dependencies) to try a patch before publishing a new version.':
        '發布新版本之前，可以[覆寫配方](/reference/config/overrides/#dependencies)來試用修補。',
    Source: '來源',
};
