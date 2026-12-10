// The guide's "Metro" page (src/guide/pages/metro.js) in Chinese (Taiwan), keyed by its English.
export default {
    Metro: 'Metro',
    "crossbind() around Metro's config, for React Native and Expo apps and Expo's web build: your own config, other wrappers, workspaces and the web.":
        '用 crossbind() 包裝 Metro 的設定，適用於 React Native 和 Expo 應用程式以及 Expo 的網頁建置：你自己的設定、其他包裝函式、工作區和網頁。',
    "Metro bundles a React Native app's JavaScript, and an Expo app's web build. It has no plugin list, so `crossbind()` wraps its config: as Metro bundles, header, `.i` and `.rs` imports become modules, and the C++ bridge of each header is written.":
        'Metro 負責打包 React Native 應用程式的 JavaScript，以及 Expo 應用程式的網頁建置。它沒有外掛清單，因此由 `crossbind()` 包裝它的設定：在 Metro 打包時，標頭檔、`.i` 和 `.rs` 匯入會變成模組，並為每個標頭檔寫出 C++ 橋接層。',
    'Set up': '設定',
    "An Expo app starts from `expo/metro-config` instead, never from `@react-native/metro-config`. The rest of the app's setup, its packages, `crossbind.config.mjs` and native builds, is in [React Native](/guide/react-native/#setup).":
        'Expo 應用程式則從 `expo/metro-config` 開始，而不是從 `@react-native/metro-config` 開始。應用程式的其餘設定（套件、`crossbind.config.mjs` 和原生建置）請見 [React Native](/guide/react-native/#setup)。',
    'Your own config and other wrappers': '你自己的設定和其他包裝函式',
    '`crossbind(config)` gives Metro a Promise of the config, which Metro and Expo wait for but another wrapper cannot read as a config. So it wraps the rest: a config of your own merges inside it, and a wrapper that adds to the config, as one for styles does, goes inside it too, as `crossbind(withOther(getDefaultConfig(__dirname)))`.':
        '`crossbind(config)` 交給 Metro 的是設定的 Promise，Metro 和 Expo 都會等待它，但其他包裝函式無法把它當作設定來讀取。因此它要包在其他所有內容的外面：你自己的設定在它裡面合併，會在設定中加入內容的包裝函式（例如處理樣式的那種）也放在它裡面，例如 `crossbind(withOther(getDefaultConfig(__dirname)))`。',
    "In a workspace, Metro needs the repository's root in `watchFolders`, or it cannot resolve the workspace packages the app depends on:":
        '在工作區中，Metro 需要在 `watchFolders` 中包含儲存庫的根目錄，否則它無法解析應用程式所依賴的工作區套件：',
    "Set `server.enhanceMiddleware` on the config `crossbind()` wraps, which chains it: one set after `crossbind()` replaces the middleware that serves the wasm, and the web build's requests for it answer 404 though the app runs.":
        '請在 `crossbind()` 所包裝的設定上設定 `server.enhanceMiddleware`，它會把你的中介軟體串接起來：在 `crossbind()` 之後才設定的會取代提供 wasm 的中介軟體，這時雖然應用程式能執行，但網頁建置對 wasm 的請求會回應 404。',
    "Expo's web build": 'Expo 的網頁建置',
    "The web bundle loads the browser build a Vite or webpack build makes: wasm32, single-threaded unless `crossbind.config.js` or one of its dependencies sets `target.runtime: 'mt'`. Expo's own commands build it, in an app with `react-native-web`, which Expo's web needs; crossbind adds no step. A multithreaded build needs the isolation headers, which `expo start --web` sends itself, on every response, and the production host must send too. They reach the whole app, which is why the web build stays single-threaded unless asked: [Threads and workers](/guide/threads/#coop-coep).":
        "網頁 bundle 載入的是 Vite 或 webpack 建置會產生的瀏覽器建置：wasm32，單執行緒，除非 `crossbind.config.js` 或它的某個依賴套件設定了 `target.runtime: 'mt'`。它由 Expo 自己的指令建置，前提是應用程式中有 Expo 網頁版所需的 `react-native-web`；crossbind 不會增加任何步驟。多執行緒建置需要隔離標頭，`expo start --web` 會在每個回應中自行送出這些標頭，正式環境的主機也必須送出。這些標頭作用於整個應用程式，因此除非明確要求，網頁建置都維持單執行緒：[執行緒與 worker](/guide/threads/#coop-coep)。",
    'Before it hands Metro the config, `crossbind(config)` stages the Conan packages and builds the cargo dependencies the web build needs: Metro resolves a `conan:` import against the files it found as it started, so the staging cannot wait for the first page.':
        '在把設定交給 Metro 之前，`crossbind(config)` 會把網頁建置所需的 Conan 套件準備就緒，並建置所需的 cargo 依賴套件：Metro 會依據它啟動時找到的檔案來解析 `conan:` 匯入，因此準備工作不能等到第一個頁面請求時才進行。',
    '`npx expo start --web` builds the wasm, a debug build, when the page first asks for `crossbind.js`, and serves `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt`. The build runs inside the dev server, so a cold one holds up every client of that server until it ends. Metro does not watch the C++ sources: after an edit, reload the page, and its request for `crossbind.js` builds again what changed.':
        '`npx expo start --web` 會在頁面第一次請求 `crossbind.js` 時建置 wasm（除錯建置），並提供 `crossbind.js`、`crossbind.wasm` 和 `crossbind.data.txt`。建置在開發伺服器內部執行，因此從頭開始的建置會讓該伺服器的所有用戶端等待，直到建置結束。Metro 不會監看 C++ 原始碼：修改後請重新整理頁面，頁面對 `crossbind.js` 的請求會重新建置變更的部分。',
    "`npx expo export -p web` writes the files Metro's serializer hands it; once every module has transformed, crossbind links the release wasm there and adds `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt`. With `web.output: 'server'` they land among the client's files, in `dist/client`.":
        "`npx expo export -p web` 會寫出 Metro 的序列化器交給它的檔案；所有模組都轉換完成後，crossbind 會在那裡連結發行版 wasm，並加入 `crossbind.js`、`crossbind.wasm` 和 `crossbind.data.txt`。設定 `web.output: 'server'` 時，它們會和用戶端的檔案放在一起，位於 `dist/client` 中。",
    '`experiments.baseUrl` holds: the bundle asks for the files under it.':
        '`experiments.baseUrl` 同樣適用：bundle 會在它之下請求這些檔案。',
    Pitfalls: '常見陷阱',
    '**An export from a warm cache.** Give `expo export` the `--clear` flag: it runs again the `.h` transforms that write the bridges, which a warm Metro cache skips.':
        '**使用現有快取的匯出。**請給 `expo export` 加上 `--clear` 選項：它會重新執行寫出橋接層的 `.h` 轉換，而 Metro 的現有快取會略過這些轉換。',
    '**A binding missing on the web.** A web binding that is `undefined` after `.crossbind` was deleted comes from a warm Metro cache, which skipped the transforms that write the bridges, so the wasm linked without them: start again with `expo start --web --clear`. The bridges are shared with the native builds, so a header whose declarations differ on Android needs the same restart after an Android build.':
        '**網頁上缺少綁定。**刪除 `.crossbind` 後，網頁綁定變成 `undefined`，是因為 Metro 的現有快取略過了寫出橋接層的轉換，所以 wasm 連結時沒有它們：請用 `expo start --web --clear` 重新啟動。橋接層與原生建置共用，因此如果某個標頭檔在 Android 上的宣告不同，在 Android 建置之後也需要同樣重新啟動。',
    "**A Conan package missing on the web.** `'conan:<pkg>/<header>' - <pkg> is declared in conan({ … }) but not installed` means the app lacks `react-native-web`: the config stages the web build's packages only in an app that has it. Install it, then start Metro again.":
        "**網頁上缺少 Conan 套件。**`'conan:<pkg>/<header>' - <pkg> is declared in conan({ … }) but not installed` 表示應用程式缺少 `react-native-web`：設定只會在有它的應用程式中準備網頁建置的套件。請安裝它，然後重新啟動 Metro。",
};
