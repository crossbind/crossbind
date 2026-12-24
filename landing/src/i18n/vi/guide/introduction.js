// The guide's "Introduction" page (src/guide/pages/introduction.js) in Vietnamese, keyed by its English.
export default {
    Introduction: 'Giới thiệu',
    'What crossbind does, what one import buys you, and where the output runs.':
        'crossbind làm gì, một lần import mang lại cho bạn những gì, và đầu ra chạy ở đâu.',
    'crossbind compiles C++ and Rust into WebAssembly, Node-API addons and native iOS and Android libraries, and hands them to JavaScript as an ordinary module. You import a header; the bindings are generated from it. The same sources also build into apps around a page of yours, and into executables that need no JavaScript.':
        'crossbind biên dịch C++ và Rust thành WebAssembly, addon Node-API và thư viện native iOS và Android, rồi trao chúng cho JavaScript như một module bình thường. Bạn import một file header; binding được tạo ra từ nó. Cùng mã nguồn đó cũng build được thành ứng dụng bao quanh một trang của bạn, và thành file thực thi không cần JavaScript.',
    'No glue code, no second build system. Whatever the header declares (functions, classes, inheritance, overloads, vectors, maps, enums) shows up in JavaScript under the same names.':
        'Không code kết nối, không hệ thống build thứ hai. Mọi thứ file header khai báo (hàm, class, kế thừa, overload, vector, map, enum) đều xuất hiện trong JavaScript với cùng tên.',
    'One import, no glue': 'Một lần import, không code kết nối',
    'Put your C++ in `src/native` and import the header from JavaScript. Call `initNative()` once; after it resolves, everything the header declares is callable. In a browser the module runs in a Web Worker by default, so calls return promises.':
        'Đặt code C++ của bạn trong `src/native` và import file header từ JavaScript. Gọi `initNative()` một lần; sau khi nó resolve, mọi thứ file header khai báo đều gọi được. Trong trình duyệt, theo mặc định module chạy trong một Web Worker, nên các lời gọi trả về promise.',
    'Rust works the same way: import a `.rs` file of the app, or a crates.io crate with `cargo:`. See [Rust](/guide/rust/).':
        'Rust hoạt động theo cùng cách: import một file `.rs` của ứng dụng, hoặc một crate từ crates.io với `cargo:`. Xem [Rust](/guide/rust/).',
    'Libraries you do not have to build': 'Thư viện bạn không phải tự build',
    '16 C and C++ libraries ship prebuilt as `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ and more, built from upstream sources at pinned versions. Install the variant for your platform and import its header; only your own code, the bindings and the final link are compiled.':
        '16 thư viện C và C++ được phát hành dưới dạng build sẵn là `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ và nhiều thư viện khác, build từ mã nguồn gốc ở các phiên bản được ghim. Cài biến thể cho nền tảng của bạn và import file header của nó; chỉ code của bạn, binding và bước link cuối cùng được biên dịch.',
    'One `initNative()` covers every header you import. More in [Prebuilt libraries](/guide/prebuilt-libraries/); every library is listed under [Libraries](/extensions/#libraries).':
        'Một lời gọi `initNative()` bao trùm mọi file header bạn import. Xem thêm ở [Thư viện build sẵn](/guide/prebuilt-libraries/); mọi thư viện đều được liệt kê trong [Thư viện](/extensions/#libraries).',
    'The same import reaches two registries: a Rust crate from [crates.io](/guide/crates-io/) with `cargo:`, and a C or C++ package from [ConanCenter](/guide/conan/) with `conan:`.':
        'Cùng cách import đó đến được hai registry: một crate Rust từ [crates.io](/guide/crates-io/) với `cargo:`, và một package C hoặc C++ từ [ConanCenter](/guide/conan/) với `conan:`.',
    'Where the output runs': 'Đầu ra chạy ở đâu',
    'What is produced': 'Những gì được tạo ra',
    '[Browser](/guide/browser/)': '[Trình duyệt](/guide/browser/)',
    'WebAssembly and a JavaScript loader, through your bundler':
        'WebAssembly và một trình tải JavaScript, qua bundler của bạn',
    '[Node.js](/guide/node/)': '[Node.js](/guide/node/)',
    'WebAssembly, or a native Node-API addon': 'WebAssembly, hoặc một addon Node-API native',
    '[Edge](/guide/edge/)': '[Edge](/guide/edge/)',
    'WebAssembly for Cloudflare Workers, or a `wasi:http` component':
        'WebAssembly cho Cloudflare Workers, hoặc một component `wasi:http`',
    '[Electron](/guide/electron/)': '[Electron](/guide/electron/)',
    'The Node-API addon, loaded in the main process': 'Addon Node-API, được tải trong main process',
    '[Apps](/guide/apps/)': '[Ứng dụng](/guide/apps/)',
    'A macOS, Linux, Windows, iOS or Android app around your page':
        'Một ứng dụng macOS, Linux, Windows, iOS hoặc Android bao quanh trang của bạn',
    '[React Native](/guide/react-native/)': '[React Native](/guide/react-native/)',
    'Native iOS and Android code over JSI, no wasm': 'Code native iOS và Android qua JSI, không có wasm',
    '[Executables](/guide/executables/)': '[File thực thi](/guide/executables/)',
    'Native programs for macOS, Linux and Windows, or a WASI command':
        'Chương trình native cho macOS, Linux và Windows, hoặc một lệnh WASI',
    'Your JavaScript stays the same across these platforms; only the build target changes. Executables and `wasi:http` components run without a JavaScript host.':
        'Code JavaScript của bạn giữ nguyên trên các nền tảng này; chỉ target của bản build thay đổi. File thực thi và component `wasi:http` chạy mà không cần môi trường JavaScript.',
    'What ends up in your bundle': 'Những gì nằm trong bundle của bạn',
    'Only the code your imported headers reach is linked in: two functions of a large library cost those functions, not the whole library. Android is the exception: its builds link whole archives.':
        'Chỉ phần code mà các file header bạn import chạm tới mới được link vào: hai hàm của một thư viện lớn chỉ tốn đúng hai hàm đó, không phải cả thư viện. Android là ngoại lệ: các bản build của nó link nguyên các archive.',
    'What you can tune: [Performance and size](/guide/performance/).':
        'Những gì bạn có thể tinh chỉnh: [Hiệu năng và kích thước](/guide/performance/).',
    'Two ways to use it': 'Hai cách sử dụng',
    '**Write C++ or Rust yourself.** Your own sources in `src/native`, imported by header. Best when the work belongs on the native side: a whole pipeline in one call.':
        '**Tự viết C++ hoặc Rust.** Mã nguồn của bạn trong `src/native`, được import qua file header. Phù hợp nhất khi công việc thuộc về phía native: cả một pipeline trong một lời gọi.',
    "**Call a prebuilt library from JavaScript.** Import the package's header and call it. The quickest start.":
        '**Gọi một thư viện build sẵn từ JavaScript.** Import file header của package và gọi nó. Cách bắt đầu nhanh nhất.',
    'Both use the same `initNative()` and mix freely in one project.':
        'Cả hai đều dùng cùng `initNative()` và kết hợp tự do trong một dự án.',
    'Build time and run time': 'Lúc build và lúc chạy',
    'Two files and one call set crossbind up, each read at its own time:':
        'Hai file và một lời gọi thiết lập crossbind, mỗi thứ được đọc vào thời điểm riêng:',
    "`crossbind.config.js`, read when you build, by `crossbind build` and your bundler's plugin: what to build, for which platforms, with which extensions. Every project has one: [crossbind.config.js](/reference/config/crossbind-config/).":
        '`crossbind.config.js`, được đọc khi bạn build, bởi `crossbind build` và plugin của bundler: build cái gì, cho nền tảng nào, với extension nào. Mọi dự án đều có file này: [crossbind.config.js](/reference/config/crossbind-config/).',
    '`initNative(opts)`, called when your app runs: the worker, the files and the environment the module starts with. Every app calls it: [initNative()](/reference/js/init-native/).':
        '`initNative(opts)`, được gọi khi ứng dụng của bạn chạy: worker, các file và môi trường mà module khởi động cùng. Mọi ứng dụng đều gọi hàm này: [initNative()](/reference/js/init-native/).',
    '`library.recipe`, read when you build, only in a package that wraps a C or C++ library: [Library recipes](/reference/extension-api/libraries/).':
        '`library.recipe`, được đọc khi bạn build, chỉ có trong package bọc một thư viện C hoặc C++: [Recipe của thư viện](/reference/extension-api/libraries/).',
    "An option goes where it is read: `useWorker: true` in `crossbind.config.js` does nothing, as it is an option of `initNative()`. And `useWorker` and `threading: 'mt'` are separate choices: a worker without threads, or threads without a worker.":
        "Một tùy chọn được đặt ở nơi nó được đọc: `useWorker: true` trong `crossbind.config.js` không có tác dụng gì, vì đó là tùy chọn của `initNative()`. Ngoài ra, `useWorker` và `threading: 'mt'` là hai lựa chọn riêng biệt: một worker không có thread, hoặc thread không có worker.",
    'Why crossbind': 'Vì sao chọn crossbind',
    'Beneath the header import, crossbind distributes native libraries for JavaScript runtimes: versioned packages, binaries per target, their dependencies, build recipes and runtime adapters.':
        'Bên dưới việc import file header, crossbind phân phối thư viện native cho các runtime JavaScript: package có phiên bản, binary cho từng target, các dependency của chúng, công thức build và adapter runtime.',
    '**Target-aware distribution.** One package family carries WebAssembly, iOS, Android, desktop and WASI variants, and each build takes only the one for its target.':
        '**Phân phối theo target.** Một họ package mang các biến thể WebAssembly, iOS, Android, desktop và WASI, và mỗi bản build chỉ lấy biến thể cho target của nó.',
    '**Native dependency resolution.** Packages declare their native dependencies, so they are built and linked in the right order.':
        '**Giải quyết dependency native.** Package khai báo các dependency native của chúng, nên chúng được build và link theo đúng thứ tự.',
    '**A reproducible package contract.** Library recipes pin upstream versions, source hashes and licenses.':
        '**Hợp đồng package tái lập được.** Công thức của thư viện ghim phiên bản gốc, hash mã nguồn và giấy phép.',
    '**No hand-written binding glue.** Functions, classes, enums, containers and standard-library types bind from the header you already have.':
        '**Không cần viết code binding bằng tay.** Hàm, class, enum, container và các kiểu của thư viện chuẩn tạo binding từ file header bạn đã có.',
    '**C++ and Rust.** Import your own sources, a `cargo:` crate or a native package the same way.':
        '**C++ và Rust.** Import mã nguồn của bạn, một crate `cargo:` hoặc một package native theo cùng một cách.',
    '**First-party integrations and libraries.** Bundler plugins rebuild only what changed, and prebuilt libraries bring GDAL, SQLite, OpenSSL, GEOS, PROJ and more.':
        '**Integration và thư viện chính chủ.** Plugin bundler chỉ build lại những gì đã thay đổi, và các thư viện build sẵn mang đến GDAL, SQLite, OpenSSL, GEOS, PROJ và nhiều thư viện khác.',
    'When you may not need it': 'Khi bạn có thể không cần nó',
    'A narrower problem may have a simpler answer:': 'Một bài toán hẹp hơn có thể có lời giải đơn giản hơn:',
    "A Node.js project whose Node-API packages already do what it needs can keep them: one of crossbind's libraries is no reason by itself to replace them.":
        'Một dự án Node.js có các package Node-API đã làm được những gì nó cần có thể giữ nguyên chúng: bản thân việc crossbind có sẵn thư viện đó không phải là lý do để thay chúng.',
    "An Electron app can stay on Electron and take its C++ through crossbind as a Node-API addon in its main process ([Electron](/guide/electron/)). A crossbind app runs its page in the system's webview, with no Node.js in it.":
        'Một ứng dụng Electron có thể tiếp tục dùng Electron và đưa C++ vào qua crossbind dưới dạng addon Node-API trong process chính của nó ([Electron](/guide/electron/)). Một ứng dụng crossbind chạy trang của nó trong webview của hệ thống, không có Node.js bên trong.',
    'A small C module for the browser alone may need only Emscripten.':
        'Một module C nhỏ chỉ dành cho trình duyệt có thể chỉ cần Emscripten.',
    'A service your app calls may be simpler than shipping a large native library to every client.':
        'Một dịch vụ mà ứng dụng của bạn gọi tới có thể đơn giản hơn việc phát hành một thư viện native lớn đến mọi client.',
    'Limits worth knowing': 'Những giới hạn cần biết',
    'Browser OPFS needs `useWorker: true`: browsers give synchronous file access only in workers.':
        'OPFS trên trình duyệt cần `useWorker: true`: trình duyệt chỉ cho truy cập file đồng bộ trong worker.',
    "Browser multithread builds (`runtime: 'mt'`) need COOP/COEP headers in production. The thread pool has two workers by default; its size is configurable.":
        "Bản build đa luồng trên trình duyệt (`runtime: 'mt'`) cần các header COOP/COEP trong production. Theo mặc định, thread pool có hai worker; kích thước của nó cấu hình được.",
    'Edge runtimes such as Cloudflare Workers run single-threaded with an in-memory filesystem: no workers, no OPFS.':
        'Các runtime edge như Cloudflare Workers chạy đơn luồng với hệ thống file trong bộ nhớ: không có worker, không có OPFS.',
    'Android builds link whole archives: unused code is not dropped there.':
        'Bản build Android link nguyên các archive: code không dùng đến không bị loại bỏ ở đó.',
    'iOS and macOS builds need Xcode on a Mac, and iOS also CocoaPods. Rust for those platforms needs a local cargo. WASI commands need wasmtime on PATH.':
        'Bản build iOS và macOS cần Xcode trên máy Mac, và iOS còn cần CocoaPods. Rust cho các nền tảng đó cần cargo cục bộ. Lệnh WASI cần wasmtime trong PATH.',
    'crossbind makes no general performance guarantee: speed depends on the workload, the runtime and the data that crosses the native boundary, and a hand-written loop in JIT JavaScript can match the same algorithm in Wasm. [Published comparisons](/compare/) include their method and raw results.':
        'crossbind không đưa ra cam kết chung nào về hiệu năng: tốc độ tùy vào loại công việc, runtime và dữ liệu đi qua ranh giới native, và một vòng lặp viết tay trong JavaScript có JIT có thể ngang bằng cùng thuật toán đó trong Wasm. [Các bài so sánh đã công bố](/compare/) có kèm phương pháp đo và kết quả thô.',
    'crossbind 2.0 is in beta: prereleases carry no compatibility guarantee until the first stable release.':
        'crossbind 2.0 đang ở giai đoạn beta: các bản prerelease không có cam kết tương thích cho đến bản ổn định đầu tiên.',
    'Every option and default is in [Configuration](/reference/config/crossbind-config/), [Runtime API](/reference/js/init-native/) and [CLI](/reference/cli/).':
        'Mọi tùy chọn và giá trị mặc định đều có trong [Cấu hình](/reference/config/crossbind-config/), [Runtime API](/reference/js/init-native/) và [CLI](/reference/cli/).',
    'Where to next': 'Tiếp theo',
    '[Quick start](/guide/quick-start/): from an empty folder to a running app.':
        '[Bắt đầu nhanh](/guide/quick-start/): từ một thư mục trống đến một ứng dụng đang chạy.',
    '[Tutorial](/tutorial/): short steps that run in your browser, with nothing to install.':
        '[Hướng dẫn tương tác](/tutorial/): các bước ngắn chạy trong trình duyệt của bạn, không cần cài gì.',
    '[C++](/guide/cpp/): the rules your headers follow, and the type table.':
        '[C++](/guide/cpp/): các quy tắc mà file header của bạn tuân theo, và bảng kiểu dữ liệu.',
    '[Troubleshooting](/guide/troubleshooting/): the most common errors and their fixes.':
        '[Khắc phục sự cố](/guide/troubleshooting/): các lỗi thường gặp nhất và cách sửa.',
    Guide: 'Hướng dẫn',
    Platform: 'Nền tảng',
};
