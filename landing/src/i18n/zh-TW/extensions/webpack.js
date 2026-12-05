// The webpack extension's page, its README (extensions/webpack/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    webpack: 'webpack',
    "`crossbind()` in webpack's plugin list, and Rspack's, with the loader and the dev server's part it needs.":
        'webpack 和 Rspack 外掛清單中的 `crossbind()`，連同它需要的載入器和開發伺服器部分。',
    npm: 'npm',
    Source: '來源',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind 已把它列為依賴套件：不需要安裝，也不需要列出。',
    Use: '用法',
    "The plugin adds the rule for headers and `.rs` files, and gives the dev server the headers that isolate the page and the middleware that links and serves the glue the boot code asks for, under the public path. A production build puts `crossbind.js` and `crossbind.wasm` beside webpack's output, or where `crossbind.config.js` names.":
        '這個外掛會加入標頭檔和 `.rs` 檔案的規則，並為開發伺服器加入啟用跨來源隔離的標頭，以及在公開路徑下負責連結並提供啟動程式碼所需膠水程式碼的中介軟體。正式環境建置會把 `crossbind.js` 和 `crossbind.wasm` 放在 webpack 的建置產物旁，或放在 `crossbind.config.js` 指定的位置。',
    Replace: '取代',
    'An extension named `webpack` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '名為 `webpack`、列在 `crossbind.config.js` 中且帶有自己整合的擴充功能，會取代它。',
};
