// The guide's "Browser" page (src/guide/pages/browser.js) in Chinese (Taiwan), keyed by its English.
export default {
    Browser: '瀏覽器',
    'WebAssembly in the browser: setup, a page without a bundler, workers and production hosting.':
        '瀏覽器中的 WebAssembly：設定、不使用打包工具的頁面、worker，以及正式環境的託管。',
    'In the browser your C++ runs as WebAssembly behind a JavaScript loader. A [bundler plugin](/reference/extension-options/tools/) turns each header you import into a module and ships the wasm with your bundle; without a bundler, the CLI builds both for a `<script>` tag.':
        '在瀏覽器中，你的 C++ 會以 WebAssembly 的形式在 JavaScript 載入器後面執行。[打包工具外掛](/reference/extension-options/tools/)會把你匯入的每個標頭檔變成一個模組，並把 wasm 隨 bundle 一起發布；不使用打包工具時，CLI 會為 `<script>` 標籤建置這兩者。',
    Setup: '設定',
    'A browser project needs the plugin for its bundler, a `crossbind.config.js` at the root and a header imported from app code. The scaffolder sets up all three for React, Vue or Svelte on Vite, React on Rspack, or a page with no bundler:':
        '瀏覽器專案需要對應打包工具的外掛、根目錄中的 `crossbind.config.js`，以及在應用程式程式碼中匯入的標頭檔。對於以 Vite 為基礎的 React、Vue 或 Svelte、以 Rspack 為基礎的 React，或不使用打包工具的頁面，專案產生器會一次設定好這三樣：',
    'In an existing app, add `crossbind()` to your bundler ([Bundler plugins](/reference/extension-options/tools/)) and this config:':
        '在現有的應用程式中，把 `crossbind()` 加入你的打包工具（[打包工具外掛](/reference/extension-options/tools/)），並加上這份設定：',
    'C++ lives in `src/native`. Import a header and call `initNative()` once:':
        'C++ 程式碼放在 `src/native` 中。匯入標頭檔並呼叫一次 `initNative()`：',
    'Calls return promises because the module runs in a Web Worker by default; see [Workers and storage](#runtime).':
        '呼叫會回傳 Promise，因為模組預設在 Web Worker 中執行；請參閱 [Worker 與儲存空間](#runtime)。',
    'No bundler': '不使用打包工具',
    'A static page builds with the CLI and loads the result with a `<script>` tag. Point `paths.output` at the folder you serve and build for the browser:':
        '靜態頁面用 CLI 建置，並用 `<script>` 標籤載入建置結果。把 `paths.output` 指向你提供服務的資料夾，然後為瀏覽器建置：',
    'That writes `dist/my-app-wasm-wasm32-st-release.browser.js` and its `.wasm`. Load the script with a classic `<script>` tag: it defines a global `initNative`. `path` says where the files are, relative to the page.':
        '這會寫出 `dist/my-app-wasm-wasm32-st-release.browser.js` 及其 `.wasm`。用傳統的 `<script>` 標籤載入這個腳本：它會定義全域的 `initNative`。`path` 指出這些檔案相對於頁面的位置。',
    'Without a bundler, the build binds every `.h` file in `src/native`, and a library reaches the page through a header of your own. There is no dev server and no rebuild on save.':
        '不使用打包工具時，建置會綁定 `src/native` 中的每個 `.h` 檔案，函式庫則透過你自己的標頭檔進入頁面。沒有開發伺服器，儲存時也不會重新建置。',
    'Any static server shows the page, as `npx serve` does. Deploy the `dist` folder with it: the page loads its files from there. A multithreaded build (`-r mt`) also needs the [isolation headers](/guide/threads/#coop-coep), which `serve` takes from a `serve.json` in the folder it starts in.':
        '任何靜態伺服器都能顯示該頁面，例如 `npx serve`。用它部署 `dist` 資料夾：頁面會從那裡載入它的檔案。多執行緒建置（`-r mt`）還需要[隔離標頭](/guide/threads/#coop-coep)，`serve` 會從它啟動時所在資料夾中的 `serve.json` 讀取這些標頭。',
    'Workers and storage': 'Worker 與儲存空間',
    "In a browser, `initNative()` starts the module in a Web Worker. The page never blocks on C++, and every call returns a promise, construction included (`await new X()`). Set `dts: 'promise'` in `crossbind.config.js` so the generated types say the same.":
        "在瀏覽器中，`initNative()` 會在 Web Worker 中啟動模組。頁面永遠不會因為 C++ 而被阻塞，每次呼叫都會回傳 Promise，建構物件也不例外（`await new X()`）。請在 `crossbind.config.js` 中設定 `dts: 'promise'`，讓產生的型別與之一致。",
    'Pass `useWorker: false` to keep the module on the page thread, where calls return their values directly and a long call blocks the page:':
        '傳入 `useWorker: false` 可以讓模組留在頁面執行緒上，這時呼叫會直接回傳值，而耗時的呼叫會阻塞頁面：',
    "Files under `/opfs/<app>/` survive a reload; OPFS needs the worker and is on by default only in `mt` builds. Files under `/memfs/<app>/` last for the session. More in [Files](/guide/files/). `useWorker` and `runtime: 'mt'` are independent choices ([Threads and workers](/guide/threads/)).":
        "`/opfs/<app>/` 下的檔案在頁面重新載入後仍會保留；OPFS 需要 worker，而且只在 `mt` 建置中預設開啟。`/memfs/<app>/` 下的檔案只在本次工作階段中保留。詳情請見[檔案](/guide/files/)。`useWorker` 和 `runtime: 'mt'` 是兩個彼此獨立的選擇（[執行緒與 worker](/guide/threads/)）。",
    Development: '開發',
    'The first dev start compiles in Docker (or on a [remote runner](/guide/remote-builds/)) and takes a while; later starts reuse the cache in `.crossbind/`. Dev servers build debug, production builds release.':
        '第一次以開發模式啟動時，會在 Docker 中（或在[遠端執行器](/guide/remote-builds/)上）編譯，需要一些時間；之後的啟動會重複使用 `.crossbind/` 中的快取。開發伺服器建置除錯版本，正式環境建置則建置發行版本。',
    'Saving a header, a C++ source or a `.rs` file in `src/native` rebuilds and reloads the page. The Vite and webpack dev servers, and `vite preview`, send the COOP/COEP headers, so a multithreaded build runs locally.':
        '儲存 `src/native` 中的標頭檔、C++ 原始檔或 `.rs` 檔案，會重新建置並重新載入頁面。Vite 和 webpack 的開發伺服器以及 `vite preview` 都會送出 COOP/COEP 標頭，因此多執行緒建置可以在本機執行。',
    'Production build': '正式環境建置',
    "A production build (`vite build`, `rspack build` or webpack) writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` to the output folder. Deploy them with the bundle. They load from Vite's `base` or webpack's `output.publicPath`, so an app on a sub-path finds them.":
        '正式環境建置（`vite build`、`rspack build` 或 webpack）會把 `crossbind.js`、`crossbind.wasm` 寫入輸出資料夾，有[資料檔案](/guide/data-files/)時還會寫入 `crossbind.data.txt`。請把它們和 bundle 一起部署。它們會從 Vite 的 `base` 或 webpack 的 `output.publicPath` 載入，因此部署在子路徑下的應用程式也能找到它們。',
    "A single-threaded build needs no special headers. A `runtime: 'mt'` build needs `SharedArrayBuffer`, which browsers enable only on a cross-origin isolated page, so the production host has to send:":
        "單執行緒建置不需要特殊的標頭。`runtime: 'mt'` 建置需要 `SharedArrayBuffer`，而瀏覽器只會在跨來源隔離的頁面上啟用它，因此正式環境的主機必須送出：",
    'Without them the module fails to start; `crossOriginIsolated` must be `true` in the console of the deployed page. [Threads and workers](/guide/threads/#coop-coep) shows how each host sends them. GitHub Pages cannot, so a multithreaded build does not run there.':
        '沒有它們，模組就無法啟動；在已部署頁面的主控台中，`crossOriginIsolated` 必須為 `true`。[執行緒與 worker](/guide/threads/#coop-coep) 說明了各家主機如何送出這些標頭。GitHub Pages 無法送出，所以多執行緒建置無法在那裡執行。',
    Limits: '限制',
    '**Next.js** has no example or test in the repository, and the webpack plugin does not run under Turbopack.':
        '**Next.js** 在儲存庫中沒有範例或測試，而且 webpack 外掛無法在 Turbopack 下執行。',
    '**COEP in development.** The dev servers send `Cross-Origin-Embedder-Policy: require-corp` for every build, single-threaded too, so a cross-origin image or script without a `Cross-Origin-Resource-Policy` header fails to load in dev but not in production.':
        '**開發環境中的 COEP。**開發伺服器會為每個建置（包括單執行緒建置）送出 `Cross-Origin-Embedder-Policy: require-corp`，因此沒有 `Cross-Origin-Resource-Policy` 標頭的跨來源圖片或腳本，在開發環境中會載入失敗，在正式環境中則不會。',
    '**Synchronous callbacks into page code** do not cross the worker: design them as promise round-trips, or set `useWorker: false`.':
        '**對頁面程式碼的同步回呼**無法跨越 worker：請把它們設計成以 Promise 往返的呼叫，或設定 `useWorker: false`。',
    'Complete apps, each also a scaffolder template: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) and [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).':
        '完整的應用程式（每個也都是專案產生器的範本）：[web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite)、[web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite)、[web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite)、[web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) 和 [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla)。',
};
