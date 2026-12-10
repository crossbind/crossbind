// The guide's "Vite" page (src/guide/pages/vite.js) in Chinese (Taiwan), keyed by its English.
export default {
    Vite: 'Vite',
    "Add crossbind to a Vite project: crossbind() beside your framework's plugin, a dev server that rebuilds the wasm, and a build that ships it.":
        '把 crossbind 加入 Vite 專案：把 crossbind() 放在框架外掛旁，開發伺服器會重新建置 wasm，建置則會把它一起發布。',
    "`crossbind()` in Vite's plugins turns each header and `.rs` file you import into a module. `vite` rebuilds the wasm when a native file changes and reloads the page, and `vite build` puts it beside your bundle. React, Vue, Svelte, Solid and Preact need nothing beyond their own plugin.":
        '放在 Vite plugins 中的 `crossbind()` 會把你匯入的每個標頭檔和 `.rs` 檔案轉換成模組。原生檔案變更時，`vite` 會重新建置 wasm 並重新載入頁面，`vite build` 則會把 wasm 放在你的 bundle 旁。React、Vue、Svelte、Solid 和 Preact 除了它們自己的外掛之外不需要任何東西。',
    'Set up': '設定',
    "Add `crossbind()` to the plugins, beside your framework's:": '把 `crossbind()` 加入 plugins，放在框架外掛旁：',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        '專案的其餘部分（`crossbind.config.js`、`src/native` 中的 C++ 以及頁面匯入的標頭檔）對每個打包工具都一樣：請參閱[瀏覽器](/guide/browser/#setup)。',
    'Develop and build': '開發與建置',
    'The plugin:': '這個外掛會：',
    'sends `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` from the dev server and from `vite preview`, so a multithreaded build runs with no server config of yours;':
        '從開發伺服器和 `vite preview` 送出 `Cross-Origin-Opener-Policy` 和 `Cross-Origin-Embedder-Policy`，因此多執行緒建置不需要你設定伺服器就能執行；',
    'watches the native sources, `paths.native` (`src/native` unless set): saving a `.cpp`, `.h` or `.rs` file there rebuilds the wasm and reloads the page;':
        '監看原生原始碼 `paths.native`（未設定時為 `src/native`）：在其中儲存 `.cpp`、`.h` 或 `.rs` 檔案會重新建置 wasm 並重新載入頁面；',
    'serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt` from the newest build;':
        '從最新的建置提供 `/crossbind.js`、`/crossbind.wasm` 和 `/crossbind.data.txt`；',
    "loads them from Vite's `base`, so a build with `--base /app/` runs from `/app/`.":
        '從 Vite 的 `base` 載入它們，因此使用 `--base /app/` 的建置可以從 `/app/` 執行。',
    '`crossbind app dev` and `crossbind app build` run Vite as well, to make an app of the page: see [Apps](/guide/apps/).':
        '`crossbind app dev` 和 `crossbind app build` 也會執行 Vite，用頁面製作應用程式：請參閱[應用程式](/guide/apps/)。',
    'Threads in production': '正式環境中的執行緒',
    "The plugin sends the isolation headers from the dev server and `vite preview` alone. A multithreaded build (`target.runtime: 'mt'`) runs in `vite preview` and fails on a host that does not send them, with nothing in the build's output to warn you: set them on the host, as [Threads and workers](/guide/threads/#coop-coep) shows for each. A single-threaded build needs none.":
        "外掛只從開發伺服器和 `vite preview` 送出隔離標頭。多執行緒建置（`target.runtime: 'mt'`）在 `vite preview` 中可以執行，但在不送出這些標頭的主機上會失敗，而建置的輸出中不會有任何警告：請在主機上設定它們，[執行緒與 worker](/guide/threads/#coop-coep) 說明了各家主機的設定方式。單執行緒建置不需要這些標頭。",
    'Check it': '驗證',
    '`npx vite` starts, and the Network tab shows no 404 for `/crossbind.js`, `/crossbind.wasm` or `/crossbind.data.txt`.':
        '`npx vite` 啟動後，「Network」面板中 `/crossbind.js`、`/crossbind.wasm` 和 `/crossbind.data.txt` 都沒有 404。',
    'A call into the C++ returns, after `await initNative()`.': '在 `await initNative()` 之後，對 C++ 的呼叫會回傳結果。',
    '`npx vite build` writes `dist/` with the bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx vite build` 會寫出包含 bundle、`crossbind.js` 和 `crossbind.wasm` 的 `dist/`。',
    '`npx vite preview` serves the build, and a multithreaded page has `crossOriginIsolated === true` in the console.':
        '`npx vite preview` 會提供建置產物，在主控台中，多執行緒頁面的 `crossOriginIsolated === true`。',
    Pitfalls: '常見陷阱',
    '**Isolation headers of your own.** The plugin already sends them in development and preview: another layer only confuses the next reader of the config.':
        '**自己設定隔離標頭。**外掛已經在開發和預覽時送出這些標頭：再加一層只會讓下一個閱讀設定的人感到困惑。',
    "**crossbind's paths in the Vite config.** The plugin reads them from `crossbind.config.js`: change them there.":
        '**在 Vite 設定中設定 crossbind 的路徑。**外掛會從 `crossbind.config.js` 讀取它們：請在那裡修改。',
    "**Another runtime than you meant.** Threads do not run unless `crossbind.config.js` sets `target.runtime: 'mt'`.":
        "**執行階段與預期不符。**除非 `crossbind.config.js` 設定了 `target.runtime: 'mt'`，否則執行緒不會執行。",
    '**A build error while the page still loads.** The dev server shows the failure in its overlay, and the page runs the last build that worked: `npx vite build` once shows the error in full.':
        '**頁面仍能載入，但建置出錯。**開發伺服器會在覆蓋層中顯示失敗資訊，頁面執行的是上一次成功的建置：執行一次 `npx vite build` 就能看到完整的錯誤。',
    '**No rebuild after a C++ edit.** The dev server watches `paths.native`: if the sources moved out of `src/native`, point it at them.':
        '**編輯 C++ 後沒有重新建置。**開發伺服器監看的是 `paths.native`：如果原始碼已移出 `src/native`，請讓它指向新的位置。',
    'Complete projects: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) and [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).':
        '完整專案：[web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite)、[web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) 和 [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite)。',
};
