// The guide's "Edge" page (src/guide/pages/edge.js) in Chinese (Taiwan), keyed by its English.
export default {
    Edge: '邊緣',
    'Run C++ in Cloudflare Workers, or as a WASI HTTP component under wasmtime serve, Spin or wasmCloud.':
        '在 Cloudflare Workers 中執行 C++，或把它作為 WASI HTTP 元件，在 wasmtime serve、Spin 或 wasmCloud 下執行。',
    'Two builds reach the edge. `-o edge` makes a single-threaded WebAssembly module and loader for a Cloudflare Worker. `-o wasi-http` makes a WASI HTTP component, a C++ request handler with no JavaScript, for `wasmtime serve`, Spin and wasmCloud.':
        '有兩種建置可以部署到邊緣。`-o edge` 會為 Cloudflare Worker 產生單執行緒的 WebAssembly 模組和載入器。`-o wasi-http` 會產生 WASI HTTP 元件，也就是不含 JavaScript 的 C++ 請求處理器，用於 `wasmtime serve`、Spin 和 wasmCloud。',
    'Cloudflare Workers': 'Cloudflare Workers',
    'Workers run JavaScript in V8 isolates, with no Web Workers and no `SharedArrayBuffer`, and there is no bundler plugin: the Worker imports the build output itself. Install the CLI and name the project, which names the output files:':
        'Workers 在 V8 隔離環境（isolate）中執行 JavaScript，沒有 Web Worker，也沒有 `SharedArrayBuffer`，而且沒有對應的打包工具外掛：Worker 會直接匯入建置產物。安裝 CLI 並為專案命名，產出的檔案也會以此命名：',
    'Without a bundler, the build binds every `.h` file in `src/native`, so a library is reached through a header of your own. Build; the loader and its wasm land in `dist`:':
        '不使用打包工具時，建置會綁定 `src/native` 中的每個 `.h` 檔案，因此要透過你自己的標頭檔使用函式庫。建置之後，載入器及其 wasm 會放在 `dist` 中：',
    '`Native` is a class in `src/native/native.h`. Workers cannot compile WebAssembly from bytes, so the Worker imports the `.wasm` as a module and `getWasmFunction` ([Runtime API](/reference/js/init-native/#options)) hands it to the loader. `initNative()` starts once per isolate.':
        '`Native` 是 `src/native/native.h` 中的一個類別。Workers 無法從位元組編譯 WebAssembly，因此 Worker 會把 `.wasm` 當作模組匯入，再由 `getWasmFunction`（[Runtime API](/reference/js/init-native/#options)）把它交給載入器。`initNative()` 在每個隔離環境中啟動一次。',
    "Start it in the handler, not with a top-level `await`: Workers forbid random numbers in global scope, and Rust's standard library asks for some as the module starts. The build also writes `dist/edge/wasm.mjs`, which does both imports and exports `initNative` and every bound name; a package publishes it as its edge entry ([Publishing packages](/guide/publishing-a-library/#package-types)).":
        '請在處理器中啟動它，而不要用頂層 `await`：Workers 禁止在全域範圍中產生亂數，而 Rust 標準函式庫會在模組啟動時要求亂數。建置還會寫出 `dist/edge/wasm.mjs`，它會完成這兩個匯入，並匯出 `initNative` 和所有已綁定的名稱；套件會把它發布為邊緣進入點（[發布套件](/guide/publishing-a-library/#package-types)）。',
    'Wrangler bundles the `.wasm` import with no extra rules, and crossbind needs no `nodejs_compat` flag:':
        'Wrangler 不需要額外的規則就能打包 `.wasm` 匯入，crossbind 也不需要 `nodejs_compat` 旗標：',
    'To start from a working Worker instead, `{create} -- {worker} Cloud "Cloudflare Worker"` scaffolds one.':
        '如果想從一個可以運作的 Worker 開始，可以用 `{create} -- {worker} Cloud "Cloudflare Worker"` 建立一個。',
    Limits: '限制',
    '**Single-threaded only.** `-t mt` and `useWorker` need Web Workers, which an isolate does not have.':
        '**僅支援單執行緒。**`-t mt` 和 `useWorker` 需要 Web Worker，而隔離環境中沒有。',
    '**Files live in memory.** `m.FS` keeps them only as long as the isolate, and there is no OPFS. Keep durable data in a store such as R2 or KV and pass it in from JavaScript.':
        '**檔案存放在記憶體中。**`m.FS` 只在隔離環境存在期間保留它們，而且沒有 OPFS。請把需要持久保存的資料放在 R2 或 KV 等儲存服務中，再從 JavaScript 傳入。',
    '**No header constants.** `#define` and `const` values bind only for names an app imports, and a Worker imports no header.':
        '**沒有標頭檔常數。**`#define` 和 `const` 值只會為應用程式匯入的名稱綁定，而 Worker 不會匯入任何標頭檔。',
    "**Platform caps.** A free Worker gets 10 ms of CPU per request, and every plan caps a Worker's size; check your `.wasm` against yours.":
        '**平台上限。**免費的 Worker 每個請求只有 10 ms 的 CPU 時間，而且每種方案都會限制 Worker 的大小；請對照你的方案檢查 `.wasm` 的大小。',
    'WASI HTTP components': 'WASI HTTP 元件',
    '`-o wasi-http` links your C++ into a component that exports `wasi:http/handler@0.3.0` (the `wasi:http/service` world). There is no `main()` and no JavaScript: `src/native` defines the one function `<crossbind/http.h>` declares, and the host calls it for each request.':
        '`-o wasi-http` 會把你的 C++ 連結成一個匯出 `wasi:http/handler@0.3.0`（也就是 `wasi:http/service` world）的元件。沒有 `main()`，也沒有 JavaScript：`src/native` 定義 `<crossbind/http.h>` 宣告的那一個函式，宿主會為每個請求呼叫它。',
    'Spin 4 serves the same file from a manifest, with `spin up`:': 'Spin 4 透過資訊清單，用 `spin up` 提供同一個檔案：',
    "wasmCloud's `wash dev` takes it as `build.component_path` in `.wash/config.yaml`. The build compiles like a [WASI command](/guide/executables/#wasi), and libraries link from their `-wasi` packages.":
        'wasmCloud 的 `wash dev` 透過 `.wash/config.yaml` 中的 `build.component_path` 使用它。建置的編譯方式和 [WASI 指令](/guide/executables/#wasi)相同，函式庫則從它們的 `-wasi` 套件連結。',
    '`Request` carries `method`, `authority` (else the `host` header), `path` and `query` as the client sent them (split at `?`, percent-encoding kept), `headers` with lowercase names, and `body`, read whole before `handle` runs, which takes it by value, so the body can move into the response. `Response` is `status` (200 unless set), `headers` and `body`.':
        '`Request` 包含用戶端原樣送出的 `method`、`authority`（沒有時取 `host` 標頭）、`path` 和 `query`（在 `?` 處分割，保留百分比編碼），名稱均為小寫的 `headers`，以及 `body`：它在 `handle` 執行前就被完整讀取，並以傳值方式交給它，因此請求本文可以直接移入回應。`Response` 由 `status`（未設定時為 200）、`headers` 和 `body` 組成。',
    'An exception out of `handle` answers 500 and logs `crossbind: <method> <path> threw: <what>` to stderr, and so does a status outside 100 to 999. A response header the host rejects is logged and left out.':
        '從 `handle` 拋出的例外會回應 500，並向 stderr 記錄 `crossbind: <method> <path> threw: <what>`；狀態碼超出 100 到 999 的範圍時也是如此。宿主拒絕的回應標頭會被記錄到日誌並略去。',
    'A body that does not fit in memory, or does not arrive whole, never reaches `handle`: the host gets `HTTP-request-body-size` or its own error instead (`wasmtime serve` answers 500).':
        '記憶體中放不下或沒有完整到達的請求本文永遠不會到達 `handle`：宿主會改為收到 `HTTP-request-body-size` 或它自己的錯誤（`wasmtime serve` 會回應 500）。',
    "A host can reuse one instance for many requests, as `wasmtime serve` and Spin do (`wash dev` starts one per request), so static state outlives a request. Calls of `handle` never overlap, but one can run while an earlier response body is still being written. While a request's body is still arriving, its instance starts no other request, so a slow upload delays the others that instance was given.":
        '宿主可以用同一個實例處理多個請求，`wasmtime serve` 和 Spin 就是這樣（`wash dev` 會為每個請求啟動一個實例），因此靜態狀態會比單一請求存在得更久。對 `handle` 的呼叫永遠不會重疊，但在先前的回應本文仍在寫出時，新的呼叫可能已經開始執行。在一個請求的本文仍在到達時，它所在的實例不會開始處理其他請求，因此緩慢的上傳會拖慢分配給該實例的其他請求。',
    'Each request runs on a 1 MiB stack of its own, with no guard page below it; `-Wl,-z,stack-size=<bytes>` in `linkFlags` changes it.':
        '每個請求都在自己的 1 MiB 堆疊上執行，堆疊下方沒有保護頁；可以用 `linkFlags` 中的 `-Wl,-z,stack-size=<bytes>` 修改它的大小。',
    'Not there yet: outgoing requests (`wasi:http/client`), streamed request and response bodies, trailers, threads, Rust, and the data files and environment of dependencies such as PROJ, GDAL and OpenSSL, which no host passes to a component. The component also imports the `wasi:cli` environment, exit and terminal interfaces, so a host that offers only the `wasi:http/service` imports rejects it. Tested with `wasmtime serve` 47 and Spin 4.2, and with `wash dev` 2.10 by hand.':
        '尚不支援：對外請求（`wasi:http/client`）、串流的請求本文和回應本文、trailer、執行緒、Rust，以及 PROJ、GDAL 和 OpenSSL 等依賴套件所需的資料檔案和環境（沒有任何宿主會把它們傳給元件）。該元件還匯入了 `wasi:cli` 的 environment、exit 和 terminal 介面，因此只提供 `wasi:http/service` 匯入的宿主會拒絕它。已用 `wasmtime serve` 47 和 Spin 4.2 測試，並手動用 `wash dev` 2.10 測試過。',
    '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) is a complete Worker; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) builds a component and tests it under `wasmtime serve` and Spin.':
        '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) 是一個完整的 Worker；[e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) 會建置一個元件，並在 `wasmtime serve` 和 Spin 下測試它。',
};
