// The vite extension's page, its README (extensions/vite/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    vite: 'vite',
    "`crossbind()` in Vite's plugin list: a web build's page, an app's page and a preview's.":
        'Vite 外掛清單中的 `crossbind()`：用於 Web 建置的頁面、應用程式的頁面和預覽的頁面。',
    npm: 'npm',
    Source: '來源',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind 已把它列為依賴套件：不需要安裝，也不需要列出。',
    Use: '用法',
    "A page imports a header as a module, as `import { initNative, Native } from './native/native.h'` does. `vite` serves the glue the page's boot code asks for, linked again after the native code changes, and `vite build` puts `crossbind.js` and `crossbind.wasm` beside the page.":
        "頁面會把標頭檔當成模組匯入，例如 `import { initNative, Native } from './native/native.h'`。`vite` 會提供頁面啟動程式碼要求的膠水程式碼，並在原生程式碼變更後重新連結；`vite build` 則會把 `crossbind.js` 和 `crossbind.wasm` 放在頁面旁邊。",
    Builds: '建置',
    'A web build: wasm for a browser, multithreaded where `crossbind.config.js` asks for it, which the dev server and `vite preview` serve with the headers that isolate the page.':
        'Web 建置：給瀏覽器的 wasm，在 `crossbind.config.js` 要求時為多執行緒，開發伺服器和 `vite preview` 會連同啟用跨來源隔離的標頭一起提供它。',
    "An app's build, as `crossbind app build` and `crossbind app dev` run Vite: the app's host, and the session that opens the app and opens it again after a native change.":
        '應用程式建置，也就是 `crossbind app build` 和 `crossbind app dev` 執行 Vite 的方式：應用程式的宿主，以及開啟應用程式、並在原生程式碼變更後重新開啟它的工作階段。',
    'A preview, which `crossbind app preview` runs.': '預覽，由 `crossbind app preview` 執行。',
    Replace: '取代',
    'An extension named `vite` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '名為 `vite`、列在 `crossbind.config.js` 中且帶有自己整合的擴充功能，會取代它。',
};
