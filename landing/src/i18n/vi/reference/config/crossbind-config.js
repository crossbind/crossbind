// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Vietnamese, keyed by its English.
export default {
    Configuration: 'Cấu hình',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        'Đặt giá trị build mặc định trong crossbind.config.js hoặc crossbind.config.mjs ở thư mục gốc của dự án.',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        'Đặt giá trị build mặc định trong `crossbind.config.js` hoặc `crossbind.config.mjs` ở thư mục gốc của dự án. File export một object. Tùy chọn runtime thuộc về [initNative](/reference/js/init-native/).',
    'A browser project': 'Một dự án cho trình duyệt',
    'Project and extensions': 'Dự án và extension',
    'Base name for files. Defaults to the package name without its scope.':
        'Tên cơ sở cho các file. Mặc định là tên package không kèm scope.',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        'Một mảng descriptor của extension hoặc một hàm của `{ platform }` trả về mảng đó. Import package và gọi export mặc định của nó với các tùy chọn của nó.',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "Tên các extension cần bỏ, ví dụ `['deb', 'zip']`. Một package bắt buộc có thể làm lựa chọn đó không hợp lệ.",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        'Thay đổi [cài đặt của thư viện](/reference/config/overrides/) theo tên extension.',
    Directories: 'Thư mục',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        'Một thư mục hoặc danh sách thư mục chứa mã nguồn native. Đường dẫn tương đối so với dự án.',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        'Thư mục cho các file hoàn chỉnh. Mặc định là `dist`. Dùng `release` cho ứng dụng có công cụ web ghi vào `dist`. Hai thư mục phải tách biệt, kể cả qua symlink.',
    'C++ sources': 'Mã nguồn C++',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "Cung cấp cho [extension C++](/reference/extension-options/cpp/) các thư mục bổ sung, ví dụ `cpp({ headerDir: ['include'] })`.",
    Targets: 'Target',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        'Một tên hoặc danh sách. Các lựa chọn có sẵn gồm `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` và `wasi-http`. Extension có thể thêm đầu ra như `app` và `react-native`.',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        'Danh sách nền tảng. Dùng `host` cho máy này hoặc chọn `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` hoặc `wasi`.',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        'Một kiến trúc, một mảng hoặc một hàm chọn kiến trúc. Ứng dụng macOS mặc định kết hợp arm64 và x64.',
    'Select `st` or `mt`, or an array, for outputs that support a choice.':
        'Chọn `st` hoặc `mt`, hoặc một mảng, cho các đầu ra cho phép lựa chọn.',
    'Settings that vary by target': 'Cài đặt thay đổi theo target',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        'Các cài đặt sau cũng nhận hàm của target. Trả về `null` hoặc `undefined` sẽ giữ cài đặt ở giá trị mặc định cho target đó. Hãy cho cài đặt dạng giá trị cố định một giá trị đúng kiểu đã khai báo.',
    'List of compiler arguments for project sources.': 'Danh sách đối số compiler cho mã nguồn của dự án.',
    'List of linker arguments.': 'Danh sách đối số linker.',
    'Map environment names to string values.': 'Ánh xạ tên biến môi trường sang giá trị chuỗi.',
    'Map data files to their destinations in the build.': 'Ánh xạ file dữ liệu sang đích của chúng trong bản build.',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "Tên hoặc tiền tố kết thúc bằng `*` để chuyển tiếp cho chương trình WASI. Chỉ dự án ứng dụng mới có thể cho phép mọi biến bằng `['*']`.",
    'Apps and stores': 'Ứng dụng và cửa hàng',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "Chọn công cụ theo tên khi nhiều công cụ có file cấu hình. Với bản build tùy chỉnh, hãy cung cấp mảng lệnh như `['node', 'build.mjs']`.",
    'List of store names to use by default for upload, release and store commands.':
        'Danh sách tên cửa hàng mà các lệnh tải lên, phát hành và cửa hàng dùng mặc định.',
    'An explicit `page` applies to all page outputs. Omit it to let each static output use its own `source` alongside your bundler. In `files`, list exact relative paths with stable ASCII filenames and no spaces.':
        'Khi đặt `page`, giá trị này áp dụng cho mọi đầu ra trang. Bỏ qua để mỗi đầu ra tĩnh dùng `source` riêng cùng trình đóng gói. Trong `files`, liệt kê chính xác đường dẫn tương đối với tên tệp ASCII cố định không có dấu cách.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'Extension đầu ra khai báo những gì nó tạo ra. Đặt danh tính và tùy chọn hiển thị của ứng dụng trong [app()](/reference/app/window/). Đặt archive và chi tiết recipe của thư viện trong [library](/reference/extension-api/libraries/).',
    QuickJS: 'QuickJS',
    'Use the [QuickJS extension](/extensions/quickjs/) to build a release executable on macOS or for Linux ARM64. Supply a Rust file, a C++ header with declarations in `quickjs_api`, or both. This example uses Rust on an Apple silicon Mac.':
        'Dùng [extension QuickJS](/extensions/quickjs/) để tạo file thực thi bản release trên macOS hoặc cho Linux ARM64. Bạn có thể cung cấp file Rust, file header C++ chứa các khai báo trong namespace `quickjs_api` hoặc cả hai. Ví dụ này dùng Rust trên máy Mac có chip Apple silicon.',
    'The script prints `42`. Each script runs in its own context. For C++ add `header` to `quickjs()` and list the source folders in `nativeDir`.':
        'Script in ra `42`. Mỗi script chạy trong một ngữ cảnh riêng. Để dùng C++, hãy thêm `header` vào `quickjs()` và liệt kê các thư mục mã nguồn trong `nativeDir`.',
    'QuickJS runs queued promise jobs. Top-level `await` must finish without external events.':
        'QuickJS chạy các tác vụ Promise trong hàng đợi. Ở cấp cao nhất, `await` phải hoàn tất mà không cần sự kiện bên ngoài.',
    'Set `CROSSBIND_QUICKJS_CACHE` to an absolute directory outside `node_modules` to store the QuickJS source archive. The default is `~/.crossbind/cache/quickjs`.':
        'Để lưu tệp nén chứa mã nguồn QuickJS, hãy đặt `CROSSBIND_QUICKJS_CACHE` thành đường dẫn tuyệt đối đến một thư mục bên ngoài `node_modules`. Đường dẫn mặc định là `~/.crossbind/cache/quickjs`.',
    'AWS Lambda': 'AWS Lambda',
    'The [Lambda extension](/extensions/lambda/) packages `index.mjs` as `index.handler`. Use `handler` to select a different source file. Omit `prebuilt` to [build from source](/guide/node/#functions).':
        '[Tiện ích Lambda](/extensions/lambda/) đóng gói `index.mjs` với điểm vào `index.handler`. Dùng `handler` để chọn tệp nguồn khác. Bỏ `prebuilt` để [biên dịch từ mã nguồn](/guide/node/#functions).',
    'For Lambda and Vercel, `prebuilt` is a directory relative to the project root. For each `{arch}`, include `<name>.linux-<arch>.node`, `<name>.native.cjs` and any `data/` files. Replace `<name>` with the project name.':
        'Với Lambda và Vercel, `prebuilt` chỉ định thư mục theo đường dẫn tương đối từ thư mục gốc của dự án. Với mỗi `{arch}`, hãy thêm `<name>.linux-<arch>.node`, `<name>.native.cjs` và các tệp trong `data/` nếu có. Thay `<name>` bằng tên dự án.',
    'Lambda and Vercel dependencies': 'Các phần phụ thuộc của Lambda và Vercel',
    'In installed dependencies, the build bundles JavaScript and JSON loaded by `import` or `require` with literal paths. `#imports` must resolve to files inside the same package. Project code cannot import relative `.json` files.':
        'Trong các phần phụ thuộc đã cài đặt, quá trình dựng đóng gói JavaScript và JSON được tải bằng `import` hoặc `require` với đường dẫn ghi trực tiếp dưới dạng chuỗi. `#imports` phải trỏ đến tệp trong cùng gói. Mã dự án không thể nhập tệp `.json` bằng đường dẫn tương đối.',
    'Use `runtimePackages` for packages that read files at runtime, compute `require` paths or use `__dirname` or `__filename`. Map each direct dependency to package-relative files. The build includes `package.json` automatically and expands `{arch}` to the target CPU.':
        'Dùng `runtimePackages` cho các gói đọc tệp khi chạy, tạo đường dẫn cho `require` hoặc dùng `__dirname` hay `__filename`. Ánh xạ mỗi phần phụ thuộc trực tiếp tới các đường dẫn tệp tương đối so với gói. Quá trình dựng tự động thêm `package.json` và thay `{arch}` bằng kiến trúc CPU đích.',
    'For a JSON file in `runtimePackages`, use `with { type: \'json\' }` in the ESM import. JSON exports only `default`.':
        'Khi nhập tệp JSON trong `runtimePackages` bằng ESM, hãy dùng `with { type: \'json\' }`. JSON chỉ xuất `default`.',
    'Only handlers built with `prebuilt` can import bindings from the virtual module `crossbind/native`. Node.js cannot load it directly. These examples use an addon that exports `rustDouble`.':
        'Chỉ những hàm xử lý được biên dịch với `prebuilt` mới có thể nhập liên kết từ mô-đun ảo `crossbind/native`. Node.js không thể tải trực tiếp mô-đun này. Các ví dụ sau dùng addon xuất `rustDouble`.',
    Vercel: 'Vercel',
    'The [Vercel extension](/extensions/vercel/) bundles the default export of `serve.mjs` for the Node.js runtime. Set `handler` to change the source file. Each architecture gets its own Build Output API v3 directory.':
        '[Tiện ích Vercel](/extensions/vercel/) đóng gói phần xuất mặc định của `serve.mjs` cho môi trường chạy Node.js. Đặt `handler` để đổi tệp nguồn. Mỗi kiến trúc có một thư mục Build Output API v3 riêng.',
    'Raspberry Pi': 'Raspberry Pi',
    'The [Raspberry Pi extension](/extensions/raspberry-pi/) builds a fullscreen Linux ARM64 kiosk as a Debian package. `labwc: true` writes a separate `.labwc` snippet and leaves autostart unchanged. For an existing app with a bundler, use `piDeb()` and set `without` to `["deb", "tar-gz"]`.':
        '[Tiện ích Raspberry Pi](/extensions/raspberry-pi/) tạo gói Debian cho ứng dụng kiosk toàn màn hình trên Linux ARM64. `labwc: true` ghi một đoạn cấu hình vào tệp `.labwc` riêng và giữ nguyên thiết lập tự khởi động. Nếu ứng dụng của bạn đã dùng công cụ đóng gói, hãy gọi `piDeb()` và đặt `without` thành `["deb", "tar-gz"]`.',
    'In `piKiosk()`, use a synchronous `prepare(directory)` to edit only the listed copies.':
        'Trong `piKiosk()`, dùng hàm đồng bộ `prepare(directory)` để chỉ sửa bản sao của các tệp trong danh sách.',
    FreeBSD: 'FreeBSD',
    'The [FreeBSD extension](/extensions/freebsd/) uses Clang on FreeBSD amd64. To cross-compile, put `clang`, `clang++` and `ld.lld` on `PATH`. Set `CROSSBIND_FREEBSD_SYSROOT` or the `sysroot` option to the absolute path of an extracted FreeBSD 14.4 amd64 base system.':
        '[Tiện ích FreeBSD](/extensions/freebsd/) dùng Clang trên FreeBSD amd64. Để biên dịch chéo, hãy thêm `clang`, `clang++` và `ld.lld` vào `PATH`. Đặt `CROSSBIND_FREEBSD_SYSROOT` hoặc tùy chọn `sysroot` thành đường dẫn tuyệt đối đến hệ thống cơ sở FreeBSD 14.4 amd64 đã giải nén.',
    'Fastly Compute': 'Fastly Compute',
    'The [Fastly extension](/extensions/fastly/) packages an HTTP handler locally. Match the project name in `fastly.toml`. A prebuilt Wasm module must export `_start` and import `fastly_http_resp.send_downstream`.':
        '[Extension Fastly](/extensions/fastly/) đóng gói trình xử lý HTTP ngay trên máy của bạn. Đặt tên dự án trùng với tên trong `fastly.toml`. Module Wasm đã build sẵn phải export `_start` và import `fastly_http_resp.send_downstream`.',
    'The build downloads missing archives and checks their hashes before running `Fastly CLI 18.0.0` and, for C++, `WASI SDK 35`. Rust builds also fetch the `wasm32-wasip1` standard library.':
        'Quá trình dựng tải các tệp nén còn thiếu và kiểm tra mã băm trước khi chạy `Fastly CLI 18.0.0` và, với C++, cả `WASI SDK 35`. Bản dựng Rust còn tải thư viện chuẩn cho `wasm32-wasip1`.',
    'Run `npx crossbind build` to create `handler.tar.gz`. To build from source, select `fastly-cpp` for `main.cpp` or `fastly-rust` for `main.rs` with `Cargo.toml` and `Cargo.lock`. Override these paths with `cpp` or `rust` and list additional source files in `inputs`.':
        'Chạy `npx crossbind build` để tạo `handler.tar.gz`. Khi build từ mã nguồn, chọn `fastly-cpp` để dùng `main.cpp` hoặc `fastly-rust` để dùng `main.rs` cùng với `Cargo.toml` và `Cargo.lock`. Dùng `cpp` hoặc `rust` để thay đổi các đường dẫn này và liệt kê các file mã nguồn bổ sung trong `inputs`.',
    '`fastly-rust` requires Rust 1.99.1. To change the cache directory from `~/.crossbind/cache/fastly`, set `CROSSBIND_FASTLY_CACHE` to an absolute path. With `CROSSBIND_FASTLY_OFFLINE=1`, missing archives stop the build and Cargo uses `--frozen`.':
        '`fastly-rust` yêu cầu Rust 1.99.1. Để đổi thư mục bộ nhớ đệm mặc định `~/.crossbind/cache/fastly`, hãy đặt `CROSSBIND_FASTLY_CACHE` thành một đường dẫn tuyệt đối. Với `CROSSBIND_FASTLY_OFFLINE=1`, quá trình dựng dừng lại nếu thiếu tệp nén và Cargo dùng `--frozen`.',
    'Browser extensions': 'Tiện ích mở rộng trình duyệt',
    'The [browser extension package](/extensions/web-extension/) copies the files you list from `source`. Include a Manifest V3 popup and service worker. Firefox uses the worker as a background script. Declare the data your extension actually collects.':
        '[Gói tiện ích mở rộng trình duyệt](/extensions/web-extension/) sao chép các file bạn liệt kê từ `source`. Hãy đưa cửa sổ bật lên và service worker theo chuẩn Manifest V3 vào gói. Firefox dùng service worker này làm script chạy nền. Hãy khai báo những dữ liệu mà tiện ích thực sự thu thập.',
    'Put `zip` on `PATH` for Chrome and Firefox. All three browsers use the offline profile. Set `connect-src \'self\'` and `script-src \'self\' \'wasm-unsafe-eval\'` exactly as shown.':
        'Với Chrome và Firefox, thêm `zip` vào `PATH`. Cả ba trình duyệt dùng cấu hình ngoại tuyến. Đặt `connect-src \'self\'` và `script-src \'self\' \'wasm-unsafe-eval\'` đúng như ví dụ.',
    'Run `npx crossbind build` to create the two ZIPs and a Firefox source archive. On macOS with Xcode, also import `safari`, add `safari` to `output` and add the following call to `extensions`. Supply a 1024 × 1024 PNG at the project root. Both the macOS and iOS apps are unsigned.':
        'Chạy `npx crossbind build` để tạo hai file ZIP và một file lưu trữ mã nguồn cho Firefox. Trên macOS đã cài Xcode, hãy import thêm `safari`, thêm `safari` vào `output` rồi thêm lời gọi sau vào `extensions`. Đặt một ảnh PNG kích thước 1024 × 1024 pixel ở thư mục gốc của dự án. Cả ứng dụng macOS và iOS đều chưa được ký.',
    'All three extensions can edit the staged files and manifest in `prepare(directory, context, manifest)`. Return `{ files: [...] }` listing any new files.':
        'Cả ba tiện ích đều có thể sửa các bản sao tệp và tệp kê khai trong `prepare(directory, context, manifest)`. Trả về `{ files: [...] }` liệt kê các tệp mới.',
    Figma: 'Figma',
    'The [Figma extension](/extensions/figma/) copies the listed files to `figma/`. Set `main` to `code.js` and `ui` to `ui.html` in `src/manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in the UI script.':
        '[Tiện ích mở rộng Figma](/extensions/figma/) sao chép các file trong danh sách vào `figma/`. Trong `src/manifest.json`, đặt `main` thành `code.js` và `ui` thành `ui.html`. Chèn `new Uint8Array([/* crossbind.wasm */])` đúng một lần vào script giao diện.',
    Obsidian: 'Obsidian',
    'The [Obsidian extension](/extensions/obsidian/) names the plugin folder after the `id` in `manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in `main.js`. Omit `styles.css` from `files` if unused.':
        '[Tiện ích mở rộng Obsidian](/extensions/obsidian/) dùng giá trị `id` trong `manifest.json` để đặt tên thư mục plugin. Chèn `new Uint8Array([/* crossbind.wasm */])` đúng một lần vào `main.js`. Nếu không dùng `styles.css`, hãy bỏ file này khỏi `files`.',
    'Figma and Obsidian accept a `wasm` path relative to `root` or a function that takes the build context and returns a `Uint8Array`, optionally through a promise. Omit `wasm` if the script already contains the bytes.':
        'Với Figma và Obsidian, `wasm` nhận đường dẫn tương đối so với `root` hoặc một hàm nhận ngữ cảnh build và trả về `Uint8Array` trực tiếp hoặc qua Promise. Bỏ qua `wasm` nếu script đã chứa các byte đó.',
    'VS Code': 'VS Code',
    'The [VS Code extension](/extensions/vscode/) uses `vsce` on `PATH` to build two VSIX packages. First bundle the scripts named by `main` and `browser` in `package.json`. Each package includes its script and the shared `files`. List extra assets under `host` or `web`.':
        '[Tiện ích mở rộng VS Code](/extensions/vscode/) dùng `vsce` có trong `PATH` để tạo hai package VSIX. Trước tiên, hãy đóng gói các script được chỉ định bằng `main` và `browser` trong `package.json`. Mỗi package chứa script riêng và các file dùng chung trong `files`. Liệt kê các file bổ sung trong `host` hoặc `web`.',
    'Build on macOS or Linux with `@vscode/vsce` 4.1.1.':
        'Dựng trên macOS hoặc Linux bằng `@vscode/vsce` 4.1.1.',
    'Adobe UXP': 'Adobe UXP',
    'On macOS the [Adobe UXP extension](/extensions/uxp/) reads a Photoshop manifest v6. Set `host.app` to `PS`, `host.minVersion` to `24.2.0` or later, `requiredPermissions.enableAddon` to `true` and `addon.name` to `counter.uxpaddon`.':
        'Trên macOS, [tiện ích mở rộng Adobe UXP](/extensions/uxp/) đọc tệp kê khai Photoshop phiên bản 6. Đặt `host.app` thành `PS`, `host.minVersion` thành `24.2.0` trở lên, `requiredPermissions.enableAddon` thành `true` và `addon.name` thành `counter.uxpaddon`.',
    'Map each plugin path in `files` to a source under `root`. Set `main` to `main.js`. Guard Node-API registration with `CROSSBIND_NODE_CHECK`. Run `npx crossbind build` to create `dist/counter.node` for local tests. Set `NODE_INCLUDE_DIR` if Node headers are elsewhere.':
        'Ánh xạ từng đường dẫn của plugin trong `files` đến một tệp nguồn bên dưới `root`. Đặt `main` thành `main.js`. Chỉ đăng ký mô-đun Node-API khi đã định nghĩa `CROSSBIND_NODE_CHECK`. Chạy `npx crossbind build` để tạo `dist/counter.node` cho việc kiểm thử cục bộ. Đặt `NODE_INCLUDE_DIR` nếu các tệp tiêu đề của Node nằm ở nơi khác.',
    'For Photoshop, select `uxp` and point `UXP_HYBRID_SDK` at the extracted SDK. Alternatively, replace `cpp`, `headers` and `rust` with `prebuilt: "counter.uxpaddon"`. The local plugin in `dist/<id>/` includes `mac/<arch>/counter.uxpaddon`. Packaging as `.ccx` is separate.':
        'Để dùng với Photoshop, hãy chọn `uxp` và trỏ `UXP_HYBRID_SDK` đến SDK đã giải nén. Bạn cũng có thể thay `cpp`, `headers` và `rust` bằng `prebuilt: "counter.uxpaddon"`. Plugin cục bộ trong `dist/<id>/` chứa `mac/<arch>/counter.uxpaddon`. Bạn cần đóng gói riêng thành tệp `.ccx`.',
    '`uxp-node` tests the native code in Node.js. Verify the plugin separately in Photoshop.':
        '`uxp-node` kiểm thử mã gốc trong Node.js. Hãy kiểm tra riêng phần bổ trợ trong Photoshop.',
    'Tizen TV / webOS TV': 'Tizen TV / webOS TV',
    'The [TV extension](/extensions/tv/) packages one page for Samsung and LG. Place `config.xml`, `appinfo.json` and a square PNG at the project root. Both manifests should reference `index.html` and `icon.png`.':
        '[Tiện ích mở rộng TV](/extensions/tv/) đóng gói cùng một trang cho Samsung và LG. Đặt `config.xml`, `appinfo.json` và một ảnh PNG hình vuông ở thư mục gốc của dự án. Cả hai manifest cần tham chiếu đến `index.html` và `icon.png`.',
    'Both outputs accept a custom `manifest` path. Return `{ files: [...] }` from `prepare(directory, context)` for generated assets. On Tizen, `archive` names the widget file.':
        'Cả hai đầu ra đều chấp nhận đường dẫn `manifest` tùy chỉnh. Trả về `{ files: [...] }` từ `prepare(directory, context)` cho các tài nguyên đã tạo. Trên Tizen, `archive` đặt tên tệp tiện ích.',
    'With `source: null`, webOS reuses the page selected by `page`. List assets in `files` and omit `exclude` from `appinfo.json`.':
        'Với `source: null`, webOS dùng lại trang được chọn trong `page`. Liệt kê các file trong `files` và bỏ `exclude` khỏi `appinfo.json`.',
    'The unsigned Tizen widget needs `zip` and `unzip`. The webOS IPK requires `ares-package` and the `tv` profile in `ares-config`. Run `npx crossbind build` to create both archives.':
        'Widget Tizen chưa ký cần `zip` và `unzip`. IPK của webOS cần `ares-package` và cấu hình `tv` trong `ares-config`. Chạy `npx crossbind build` để tạo cả hai file đóng gói.',
    'Android TV / Wear OS': 'Android TV / Wear OS',
    'For Android TV and Wear OS, set `ANDROID_HOME` to an SDK with platform 36, Build Tools 37.0.0 and NDK 30.0.16248370. Install JDK 17 or later and Gradle 9.8.1. Gradle runs offline and needs its dependencies cached. Check the tools with `npx crossbind doctor`.':
        'Với Android TV và Wear OS, hãy đặt `ANDROID_HOME` thành đường dẫn đến SDK có nền tảng 36, Build Tools 37.0.0 và NDK 30.0.16248370. Cài đặt JDK 17 trở lên và Gradle 9.8.1. Gradle chạy ngoại tuyến nên cần có sẵn các phụ thuộc trong bộ nhớ đệm. Kiểm tra công cụ bằng `npx crossbind doctor`.',
    'On macOS or Linux, run the command for your target once online. `prepare()` downloads the Gradle dependencies to `GRADLE_USER_HOME` (default `~/.gradle`).':
        'Trên macOS hoặc Linux, chạy lệnh cho nền tảng đích một lần khi có mạng. `prepare()` tải các phần phụ thuộc Gradle vào `GRADLE_USER_HOME` (mặc định là `~/.gradle`).',
    'Under `main`, supply `AndroidManifest.xml`, `java/`, `res/` and any `assets/`. Use the Java namespace as `id`. List JNI sources in `cpp` and extra headers in `headers`. The default `library` name is `screen`.':
        'Trong `main`, hãy đặt `AndroidManifest.xml`, `java/`, `res/` và `assets/` nếu có. Dùng không gian tên Java làm `id`. Liệt kê các tệp nguồn JNI trong `cpp` và các tệp tiêu đề bổ sung trong `headers`. Tên mặc định cho `library` là `screen`.',
    'Select `arm64` once to build both ABIs. Each output produces `<name>-<output>.apk` and `<name>-<output>.aab` in `dist/`, signed with a debug key for testing.':
        'Chọn `arm64` một lần để biên dịch cho cả hai ABI. Mỗi đầu ra tạo `<name>-<output>.apk` và `<name>-<output>.aab` trong `dist/`, được ký bằng khóa gỡ lỗi để kiểm thử.',
    'Android TV': 'Android TV',
    'Beside [`app()`](/guide/apps/#config), `androidTV({ banner })` gives the app a package of its own for TVs. The banner is a PNG of 320 × 180, by which a TV shows the app.':
        'Bên cạnh [`app()`](/guide/apps/#config), `androidTV({ banner })` cho ứng dụng một gói riêng dành cho TV. Ảnh biểu ngữ là một file PNG 320 × 180 mà TV dùng để hiển thị ứng dụng.',
    '`crossbind build -p android -o android-tv` builds that package alone: `<name>-android-tv.apk`, and an `.aab` with an upload key. It runs from Android 12 on and holds 32-bit code too, which many a TV runs alone. Google Play takes it apart from the phone’s, on a TV track and with a build number of its own.':
        '`crossbind build -p android -o android-tv` chỉ build gói đó: `<name>-android-tv.apk`, và một file `.aab` khi có khóa tải lên. Gói chạy từ Android 12 trở lên và chứa cả mã 32 bit, loại duy nhất mà nhiều TV chạy được. Google Play nhận gói này riêng với gói của điện thoại, trên một kênh TV và với số bản build riêng.',
    'In 32-bit code, `std::fstream` does not seek past 2 GiB in a file and `std::filesystem::resize_file` does not make a file larger than that, a limit of the NDK’s C++ library. Use `fopen` and `fseeko` for such files.':
        'Trong mã 32 bit, `std::fstream` không thể di chuyển tới vị trí quá 2 GiB trong một file, và `std::filesystem::resize_file` không thể tăng kích thước file vượt quá mức đó. Đây là giới hạn của thư viện C++ trong NDK. Với những file như vậy, hãy dùng `fopen` và `fseeko`.',
    'In the page, `takeArrows()` from `@crossbind/extension-android-tv/page` has the arrows of the remote move the focus from control to control. On any other device it does nothing.':
        'Trong trang, `takeArrows()` từ `@crossbind/extension-android-tv/page` cho phép các phím mũi tên của điều khiển từ xa chuyển focus từ thành phần này sang thành phần khác. Trên mọi thiết bị khác, nó không làm gì.',
    'Without `app()`, the extension builds a TV app of your own Android sources. Prepare it once:':
        'Không có `app()`, tiện ích build một ứng dụng TV từ mã nguồn Android của chính bạn. Chỉ cần chuẩn bị một lần:',
    'This one builds for ARMv7 and ARM64 from API 31. Require `android.software.leanback` in the manifest, declare a `LEANBACK_LAUNCHER` activity and a banner, and make `android.hardware.touchscreen` optional.':
        'Ứng dụng này được biên dịch cho ARMv7 và ARM64 từ API 31. Trong tệp kê khai, hãy đặt `android.software.leanback` là bắt buộc và `android.hardware.touchscreen` là tùy chọn. Khai báo một hoạt động có danh mục `LEANBACK_LAUNCHER` và một ảnh biểu ngữ.',
    'Wear OS': 'Wear OS',
    'The [Wear OS extension](/extensions/wear-os/) builds for ARM64 and x64 from API 33. Require `android.hardware.type.watch` in the manifest, declare a `LAUNCHER` activity and set `com.google.android.wearable.standalone` to `true`.':
        '[Tiện ích Wear OS](/extensions/wear-os/) biên dịch cho ARM64 và x64 từ API 33. Trong tệp kê khai, hãy đặt `android.hardware.type.watch` là bắt buộc, khai báo một hoạt động có danh mục `LAUNCHER` và đặt `com.google.android.wearable.standalone` thành `true`.',
    SwiftUI: 'SwiftUI',
    'On a Mac, install Xcode, the selected SDKs and XcodeGen. For all three platforms, call `swiftui()` once. List `swift` files, the `cpp` source and the bridging `header` relative to `root`. Use `headers` for extra headers and `resources` for files to copy to the bundle root.':
        'Trên máy Mac, hãy cài đặt Xcode, các SDK đã chọn và XcodeGen. Gọi `swiftui()` một lần cho cả ba nền tảng. Dùng đường dẫn tương đối so với `root` để chỉ định các tệp `swift`, tệp nguồn `cpp` và tệp tiêu đề cầu nối `header`. Dùng `headers` cho các tệp tiêu đề bổ sung và `resources` cho các tệp cần sao chép vào thư mục gốc của gói ứng dụng.',
    'The minimum OS defaults to each SDK version. Setting `deployment` overrides it for all platforms. List individual files with unique basenames in `resources`.':
        'Phiên bản hệ điều hành tối thiểu mặc định là phiên bản của từng SDK. `deployment` thay đổi giá trị này cho mọi nền tảng. Liệt kê từng tệp có tên duy nhất trong `resources`.',
    'Optionally set `rust` to a `no_std` crate directory with a `Cargo.lock` file. Its object must have no unresolved symbols. Install Rust nightly with `rust-src` and select the toolchain with `CROSSBIND_APPLE_RUST_TOOLCHAIN`.':
        'Bạn có thể đặt `rust` thành thư mục của crate `no_std` có tệp `Cargo.lock`. Tệp đối tượng của crate phải không có ký hiệu chưa phân giải. Cài đặt Rust nightly cùng `rust-src` và chọn chuỗi công cụ bằng `CROSSBIND_APPLE_RUST_TOOLCHAIN`.',
    '`npx crossbind build` writes `Counter.app` and `lib<sdk>-arm64.a` under `dist/<platform>/<arch>/`. Device apps are unsigned. Simulator apps use an ad hoc signature.':
        '`npx crossbind build` ghi `Counter.app` và `lib<sdk>-arm64.a` vào `dist/<platform>/<arch>/`. Ứng dụng cho thiết bị không có chữ ký. Ứng dụng cho trình mô phỏng dùng chữ ký ad hoc.',
    visionOS: 'visionOS',
    'The [visionOS extension](/extensions/visionos/) uses `xros` for the device and `xrsimulator` for the simulator.':
        '[Tiện ích visionOS](/extensions/visionos/) dùng `xros` cho thiết bị và `xrsimulator` cho trình mô phỏng.',
    tvOS: 'tvOS',
    'The [tvOS extension](/extensions/tvos/) uses `appletvos` for Apple TV and `appletvsimulator` for the simulator.':
        '[Tiện ích tvOS](/extensions/tvos/) dùng `appletvos` cho Apple TV và `appletvsimulator` cho trình mô phỏng.',
    watchOS: 'watchOS',
    'The [watchOS extension](/extensions/watchos/) uses `watchos` for Apple Watch and `watchsimulator` for the simulator. ARM64 device builds require watchOS 26.0 or later.':
        '[Tiện ích watchOS](/extensions/watchos/) dùng `watchos` cho Apple Watch và `watchsimulator` cho trình mô phỏng. Bản dựng cho thiết bị ARM64 yêu cầu watchOS 26.0 trở lên.',
    'HarmonyOS NEXT': 'HarmonyOS NEXT',
    'The [HarmonyOS extension](/extensions/harmonyos/) prepares an ARM64 module in `dist/entry/` without an SDK. Each module key names a native library. Import `libcounter.so` and `librustcounter.so` in ArkTS. The bridge receives the module name as `CROSSBIND_HARMONY_NAME`.':
        '[Tiện ích mở rộng HarmonyOS](/extensions/harmonyos/) chuẩn bị mô-đun ARM64 trong `dist/entry/` mà không cần SDK. Mỗi khóa mô-đun xác định tên một thư viện gốc. Nhập `libcounter.so` và `librustcounter.so` trong ArkTS. Cầu nối nhận tên mô-đun qua `CROSSBIND_HARMONY_NAME`.',
    'Merge `dist/entry/` into an existing application module.':
        'Gộp `dist/entry/` vào mô-đun ứng dụng hiện có.',
    'To build `dist/arm64-v8a/*.so`, select `harmonyos-native` and set `OHOS_NDK_HOME` to the SDK’s `openharmony/native` directory. Rust needs `aarch64-unknown-linux-ohos`. Set `OHOS_RUST_SYSROOT` for a custom sysroot. Build the HAP separately in DevEco Studio. The app needs a matching `libc++_shared.so` from the SDK.':
        'Để biên dịch `dist/arm64-v8a/*.so`, hãy chọn `harmonyos-native` và trỏ `OHOS_NDK_HOME` đến thư mục `openharmony/native` của SDK. Rust cần đích `aarch64-unknown-linux-ohos`. Đặt `OHOS_RUST_SYSROOT` nếu bạn dùng sysroot tùy chỉnh. Hãy tạo gói HAP riêng trong DevEco Studio. Ứng dụng phải chứa phiên bản `libc++_shared.so` phù hợp với SDK.',
    'To test with Node-API 7, select `harmonyos-node`, platform `macos` or `linux`, and `arch: process.arch`. Use `CROSSBIND_HARMONY_NODE` to select the Node code in the bridge. CMake 3.18 or later builds `dist/host/*.node` for local tests.':
        'Để kiểm thử bằng Node-API 7, hãy chọn đầu ra `harmonyos-node`, nền tảng `macos` hoặc `linux` và thiết lập `arch: process.arch`. Dùng `CROSSBIND_HARMONY_NODE` để chọn mã Node trong cầu nối. CMake 3.18 trở lên biên dịch `dist/host/*.node` cho việc kiểm thử cục bộ.',
    Godot: 'Godot',
    'Install the [Godot extension](/extensions/godot/) and matching export templates. Enable the crossbind plugin in Godot. For Gradle and [OpenXR](/reference/js/xr/#godot), keep `godot()` to export an ARM64 APK, or an app bundle for Google Play.':
        'Cài [phần mở rộng Godot](/extensions/godot/) và các mẫu xuất tương ứng. Bật plugin crossbind trong Godot. Khi dùng Gradle và [OpenXR](/reference/js/xr/#godot), giữ nguyên `godot()` để xuất APK cho ARM64, hoặc app bundle cho Google Play.',
    'For Android phones, this configuration includes `arm64-v8a` and `x86_64`. Use the stock APK template, disable Gradle and set `package/unique_name` to an explicit ID such as `com.example.game`.':
        'Với điện thoại Android, cấu hình này bao gồm `arm64-v8a` và `x86_64`. Dùng mẫu APK mặc định, tắt Gradle và đặt `package/unique_name` thành một ID cụ thể như `com.example.game`.',
    'Install JDK 17 and `python3`. Point `ANDROID_HOME` at an SDK with Build Tools 35 or later.':
        'Cài JDK 17 và `python3`. Trỏ `ANDROID_HOME` đến SDK có Build Tools phiên bản 35 trở lên.',
    'Debug builds and releases without an upload key produce an APK signed for testing. For a release APK and AAB, configure the [upload key](/guide/google-play/#upload-key) and set `BUNDLETOOL_CLASSPATH` to the bundletool JAR and its dependencies.':
        'Bản dựng gỡ lỗi và bản phát hành không có khóa tải lên sẽ tạo APK được ký để thử nghiệm. Để tạo APK và AAB cho bản phát hành, hãy cấu hình [khóa tải lên](/guide/google-play/#upload-key) và đặt `BUNDLETOOL_CLASSPATH` trỏ đến tệp JAR của bundletool cùng các phần phụ thuộc.',
    'For an AAB, use Godot 4.6.3 with matching templates. The build requires `targetSdkVersion` of at least 36 and `compileSdkVersion` at least as high.':
        'Để tạo AAB, dùng Godot 4.6.3 với các mẫu tương ứng. Bản dựng yêu cầu `targetSdkVersion` tối thiểu là 36 và `compileSdkVersion` bằng hoặc cao hơn.',
    "For a TV, keep `godot()` and set `arch: ['arm64', 'arm']`, since many a TV runs 32-bit code alone. In the preset, select `arm64-v8a` and `armeabi-v7a`, use the Gradle build, set `gradle_build/min_sdk` to `31` and turn on `package/show_in_android_tv`. For Google Play, add a banner and an optional `android.hardware.touchscreen` to the manifest of the project’s Android build template.":
        "Với TV, hãy giữ `godot()` và đặt `arch: ['arm64', 'arm']`, vì nhiều TV chỉ chạy mã 32 bit. Trong preset, chọn `arm64-v8a` và `armeabi-v7a`, dùng bản build Gradle, đặt `gradle_build/min_sdk` thành `31` và bật `package/show_in_android_tv`. Với Google Play, hãy thêm một ảnh biểu ngữ và `android.hardware.touchscreen` ở dạng tùy chọn vào tệp kê khai của mẫu build Android trong dự án.",
    'Change `platforms` for other targets. macOS builds are universal by default. On Windows and Linux, each preset selects one CPU with `binary_format/architecture` (`x86_64` or `arm64`).':
        'Thay đổi `platforms` cho các nền tảng đích khác. Theo mặc định, bản dựng macOS là bản universal. Trên Windows và Linux, mỗi cấu hình xuất chọn một kiến trúc CPU bằng `binary_format/architecture` (`x86_64` hoặc `arm64`).',
    'Linux and Windows default to x64. For ARM64, pass `-a arm64` and set `binary_format/architecture` to `arm64` in the preset. In a project with a preset for each CPU, `-a` picks the preset.':
        'Linux và Windows mặc định dùng x64. Để dùng ARM64, truyền `-a arm64` và đặt `binary_format/architecture` thành `arm64` trong cấu hình xuất. Trong dự án có cấu hình xuất riêng cho từng CPU, `-a` chọn cấu hình xuất.',
    'On a Mac with Xcode, set `application/export_project_only=true` and `application/bundle_identifier` in the iOS preset. The device build produces an unsigned `.xcarchive` and the simulator build an unsigned `.app`.':
        'Trên máy Mac có Xcode, đặt `application/export_project_only=true` và `application/bundle_identifier` trong cấu hình xuất iOS. Bản dựng cho thiết bị tạo ra `.xcarchive` chưa ký và bản dựng cho trình mô phỏng tạo ra `.app` chưa ký.',
    'The iOS simulator template in Godot 4.6.1 contains only `x86_64`. An `arm64` simulator needs a compatible template and GDExtension.':
        'Mẫu trình mô phỏng iOS trong Godot 4.6.1 chỉ có `x86_64`. Trình mô phỏng `arm64` cần mẫu và GDExtension tương thích.',
    'Rust dependencies require an `arm64` simulator template. Use `-a device` to build just the device archive.':
        'Các phần phụ thuộc Rust yêu cầu mẫu trình mô phỏng `arm64`. Dùng `-a device` để chỉ tạo bản lưu trữ cho thiết bị.',
    Unity: 'Unity',
    'On macOS, the [Unity extension](/extensions/unity/) packages C# scripts and native libraries for Unity 6000.3. Each key in `libraries` names a library. Supply a C++ source, a standalone Rust file or a `.dylib` for the host architecture.':
        'Trên macOS, [tiện ích mở rộng Unity](/extensions/unity/) đóng gói các script C# và thư viện native cho Unity 6000.3. Mỗi khóa trong `libraries` đặt tên cho một thư viện. Hãy cung cấp một file mã nguồn C++, một file Rust độc lập hoặc một file `.dylib` phù hợp với kiến trúc máy của bạn.',
    'The package `displayName` defaults to `assembly`.':
        'Giá trị mặc định của `displayName` trong gói là `assembly`.',
    'List extra C++ headers in `headers` and C# tests in `tests`. Run `npx crossbind build` to create `dist/org.example.counter-1.0.0.tgz` with an ad hoc signature on `libcounter.dylib`. Packaging works without Unity Editor.':
        'Liệt kê các file header C++ bổ sung trong `headers` và các bài kiểm thử C# trong `tests`. Chạy `npx crossbind build` để tạo `dist/org.example.counter-1.0.0.tgz` chứa `libcounter.dylib` có chữ ký ad hoc. Quá trình đóng gói không cần Unity Editor.',
    'Unreal Engine': 'Unreal Engine',
    'The [Unreal Engine extension](/extensions/unreal/) uses `zip` to package plugin sources and prebuilt Win64 DLLs in `Counter-Win64.zip`. Declare the DLLs in `RuntimeDependencies` in the build rules. Packaging skips UnrealBuildTool.':
        '[Tiện ích mở rộng Unreal Engine](/extensions/unreal/) dùng `zip` để đóng gói mã nguồn plugin và các DLL Win64 đã biên dịch sẵn vào `Counter-Win64.zip`. Khai báo các DLL trong `RuntimeDependencies` ở phần quy tắc build. Quá trình đóng gói không chạy UnrealBuildTool.',
    'In `Counter.uplugin`, set `FileVersion` to `3` and `SupportedTargetPlatforms` to `["Win64"]`. Declare one `Runtime` module named `Counter` with `PlatformAllowList` set to `["Win64"]`.':
        'Trong `Counter.uplugin`, đặt `FileVersion` thành `3` và `SupportedTargetPlatforms` thành `["Win64"]`. Khai báo đúng một mô-đun `Runtime` tên là `Counter` và đặt `PlatformAllowList` thành `["Win64"]`.',
    Defold: 'Defold',
    'On a Mac with Apple silicon, the [Defold extension](/extensions/defold/) builds `libcounter.a` for `arm64-osx` without calling Extender. Match the name in `ext.manifest` to `DM_DECLARE_EXTENSION` in the C++ bridge.':
        'Trên máy Mac dùng chip Apple, [tiện ích mở rộng Defold](/extensions/defold/) build `libcounter.a` cho `arm64-osx` mà không gọi Extender. Tên trong `ext.manifest` phải khớp với tên khai báo bằng `DM_DECLARE_EXTENSION` trong mã cầu nối C++.',
    'Supply `cpp`, a standalone `rust` source or both. The `library` option defaults to `name`. Copy either `dist/cpp/counter/` or `dist/rust/counter/` into the game.':
        'Chỉ định file mã nguồn C++ trong `cpp`, file mã nguồn Rust độc lập trong `rust` hoặc cả hai. Theo mặc định, tùy chọn `library` lấy giá trị của `name`. Chỉ sao chép một trong hai thư mục `dist/cpp/counter/` và `dist/rust/counter/` vào trò chơi.',
    'Cocos Creator': 'Cocos Creator',
    'On macOS, the [Cocos Creator extension](/extensions/cocos/) maps each destination in `files` to a source under `root`. It packages the TypeScript, CMake and native sources in `Counter-Creator-3.8.7.zip` without compiling them.':
        'Trên macOS, [tiện ích mở rộng Cocos Creator](/extensions/cocos/) ánh xạ từng đường dẫn đích trong `files` tới một file nguồn trong `root`. Tiện ích đóng gói các file TypeScript, CMake và mã nguồn native vào `Counter-Creator-3.8.7.zip` mà không biên dịch.',
    'Each source must be nonempty and at most 1 MiB, with a total limit of 32 MiB. First export the macOS project so that `native/engine/mac/CMakeLists.txt` exists.':
        'Mỗi file nguồn phải có nội dung và có kích thước tối đa 1 MiB, với tổng dung lượng tối đa 32 MiB. Hãy xuất dự án macOS trước để tạo `native/engine/mac/CMakeLists.txt`.',
    'Install `zip` and `unzip`. To add a trusted archive to an exported Creator 3.8.7 project, call the named export `install(project, archive, { name: "Counter", files: Object.keys(files) })`. It preserves local edits.':
        'Cài đặt `zip` và `unzip`. Để thêm một file nén đáng tin cậy vào dự án đã xuất từ Creator 3.8.7, hãy gọi hàm được xuất theo tên `install(project, archive, { name: "Counter", files: Object.keys(files) })`. Các thay đổi cục bộ vẫn được giữ nguyên.',
    'Steam Deck': 'Steam Deck',
    'The [Steam Deck extension](/extensions/steam-deck/) uses `tar` on macOS or Linux to package the entire `export/` directory. Supply a Linux x64 executable linked statically or against glibc. Exclude symlinks and reserve `launch.sh` for the launcher.':
        '[Tiện ích mở rộng Steam Deck](/extensions/steam-deck/) dùng `tar` trên macOS hoặc Linux để đóng gói toàn bộ thư mục `export/`. Cung cấp một file thực thi Linux x64 được liên kết tĩnh hoặc liên kết với glibc. Loại các liên kết tượng trưng khỏi gói và dành tên `launch.sh` cho trình khởi chạy.',
    'Replace the sample IDs. The `.steam.tar.gz` archive includes a local SteamPipe preview. The build runs without signing in or uploading files. If your Linux x64 app already declares its executable, use its existing `output` with `steamDeck({ appId, depotId })` and omit `deckGame()`.':
        'Thay các ID mẫu bằng ID của bạn. File `.steam.tar.gz` có bản xem trước SteamPipe cục bộ. Quá trình build không đăng nhập hay tải file lên. Nếu ứng dụng Linux x64 của bạn đã khai báo file thực thi, hãy giữ giá trị `output` hiện tại và lệnh gọi `steamDeck({ appId, depotId })` và bỏ `deckGame()`.',
    'Type declarations': 'Khai báo kiểu',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        'Dùng `sync` hoặc `promise` cho kiểu khai báo được tạo. Khi có `-sJSPI` trong `linkFlags`, giá trị này tự là `promise`.',
    'License metadata': 'Metadata giấy phép',
    'Tag identifying the source revision in the license information.':
        'Tag xác định bản sửa đổi mã nguồn trong thông tin giấy phép.',
    'Runtime settings': 'Cài đặt runtime',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        'Một bản build có thể nhắm đến nhiều nền tảng cùng lúc. [Chọn một đầu ra trên dòng lệnh](/reference/cli/build/) để thu hẹp nó. Cấu hình worker và file khi bạn khởi tạo module.',
    none: 'không có',
    App: 'Ứng dụng',
    Export: 'Export',
};
