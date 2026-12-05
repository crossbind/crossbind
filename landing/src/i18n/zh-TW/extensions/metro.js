// The metro extension's page, its README (extensions/metro/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    metro: 'metro',
    "`crossbind(config)` around Metro's config, for React Native and Expo apps and Expo's web.":
        '包住 Metro 設定的 `crossbind(config)`，用於 React Native 和 Expo 應用程式，以及 Expo 的 Web。',
    npm: 'npm',
    Source: '來源',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind 已把它列為依賴套件：不需要安裝，也不需要列出。',
    Use: '用法',
    '`crossbind(config)` gives Metro a Promise of the config, which Metro and Expo wait for, so it wraps the others: a wrapper that adds to the config, as one for styles does, goes inside it.':
        '`crossbind(config)` 會給 Metro 一個解析為設定的 Promise，Metro 和 Expo 都會等待它，所以它要包在其他包裝函式外面：會在設定中加入內容的包裝函式（例如處理樣式的那種），要放在它裡面。',
    "Expo's web": 'Expo 的 Web',
    "`expo start --web` and `expo export --platform web` run as they are. In an app with `react-native-web`, the config stages the web build's dependencies before Metro starts, the dev server serves the glue the page asks for, and an export puts `crossbind.js` and `crossbind.wasm` beside the page.":
        '`expo start --web` 和 `expo export --platform web` 可以照常執行。在使用 `react-native-web` 的應用程式中，設定會在 Metro 啟動前準備好 Web 建置的依賴套件，開發伺服器會提供頁面要求的膠水程式碼，匯出則會把 `crossbind.js` 和 `crossbind.wasm` 放在頁面旁邊。',
    Replace: '取代',
    'An extension named `metro` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '名為 `metro`、列在 `crossbind.config.js` 中且帶有自己整合的擴充功能，會取代它。',
};
