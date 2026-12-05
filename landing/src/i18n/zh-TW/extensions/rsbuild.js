// The rsbuild extension's page, its README (extensions/rsbuild/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    rsbuild: 'rsbuild',
    "`crossbind()` in Rsbuild's plugin list.": 'Rsbuild 外掛清單中的 `crossbind()`。',
    npm: 'npm',
    Source: '來源',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind 已把它列為依賴套件：不需要安裝，也不需要列出。',
    Use: '用法',
    "Rsbuild builds with Rspack, on which crossbind's webpack extension builds the page: it adds the rule for headers and `.rs` files and puts `crossbind.js` and `crossbind.wasm` beside the production build. Rsbuild's dev and preview servers send the headers that isolate the page, and the dev server gets the middleware that links and serves the glue the boot code asks for, and reloads the page after a native source changes.":
        'Rsbuild 使用 Rspack 建置，crossbind 的 webpack 擴充功能就在 Rspack 上建置頁面：它會加入標頭檔和 `.rs` 檔案的規則，並把 `crossbind.js` 和 `crossbind.wasm` 放在正式環境建置的產物旁。Rsbuild 的開發伺服器和預覽伺服器會傳送啟用跨來源隔離的標頭，開發伺服器還會加入中介軟體，負責連結並提供啟動程式碼要求的膠水程式碼，並在原生原始碼變更後重新載入頁面。',
    Replace: '取代',
    'An extension named `rsbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '名為 `rsbuild`、列在 `crossbind.config.js` 中且帶有自己整合的擴充功能，會取代它。',
};
