// The reference's "Libraries and package sources" page (src/reference/pages/extension-api/libraries.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Libraries and package sources': '函式庫與套件來源',
    'A library extension describes the native archive, the files consumed with it and how to build it.':
        '函式庫擴充功能描述原生封存檔、與它一起使用的檔案以及它的建置方法。',
    'A library extension describes the native archive, the files consumed with it and how to build it. A project lists the library once in `extensions`.':
        '函式庫擴充功能描述原生封存檔、與它一起使用的檔案以及它的建置方法。專案在 `extensions` 中列出該函式庫一次。',
    'Map platform names to the packages that supply their archives. A single package can serve all of its own platforms.':
        '把平台名稱對應到提供其封存檔的套件。一個套件可以負責它自己的所有平台。',
    'Use `false` to compile from source in the consuming project.': '使用 `false`，在使用該函式庫的專案中從原始碼編譯。',
    'A source directory or list of directories. Mutually exclusive with `recipe`.': '一個原始碼目錄或目錄清單。與 `recipe` 互斥。',
    '[Prepare and build a source tree](/reference/config/crossbind-build/).':
        '[準備並建置原始碼樹](/reference/config/crossbind-build/)。',
    'The library’s output folder, relative to its package.': '函式庫的輸出資料夾，相對於它的套件。',
    'Library name or names in link order. A function can choose them per target.': '依連結順序排列的一個或多個函式庫名稱。函式可以依目標選擇它們。',
    'Choose `static` or `shared` where supported.': '在支援時選擇 `static` 或 `shared`。',
    'Require a threading mode, for example `mt`.': '要求某種執行緒模式，例如 `mt`。',
    'Compiler arguments required by consumers.': '使用該函式庫的專案所需的編譯器參數。',
    'Linker arguments required by consumers.': '使用該函式庫的專案所需的連結器參數。',
    'Default environment for consumers.': '使用該函式庫的專案的預設環境變數。',
    'Data files from the library’s built files.': '來自函式庫建置產物的資料檔案。',
    'The library’s own environment names or prefixes. A library cannot request every variable with `*`.':
        '函式庫自己的環境變數名稱或前綴。函式庫不能用 `*` 要求全部變數。',
    'Commands the recipe can build from the library’s source.': '配方可以從函式庫的原始碼建置的指令。',
    'License information for code bundled with the library.': '隨函式庫附帶之程式碼的授權資訊。',
    'Dependency graph': '依賴關係圖',
    'List other libraries in `extensions` and declare their packages in package.json. Use `features` for optional components. The recipe’s `deps` includes the dependencies it uses. A project can [override fields](/reference/config/overrides/) without editing an installed library.':
        '在 `extensions` 中列出其他函式庫，並在 package.json 中宣告它們的套件。選用元件使用 `features`。配方的 `deps` 包含它使用的依賴套件。專案可以在不編輯已安裝函式庫的情況下[覆寫欄位](/reference/config/overrides/)。',
    "A Rust library declares `rust({ crate: '.' })` in its descriptor’s `extensions`. A consumer then sees the crate’s bindings while retaining its own language and build options.":
        "Rust 函式庫在其描述元的 `extensions` 中宣告 `rust({ crate: '.' })`。這樣，使用該函式庫的專案就能看到 crate 的綁定，同時保留自己的語言和建置選項。",
    'Package sources': '套件來源',
    'Choose one source for each library in a link. The rule includes indirect dependencies. For example, `gdal()` brings the expat port. Conan’s `libkml` also brings expat, even when you omit `expat` from `conan({ … })`. zlib is the exception: Conan’s packages [use the port](/reference/extension-options/conan/#options).':
        '在一次連結中，每個函式庫只選擇一個來源。這條規則也包括間接依賴套件。例如，`gdal()` 會帶入 expat 的移植版。Conan 的 `libkml` 也會帶入 expat，即使你在 `conan({ … })` 中省略了 `expat`。zlib 是例外：Conan 的套件會[使用移植版](/reference/extension-options/conan/#options)。',
    'Crossbind checks declared names first. After resolving packages, it checks the package and library names for each target before compiling your code. For example, `tiff()` and Conan’s `libtiff` both provide `tiff`. The error names both sources. Keep the port or get the libraries that need to share a dependency from the same package manager. Changing their order cannot select a version.':
        'crossbind 首先檢查宣告的名稱。解析套件之後，它會在編譯你的程式碼之前，為每個目標檢查套件名稱和函式庫名稱。例如，`tiff()` 和 Conan 的 `libtiff` 都提供 `tiff`。錯誤訊息會指出這兩個來源。請保留移植版，或者從同一個套件管理工具取得需要共用某個依賴套件的那些函式庫。改變它們的順序無法選擇版本。',
    'A package source resolves named packages from another package manager. For example, [Conan](/reference/extension-options/conan/) supplies C and C++ libraries. List the source in `extensions` where it is needed. Its package names also appear in the recipe’s `deps`.':
        '套件來源從另一個套件管理工具解析指定的套件。例如，[Conan](/reference/extension-options/conan/) 提供 C 和 C++ 函式庫。在需要它的地方的 `extensions` 中列出該來源。它的套件名稱也會出現在配方的 `deps` 中。',
};
