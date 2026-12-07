// The cpp extension's page, its README (extensions/cpp/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    cpp: 'cpp',
    'C and C++ headers, as crossbind binds them through SWIG, with the settings a library gives its own.':
        'crossbind 透過 SWIG 公開給 JavaScript 的 C 和 C++ 標頭檔，以及函式庫為自己的標頭檔給出的設定。',
    npm: 'npm',
    Source: '來源',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes where the project's headers are and what it binds:":
        '這會用專案的套件管理工具安裝它，並在 `crossbind.config.js` 中列出它，它在那裡接收專案標頭檔的位置以及專案要公開的內容：',
    "A library that ships headers brings it from its own `crossbind.extension.js`, with what SWIG needs to read them, which reaches that library's headers alone: a project that imports only its libraries' headers installs nothing.":
        '附帶標頭檔的函式庫會從自己的 `crossbind.extension.js` 帶上它，以及 SWIG 讀取這些標頭檔所需的內容，這些只套用於該函式庫的標頭檔：只匯入其函式庫標頭檔的專案什麼都不必安裝。',
    Use: '用法',
    "The project's own headers bind every function and class, a library's header what the app imports of it, and a SWIG module (`.i`) beside a header what it says. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) lists every setting, and [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) what binds.":
        '專案自己的標頭檔公開每個函式和類別，函式庫的標頭檔公開應用程式從中匯入的內容，標頭檔旁的 SWIG 模組（`.i`）公開它所寫明的內容。[crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) 列出每項設定，[cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) 說明哪些內容會被公開。',
    Platforms: '平台',
    "Every platform crossbind builds. On a Mac, `@crossbind/bridge-tools` runs SWIG and the preprocessor for every bridge but Android's, and the toolchain images run them for the rest. `crossbind doctor` checks that the bridge tools load.":
        'crossbind 建置的所有平台。在 Mac 上，`@crossbind/bridge-tools` 為 Android 以外的每個橋接執行 SWIG 和前置處理器，其餘的由工具鏈映像檔執行。`crossbind doctor` 會檢查橋接工具能否載入。',
};
