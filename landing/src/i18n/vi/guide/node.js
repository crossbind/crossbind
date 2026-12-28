// The guide's "Node.js" page (src/guide/pages/node.js) in Vietnamese, keyed by its English.
export default {
    "Bun and Deno":
        "Bun và Deno",
    "After building the addon, preload the generated hooks to import headers and Rust modules. This example uses an Apple silicon Mac. Give Deno FFI access only to the `.node` file for your machine.":
        "Sau khi biên dịch phần bổ trợ, hãy nạp trước các hook đã tạo để nhập tệp tiêu đề và mô-đun Rust. Ví dụ này dùng máy Mac có chip Apple. Chỉ cấp quyền truy cập FFI cho Deno đối với tệp `.node` dành cho máy của bạn.",
    'With an existing addon, use `prebuilt` for [Lambda](/reference/config/crossbind-config/#lambda) or [Vercel](/reference/config/crossbind-config/#vercel). Existing imports from `@crossbind/extension-node-addon/functions` still work.':
        'Nếu đã có addon, bạn có thể dùng `prebuilt` cho [Lambda](/reference/config/crossbind-config/#lambda) hoặc [Vercel](/reference/config/crossbind-config/#vercel). Mã hiện có vẫn có thể nhập từ `@crossbind/extension-node-addon/functions`.',
    "Run `crossbind doctor` to check the handler and its imports. Lambda also needs `zip` on `PATH`.":
        "Chạy `crossbind doctor` để kiểm tra trình xử lý và các mô-đun được nhập. Lambda cũng cần `zip` trong `PATH`.",
    'Lambda and Vercel functions':
        'Hàm Lambda và Vercel',
    'Build a Node.js 24 function for Linux with glibc. For each architecture, `crossbind build -b release` writes a Lambda ZIP and a Vercel directory. Choose the files for the CPU that runs the function.':
        'Build hàm Node.js 24 cho Linux dùng glibc. Với mỗi kiến trúc, `crossbind build -b release` tạo một file ZIP cho Lambda và một thư mục cho Vercel. Chọn các file phù hợp với CPU sẽ chạy hàm.',
    'Export `handler` from `index.mjs` for Lambda and a default HTTP handler from `serve.mjs` for Vercel. Import local headers and Rust files as usual. Check [which dependencies the build can bundle](/reference/config/crossbind-config/#function-dependencies).':
        'Với Lambda, export `handler` từ `index.mjs`. Với Vercel, dùng trình xử lý HTTP làm export mặc định của `serve.mjs`. Import các file header và file Rust cục bộ như bình thường. Xem [những phần phụ thuộc có thể đóng gói](/reference/config/crossbind-config/#function-dependencies).',
    'For a package that loads files at runtime, declare it as a dependency and list each required file relative to its installed directory. The build includes its `package.json` and replaces `{arch}` with `arm64` or `x64`. Supply a Linux glibc Node-API binary for each CPU. `import(name)` in the handler accepts only listed package names.':
        'Nếu một package tải file lúc chạy, hãy khai báo package đó là dependency và liệt kê đường dẫn của từng file cần thiết tính từ thư mục cài đặt package. Khi build, crossbind đóng gói cả file `package.json` của package và thay `{arch}` bằng `arm64` hoặc `x64`. Với mỗi kiến trúc CPU, hãy cung cấp một file nhị phân Node-API cho Linux dùng glibc. Trong trình xử lý, `import(name)` chỉ chấp nhận tên package có trong danh sách.',
    'The build creates the files locally. It does not deploy them.':
        'Quá trình build tạo các file trên máy của bạn và không triển khai chúng.',
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'Chạy C++ trong Node.js dưới dạng WebAssembly hoặc addon Node-API native, và import file header trực tiếp.',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js chạy code C++ của bạn theo hai cách: dưới dạng WebAssembly, một file `.wasm` cho mọi hệ điều hành, hoặc dưới dạng addon Node-API, code native được build cho từng nền tảng. Cả hai đều giữ hợp đồng `initNative()`, nên cùng code ứng dụng chạy được trên cả hai.',
    'Which one': 'Chọn cách nào',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Addon Node-API',
    'one `.wasm` and a loader, for every OS and CPU': 'một file `.wasm` và một trình tải, cho mọi hệ điều hành và CPU',
    'a `.node` file per platform, and a loader that picks one':
        'một file `.node` cho mỗi nền tảng, và một trình tải chọn file phù hợp',
    'Built on': 'Build trên',
    'any machine with Docker': 'bất kỳ máy nào có Docker',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'addon Linux và Windows trong Docker trên mọi host, addon macOS trên máy Mac',
    '`m.FS` reads and writes the host disk': '`m.FS` đọc và ghi ổ đĩa của host',
    'C++ uses the OS directly; there is no `m.FS`': 'C++ dùng trực tiếp hệ điều hành; không có `m.FS`',
    Threads: 'Thread',
    '`-t mt` runs pthreads, with no setup': '`-t mt` chạy pthread, không cần thiết lập',
    'one Node environment per process, so no `worker_threads`':
        'một môi trường Node cho mỗi process, nên không có `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        'Hãy dùng addon cho main process của [Electron](/guide/electron/), cho bộ nhớ native hoặc truy cập hệ thống, hoặc để dùng một thư viện build sẵn mà không cần build gì. Nó không tự động nhanh hơn: có lời gọi nhanh hơn khi là addon và có lời gọi nhanh hơn trên wasm ([đã đo](/guide/performance/#speed)), nên hãy đo khối lượng công việc của bạn trước khi chuyển.',
    'Install `crossbind`, point `outDir` at `dist` and build with `-o node`:':
        'Cài `crossbind`, trỏ `outDir` tới `dist` và build với `-o node`:',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker. In a module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) they return promises.':
        'Trình tải, `dist/my-app-wasm-wasm32-st-release.node.js`, là CommonJS, nên cả `require` lẫn `import` đều tải được nó. Các lời gọi là đồng bộ: Node.js chạy module mà không cần worker. Trong một module được link với [`-sJSPI`](/reference/bindings/cpp/#jspi), chúng trả về promise.',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "Cùng bản build đó ghi `dist/node/wasm.mjs`, file export trực tiếp mọi tên có binding: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly': 'Import file header trực tiếp',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Một ứng dụng Node.js cũng có thể import code native theo cách một ứng dụng dùng bundler làm: file header của chính nó, file header của thư viện, một file header `conan:`, một file `.rs` hoặc một crate `cargo:`.',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        'Trong lúc phát triển, hãy khởi động Node qua `crossbind/node/dev`: nó build trước khi ứng dụng khởi động nếu mã nguồn native, cấu hình hoặc các import đã thay đổi. Dòng thứ hai còn khởi động lại ứng dụng khi một file trong `src/native` thay đổi:',
    '`crossbind build -o node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -o node` tìm các import này trong mã nguồn của bạn, tạo binding cho chúng và ghi các hook phục vụ chúng, `dist/node/wasm.register.mjs`. Một ứng dụng đã triển khai khởi động cùng các hook đó và không cần crossbind:',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        'Một import mà bản build không thấy, như một specifier được tính lúc chạy, sẽ lỗi cho đến khi bạn build lại. `require()` một file header cũng hoạt động; hãy đọc các tên của nó sau khi `initNative()` resolve.',
    'The build reads `import`, `export … from`, `import()` and `require()` with a string literal, in your own `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` and `.cts` files, outside `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` and dot folders. From there:':
        'Bản build đọc `import`, `export … from`, `import()` và `require()` với một string literal, trong các file `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` và `.cts` của bạn, bên ngoài `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` và các thư mục bắt đầu bằng dấu chấm. Từ đó:',
    'A name first imported since the last build, a constant or a function of a dependency, stops Node at the import with `does not provide an export named` until you build again.':
        'Một tên được import lần đầu kể từ lần build trước, một hằng số hoặc một hàm của dependency, sẽ làm Node dừng ở import với `does not provide an export named` cho đến khi bạn build lại.',
    'A `cargo:` or `conan:` import that the config does not declare fails the build.':
        'Một import `cargo:` hoặc `conan:` mà cấu hình không khai báo sẽ làm bản build thất bại.',
    'A relative import needs its file on disk when the app runs, since Node checks that it exists; a package, `conan:` or `cargo:` import does not.':
        'Một import tương đối cần file của nó có trên đĩa khi ứng dụng chạy, vì Node kiểm tra file đó có tồn tại; import package, `conan:` hoặc `cargo:` thì không cần.',
    '`require()` takes the whole module, so the header binds every constant and function it has.':
        '`require()` lấy toàn bộ module, nên mọi hằng số và hàm trong file header đều dùng được trong JavaScript.',
    'A build whose sources import nothing native writes no hooks, and removes those an earlier build wrote.':
        'Một bản build có mã nguồn không import gì native sẽ không ghi hook nào, và xóa các hook mà một bản build trước đã ghi.',
    '`crossbind/node/dev` writes the build\'s output to stderr, and a build that fails stops the app with its error; a start with nothing changed costs a few tens of milliseconds. A running process cannot swap the binary it loaded: a native import added while the app runs takes a restart, which `--watch` does, and a dependency rebuilt in place takes a `crossbind build`. A command that starts Node itself takes the hooks as `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.':
        '`crossbind/node/dev` ghi đầu ra của bản build vào stderr, và một bản build thất bại sẽ dừng ứng dụng cùng lỗi của nó; một lần khởi động không có gì thay đổi chỉ tốn vài chục mili giây. Một process đang chạy không thể thay binary nó đã tải: một import native được thêm khi ứng dụng đang chạy cần khởi động lại, việc mà `--watch` làm, và một dependency được build lại tại chỗ cần một lần `crossbind build`. Một lệnh tự khởi động Node nhận các hook qua `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.',
    'Files and threads': 'File và thread',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-t mt` for a multithreaded module, which Node runs with no setup, though its first `initNative()` takes longer while the worker threads start; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` là hệ thống file của host: C++ mở các đường dẫn thật, tương đối so với `process.cwd()`, còn `/memfs/` nằm trong bộ nhớ. Các file dữ liệu mà một thư viện đọc được đặt trong `dist/data`; hãy phát hành chúng cùng loader. Build với `-t mt` để có module đa luồng, mà Node chạy không cần thiết lập, dù lần `initNative()` đầu tiên lâu hơn trong khi các worker thread khởi động; `dist/node/wasm.mjs` chỉ dành cho bản build đơn luồng.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        'Addon là code native bên trong process Node: một file `.node` cho mỗi nền tảng và kiến trúc, và một trình tải CommonJS chọn đúng file (trên Linux, còn theo thư viện C).',
    Prebuilt: 'Build sẵn',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        'Mỗi thư viện phát hành addon của nó dưới dạng build sẵn là `@crossbind/extension-<name>-standalone-napi`: không build, không Docker, không crossbind. npm chỉ cài addon cho máy hiện tại. Các package này cần Node.js 22.12 trở lên.',
    'Your own addon': 'Addon của riêng bạn',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `outDir: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "Hãy build một addon khi ứng dụng có code C++ riêng. Cài host Node-API bên cạnh `crossbind`, giữ `outDir: 'dist'` trong cấu hình, và build cho nền tảng của máy này với `-p host`:",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`; a debug build (`-b debug`) writes `my-app.native.debug.cjs` and `.debug.node` addons. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/prebuilt-libraries/).':
        'Lệnh đó ghi một addon cho mỗi kiến trúc (như `dist/my-app.darwin-arm64.node`), loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` với mọi tên dùng được trong JavaScript, và các file dữ liệu của thư viện trong `dist/data`; một bản build debug (`-b debug`) ghi `my-app.native.debug.cjs` và các addon `.debug.node`. Một thư viện cần các package desktop của nó, như `@crossbind/extension-zlib-linux`, được `crossbind add -p` cài; xem [Thư viện build sẵn](/guide/prebuilt-libraries/).',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'Các hook import hoạt động theo cùng cách: khi đã cài `@crossbind/core-embind-napi`, `crossbind/node/dev` build addon thay vì wasm, và một ứng dụng đã triển khai khởi động với `--import ./dist/node/napi.register.mjs`.',
    'Runs on': 'Chạy trên',
    "a Mac with Xcode's command line tools": 'máy Mac có công cụ dòng lệnh của Xcode',
    'macOS 11 or later': 'macOS 11 trở lên',
    'any host, in Docker': 'mọi host, trong Docker',
    'glibc 2.28 or later': 'glibc 2.28 trở lên',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 trở lên (Alpine 3.21 trở lên)',
    'Windows 10 or later': 'Windows 10 trở lên',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p macos,linux,linuxmusl,windows` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker.":
        '`-p host` chọn nền tảng của máy này (trên Linux, `linux` hoặc `linuxmusl` theo thư viện C của nó); `-p macos,linux,linuxmusl,windows` build cả bốn, mỗi nền tảng cho arm64 và x64. Máy Mac build addon của chính nó mà không cần Docker.',
    "A Linux or Windows addon carries its C++ runtime; a macOS addon uses the system's. A Windows addon also carries parts of the mingw-w64 runtime and winpthreads, whose licenses ask for their notices when you distribute it: `crossbind licenses --platform windows --notices` lists them.":
        'Một addon Linux hoặc Windows mang theo runtime C++ của nó; một addon macOS dùng runtime của hệ thống. Một addon Windows còn mang theo một phần runtime mingw-w64 và winpthreads, có giấy phép yêu cầu kèm thông báo khi bạn phân phối nó: `crossbind licenses --platform windows --notices` liệt kê chúng.',
    "Rust, a `.rs` file or a `cargo:` crate, builds in Docker for Linux and Windows. A macOS addon builds it with this machine's Rust and the cargo target of each architecture, as `rustup target add x86_64-apple-darwin` on an arm64 Mac.":
        'Rust, một file `.rs` hoặc một crate `cargo:`, được build trong Docker cho Linux và Windows. Một addon macOS build nó bằng Rust của máy này và target cargo của từng kiến trúc, như `rustup target add x86_64-apple-darwin` trên một máy Mac arm64.',
    'Publish addons as packages': 'Phát hành addon dưới dạng package',
    'To publish a library so that npm installs only the addon a machine needs, split it as the `@crossbind/extension-<name>-standalone-napi` packages are:':
        'Để phát hành một thư viện sao cho npm chỉ cài addon mà một máy cần, hãy tách nó như các package `@crossbind/extension-<name>-standalone-napi`:',
    'One package per platform you publish for, named `<package>-<platform>-<arch>`, as `my-lib-linux-x64`. It sets `os`, `cpu` and, on Linux, `libc`, points `main` at its addon in `dist`, and builds it itself: `crossbind build -p linux -a x64 -o node-addon -b release`. Its `crossbind.config.js` binds what the package users install binds.':
        'Một package cho mỗi nền tảng bạn phát hành, đặt tên `<package>-<platform>-<arch>`, như `my-lib-linux-x64`. Nó đặt `os`, `cpu` và, trên Linux, `libc`, trỏ `main` đến addon của nó trong `dist`, và tự build addon đó: `crossbind build -p linux -a x64 -o node-addon -b release`. `crossbind.config.js` của nó đưa sang JavaScript đúng những gì package mà người dùng cài đưa sang.',
    'The package users install lists those in `optionalDependencies`. Its build, `crossbind build -p <platforms> -o node-addon -b release`, links no addon: it writes the loader, `dist/node/napi.mjs` with its types, and the data.':
        'Package mà người dùng cài liệt kê các package đó trong `optionalDependencies`. Bản build của nó, `crossbind build -p <platforms> -o node-addon -b release`, không link addon nào: nó ghi loader, `dist/node/napi.mjs` cùng các kiểu của nó, và dữ liệu.',
    "List as many platforms as you publish for. On a machine none of them covers, `initNative()` rejects, naming the platforms the package has addons for. `crossbind licenses -o node --package`, with `--platform <platform>` for one platform, writes each package's `LICENSE`, `sbom.cdx.json` and `license` field.":
        'Liệt kê đủ mọi nền tảng bạn phát hành. Trên một máy không nền tảng nào bao phủ, `initNative()` bị reject và nêu các nền tảng mà package có addon. `crossbind licenses -o node --package`, với `--platform <platform>` cho một nền tảng, ghi `LICENSE`, `sbom.cdx.json` và trường `license` của mỗi package.',
    Limits: 'Giới hạn',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**Một môi trường Node cho mỗi process.** Addon không tải lại được trong một worker `worker_threads`; `initNative()` ở đó sẽ reject kèm một lỗi.',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them, while a glibc addon loaded by hand under musl crashes the process.':
        '**Addon Linux chỉ tải được trên thư viện C mà nó được build cho.** Hãy phát hành cả `linux` lẫn `linuxmusl` khi ứng dụng có thể chạy trên Alpine; loader sẽ chọn giữa hai bản, còn một addon glibc được tải bằng tay dưới musl sẽ làm process bị crash.',
    '**The browser build does not run in Node.** A `-o browser` loader is built for the web only; build with `-o node`.':
        '**Bản build cho trình duyệt không chạy trong Node.** Trình tải `-o browser` chỉ được build cho web; hãy build với `-o node`.',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        'Các ứng dụng hoàn chỉnh: {wasm}, {native} và {standalone}. Mỗi ứng dụng cũng là một template: `{create} my-app Backend Node.js WebAssembly`, với `Node-API` hoặc `Standalone` làm từ cuối.',
    Output: 'Đầu ra',
    Files: 'File',
    Platform: 'Nền tảng',
};
