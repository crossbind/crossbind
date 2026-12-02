// The guide's "Edge" page (src/guide/pages/edge.js) in Chinese (China), keyed by its English.
export default {
    Edge: '边缘',
    'Run C++ in Cloudflare Workers, or as a WASI HTTP component under wasmtime serve, Spin or wasmCloud.':
        '在 Cloudflare Workers 中运行 C++，或将其作为 WASI HTTP 组件在 wasmtime serve、Spin 或 wasmCloud 下运行。',
    'Two builds reach the edge. `-e edge` makes a single-threaded WebAssembly module and loader for a Cloudflare Worker. `-e http` makes a WASI HTTP component, a C++ request handler with no JavaScript, for `wasmtime serve`, Spin and wasmCloud.':
        '有两种构建可以部署到边缘。`-e edge` 为 Cloudflare Worker 生成单线程的 WebAssembly 模块和加载器。`-e http` 生成 WASI HTTP 组件，即不含 JavaScript 的 C++ 请求处理器，用于 `wasmtime serve`、Spin 和 wasmCloud。',
    'Cloudflare Workers': 'Cloudflare Workers',
    'Workers run JavaScript in V8 isolates, with no Web Workers and no `SharedArrayBuffer`, and there is no bundler plugin: the Worker imports the build output itself. Install the CLI and name the project, which names the output files:':
        'Workers 在 V8 隔离环境（isolate）中运行 JavaScript，没有 Web Worker，也没有 `SharedArrayBuffer`，而且没有对应的打包工具插件：Worker 直接导入构建输出。安装 CLI 并为项目命名，输出文件也以此命名：',
    'Without a bundler, the build binds every `.h` file in `src/native`, so a port is reached through a header of your own. Build; the loader and its wasm land in `dist`:':
        '不使用打包工具时，构建会绑定 `src/native` 中的每个 `.h` 文件，因此要通过你自己的头文件来使用 port。构建之后，加载器及其 wasm 会放在 `dist` 中：',
    '`Native` is a class in `src/native/native.h`. Workers cannot compile WebAssembly from bytes, so the Worker imports the `.wasm` as a module and `getWasmFunction` ([Runtime API](/guide/runtime-api/#options)) hands it to the loader. `initNative()` starts once per isolate.':
        '`Native` 是 `src/native/native.h` 中的一个类。Workers 无法从字节编译 WebAssembly，因此 Worker 会把 `.wasm` 作为模块导入，再由 `getWasmFunction`（[Runtime API](/guide/runtime-api/#options)）把它交给加载器。`initNative()` 在每个隔离环境中启动一次。',
    "Start it in the handler, not with a top-level `await`: Workers forbid random numbers in global scope, and Rust's standard library asks for some as the module starts. The build also writes `dist/edge/wasm.mjs`, which does both imports and exports `initNative` and every bound name; a package publishes it as its edge entry ([Publishing packages](/guide/publishing/#package-types)).":
        '请在处理器中启动它，而不要用顶层 `await`：Workers 禁止在全局作用域中生成随机数，而 Rust 标准库会在模块启动时请求随机数。构建还会生成 `dist/edge/wasm.mjs`，它完成这两个导入，并导出 `initNative` 和所有已绑定的名称；包会把它发布为边缘入口（[发布包](/guide/publishing/#package-types)）。',
    'Wrangler bundles the `.wasm` import with no extra rules:': 'Wrangler 无需额外规则即可打包 `.wasm` 导入：',
    'To start from a working Worker instead, `{create} -- {worker} Cloud "Cloudflare Worker"` scaffolds one.':
        '如果想从一个可运行的 Worker 开始，可以用 `{create} -- {worker} Cloud "Cloudflare Worker"` 创建一个。',
    Limits: '限制',
    '**Single-threaded only.** `-r mt` and `useWorker` need Web Workers, which an isolate does not have.':
        '**仅支持单线程。**`-r mt` 和 `useWorker` 需要 Web Worker，而隔离环境中没有。',
    '**Files live in memory.** `m.FS` keeps them only as long as the isolate, and there is no OPFS. Keep durable data in a store such as R2 or KV and pass it in from JavaScript.':
        '**文件保存在内存中。**`m.FS` 只在隔离环境存续期间保留它们，而且没有 OPFS。请把需要持久保存的数据放在 R2 或 KV 等存储中，再从 JavaScript 传入。',
    '**No header constants.** `#define` and `const` values bind only for names an app imports, and a Worker imports no header.':
        '**没有头文件常量。**`#define` 和 `const` 值只为应用导入的名称绑定，而 Worker 不导入任何头文件。',
    "**Platform caps.** A free Worker gets 10 ms of CPU per request, and every plan caps a Worker's size; check your `.wasm` against yours.":
        '**平台上限。**免费的 Worker 每个请求只有 10 ms 的 CPU 时间，而且每种套餐都限制了 Worker 的大小；请对照你的套餐检查 `.wasm` 的大小。',
    'WASI HTTP components': 'WASI HTTP 组件',
    '`-e http` links your C++ into a component that exports `wasi:http/handler@0.3.0` (the `wasi:http/service` world). There is no `main()` and no JavaScript: `src/native` defines the one function `<crossbind/http.h>` declares, and the host calls it for each request.':
        '`-e http` 把你的 C++ 链接成一个导出 `wasi:http/handler@0.3.0`（即 `wasi:http/service` world）的组件。没有 `main()`，也没有 JavaScript：`src/native` 定义 `<crossbind/http.h>` 所声明的那一个函数，宿主会为每个请求调用它。',
    'Spin 4 serves the same file from a manifest, with `spin up`:': 'Spin 4 通过清单文件，用 `spin up` 提供同一个文件：',
    "wasmCloud's `wash dev` takes it as `build.component_path` in `.wash/config.yaml`. The build compiles like a [WASI command](/guide/executables/#wasi), and ports link from their `-wasi` packages.":
        'wasmCloud 的 `wash dev` 通过 `.wash/config.yaml` 中的 `build.component_path` 使用它。构建的编译方式与 [WASI 命令](/guide/executables/#wasi)相同，port 则从它们的 `-wasi` 包链接。',
    '`Request` carries `method`, `authority`, `path` and `query` as the client sent them, `headers` with lowercase names, and `body`, read whole before `handle` runs. `Response` is `status` (200 unless set), `headers` and `body`.':
        '`Request` 包含客户端发送的原样 `method`、`authority`、`path` 和 `query`，名称均为小写的 `headers`，以及在 `handle` 运行前已完整读取的 `body`。`Response` 由 `status`（未设置时为 200）、`headers` 和 `body` 组成。',
    'An exception out of `handle` answers 500 and logs `crossbind: <method> <path> threw: <what>` to stderr.':
        '从 `handle` 抛出的异常会返回 500，并向 stderr 输出 `crossbind: <method> <path> threw: <what>`。',
    'A host can reuse one instance for many requests, so static state outlives a request. Calls of `handle` never overlap, but one can run while an earlier response body is still being written.':
        '宿主可以用同一个实例处理多个请求，因此静态状态会比单个请求存在得更久。对 `handle` 的调用永远不会重叠，但在之前的响应体仍在写出时，新的调用可能已经开始运行。',
    'Each request runs on a 1 MiB stack of its own; `-Wl,-z,stack-size=<bytes>` in `binary.wasiFlags` changes it.':
        '每个请求都在自己的 1 MiB 栈上运行；可以用 `binary.wasiFlags` 中的 `-Wl,-z,stack-size=<bytes>` 修改它。',
    'Not there yet: outgoing requests (`wasi:http/client`), streamed request and response bodies, trailers, threads, Rust, and the data files and environment of dependencies such as PROJ, GDAL and OpenSSL, which no host passes to a component. The component also imports the `wasi:cli` environment, exit and terminal interfaces, so a host that offers only the `wasi:http/service` imports rejects it.':
        '尚不支持：出站请求（`wasi:http/client`）、流式的请求体和响应体、trailer、线程、Rust，以及 PROJ、GDAL 和 OpenSSL 等依赖所需的数据文件和环境（没有任何宿主会把它们传给组件）。该组件还导入了 `wasi:cli` 的 environment、exit 和 terminal 接口，因此只提供 `wasi:http/service` 导入的宿主会拒绝它。',
    '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) is a complete Worker; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) builds a component and tests it under `wasmtime serve` and Spin.':
        '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) 是一个完整的 Worker；[e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) 会构建一个组件，并在 `wasmtime serve` 和 Spin 下测试它。',
};
