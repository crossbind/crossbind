// The guide's "Edge" page (src/guide/pages/edge.js) in Vietnamese, keyed by its English.
export default {
    Edge: 'Edge',
    'Run C++ in Cloudflare Workers, or as a WASI HTTP component under wasmtime serve, Spin or wasmCloud.':
        'Chạy C++ trong Cloudflare Workers, hoặc dưới dạng component WASI HTTP dưới wasmtime serve, Spin hoặc wasmCloud.',
    'Two builds reach the edge. `-e edge` makes a single-threaded WebAssembly module and loader for a Cloudflare Worker. `-e http` makes a WASI HTTP component, a C++ request handler with no JavaScript, for `wasmtime serve`, Spin and wasmCloud.':
        'Hai loại bản build đến được edge. `-e edge` tạo một module WebAssembly đơn luồng và trình tải cho một Cloudflare Worker. `-e http` tạo một component WASI HTTP, một trình xử lý request bằng C++ không có JavaScript, cho `wasmtime serve`, Spin và wasmCloud.',
    'Cloudflare Workers': 'Cloudflare Workers',
    'Workers run JavaScript in V8 isolates, with no Web Workers and no `SharedArrayBuffer`, and there is no bundler plugin: the Worker imports the build output itself. Install the CLI and name the project, which names the output files:':
        'Workers chạy JavaScript trong các isolate V8, không có Web Worker và không có `SharedArrayBuffer`, và không có plugin bundler: Worker tự import đầu ra của bản build. Cài CLI và đặt tên cho dự án, tên này cũng là tên các file đầu ra:',
    'Without a bundler, the build binds every `.h` file in `src/native`, so a library is reached through a header of your own. Build; the loader and its wasm land in `dist`:':
        'Không có bundler, bản build tạo binding cho mọi file `.h` trong `src/native`, nên một thư viện được dùng qua một file header của riêng bạn. Hãy build; trình tải và wasm của nó nằm trong `dist`:',
    '`Native` is a class in `src/native/native.h`. Workers cannot compile WebAssembly from bytes, so the Worker imports the `.wasm` as a module and `getWasmFunction` ([Runtime API](/guide/runtime-api/#options)) hands it to the loader. `initNative()` starts once per isolate.':
        '`Native` là một class trong `src/native/native.h`. Workers không biên dịch được WebAssembly từ byte, nên Worker import file `.wasm` như một module và `getWasmFunction` ([Runtime API](/guide/runtime-api/#options)) trao nó cho trình tải. `initNative()` khởi động một lần cho mỗi isolate.',
    "Start it in the handler, not with a top-level `await`: Workers forbid random numbers in global scope, and Rust's standard library asks for some as the module starts. The build also writes `dist/edge/wasm.mjs`, which does both imports and exports `initNative` and every bound name; a package publishes it as its edge entry ([Publishing packages](/guide/publishing/#package-types)).":
        'Hãy khởi động nó trong handler, không phải bằng `await` ở cấp cao nhất: Workers cấm sinh số ngẫu nhiên ở phạm vi toàn cục, mà thư viện chuẩn của Rust lại cần một ít khi module khởi động. Bản build cũng ghi `dist/edge/wasm.mjs`, file thực hiện cả hai import và export `initNative` cùng mọi tên có binding; một package phát hành nó làm entry cho edge ([Phát hành package](/guide/publishing/#package-types)).',
    'Wrangler bundles the `.wasm` import with no extra rules:':
        'Wrangler đóng gói import `.wasm` mà không cần rule bổ sung nào:',
    'To start from a working Worker instead, `{create} -- {worker} Cloud "Cloudflare Worker"` scaffolds one.':
        'Để bắt đầu từ một Worker chạy được, `{create} -- {worker} Cloud "Cloudflare Worker"` sẽ tạo khung một Worker.',
    Limits: 'Giới hạn',
    '**Single-threaded only.** `-r mt` and `useWorker` need Web Workers, which an isolate does not have.':
        '**Chỉ đơn luồng.** `-r mt` và `useWorker` cần Web Worker, thứ mà một isolate không có.',
    '**Files live in memory.** `m.FS` keeps them only as long as the isolate, and there is no OPFS. Keep durable data in a store such as R2 or KV and pass it in from JavaScript.':
        '**File nằm trong bộ nhớ.** `m.FS` chỉ giữ chúng chừng nào isolate còn tồn tại, và không có OPFS. Hãy giữ dữ liệu bền vững trong một kho như R2 hoặc KV và truyền nó vào từ JavaScript.',
    '**No header constants.** `#define` and `const` values bind only for names an app imports, and a Worker imports no header.':
        '**Không có hằng số từ file header.** Giá trị `#define` và `const` chỉ có binding với những tên mà ứng dụng import, mà một Worker không import file header nào.',
    "**Platform caps.** A free Worker gets 10 ms of CPU per request, and every plan caps a Worker's size; check your `.wasm` against yours.":
        '**Giới hạn của nền tảng.** Một Worker miễn phí có 10 ms CPU cho mỗi request, và mọi gói đều giới hạn kích thước của Worker; hãy so file `.wasm` của bạn với giới hạn của gói bạn dùng.',
    'WASI HTTP components': 'Component WASI HTTP',
    '`-e http` links your C++ into a component that exports `wasi:http/handler@0.3.0` (the `wasi:http/service` world). There is no `main()` and no JavaScript: `src/native` defines the one function `<crossbind/http.h>` declares, and the host calls it for each request.':
        '`-e http` link code C++ của bạn vào một component export `wasi:http/handler@0.3.0` (world `wasi:http/service`). Không có `main()` và không có JavaScript: `src/native` định nghĩa một hàm duy nhất mà `<crossbind/http.h>` khai báo, và host gọi nó cho mỗi request.',
    'Spin 4 serves the same file from a manifest, with `spin up`:':
        'Spin 4 phục vụ cùng file đó từ một manifest, bằng `spin up`:',
    "wasmCloud's `wash dev` takes it as `build.component_path` in `.wash/config.yaml`. The build compiles like a [WASI command](/guide/executables/#wasi), and libraries link from their `-wasi` packages.":
        '`wash dev` của wasmCloud nhận nó dưới dạng `build.component_path` trong `.wash/config.yaml`. Bản build biên dịch giống một [lệnh WASI](/guide/executables/#wasi), và các thư viện được link từ package `-wasi` của chúng.',
    '`Request` carries `method`, `authority`, `path` and `query` as the client sent them, `headers` with lowercase names, and `body`, read whole before `handle` runs. `Response` is `status` (200 unless set), `headers` and `body`.':
        '`Request` mang `method`, `authority`, `path` và `query` đúng như client đã gửi, `headers` với tên viết thường, và `body`, được đọc toàn bộ trước khi `handle` chạy. `Response` là `status` (200 nếu không đặt), `headers` và `body`.',
    'An exception out of `handle` answers 500 and logs `crossbind: <method> <path> threw: <what>` to stderr.':
        'Một exception thoát ra khỏi `handle` sẽ trả lời 500 và ghi `crossbind: <method> <path> threw: <what>` vào stderr.',
    'A host can reuse one instance for many requests, so static state outlives a request. Calls of `handle` never overlap, but one can run while an earlier response body is still being written.':
        'Host có thể dùng lại một instance cho nhiều request, nên trạng thái tĩnh tồn tại lâu hơn một request. Các lời gọi `handle` không bao giờ chồng lên nhau, nhưng một lời gọi có thể chạy trong khi body của phản hồi trước vẫn đang được ghi.',
    'Each request runs on a 1 MiB stack of its own; `-Wl,-z,stack-size=<bytes>` in `binary.wasiFlags` changes it.':
        'Mỗi request chạy trên một stack 1 MiB riêng; `-Wl,-z,stack-size=<bytes>` trong `binary.wasiFlags` thay đổi kích thước này.',
    'Not there yet: outgoing requests (`wasi:http/client`), streamed request and response bodies, trailers, threads, Rust, and the data files and environment of dependencies such as PROJ, GDAL and OpenSSL, which no host passes to a component. The component also imports the `wasi:cli` environment, exit and terminal interfaces, so a host that offers only the `wasi:http/service` imports rejects it.':
        'Chưa có: request đi ra (`wasi:http/client`), body của request và phản hồi dạng stream, trailer, thread, Rust và các file dữ liệu cùng môi trường của các dependency như PROJ, GDAL và OpenSSL, thứ mà không host nào truyền cho component. Component cũng import các interface môi trường, exit và terminal của `wasi:cli`, nên một host chỉ cung cấp các import của `wasi:http/service` sẽ từ chối nó.',
    '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) is a complete Worker; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) builds a component and tests it under `wasmtime serve` and Spin.':
        '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) là một Worker hoàn chỉnh; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) build một component và kiểm thử nó dưới `wasmtime serve` và Spin.',
};
