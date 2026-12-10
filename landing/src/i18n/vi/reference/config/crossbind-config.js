// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Vietnamese, keyed by its English.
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
    'Names the output, `lib<name>.a` and `<name>.xcframework`, and the browser folders `/opfs/<name>/` and `/memfs/<name>/`.':
        'Đặt tên cho đầu ra, `lib<name>.a` và `<name>.xcframework`, và các thư mục trình duyệt `/opfs/<name>/` và `/memfs/<name>/`.',
    'your package name, else `crossbindsample`': 'tên package của bạn, nếu không thì `crossbindsample`',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threads/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/). An extension may also be written in the config itself, as an object of the shape a package's `crossbind.extension.js` gives ([Descriptor and roles](/reference/extension-api/descriptor/)).":
        'Thư viện, nguồn package, ngôn ngữ và các extension của một ứng dụng, mỗi thứ là `crossbind.extension.js` của package tương ứng được gọi với các tùy chọn của nó, được `crossbind add` cài và khai báo. Các thư viện riêng của một thư viện đi kèm theo, và một thư viện đa luồng khiến bản build của bạn thành `mt` ([Thread và worker](/guide/threads/#mt)). `cpp({ … })` đưa các file header C và C++ của chính bạn sang JavaScript ([bên dưới](#cpp)), `cargo({ … })` chứa các crate mà `cargo:` import và `conan({ … })` chứa các package mà `conan:` import: xem [Rust](/guide/rust/) và [Conan](/guide/conan/). Một extension cũng có thể được viết ngay trong cấu hình, dưới dạng một object có cấu trúc như `crossbind.extension.js` của một package trả về ([Descriptor và vai trò](/reference/extension-api/descriptor/)).',
    "The libraries and extensions the project leaves out, by name: a library its graph would link, an extension the graph brings, or one of crossbind's own an app has, as `menu`, with what the page calls of it, its commands, stores and installers. An app option one of them reads stops the build. Read in the project being built alone.":
        'Các thư viện và extension mà dự án bỏ ra, theo tên: một thư viện mà đồ thị của nó sẽ link, một extension mà đồ thị mang vào, hoặc một extension riêng của crossbind mà ứng dụng có, như `menu`, cùng những gì trang gọi của nó, các lệnh, cửa hàng và trình cài đặt của nó. Một tùy chọn ứng dụng mà một trong số chúng đọc sẽ làm dừng bản build. Chỉ được đọc trong dự án đang build.',
    none: 'không có',
    "The libraries the project builds from source otherwise than their recipes say, by name, with the recipe's keys, as `zlib: { rebuild: true }` or `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: see [Rebuilding from source](/guide/prebuilt-libraries/#rebuild) and [Customizing a build](/guide/customizing-a-build/). A library's feature its author left out goes here too, as `gdal: { features: { gpsbabel: { getBuildParams } } }`, which the project turns on in gdal's call. Read in the project being built alone: in a library's own build, one that changes a dependency is reported, and stops the build npm runs before publishing.":
        "Các thư viện mà dự án build từ mã nguồn theo cách khác với recipe của chúng, theo tên, với các key của recipe, như `zlib: { rebuild: true }` hoặc `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: xem [Build lại từ mã nguồn](/guide/prebuilt-libraries/#rebuild) và [Tùy chỉnh bản build](/guide/customizing-a-build/). Một feature của thư viện mà tác giả đã bỏ ra cũng đặt ở đây, như `gdal: { features: { gpsbabel: { getBuildParams } } }`, rồi dự án bật nó trong lời gọi của gdal. Chỉ được đọc trong dự án đang build: trong bản build riêng của một thư viện, một mục thay đổi dependency sẽ được báo, và làm dừng bản build mà npm chạy trước khi phát hành.",
    "`crossbind add <package>` installs an extension and lists it in `extensions`; for a library it also installs the platform packages of the project's targets. The extensions an extension brings come with it, in one graph from this list, whose rules are in [The graph](/reference/extension-api/libraries/#the-graph).":
        '`crossbind add <package>` cài một extension và khai báo nó trong `extensions`; với một thư viện, lệnh cũng cài các package nền tảng cho các target của dự án. Các extension mà một extension mang theo đi kèm với nó, trong một đồ thị duy nhất từ danh sách này, có các quy tắc nằm trong [Đồ thị](/reference/extension-api/libraries/#the-graph).',
    "A library's features are its optional parts: a list turns them on, as `gdal({ features: ['jpeg2000'] })`, and `{ curl: false }` turns one off. A prebuilt that lacks what the graph asks for builds from source once, with what every declarer asked for.":
        "Các feature của một thư viện là những phần tùy chọn của nó: một danh sách bật chúng, như `gdal({ features: ['jpeg2000'] })`, và `{ curl: false }` tắt một feature. Một bản build sẵn thiếu những gì đồ thị yêu cầu sẽ được build từ mã nguồn một lần, với những gì mọi bên khai báo đã yêu cầu.",
    "A package source takes its packages as its call's parameters: `conan` a version, a Conan range such as `'[>=1.3 <2]'` or `{ version, options }`, and `cargo` a version or `{ version, features, defaultFeatures }`, bringing `rust` with it. A library or an extension declares its own packages the same way, each source merges what it is handed, and the project decides where two disagree. An undeclared `conan:` or `cargo:` import stops the build. Their options: [conan()](/reference/extension-options/conan/) and [rust() and cargo()](/reference/extension-options/rust/).":
        "Một nguồn package nhận các package của nó làm tham số của lời gọi: `conan` nhận một phiên bản, một khoảng Conan như `'[>=1.3 <2]'` hoặc `{ version, options }`, còn `cargo` nhận một phiên bản hoặc `{ version, features, defaultFeatures }`, và mang `rust` theo. Một thư viện hoặc một extension khai báo package riêng của nó theo cùng cách, mỗi nguồn gộp những gì nó được giao, và dự án quyết định khi hai bên không thống nhất. Một import `conan:` hoặc `cargo:` chưa được khai báo sẽ làm dừng bản build. Các tùy chọn của chúng: [conan()](/reference/extension-options/conan/) và [rust() và cargo()](/reference/extension-options/rust/).",
    Paths: 'Đường dẫn',
    'Always `import.meta.url`.': 'Luôn là `import.meta.url`.',
    'The project root.': 'Thư mục gốc của dự án.',
    'the folder of `config`, else the current folder': 'thư mục của `config`, nếu không thì thư mục hiện tại',
    'A root above the project, for a monorepo (see below).':
        'Một thư mục gốc phía trên dự án, cho monorepo (xem bên dưới).',
    'The C++ source roots, **an array**. Their order sets include precedence. `cpp()` finds headers and SWIG modules here unless its `paths` say otherwise.':
        'Các thư mục gốc chứa mã nguồn C++, **một mảng**. Thứ tự của chúng quyết định độ ưu tiên khi include. `cpp()` tìm file header và module SWIG ở đây trừ khi `paths` của nó chỉ định khác.',
    'The build cache.': 'Cache build.',
    'The staging folder.': 'Thư mục trung gian.',
    'Where the built files go.': 'Nơi đặt các file đã build.',
    'the same as `build`': 'giống `build`',
    'The path of `CMakeLists.txt`. Set it only when your layout differs.':
        'Đường dẫn của `CMakeLists.txt`. Chỉ đặt nó khi cấu trúc thư mục của bạn khác.',
    'They resolve in this order:': 'Chúng được resolve theo thứ tự sau:',
    'With `paths.config`, `paths.project` defaults to its folder.':
        'Khi có `paths.config`, `paths.project` mặc định là thư mục của nó.',
    'A `paths.project` given resolves to an absolute path.':
        'Một `paths.project` được chỉ định sẽ được resolve thành đường dẫn tuyệt đối.',
    'With neither, the project is the current folder.': 'Khi không có cả hai, dự án là thư mục hiện tại.',
    'Every other path, `base`, `cache`, `build`, `output`, `native` and `cmake`, then resolves against `paths.project`.':
        'Mọi đường dẫn khác, `base`, `cache`, `build`, `output`, `native` và `cmake`, sau đó được resolve theo `paths.project`.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker không thấy gì phía trên thư mục dự án. Trong monorepo, hãy trỏ `base` tới thư mục gốc của repository:',
    'C and C++ headers': 'File header C và C++',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        'Các file header của chính bạn được đưa sang JavaScript qua `cpp`, từ `@crossbind/extension-cpp`, được `crossbind add @crossbind/extension-cpp` cài và khai báo. Một thư viện phát hành file header sẽ tự mang nó theo, nên một dự án chỉ import file header của các thư viện của nó không cần khai báo gì thêm. Các thiết lập của nó là tùy chọn trong lời gọi của nó:',
    '[cpp()](/reference/extension-options/cpp/) lists every option, with its default.':
        '[cpp()](/reference/extension-options/cpp/) liệt kê mọi tùy chọn, cùng giá trị mặc định của nó.',
    Target: 'Target',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threads/).":
        "`target` thu hẹp những gì được build. Phần lớn dự án chỉ đặt `runtime`: `'st'` (mặc định) hoặc `'mt'`. `mt` đòi hỏi nhiều hơn ở host; xem [Thread và worker](/guide/threads/).",
    "`'st'`, single-threaded, or `'mt'`, multithreaded wasm, which needs `SharedArrayBuffer`, and so COOP/COEP headers, in a browser's production ([Threads and workers](/guide/threads/)). A library of `extensions` that is `'mt'` makes it `'mt'`.":
        "`'st'`, đơn luồng, hoặc `'mt'`, wasm đa luồng, thứ cần `SharedArrayBuffer`, và do đó cần header COOP/COEP, trong production trên trình duyệt ([Thread và worker](/guide/threads/)). Một thư viện trong `extensions` là `'mt'` sẽ khiến giá trị này thành `'mt'`.",
    "The binary a build makes: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` or `'app'`. Usually unset: the bundler plugins pick their own, and on the command line `-e` picks one or more and wins over this. With neither, `crossbind build` makes only the static archives in `<paths.output>/prebuilt/<target>/`. `'node'` is a wasm module under `-p wasm` and a Node-API addon under `-p darwin`, `linux`, `linuxmusl` or `win32`, and `'native'` an executable on those four. Under `-p wasi`, `'wasi'` is a command and `'http'` a wasi:http service component ([Executables and WASI](/guide/executables/)). `'app'` is an app's host under `-p darwin` or `linux`, an Xcode project under `-p ios` and a Gradle project under `-p android`; set here, it also makes the Vite plugin's build the app's ([Apps](/guide/apps/)).":
        "Binary mà một bản build tạo ra: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` hoặc `'app'`. Thường không đặt: các plugin bundler tự chọn, và trên dòng lệnh `-e` chọn một hoặc nhiều giá trị và được ưu tiên hơn thiết lập này. Khi không có cả hai, `crossbind build` chỉ tạo các static archive trong `<paths.output>/prebuilt/<target>/`. `'node'` là một module wasm với `-p wasm` và một addon Node-API với `-p darwin`, `linux`, `linuxmusl` hoặc `win32`, còn `'native'` là một file thực thi trên bốn nền tảng đó. Với `-p wasi`, `'wasi'` là một command và `'http'` là một service component wasi:http ([File thực thi và WASI](/guide/executables/)). `'app'` là host của ứng dụng với `-p darwin` hoặc `linux`, một dự án Xcode với `-p ios` và một dự án Gradle với `-p android`; khi đặt ở đây, nó cũng khiến bản build của plugin Vite thành bản build của ứng dụng ([Ứng dụng](/guide/apps/)).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Thiết lập chỉ cho một số target. Một mục được áp dụng khi mọi trường nó đặt (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) khớp với target.',
    'An entry applies where each of these it sets matches:':
        'Một phần tử áp dụng ở nơi mọi giá trị nó đặt trong số này đều khớp:',
    "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` or `'win32'`":
        "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` hoặc `'win32'`",
    "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` or `'x64'`":
        "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` hoặc `'x64'`",
    "`'st'` or `'mt'`": "`'st'` hoặc `'mt'`",
    "`'release'` or `'debug'`": "`'release'` hoặc `'debug'`",
    "`'browser'`, `'node'` or `'edge'`": "`'browser'`, `'node'` hoặc `'edge'`",
    'And its `specs`:': 'Và `specs` của nó:',
    'Compiler flags for the sources crossbind compiles itself ([Override points](/reference/config/overrides/)).':
        'Flag trình biên dịch cho các file nguồn mà crossbind tự biên dịch ([Điểm override](/reference/config/overrides/)).',
    '`-s` and `-O` flags for emcc, on wasm alone. They follow the default `-O3`, so `-Oz` or `-Os` wins.':
        'Các flag `-s` và `-O` cho emcc, chỉ trên wasm. Chúng đứng sau `-O3` mặc định, nên `-Oz` hoặc `-Os` được ưu tiên.',
    "Flags added to the link of a wasi command, on platform `'wasi'` alone ([Executables and WASI](/guide/executables/)).":
        "Các flag được thêm vào bước link của một command wasi, chỉ trên nền tảng `'wasi'` ([File thực thi và WASI](/guide/executables/)).",
    "The system libraries the native link of an addon, an executable or an app needs, on every platform but `'wasm'` and `'wasi'`. Dependencies' flags add up.":
        "Các thư viện hệ thống mà bước link native của một addon, một file thực thi hoặc một ứng dụng cần, trên mọi nền tảng trừ `'wasm'` và `'wasi'`. Flag của các dependency được cộng dồn.",
    "Environment variables of the running module. A value may be a function of `(state, target)`, and the app's value wins over a dependency's.":
        'Biến môi trường của module đang chạy. Một giá trị có thể là một hàm của `(state, target)`, và giá trị của ứng dụng được ưu tiên hơn giá trị của dependency.',
    "Data files bundled into the `.data` preload, as `{ 'src-dir': 'dest-dir' }`.":
        "Các file dữ liệu được đóng gói vào phần preload `.data`, dạng `{ 'src-dir': 'dest-dir' }`.",
    '`.a` names left off the link line.': 'Tên các file `.a` bị bỏ khỏi dòng link.',
    "On platform `'wasi'`, `env` and `data` are also the runtime contract of a `-bin` command's runner: data folders become `--dir` preopens, and `env` the guest's environment, where `_CROSSBIND_DATA_PATH_` stands for the mounted `/data`.":
        "Trên nền tảng `'wasi'`, `env` và `data` cũng là hợp đồng runtime của runner cho command `-bin`: các thư mục dữ liệu trở thành preopen `--dir`, và `env` trở thành môi trường của guest, trong đó `_CROSSBIND_DATA_PATH_` đại diện cho `/data` đã được mount.",
    'Its most common use, shipping data files, has its own page: [Data files](/guide/data-files/).':
        'Cách dùng phổ biến nhất của nó, phát hành file dữ liệu, có trang riêng: [File dữ liệu](/guide/data-files/).',
    App: 'Ứng dụng',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [App settings](/reference/app/window/) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`app()` trong `extensions` mô tả một ứng dụng (`target: { runtimeEnv: 'app' }`) bằng các tùy chọn của nó: tên, id, biểu tượng và cửa sổ, các liên kết mở nó và lý do nó đưa ra cho các thiết bị. [Cài đặt ứng dụng](/reference/app/window/) liệt kê mọi tùy chọn. `extensions` cũng liệt kê các extension khác của ứng dụng, mỗi extension được gọi với tùy chọn của nó, như `updater({ url, publicKey })`.",
    'An option given to `app()` that neither crossbind nor an extension the config lists reads stops the build.':
        'Một tùy chọn truyền cho `app()` mà cả crossbind lẫn các extension được cấu hình khai báo đều không đọc sẽ làm dừng bản build.',
    Export: 'Export',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` chỉ quan trọng khi bạn phát hành một package: nó mô tả những gì người dùng package nhận được.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing-a-library/#rust)).":
        "`'cmake'` cho C và C++. Thay vào đó, một crate Rust khai báo `rust({ crate: '.' })` trong `extensions` của nó ([Phát hành package](/guide/publishing-a-library/#rust)).",
    'The `.a` basenames the build makes, one per entry.':
        'Tên gốc của các file `.a` mà bản build tạo ra, một cho mỗi mục.',
    'The include and library folder names inside `dist`.': 'Tên thư mục include và thư mục thư viện bên trong `dist`.',
    "By default only the generated bridge archive links whole, and every other archive is cut down to what the bridge reaches. `true` links every archive whole: on an app, the older layout; in a package's own config, for members that register themselves from static initializers and must never be dropped.":
        'Theo mặc định, chỉ archive cầu nối được tạo ra mới được link toàn bộ, còn mọi archive khác được cắt bớt còn những gì cầu nối chạm tới. `true` link toàn bộ mọi archive: trên một ứng dụng, đó là bố cục cũ; trong cấu hình riêng của một package, dành cho các thành phần tự đăng ký từ static initializer và không bao giờ được bỏ đi.',
    'A library of its own C++:': 'Một thư viện có code C++ riêng:',
    'TypeScript output': 'Đầu ra TypeScript',
    "`'sync'` types the bindings as they are. `'promise'` wraps every generated return type in `Promise<...>`, for an app that runs with `initNative({ useWorker: true })`, or another async bridge, where every call resolves later. Constructors stay typed as sync either way: write `await new X(...)`, which does nothing on a sync runtime and is needed under a worker ([TypeScript](/reference/js/typescript/)).":
        "`'sync'` định kiểu binding đúng như chúng là. `'promise'` bọc mọi kiểu trả về được tạo trong `Promise<...>`, cho một ứng dụng chạy với `initNative({ useWorker: true })`, hoặc một cầu nối async khác, nơi mọi lời gọi resolve sau. Constructor vẫn được định kiểu đồng bộ trong cả hai trường hợp: hãy viết `await new X(...)`, thứ không làm gì trên runtime đồng bộ và là cần thiết khi chạy trong worker ([TypeScript](/reference/js/typescript/)).",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Dành cho người tạo package: ghi một file `.d.ts` cho các file header công khai và thiết lập `package.json`, để các import `<pkg>/<any>.h` có kiểu dữ liệu.',
    'The rest': 'Phần còn lại',
    "The endings of C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'Phần mở rộng của file nguồn C và C++; phần mở rộng của file header và module SWIG thuộc về cpp ([bên trên](#cpp)).',
    'Do not set it here: build hooks live in [crossbind.build.js](/reference/config/crossbind-build/), which is merged in.':
        'Đừng đặt nó ở đây: các hook build nằm trong [crossbind.build.js](/reference/config/crossbind-build/), file được gộp vào.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'Ghi đè bước kiểm tra một target có được bật hay không, mặc định là kiểm tra đầu ra của nó đã tồn tại chưa.',
    "The git tag a published package's source is at, which the relinking steps of an LGPL library link to, as `{repository}/tree/{tag}`. `{name}` and `{version}` are the package's own; a project that tags each release once writes `'v{version}'`. The tag must exist where the repository is public.":
        "Tag git ứng với mã nguồn của một package đã phát hành, nơi các bước relink của một thư viện LGPL liên kết tới, dạng `{repository}/tree/{tag}`. `{name}` và `{version}` là của chính package; một dự án gắn tag mỗi bản phát hành một lần sẽ viết `'v{version}'`. Tag phải tồn tại ở nơi repository được công khai.",
    'The project\'s own WASI command as an npm command: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` makes the `main()` of `src/native`, which `crossbind build -p wasi -e wasi` builds, the npm command `wordfreq-wasi`. It needs `paths: { output: \'dist\' }` and, in `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Executables and WASI](/guide/executables/)).':
        'Command WASI riêng của dự án dưới dạng lệnh npm: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` biến `main()` của `src/native`, thứ `crossbind build -p wasi -e wasi` build, thành lệnh npm `wordfreq-wasi`. Nó cần `paths: { output: \'dist\' }` và, trong `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([File thực thi và WASI](/guide/executables/)).',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see [Override points](/reference/config/overrides/).':
        'Thiết lập của máy (runner, team Xcode, wasi-sdk cục bộ) nằm trong `~/.crossbind/config.json`, không bao giờ nằm trong cấu hình của dự án. Khi có nhiều tầng có thể thay đổi một thiết lập, hãy dùng tầng cao nhất: xem [Điểm override](/reference/config/overrides/).',
    'Not in this file: runtime options': 'Không có trong file này: tùy chọn runtime',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`useWorker: true` trong `crossbind.config.js` không có tác dụng gì. Tùy chọn runtime được đưa vào `initNative`:',
    'Every option is in [Runtime API](/reference/js/init-native/#options). The ones that change behavior most: [Threads and workers](/guide/threads/) and [Files](/guide/files/).':
        'Mọi tùy chọn đều có trong [Runtime API](/reference/js/init-native/#options). Những tùy chọn thay đổi hành vi nhiều nhất: [Thread và worker](/guide/threads/) và [File](/guide/files/).',
};
