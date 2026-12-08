// The guide's "Node.js" page (src/guide/pages/node.js) in Vietnamese, keyed by its English.
export default {
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'Chạy C++ trong Node.js dưới dạng WebAssembly hoặc addon Node-API native, và import file header trực tiếp.',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js chạy code C++ của bạn theo hai cách: dưới dạng WebAssembly, một file `.wasm` cho mọi hệ điều hành, hoặc dưới dạng addon Node-API, code native được build cho từng nền tảng. Cả hai đều giữ hợp đồng `initNative()`, nên cùng code ứng dụng chạy được trên cả hai.',
    'Which one': 'Chọn cách nào',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Addon Node-API',
    Output: 'Đầu ra',
    'one `.wasm` and a loader, for every OS and CPU': 'một file `.wasm` và một trình tải, cho mọi hệ điều hành và CPU',
    'a `.node` file per platform, and a loader that picks one':
        'một file `.node` cho mỗi nền tảng, và một trình tải chọn file phù hợp',
    'Built on': 'Build trên',
    'any machine with Docker': 'bất kỳ máy nào có Docker',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'addon Linux và Windows trong Docker trên mọi host, addon macOS trên máy Mac',
    Files: 'File',
    '`m.FS` reads and writes the host disk': '`m.FS` đọc và ghi ổ đĩa của host',
    'C++ uses the OS directly; there is no `m.FS`': 'C++ dùng trực tiếp hệ điều hành; không có `m.FS`',
    Threads: 'Thread',
    '`-r mt` runs pthreads, with no setup': '`-r mt` chạy pthread, không cần thiết lập',
    'one Node environment per process, so no `worker_threads`':
        'một môi trường Node cho mỗi process, nên không có `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        'Hãy dùng addon cho main process của [Electron](/guide/electron/), cho bộ nhớ native hoặc truy cập hệ thống, hoặc để dùng một thư viện build sẵn mà không cần build gì. Nó không tự động nhanh hơn: có lời gọi nhanh hơn khi là addon và có lời gọi nhanh hơn trên wasm ([đã đo](/guide/performance/#speed)), nên hãy đo khối lượng công việc của bạn trước khi chuyển.',
    'Install `crossbind`, point `paths.output` at `dist` and build with `-e node`:':
        'Cài `crossbind`, trỏ `paths.output` tới `dist` và build với `-e node`:',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker.':
        'Trình tải, `dist/my-app-wasm-wasm32-st-release.node.js`, là CommonJS, nên cả `require` lẫn `import` đều tải được nó. Các lời gọi là đồng bộ: Node.js chạy module mà không cần worker.',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "Cùng bản build đó ghi `dist/node/wasm.mjs`, file export trực tiếp mọi tên có binding: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly': 'Import file header trực tiếp',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Một ứng dụng Node.js cũng có thể import code native theo cách một ứng dụng dùng bundler làm: file header của chính nó, file header của thư viện, một file header `conan:`, một file `.rs` hoặc một crate `cargo:`.',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        'Trong lúc phát triển, hãy khởi động Node qua `crossbind/node/dev`: nó build trước khi ứng dụng khởi động nếu mã nguồn native, cấu hình hoặc các import đã thay đổi. Dòng thứ hai còn khởi động lại ứng dụng khi một file trong `src/native` thay đổi:',
    '`crossbind build -e node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -e node` tìm các import này trong mã nguồn của bạn, tạo binding cho chúng và ghi các hook phục vụ chúng, `dist/node/wasm.register.mjs`. Một ứng dụng đã triển khai khởi động cùng các hook đó và không cần crossbind:',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        'Một import mà bản build không thấy, như một specifier được tính lúc chạy, sẽ lỗi cho đến khi bạn build lại. `require()` một file header cũng hoạt động; hãy đọc các tên của nó sau khi `initNative()` resolve.',
    'Files and threads': 'File và thread',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-r mt` for a multithreaded module, which Node runs with no setup; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` là hệ thống file của host: C++ mở các đường dẫn thật, tương đối so với `process.cwd()`, còn `/memfs/` nằm trong bộ nhớ. Các file dữ liệu mà một thư viện đọc được đặt trong `dist/data`; hãy phát hành chúng cùng trình tải. Build với `-r mt` để có module đa luồng, mà Node chạy không cần thiết lập; `dist/node/wasm.mjs` chỉ dành cho bản build đơn luồng.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        'Addon là code native bên trong process Node: một file `.node` cho mỗi nền tảng và kiến trúc, và một trình tải CommonJS chọn đúng file (trên Linux, còn theo thư viện C).',
    Prebuilt: 'Build sẵn',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        'Mỗi thư viện phát hành addon của nó dưới dạng build sẵn là `@crossbind/extension-<name>-standalone-napi`: không build, không Docker, không crossbind. npm chỉ cài addon cho máy hiện tại. Các package này cần Node.js 22.12 trở lên.',
    'Your own addon': 'Addon của riêng bạn',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `output: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "Hãy build một addon khi ứng dụng có code C++ riêng. Cài host Node-API bên cạnh `crossbind`, giữ `output: 'dist'` trong cấu hình, và build cho nền tảng của máy này với `-p host`:",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/libraries/).':
        'Lệnh đó ghi một addon cho mỗi kiến trúc (như `dist/my-app.darwin-arm64.node`), loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` với mọi tên dùng được, và các file dữ liệu của thư viện trong `dist/data`. Một thư viện cần các package desktop của nó, như `@crossbind/extension-zlib-linux`, được `crossbind add -p` cài; xem [Thư viện build sẵn](/guide/libraries/).',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'Các hook import hoạt động theo cùng cách: khi đã cài `@crossbind/core-embind-napi`, `crossbind/node/dev` build addon thay vì wasm, và một ứng dụng đã triển khai khởi động với `--import ./dist/node/napi.register.mjs`.',
    Platform: 'Nền tảng',
    'Runs on': 'Chạy trên',
    "a Mac with Xcode's command line tools": 'máy Mac có công cụ dòng lệnh của Xcode',
    'macOS 11 or later': 'macOS 11 trở lên',
    'any host, in Docker': 'mọi host, trong Docker',
    'glibc 2.28 or later': 'glibc 2.28 trở lên',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 trở lên (Alpine 3.21 trở lên)',
    'Windows 10 or later': 'Windows 10 trở lên',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p darwin,linux,linuxmusl,win32` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker. To publish addons so npm installs only the one a machine needs, see [Publishing packages](/guide/publishing/#package-types).":
        '`-p host` chọn nền tảng của máy này (trên Linux, `linux` hoặc `linuxmusl` theo thư viện C của nó); `-p darwin,linux,linuxmusl,win32` build cả bốn, mỗi nền tảng cho arm64 và x64. Máy Mac build addon của chính nó mà không cần Docker. Để phát hành addon sao cho npm chỉ cài cái mà máy cần, xem [Phát hành package](/guide/publishing/#package-types).',
    Limits: 'Giới hạn',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**Một môi trường Node cho mỗi process.** Addon không tải lại được trong một worker `worker_threads`; `initNative()` ở đó sẽ reject kèm một lỗi.',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them.':
        '**Addon Linux chỉ tải được trên thư viện C mà nó được build cho.** Hãy phát hành cả `linux` lẫn `linuxmusl` khi ứng dụng có thể chạy trên Alpine; trình tải sẽ chọn giữa hai cái.',
    '**The browser build does not run in Node.** A `-e browser` loader is built for the web only; build with `-e node`.':
        '**Bản build cho trình duyệt không chạy trong Node.** Trình tải `-e browser` chỉ được build cho web; hãy build với `-e node`.',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        'Các ứng dụng hoàn chỉnh: {wasm}, {native} và {standalone}. Mỗi ứng dụng cũng là một template: `{create} my-app Backend Node.js WebAssembly`, với `Node-API` hoặc `Standalone` làm từ cuối.',
};
