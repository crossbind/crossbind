// The guide's "Webpack and Rspack" page (src/guide/pages/webpack-rspack.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Webpack and Rspack': 'Webpack 與 Rspack',
    "Add crossbind to a Webpack or Rspack project: crossbind() in the plugins, with the loader's rule and the dev server's headers and middleware.":
        '把 crossbind 加入 Webpack 或 Rspack 專案：把 crossbind() 放進 plugins，它會加入載入器規則以及開發伺服器的標頭和中介軟體。',
    "Webpack and Rspack take the same `crossbind()` in their plugins: each calls a plugin's `apply(compiler)` first, and crossbind's webpack integration answers either. It makes headers and `.rs` files modules, serves the compiled module from the dev server with the isolation headers, and writes it beside the build.":
        'Webpack 和 Rspack 在 plugins 中使用同樣的 `crossbind()`：兩者都會先呼叫外掛的 `apply(compiler)`，crossbind 的 webpack 整合對兩者都適用。它會把標頭檔和 `.rs` 檔案變成模組，從開發伺服器連同隔離標頭一起提供編譯好的模組，並把它寫在建置產物旁。',
    'If both webpack and Rspack have configs, set `page` to the desired tool. Include the Rspack config when selecting `rspack`.':
        '如果 webpack 和 Rspack 都有設定檔，請把 `page` 設為想用的工具。選擇 `rspack` 時要包含 Rspack 設定檔。',
    'Set up': '設定',
    'Add `crossbind()` to the plugins. In Rspack:': '把 `crossbind()` 加入 plugins。在 Rspack 中：',
    'In Webpack, the same:': '在 Webpack 中也一樣：',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        '專案的其餘部分（`crossbind.config.js`、`src/native` 中的 C++ 以及頁面匯入的標頭檔）對每個打包工具都一樣：請參閱[瀏覽器](/guide/browser/#setup)。',
    'What crossbind() adds': 'crossbind() 加入了什麼',
    'As the compiler applies it, `crossbind()` adds:': '編譯器套用它時，`crossbind()` 會加入：',
    'the rule whose loader makes headers and `.rs` files modules, and resolves `cargo:` crate imports, `conan:` header imports and bare Rust package imports;':
        '一條規則，其載入器會把標頭檔和 `.rs` 檔案變成模組，並解析 `cargo:` crate 匯入、`conan:` 標頭檔匯入和不帶前綴的 Rust 套件匯入；',
    "the dev server's isolation headers and, in front of your own middleware, the one that links and serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt`, reloading the page after a change under `nativeDir`.":
        '開發伺服器的隔離標頭，以及位於你自己的中介軟體之前、負責連結並提供 `/crossbind.js`、`/crossbind.wasm` 和 `/crossbind.data.txt` 的中介軟體，它會在 `nativeDir` 下發生變更後重新載入頁面。',
    "The runtime loads from `output.publicPath` as webpack resolves it, `auto` included, so an app served from `/app/` finds it there. A production build writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` beside webpack's output.":
        '執行階段會從 webpack 解析出的 `output.publicPath`（包括 `auto`）載入，因此從 `/app/` 提供的應用程式會在那裡找到它。正式環境建置會在 webpack 的輸出旁寫出 `crossbind.js`、`crossbind.wasm`，有[資料檔案](/guide/data-files/)時還會寫出 `crossbind.data.txt`。',
    'Your own devServer': '你自己的 devServer',
    'A `devServer` block of your own stays as it is: crossbind adds its headers to yours, and puts its middleware in front of those your `setupMiddlewares` gives.':
        '你自己的 `devServer` 區塊會保持不變：crossbind 會把它的標頭加入你的標頭中，並把它的中介軟體放在你的 `setupMiddlewares` 提供的中介軟體之前。',
    "A header of yours named `Cross-Origin-Opener-Policy` or `Cross-Origin-Embedder-Policy` takes the place of crossbind's, and a multithreaded build needs them to be `same-origin` and `require-corp`. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        '你自己設定的名為 `Cross-Origin-Opener-Policy` 或 `Cross-Origin-Embedder-Policy` 的標頭會取代 crossbind 的，而多執行緒建置要求它們分別為 `same-origin` 和 `require-corp`。在正式環境中由主機送出它們：[執行緒與 worker](/guide/threads/#coop-coep)。',
    'Check it': '驗證',
    'The dev server starts, and the page loads with no 404 for `/crossbind.js` or `/crossbind.wasm`.':
        '開發伺服器啟動，頁面載入時 `/crossbind.js` 和 `/crossbind.wasm` 都沒有 404。',
    'Saving a `.cpp` or `.h` file under `src/native` rebuilds and reloads the page.':
        '儲存 `src/native` 下的 `.cpp` 或 `.h` 檔案會重新建置並重新載入頁面。',
    'The production build writes `dist/` with `crossbind.js` and `crossbind.wasm`, and `crossbind.data.txt` when data files are preloaded.':
        '正式環境建置會寫出包含 `crossbind.js` 和 `crossbind.wasm` 的 `dist/`，預先載入資料檔案時還包含 `crossbind.data.txt`。',
    'A call into the C++ returns after `await initNative()`, and a multithreaded page has `crossOriginIsolated === true`.':
        '在 `await initNative()` 之後，對 C++ 的呼叫會回傳結果，多執行緒頁面的 `crossOriginIsolated === true`。',
    Pitfalls: '常見陷阱',
    '**A rule of your own for headers.** `crossbind()` adds the rule for `.h` files; another would hand them to Babel or SWC, which cannot parse C.':
        '**為標頭檔加入自己的規則。**`crossbind()` 已經為 `.h` 檔案加入了規則；另一條規則會把它們交給無法解析 C 的 Babel 或 SWC。',
    '**Other isolation headers.** Values other than `same-origin` and `require-corp` in `devServer.headers` stop a multithreaded build.':
        '**其他隔離標頭。**`devServer.headers` 中除了 `same-origin` 和 `require-corp` 之外的值，會讓多執行緒建置無法執行。',
    '**Next.js.** Its config takes `crossbind(nextConfig)` around it, not a plugin: see [Next.js](/guide/nextjs/).':
        '**Next.js。**它的設定要用 `crossbind(nextConfig)` 包裝，而不是加入外掛：請參閱 [Next.js](/guide/nextjs/)。',
    'A complete project: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).':
        '完整專案：[web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack)。',
};
