// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Chinese (Taiwan), keyed by its English.
export default {
    Configuration: '設定',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        '在專案根目錄的 crossbind.config.js 或 crossbind.config.mjs 中設定建置預設值。',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        '在專案根目錄的 `crossbind.config.js` 或 `crossbind.config.mjs` 中設定建置預設值。該檔案匯出一個物件。執行階段選項屬於 [initNative](/reference/js/init-native/)。',
    'A browser project': '瀏覽器專案',
    'Project and extensions': '專案和擴充功能',
    'Base name for files. Defaults to the package name without its scope.': '檔案的基本名稱，預設為去掉範圍的套件名稱。',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        '擴充功能描述元的陣列，或以 `{ platform }` 為參數並傳回這樣一個陣列的函式。匯入套件，並用它的選項呼叫它的預設匯出。',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "要移除的擴充功能名稱，例如 `['deb', 'zip']`。必要的套件可能會使這個選擇無效。",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        '依擴充功能名稱修改[函式庫設定](/reference/config/overrides/)。',
    Directories: '目錄',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        '包含原生原始碼的一個資料夾或資料夾清單。路徑相對於專案。',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        '存放最終檔案的資料夾，預設為 `dist`。如果應用程式的 Web 工具寫入 `dist`，請使用 `release`。兩個目錄必須分開，透過符號連結也不能重疊。',
    'C++ sources': 'C++ 原始碼',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "把任何額外的目錄交給 [C++ 擴充功能](/reference/extension-options/cpp/)，例如 `cpp({ headerDir: ['include'] })`。",
    Targets: '目標',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        '一個名稱或清單。內建選項包括 `browser`、`edge`、`node`、`node-addon`、`executable`、`wasi-cli` 和 `wasi-http`。擴充功能可以加入 `app` 和 `react-native` 等輸出。',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        '平台清單。用 `host` 表示這台機器，或選擇 `macos`、`windows`、`linux`、`linuxmusl`、`ios`、`android`、`wasm` 或 `wasi`。',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        '一個架構、一個陣列，或選擇架構的函式。macOS 應用程式預設合併 arm64 和 x64。',
    'Select `st` or `mt`, or an array, for outputs that support a choice.': '對於可以選擇的輸出，選擇 `st` 或 `mt`，或者一個陣列。',
    'Settings that vary by target': '隨目標變化的設定',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        '以下設定也接受以目標為參數的函式。傳回 `null` 或 `undefined` 會讓該目標的設定保持預設值。直接寫出的設定要給出宣告型別的值。',
    'List of compiler arguments for project sources.': '用於專案原始碼的編譯器參數清單。',
    'List of linker arguments.': '連結器參數清單。',
    'Map environment names to string values.': '把環境變數名稱對應到字串值。',
    'Map data files to their destinations in the build.': '把資料檔案對應到它們在建置中的目的地。',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "要轉送給 WASI 程式的名稱，或以 `*` 結尾的前綴。只有應用程式專案可以用 `['*']` 選擇全部變數。",
    'Apps and stores': '應用程式和商店',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "有多個工具都有設定檔時，依名稱選擇一個工具。自訂建置請給出指令陣列，例如 `['node', 'build.mjs']`。",
    'List of store names to use by default for upload, release and store commands.': '上傳、發布和商店指令預設使用的商店名稱清單。',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        '輸出擴充功能宣告它產生的內容。應用程式的身分和顯示選項在 [app()](/reference/app/window/) 上設定。函式庫的封存檔和配方細節在 [library](/reference/extension-api/libraries/) 上設定。',
    'Type declarations': '型別宣告',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        '用 `sync` 或 `promise` 指定產生的宣告風格。如果 `linkFlags` 中有 `-sJSPI`，它會自動成為 `promise`。',
    'License metadata': '授權中繼資料',
    'Tag identifying the source revision in the license information.': '在授權資訊中識別原始碼修訂版本的標籤。',
    'Runtime settings': '執行階段設定',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        '一次建置可以同時以多個平台為目標。[在命令列中選擇輸出](/reference/cli/build/)可以縮小範圍。worker 和檔案在初始化模組時設定。',
    none: '無',
    App: '應用程式',
    Export: '匯出',
};
