// The reference's "crossbind add" page (src/reference/pages/cli/add.js) in Chinese (Taiwan), keyed by its English.
export default {
    'crossbind add': 'crossbind add',
    add: 'add',
    'Installs an extension and lists it in crossbind.config.js.': '安裝擴充功能並把它列入 crossbind.config.js。',
    "`crossbind add` installs an extension's package and lists it in `crossbind.config.js`.":
        '`crossbind add` 會安裝擴充功能的套件，並把它列入 `crossbind.config.js`。',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        '用專案的套件管理工具安裝一個擴充功能套件（名稱、`name@version` 或路徑），並把它加入 `crossbind.config.js` 的 `extensions` 中。函式庫會連同專案所建置平台（或 `-p` 指定的平台）的套件一起安裝。對同一個套件再次執行不會改變任何內容。在 Windows 上，名稱或路徑不能包含空格、引號或其他 shell 會解析的字元。',
    "The platforms to install a library's packages for, as `-p wasm,macos`.": '要為哪些平台安裝函式庫的套件，例如 `-p wasm,macos`。',
    'the platforms in `crossbind.config.js`. If you omit `platforms`, pass `-p` to `crossbind add`.':
        '`crossbind.config.js` 中的平台。如果省略 `platforms`，請給 `crossbind add` 傳入 `-p`。',
};
