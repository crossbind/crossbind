// The guide's "Data files" page (src/guide/pages/data-files.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Data files': '資料檔案',
    'Ship the data files a native library needs, and point it at them on every platform.':
        '附上原生函式庫需要的資料檔案，並在每個平台上讓函式庫找到它們。',
    'Many C++ libraries need data files: PROJ its coordinate database, GDAL its format tables, OpenSSL a CA bundle. Declare them once in `targetSpecs`, and they are copied to the right place on every platform, with matching environment variables.':
        '許多 C++ 函式庫都需要資料檔案：PROJ 需要座標資料庫，GDAL 需要格式表，OpenSSL 需要 CA 憑證包。在 `targetSpecs` 中宣告一次，它們就會被複製到每個平台上的正確位置，並設定好相應的環境變數。',
    'The shape': '結構',
    'In a `targetSpecs` entry ([how entries match](/reference/config/crossbind-config/#target-specs)), `specs.data` copies files and `specs.env` sets environment variables in the running module:':
        '在 `targetSpecs` 的項目中（[項目如何比對](/reference/config/crossbind-config/#target-specs)），`specs.data` 負責複製檔案，`specs.env` 負責在執行中的模組裡設定環境變數：',
    'How data paths resolve': '資料路徑如何解析',
    'In `data`, the **key** is where the files are in the build (`share/proj`), and the **value** is where they land on the target platform.':
        '在 `data` 中，**鍵**是檔案在建置中的位置（`share/proj`），**值**是它們在目標平台上的位置。',
    "A value starting with `/` is an absolute path in the module's virtual filesystem, as `/usr/share/proj` in the browser entry.":
        '以 `/` 開頭的值是模組虛擬檔案系統中的絕對路徑，例如瀏覽器項目中的 `/usr/share/proj`。',
    "A value without a leading slash is relative to the platform's data folder, which `_CROSSBIND_DATA_PATH_` expands to.":
        '不以斜線開頭的值是相對於該平台資料目錄的路徑，`_CROSSBIND_DATA_PATH_` 會展開成這個目錄。',
    'So the browser entry differs: in the browser everything lives in the virtual filesystem, while Node.js and mobile apps have a real data folder on disk.':
        '所以瀏覽器項目有所不同：在瀏覽器中，一切都位於虛擬檔案系統中，而 Node.js 和行動應用程式在磁碟上有真正的資料目錄。',
    'Environment variables': '環境變數',
    '`specs.env` values reach the running module, with `_CROSSBIND_DATA_PATH_` replaced by the data folder. A value can also be a function of `(state, target)` that returns a string, for a path known only at build time.':
        '`specs.env` 的值會傳到執行中的模組，其中的 `_CROSSBIND_DATA_PATH_` 會替換成資料目錄。值也可以是一個以 `(state, target)` 為參數並回傳字串的函式，用於只有在建置時才知道的路徑。',
    '`initNative()` takes `env` as well, for values not known at build time ([Runtime API](/reference/js/init-native/#logging)).':
        '`initNative()` 也接受 `env`，用於建置時還不知道的值（[Runtime API](/reference/js/init-native/#logging)）。',
    'Assets that come with a package': '隨套件附帶的資源',
    "A prebuilt package declares its own data, so installing `@crossbind/extension-proj` brings the coordinate database and its `PROJ_LIB` setting along. Write `targetSpecs` only for data of your own, or to change where a dependency's data goes.":
        '預編譯套件會宣告自己的資料，所以安裝 `@crossbind/extension-proj` 就會一併帶來座標資料庫及其 `PROJ_LIB` 設定。只有在使用你自己的資料，或要改變某個依賴套件的資料存放位置時，才需要撰寫 `targetSpecs`。',
    WASI: 'WASI',
    'A WASI command of your own gets a `data/` folder beside it: pass `--dir` and `--env` to `wasmtime run` yourself ([Executables](/guide/executables/#wasi)). The prebuilt command-line tools set both up for you.':
        '你自己的 WASI 指令旁會有一個 `data/` 資料夾：請自行把 `--dir` 和 `--env` 傳給 `wasmtime run`（[執行檔](/guide/executables/#wasi)）。預編譯的命令列工具會幫你設定好這兩項。',
    'What else targetSpecs carries': 'targetSpecs 還包含什麼',
    'The same entries hold the build settings of each target:': '同樣的項目也保存著每個目標的建置設定：',
    Key: '鍵',
    Effect: '作用',
    'extra compiler flags for the sources crossbind compiles itself': '用於 crossbind 自行編譯之原始碼的額外編譯器選項',
    'extra flags for the emscripten link (wasm only)': '用於 emscripten 連結的額外選項（僅限 wasm）',
    'extra flags for the wasi command link': '用於 WASI 指令連結的額外選項',
    'environment variables for the build and the running module': '用於建置和執行中模組的環境變數',
    'data files to ship, as described above': '要附上的資料檔案，如上所述',
    'drop a specific `.a` from the link line': '從連結命令列中移除特定的 `.a`',
    'More in [Configuration](/reference/config/crossbind-config/#target-specs).':
        '詳情請見[設定](/reference/config/crossbind-config/#target-specs)。',
};
