// The esbuild extension's page, its README (extensions/esbuild/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    esbuild: 'esbuild',
    "`crossbind()` in esbuild's plugin list, and Bun's.": 'esbuild 和 Bun 外掛清單中的 `crossbind()`。',
    npm: 'npm',
    Source: '來源',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind 已把它列為依賴套件：不需要安裝，也不需要列出。',
    Use: '用法',
    "The plugin turns header and `.rs` imports into modules and a `cargo:` import or a dependency's header into its file. After each build it puts `crossbind.js` and `crossbind.wasm` beside the build's output, or where `crossbind.config.js` names, and the page loads them from `publicPath`, or from the root. esbuild's own server sends no headers, so a multithreaded page needs a server that isolates it.":
        '這個外掛會把標頭檔和 `.rs` 的匯入轉換成模組，並把 `cargo:` 匯入或依賴套件的標頭檔轉換成對應的檔案。每次建置後，它會把 `crossbind.js` 和 `crossbind.wasm` 放在建置產物旁，或放在 `crossbind.config.js` 指定的位置，頁面則從 `publicPath` 或根目錄載入它們。esbuild 自己的伺服器不會傳送任何標頭，所以多執行緒的頁面需要一個為它啟用跨來源隔離的伺服器。',
    Replace: '取代',
    'An extension named `esbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '名為 `esbuild`、列在 `crossbind.config.js` 中且帶有自己整合的擴充功能，會取代它。',
};
