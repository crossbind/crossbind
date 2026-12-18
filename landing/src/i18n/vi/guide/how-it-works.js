// The guide's "How it works" page (src/guide/pages/how-it-works.js) in Vietnamese, keyed by its English.
export default {
    'How it works': 'Cách hoạt động',
    'What runs when you build: targets, bridges, the toolchain boundary, and the cache.':
        'Những gì chạy khi bạn build: target, cầu nối, ranh giới toolchain và cache.',
    'You never call the compiler yourself, so it helps to know what a crossbind build does, from `crossbind build` to the files your bundler picks up.':
        'Bạn không bao giờ tự gọi trình biên dịch, nên sẽ hữu ích khi biết một bản build crossbind làm gì, từ `crossbind build` đến các file mà bundler của bạn nhận.',
    'The pipeline': 'Pipeline',
    '**Config.** `crossbind.config.js` is read and merged with the extensions listed by the project and the machine settings in `~/.crossbind/config.json`. Dependencies of dependencies come along; if any is multithreaded, the project builds `mt`.':
        '**Cấu hình.** `crossbind.config.js` được đọc và hợp nhất với các extension mà dự án liệt kê và cài đặt của máy trong `~/.crossbind/config.json`. Dependency của dependency cũng được kéo theo; nếu có cái nào đa luồng, dự án được build dưới dạng `mt`.',
    '**Targets.** CLI options narrow the target matrix to the `{platform, arch, threading, output, buildType}` combinations this machine can build.':
        '**Target.** Các tùy chọn CLI thu hẹp ma trận target xuống các tổ hợp `{platform, arch, threading, output, buildType}` mà máy này build được.',
    '**Library.** Per target, your C++ compiles to a static library with CMake or configure: in Docker for wasm, Android and WASI, through Xcode for iOS.':
        '**Thư viện.** Với mỗi target, code C++ của bạn được biên dịch thành thư viện tĩnh bằng CMake hoặc configure: trong Docker cho wasm, Android và WASI, qua Xcode cho iOS.',
    '**Bridges.** Each imported header becomes a bridge source that registers its bindings; that is what makes classes and functions appear in JavaScript.':
        '**Bridge.** Mỗi file header được import trở thành một file nguồn cầu nối đăng ký các binding của nó; đó là thứ làm class và hàm xuất hiện trong JavaScript.',
    "**Link.** The archives link into the wasm module or the WASI command, a Rust crate's archive is staged, and for iOS, Xcode links the archives the build lists.":
        '**Link.** Các archive được link vào module wasm hoặc lệnh WASI, archive của một crate Rust được chuẩn bị sẵn, và với iOS, Xcode link các archive mà bản build liệt kê.',
    '**Loader.** The JavaScript loader for the runtime environment is written next to the binary.':
        '**Trình tải.** Trình tải JavaScript cho môi trường runtime được ghi bên cạnh binary.',
    'Targets are the unit of work': 'Target là đơn vị công việc',
    'Everything after the config is per target, and the target is in every file name: `myapp-wasm-wasm32-st-release.browser.js` is platform, arch, runtime, build type and runtime environment. So `st` and `mt` builds cannot be confused, and mixing them in one bundle fails loudly.':
        'Mọi thứ sau bước cấu hình đều theo từng target, và target có mặt trong mọi tên file: `myapp-wasm-wasm32-st-release.browser.js` là nền tảng, kiến trúc, runtime, loại build và môi trường runtime. Vì vậy bản build `st` và `mt` không thể bị nhầm lẫn, và trộn chúng trong một bundle sẽ lỗi rõ ràng.',
    'The JavaScript runtime layer': 'Tầng runtime JavaScript',
    'The loader is one core with a small adapter per environment: how files are found (URLs in the browser, the filesystem in Node.js and on the edge), OPFS and file mounting in the browser, and the bridge to a worker. So `initNative()` behaves the same everywhere.':
        'Trình tải là một lõi chung với một adapter nhỏ cho mỗi môi trường: cách tìm file (URL trong trình duyệt, hệ thống file trong Node.js và trên edge), OPFS và mount file trong trình duyệt, và cầu nối tới worker. Vì vậy `initNative()` hoạt động như nhau ở mọi nơi.',
    'Where the toolchain lives': 'Toolchain nằm ở đâu',
    Target: 'Target',
    'Runs in': 'Chạy trong',
    Needs: 'Cần',
    'wasm, Android': 'wasm, Android',
    'the digest-pinned Docker image': 'image Docker được ghim theo digest',
    Docker: 'Docker',
    WASI: 'WASI',
    'Docker, or a local wasi-sdk when configured': 'Docker, hoặc wasi-sdk cục bộ khi được cấu hình',
    'Docker or wasi-sdk 34+': 'Docker hoặc wasi-sdk 34+',
    iOS: 'iOS',
    'the host': 'máy host',
    'macOS, Xcode, CocoaPods': 'macOS, Xcode, CocoaPods',
    Rust: 'Rust',
    "Rust's tool image beside the platform's; the host for iOS and macOS":
        'Image công cụ của Rust bên cạnh image của nền tảng; máy host cho iOS và macOS',
    'Docker; on a Mac, the cargo toolchain': 'Docker; trên máy Mac, toolchain cargo',
    "Docker sees the project's workspace root, the nearest folder up with a `pnpm-workspace.yaml` or a `package.json` that has `workspaces`, else the project folder, and each package linked in from outside it, read-only.":
        'Docker thấy thư mục gốc của workspace của dự án (thư mục gần nhất phía trên có `pnpm-workspace.yaml` hoặc `package.json` chứa `workspaces`, nếu không có thì là thư mục dự án) và mỗi package được liên kết từ bên ngoài nó, ở chế độ chỉ đọc.',
    'Cache and rebuilds': 'Cache và build lại',
    Path: 'Đường dẫn',
    'What it holds': 'Nội dung',
    'Safe to delete': 'Có thể xóa',
    "build cache: CMake output, the project's own archive, generated bridges, generated types":
        'cache build: đầu ra CMake, archive riêng của dự án, bridge được tạo, kiểu được tạo',
    'yes; the next build remakes it': 'có; lần build sau sẽ tạo lại',
    "a library's static archive and headers, which other packages link against":
        'archive tĩnh và file header của một thư viện, mà các package khác link vào',
    'yes, but dependents must rebuild': 'có, nhưng các package phụ thuộc phải build lại',
    'what your app loads': 'những gì ứng dụng của bạn tải',
    yes: 'có',
    'A build is skipped when its output is newer than the sources. In dev, the bundler plugins rebuild when a `.h` or `.cpp` changes.':
        'Một bản build được bỏ qua khi đầu ra của nó mới hơn mã nguồn. Trong lúc phát triển, các plugin bundler build lại khi một file `.h` hoặc `.cpp` thay đổi.',
    'When a change is not picked up': 'Khi một thay đổi không được nhận',
    'Restart the dev server first. A stale artifact almost always means the source is older than the output, or `nativeDir` does not point where you think it does.':
        'Hãy khởi động lại dev server trước. Một artifact cũ hầu như luôn có nghĩa là mã nguồn cũ hơn đầu ra, hoặc `nativeDir` không trỏ tới nơi bạn nghĩ.',
    'The override hierarchy': 'Thứ bậc ghi đè',
    'To change what the build does, use the **highest** layer that works: the higher the layer, the less of the build you own.':
        'Để thay đổi những gì bản build làm, hãy dùng tầng **cao nhất** đáp ứng được: tầng càng cao, phần build bạn phải tự lo càng ít.',
    'Narrow which targets build: `target.{platform, arch, runtime, buildType}`.':
        'Thu hẹp các target được build: `target.{platform, arch, runtime, buildType}`.',
    'Compiler and linker options: `compileFlags` and `linkFlags` take lists or functions of the target.':
        'Tùy chọn compiler và linker: `compileFlags` và `linkFlags` nhận danh sách hoặc hàm của target.',
    'Project-wide: `extensions`, `overrides`, `without`, `platforms`, `output`.':
        'Cho cả dự án: `extensions`, `overrides`, `without`, `platforms`, `output`.',
    'Package authoring: `library.recipe` hooks - source fetch, patches, build parameters, extra libs.':
        'Tạo package: các hook trong `library.recipe` - lấy mã nguồn, patch, tham số build, thư viện bổ sung.',
    'Machine-wide: `~/.crossbind/config.json` (runner, Xcode team, local wasi-sdk).':
        'Toàn máy: `~/.crossbind/config.json` (runner, team Xcode, wasi-sdk cục bộ).',
    'Layers one to three are in [Configuration](/reference/config/crossbind-config/), the fourth in [Publishing packages](/guide/publishing-a-library/#build-hooks). Every layer in full: [Override points](/reference/config/overrides/).':
        'Tầng một đến ba có trong [Cấu hình](/reference/config/crossbind-config/), tầng thứ tư trong [Phát hành package](/guide/publishing-a-library/#build-hooks). Đầy đủ mọi tầng: [Điểm override](/reference/config/overrides/).',
};
