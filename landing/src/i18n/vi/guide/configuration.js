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
    'Identity and extensions': 'Danh tính và extension',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        'Đặt tên cho đầu ra (`lib<name>.a`) và thư mục trình duyệt `/opfs/<name>/`.',
    'your package name': 'tên package của bạn',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/).":
        'Thư viện, nguồn package, ngôn ngữ và các extension của một ứng dụng, mỗi thứ là `crossbind.extension.js` của package tương ứng được gọi với các tùy chọn của nó, được `crossbind add` cài và khai báo. Các thư viện riêng của một thư viện đi kèm theo, và một thư viện đa luồng khiến bản build của bạn thành `mt` ([Thread và worker](/guide/threading/#mt)). `cpp({ … })` đưa các file header C và C++ của chính bạn sang JavaScript ([bên dưới](#cpp)), `cargo({ … })` chứa các crate mà `cargo:` import và `conan({ … })` chứa các package mà `conan:` import: xem [Rust](/guide/rust/) và [Conan](/guide/conan/).',
    'A library rebuilt from source with other flags, and the libraries and extensions left out, read in the project being built alone: see [Rebuilding from source](/guide/libraries/#rebuild).':
        'Một thư viện build lại từ mã nguồn với flag khác, cùng các thư viện và extension bị bỏ đi, chỉ được đọc trong dự án đang build: xem [Build lại từ mã nguồn](/guide/libraries/#rebuild).',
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
    'Set it only when your layout differs.': 'Chỉ đặt nó khi cấu trúc thư mục của bạn khác.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker không thấy gì phía trên thư mục dự án. Trong monorepo, hãy trỏ `base` tới thư mục gốc của repository:',
    'C and C++ headers': 'File header C và C++',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        'Các file header của chính bạn được đưa sang JavaScript qua `cpp`, từ `@crossbind/extension-cpp`, được `crossbind add @crossbind/extension-cpp` cài và khai báo. Một thư viện phát hành file header sẽ tự mang nó theo, nên một dự án chỉ import file header của các thư viện của nó không cần khai báo gì thêm. Các thiết lập của nó là tùy chọn trong lời gọi của nó:',
    'The folders of your headers and of your SWIG modules (`.i`), relative to this file.':
        'Các thư mục chứa file header và module SWIG (`.i`) của bạn, tương đối so với file này.',
    'The endings of headers and of SWIG modules.': 'Phần mở rộng của file header và của module SWIG.',
    "Your libraries' headers a package binds whole into its Node.js addons, by path or by package name.":
        'Các file header của thư viện mà một package đưa trọn vẹn vào các addon Node.js của nó, theo đường dẫn hoặc theo tên package.',
    "What SWIG needs to read a library's headers, which the library gives cpp in its own `crossbind.extension.js` and which reach its headers alone: see [Publishing](/guide/publishing/#family).":
        'Những gì SWIG cần để đọc file header của một thư viện, được thư viện đó trao cho cpp trong `crossbind.extension.js` của chính nó và chỉ áp dụng cho file header của nó: xem [Phát hành package](/guide/publishing/#family).',
    Target: 'Target',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target` thu hẹp những gì được build. Phần lớn dự án chỉ đặt `runtime`: `'st'` (mặc định) hoặc `'mt'`. `mt` đòi hỏi nhiều hơn ở host; xem [Thread và worker](/guide/threading/).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Thiết lập chỉ cho một số target. Một mục được áp dụng khi mọi trường nó đặt (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) khớp với target.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        'Cách dùng phổ biến nhất của nó, phát hành file dữ liệu, có trang riêng: [File dữ liệu](/guide/assets/).',
    App: 'Ứng dụng',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [Apps](/guide/apps/#config) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`app()` trong `extensions` mô tả một ứng dụng (`target: { runtimeEnv: 'app' }`) bằng các tùy chọn của nó: tên, id, biểu tượng và cửa sổ, các liên kết mở nó và lý do nó đưa ra cho các thiết bị. [Ứng dụng](/guide/apps/#config) liệt kê mọi tùy chọn. `extensions` cũng liệt kê các extension khác của ứng dụng, mỗi extension được gọi với tùy chọn của nó, như `updater({ url, publicKey })`.",
    Export: 'Export',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` chỉ quan trọng khi bạn phát hành một package: nó mô tả những gì người dùng package nhận được.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing/#rust)).":
        "`'cmake'` cho C và C++. Thay vào đó, một crate Rust khai báo `rust({ crate: '.' })` trong `extensions` của nó ([Phát hành package](/guide/publishing/#rust)).",
    'The `.a` basenames the build makes, one per entry.':
        'Tên gốc của các file `.a` mà bản build tạo ra, một cho mỗi mục.',
    'The include and library folder names inside `dist`.': 'Tên thư mục include và thư mục thư viện bên trong `dist`.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        'Link nguyên mọi archive thay vì bỏ phần code không dùng. Chỉ dùng khi các thành phần tự đăng ký từ các static initializer.',
    'TypeScript output': 'Đầu ra TypeScript',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'` bọc mọi kiểu trả về được tạo ra trong `Promise<...>`, cho các runtime dùng worker.",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Dành cho người tạo package: ghi một file `.d.ts` cho các file header công khai và thiết lập `package.json`, để các import `<pkg>/<any>.h` có kiểu dữ liệu.',
    'The rest': 'Phần còn lại',
    "Which file extensions count as C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'Những phần mở rộng file nào được coi là file nguồn C và C++; phần mở rộng của file header và module SWIG do cpp quyết định ([bên trên](#cpp)).',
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
