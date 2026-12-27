// The guide's "Threads and workers" page (src/guide/pages/threads.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Threads and workers': '執行緒與 worker',
    'st versus mt, useWorker, and the COOP/COEP headers production needs.': 'st 與 mt、useWorker，以及正式環境需要的 COOP/COEP 標頭。',
    "Two independent switches: `threading: 'st' | 'mt'` is a build-time choice of threads inside the wasm module, and `useWorker` a runtime choice of the JavaScript thread the module runs on. Use either, both or neither.":
        "兩個互相獨立的開關：`threading: 'st' | 'mt'` 是建置時的選擇，決定 wasm 模組內部是否使用執行緒；`useWorker` 是執行時的選擇，決定模組在哪個 JavaScript 執行緒上執行。你可以只用其中一個、兩個都用，或都不用。",
    'The two axes': '兩個維度',
    "threading: 'st'": "threading: 'st'",
    "threading: 'mt'": "threading: 'mt'",
    '`useWorker: true`, the browser default': '`useWorker: true`，瀏覽器的預設',
    'wasm in one Web Worker, main thread stays free': 'wasm 在一個 Web Worker 中執行，主執行緒保持空閒',
    'wasm in a worker, pthreads started from there: needs COOP/COEP; OPFS on by default':
        'wasm 在 worker 中執行，pthreads 從那裡啟動：需要 COOP/COEP；預設開啟 OPFS',
    'wasm on the main thread, synchronous calls': 'wasm 在主執行緒上執行，呼叫是同步的',
    'pthreads through `SharedArrayBuffer` on the main thread: needs COOP/COEP':
        '在主執行緒上透過 `SharedArrayBuffer` 使用 pthreads：需要 COOP/COEP',
    'You want': '你想要',
    Pick: '選擇',
    'The quickest path to C++ in the browser': '在瀏覽器中最快用上 C++',
    '`st`, the defaults': '`st`，使用預設值',
    'Synchronous calls from the page': '從頁面進行同步呼叫',
    'Persistent storage in the browser (OPFS)': '在瀏覽器中永久儲存資料（OPFS）',
    '`mt`, or `st` with [`-sJSPI`](/reference/bindings/cpp/#jspi), in the default worker':
        '`mt`，或使用 [`-sJSPI`](/reference/bindings/cpp/#jspi) 的 `st`，在預設的 worker 中',
    'CPU-bound parallelism (image, geo, crypto)': 'CPU 密集的平行運算（影像、地理、加密）',
    'Cloudflare Workers, Deno Deploy, Vercel Edge': 'Cloudflare Workers, Deno Deploy, Vercel Edge',
    '`st` only, with no worker': '只能用 `st`，不使用 worker',
    'React Native': 'React Native',
    'always `mt`; no host configuration needed': '一律為 `mt`；不需要任何伺服器設定',
    'Turning on multithreading': '開啟多執行緒',
    'If any dependency is `mt`, your project becomes `mt` too: a multithreaded library cannot be used single-threaded.':
        '只要有任何一個依賴套件是 `mt`，你的專案也會變成 `mt`：多執行緒函式庫無法以單執行緒的方式使用。',
    'The COOP/COEP requirement': 'COOP/COEP 的要求',
    'Multithreaded wasm needs `SharedArrayBuffer`, which browsers gate behind cross-origin isolation. Your host has to send two response headers:':
        '多執行緒 wasm 需要 `SharedArrayBuffer`，而瀏覽器只在跨來源隔離的情況下才提供它。你的伺服器必須傳送兩個回應標頭：',
    'Without them `SharedArrayBuffer` is undefined and init fails quietly. Check it from the console on the deployed page:':
        '沒有它們，`SharedArrayBuffer` 就是 undefined，初始化會默默失敗。請在已部署頁面的主控台中檢查：',
    Host: '託管環境',
    'Where the headers go': '標頭的設定位置',
    'Vite dev server and preview': 'Vite 開發伺服器和預覽',
    'sent by `crossbind()`': '由 `crossbind()` 傳送',
    'Webpack and Rspack dev servers': 'Webpack 和 Rspack 開發伺服器',
    'Rsbuild dev server and preview': 'Rsbuild 開發伺服器和預覽',
    '`next dev` and `next start`': '`next dev` 和 `next start`',
    'sent by `crossbind(nextConfig)`': '由 `crossbind(nextConfig)` 傳送',
    Vercel: 'Vercel',
    'the `headers` array in `vercel.json`': '`vercel.json` 中的 `headers` 陣列',
    'Netlify, Cloudflare Pages': 'Netlify, Cloudflare Pages',
    'a `_headers` file': '`_headers` 檔案',
    nginx: 'nginx',
    '`add_header Cross-Origin-Opener-Policy same-origin;` and the COEP twin':
        '`add_header Cross-Origin-Opener-Policy same-origin;` 以及對應的 COEP 設定',
    'Express or your own server': 'Express 或你自己的伺服器',
    'middleware that sets both on every response': '在每個回應上同時設定這兩個標頭的中介軟體',
    '`serve`, for a static page': '`serve`，用於靜態頁面',
    'a `serve.json` in the folder it starts in': '它啟動時所在資料夾中的 `serve.json`',
    'Amazon CloudFront': 'Amazon CloudFront',
    'a response headers policy': '回應標頭政策',
    'GitHub Pages': 'GitHub Pages',
    'none: it sends no headers of yours, so an `mt` build cannot run there': '無：它不會送出你設定的標頭，因此 `mt` 建置無法在那裡執行',
    'require-corp blocks third-party assets': 'require-corp 會封鎖第三方資源',
    'Cross-origin images, fonts and scripts stop loading unless they send `Cross-Origin-Resource-Policy: cross-origin`. Load them with a `crossorigin` attribute from a server that answers CORS, switch to `Cross-Origin-Embedder-Policy: credentialless`, or proxy them through your own origin.':
        '跨來源的圖片、字型和腳本將無法載入，除非它們送出 `Cross-Origin-Resource-Policy: cross-origin`。你可以加上 `crossorigin` 屬性，從支援 CORS 的伺服器載入它們，改用 `Cross-Origin-Embedder-Policy: credentialless`，或透過你自己的來源代理這些資源。',
    'The headers reach the whole page, and `Cross-Origin-Opener-Policy: same-origin` also cuts the link between it and a popup of another origin it opens, which a popup sign-in uses.':
        '這些標頭作用於整個頁面，而且 `Cross-Origin-Opener-Policy: same-origin` 還會切斷頁面與它開啟的其他來源彈出視窗之間的聯繫，而彈出式登入正依賴這種聯繫。',
    'What changes with useWorker': 'useWorker 會改變什麼',
    'The module runs in its own Web Worker, and the page talks to it through proxies: the same API, but every call returns a promise. It is on by default in every browser; pass `useWorker: false` to keep the module on the page thread. [Worker mode](/reference/js/init-native/#worker) lists everything that changes.':
        '模組會在自己的 Web Worker 中執行，頁面透過代理物件和它溝通：API 相同，但每次呼叫都會回傳 Promise。它在所有瀏覽器中預設開啟；傳入 `useWorker: false` 可以讓模組留在頁面執行緒上。[Worker 模式](/reference/js/init-native/#worker)列出了所有的變化。',
    'Where it does not apply': '不適用的情況',
    '**Edge runtimes** (Cloudflare Workers, Deno Deploy, Vercel Edge) have no Worker constructor and no `SharedArrayBuffer`: `st` only, with `m.FS` in memory.':
        '**邊緣執行環境**（Cloudflare Workers、Deno Deploy、Vercel Edge）沒有 Worker 建構子，也沒有 `SharedArrayBuffer`：只能用 `st`，`m.FS` 位於記憶體中。',
    "**React Native** builds are always `mt`, with the device's own threads: no headers are needed, and `useWorker` does not apply. An Expo app's web build is a browser build: `mt` there needs the headers.":
        '**React Native** 建置一律為 `mt`，使用裝置本身的執行緒：不需要任何標頭，`useWorker` 也不適用。Expo 應用程式的網頁建置是瀏覽器建置：在那裡使用 `mt` 需要這些標頭。',
    '**Node.js** runs `mt` without any host configuration.': '**Node.js** 不需要任何伺服器設定就能執行 `mt`。',
    Pitfalls: '常見陷阱',
    '**Works in dev, fails in production.** An `mt` build needs the headers the dev server sends and your host may not. Check `crossOriginIsolated`.':
        '**開發時正常，正式環境卻失敗。**`mt` 建置需要的標頭，開發伺服器會傳送，你的伺服器卻不一定會。請檢查 `crossOriginIsolated`。',
    '**Mixed builds.** Mixing `mt` and `st` builds in one bundle fails with a streaming-compile error. Rebuild from clean after switching.':
        '**混用建置。**在一個 bundle 中混用 `mt` 和 `st` 建置，會因串流編譯錯誤而失敗。切換之後，請清除後重新建置。',
    '**A multithreaded start that hangs with no error.** Suspect a blocked storage backend first: an OPFS that is there need not work, as in the WebKit that Playwright bundles. The runtime tries it before mounting and falls back to `/memfs/` with a logged error.':
        '**多執行緒啟動卡住且沒有錯誤。**請先懷疑儲存後端被阻擋：存在的 OPFS 不一定能運作，例如 Playwright 附帶的 WebKit。執行階段會在掛載前試用它，失敗時會記錄一則錯誤並退回使用 `/memfs/`。',
};
