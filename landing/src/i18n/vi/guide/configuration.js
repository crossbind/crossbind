// The guide's "Configuration" page (src/guide/pages/configuration.js) in Vietnamese, keyed by its English.
export default {
    Configuration: 'Cấu hình',
    'Everything crossbind.config.js can declare, and how its paths resolve.':
        'Mọi thứ crossbind.config.js có thể khai báo, và cách các đường dẫn của nó được resolve.',
    '`crossbind.config.js` sits at your project root and configures the build. Runtime options go to `initNative(opts)` instead. Most projects need only the lines below.':
        '`crossbind.config.js` nằm ở thư mục gốc của dự án và cấu hình bản build. Các tùy chọn runtime thì đưa vào `initNative(opts)`. Phần lớn dự án chỉ cần các dòng bên dưới.',
    'The minimum': 'Tối thiểu',
    'Always set paths.config': 'Luôn đặt paths.config',
    'Relative paths resolve from this file. Without it, a build started from another folder looks for your sources in the wrong place.':
        'Các đường dẫn tương đối được resolve từ file này. Không có nó, một bản build bắt đầu từ thư mục khác sẽ tìm mã nguồn của bạn sai chỗ.',
    'Identity and dependencies': 'Định danh và dependency',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        'Đặt tên cho đầu ra (`lib<name>.a`) và thư mục trình duyệt `/opfs/<name>/`.',
    'your package name': 'tên package của bạn',
    "Other packages' configs, each imported from a platform variant such as `@crossbind/port-*-wasm/crossbind.config.js`, one per platform you build. Their own dependencies come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)).":
        'Cấu hình của các package khác, mỗi cấu hình được import từ một biến thể nền tảng như `@crossbind/port-*-wasm/crossbind.config.js`, một cho mỗi nền tảng bạn build. Dependency của chúng cũng được kéo theo, và một dependency đa luồng sẽ khiến bản build của bạn là `mt` ([Thread và worker](/guide/threading/#mt)).',
    'What the project takes from outside npm: `packages.cargo` holds the crates `cargo:` imports (crate name and Cargo dependency spec), `packages.conan` the packages `conan:` imports. See [Rust](/guide/rust/) and [Conan](/guide/conan/).':
        'Những gì dự án lấy từ bên ngoài npm: `packages.cargo` chứa các crate mà `cargo:` import (tên crate và đặc tả dependency của Cargo), `packages.conan` chứa các package mà `conan:` import. Xem [Rust](/guide/rust/) và [Conan](/guide/conan/).',
    Paths: 'Đường dẫn',
    'Always `import.meta.url`.': 'Luôn là `import.meta.url`.',
    'The project root.': 'Thư mục gốc của dự án.',
    'the folder of `config`': 'thư mục của `config`',
    'A root above the project, for a monorepo (see below).':
        'Một thư mục gốc phía trên dự án, cho monorepo (xem bên dưới).',
    'The C++ source roots, **an array**. Their order sets include precedence.':
        'Các thư mục gốc chứa mã nguồn C++, **một mảng**. Thứ tự của chúng quyết định độ ưu tiên khi include.',
    'The build cache.': 'Cache build.',
    'The staging folder.': 'Thư mục trung gian.',
    'Where the built files go.': 'Nơi đặt các file đã build.',
    'the same as `build`': 'giống `build`',
    'Set them only when your layout differs.': 'Chỉ đặt chúng khi cấu trúc thư mục của bạn khác.',
    'derived from `native`': 'suy ra từ `native`',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker không thấy gì phía trên thư mục dự án. Trong monorepo, hãy trỏ `base` tới thư mục gốc của repository:',
    Target: 'Target',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target` thu hẹp những gì được build. Phần lớn dự án chỉ đặt `runtime`: `'st'` (mặc định) hoặc `'mt'`. `mt` đòi hỏi nhiều hơn ở host; xem [Thread và worker](/guide/threading/).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Thiết lập chỉ cho một số target. Một mục được áp dụng khi mọi trường nó đặt (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) khớp với target.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        'Cách dùng phổ biến nhất của nó, phát hành file dữ liệu, có trang riêng: [File dữ liệu](/guide/assets/).',
    App: 'Ứng dụng',
    "`app` describes an app (`target: { runtimeEnv: 'app' }`): its name, id, icon and window, the links that open it, the reasons it gives for devices, and its updates. [Apps](/guide/apps/#config) lists every key. `extensions` lists the app's extensions, each from its package's `crossbind.extension.js`.":
        "`app` mô tả một ứng dụng (`target: { runtimeEnv: 'app' }`): tên, id, biểu tượng và cửa sổ của nó, các liên kết mở nó, lý do nó đưa ra khi xin quyền dùng thiết bị, và các bản cập nhật của nó. [Ứng dụng](/guide/apps/#config) liệt kê mọi key. `extensions` liệt kê các extension của ứng dụng, mỗi extension lấy từ `crossbind.extension.js` trong package của nó.",
    Export: 'Export',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` chỉ quan trọng khi bạn phát hành một package: nó mô tả những gì người dùng package nhận được.',
    "`'cmake'` for C and C++, or `'cargo'` for a Rust crate built per platform.":
        "`'cmake'` cho C và C++, hoặc `'cargo'` cho một crate Rust được build theo từng nền tảng.",
    '`cargo` only: the folder that holds `Cargo.toml`.': 'Chỉ cho `cargo`: thư mục chứa `Cargo.toml`.',
    'The `.a` basenames the build makes, one per entry.':
        'Tên gốc của các file `.a` mà bản build tạo ra, một cho mỗi mục.',
    'The include and library folder names inside `dist`.': 'Tên thư mục include và thư mục thư viện bên trong `dist`.',
    'Extra `Vec<T>` classes to expose without touching the Rust source.':
        'Các class `Vec<T>` bổ sung cần cung cấp mà không phải sửa mã nguồn Rust.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        'Link nguyên mọi archive thay vì bỏ phần code không dùng. Chỉ dùng khi các thành phần tự đăng ký từ các static initializer.',
    'TypeScript output': 'Đầu ra TypeScript',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'` bọc mọi kiểu trả về được tạo ra trong `Promise<...>`, cho các runtime dùng worker.",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Dành cho người tạo package: ghi một file `.d.ts` cho các file header công khai và thiết lập `package.json`, để các import `<pkg>/<any>.h` có kiểu dữ liệu.',
    'The rest': 'Phần còn lại',
    'Which file extensions count as headers, sources and SWIG modules.':
        'Những phần mở rộng file nào được coi là file header, file nguồn và module SWIG.',
    'Do not set it here: build hooks live in `crossbind.build.js`, which is merged in.':
        'Đừng đặt nó ở đây: các hook build nằm trong `crossbind.build.js`, file được gộp vào.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'Ghi đè bước kiểm tra một target có được bật hay không, mặc định là kiểm tra đầu ra của nó đã tồn tại chưa.',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see the [override hierarchy](/guide/architecture/#overrides).':
        'Thiết lập của máy (runner, team Xcode, wasi-sdk cục bộ) nằm trong `~/.crossbind/config.json`, không bao giờ nằm trong cấu hình của dự án. Khi có nhiều tầng có thể thay đổi một thiết lập, hãy dùng tầng cao nhất: xem [thứ bậc ghi đè](/guide/architecture/#overrides).',
    'Not in this file: runtime options': 'Không có trong file này: tùy chọn runtime',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`useWorker: true` trong `crossbind.config.js` không có tác dụng gì. Tùy chọn runtime được đưa vào `initNative`:',
    'Every option is in [Runtime API](/guide/runtime-api/#options). The ones that change behavior most: [Threads and workers](/guide/threading/) and [Files](/guide/filesystem/).':
        'Mọi tùy chọn đều có trong [Runtime API](/guide/runtime-api/#options). Những tùy chọn thay đổi hành vi nhiều nhất: [Thread và worker](/guide/threading/) và [File](/guide/filesystem/).',
};
