// The guide's "Migrating from cpp.js 1.x" page (src/guide/pages/migration.js) in Vietnamese, keyed by its English.
export default {
    'Migrating from cpp.js 1.x': 'Chuyển từ cpp.js 1.x',
    'What changed between cpp.js 1.0.4 and crossbind 2.0: names, packages, config, CLI and runtime API, with the steps to move a project.':
        'Những gì đã thay đổi giữa cpp.js 1.0.4 và crossbind 2.0: tên, package, cấu hình, CLI và runtime API, cùng các bước để chuyển một dự án.',
    'crossbind is cpp.js under a new name, with the same header-import model. Work through the steps in order; most projects need the first five. The [cpp.js 1.x documentation](https://v1.crossbind.dev) stays online.':
        'crossbind là cpp.js dưới một tên mới, với cùng mô hình import file header. Hãy làm theo các bước theo thứ tự; phần lớn dự án cần năm bước đầu. [Tài liệu cpp.js 1.x](https://v1.crossbind.dev) vẫn còn trực tuyến.',
    'What was renamed': 'Những gì đã đổi tên',
    'cpp.js 1.x': 'cpp.js 1.x',
    'crossbind 2.x': 'crossbind 2.x',
    '`cpp.js`, the CLI and core': '`cpp.js`, CLI và phần lõi',
    '`@cpp.js/plugin-*`, the seven plugins': '`@cpp.js/plugin-*`, bảy plugin',
    '`crossbind()` from `crossbind`, one plugin for every bundler ([step 4](#bundler))':
        '`crossbind()` từ `crossbind`, một plugin cho mọi bundler ([bước 4](#bundler))',
    '`@cpp.js/package-<name>`, every platform in one package':
        '`@cpp.js/package-<name>`, mọi nền tảng trong một package',
    '`@crossbind/extension-<name>`, split per platform: `-wasm`, `-android`, `-ios`, `-wasi`':
        '`@crossbind/extension-<name>`, tách theo nền tảng: `-wasm`, `-android`, `-ios`, `-wasi`',
    '`cppjs.build.js`, package authors only': '`cppjs.build.js`, chỉ dành cho người tạo package',
    '`.cppjs/` cache directory': 'thư mục cache `.cppjs/`',
    '`~/.cppjs.json` system config': 'cấu hình hệ thống `~/.cppjs.json`',
    '`_CPPJS_DATA_PATH_` placeholder in `env`': 'placeholder `_CPPJS_DATA_PATH_` trong `env`',
    '`org.js.cpp.<name>` iOS bundle and framework identifiers': 'định danh bundle và framework iOS `org.js.cpp.<name>`',
    '`bugra9/cpp.js` Docker image': 'image Docker `bugra9/cpp.js`',
    '`ghcr.io/crossbind/web` and `ghcr.io/crossbind/android`, pinned by digest inside the CLI':
        '`ghcr.io/crossbind/web` và `ghcr.io/crossbind/android`, được ghim theo digest bên trong CLI',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current, on the npm `{tag}` tag; the [changelog](/changelog/) covers both lines.':
        'cpp.js 1.0.4, từ tháng 1 năm 2025, là bản phát hành 1.x cuối cùng. crossbind {release} là phiên bản hiện tại, trên tag npm `{tag}`; [nhật ký thay đổi](/changelog/) bao gồm cả hai dòng.',
    'Coming from a cpp.js 2.0 beta?': 'Bạn đến từ một bản beta cpp.js 2.0?',
    'The 2.0 betas published as cpp.js already had the config, CLI and runtime API described here; only the renames in the table apply to you: package names, the config file name, the CLI name and the native identifiers. The last cpp.js documentation stays online at [cpp.js.org](https://cpp.js.org/).':
        'Các bản beta 2.0 phát hành dưới tên cpp.js đã có cấu hình, CLI và runtime API được mô tả ở đây; chỉ những thay đổi tên trong bảng áp dụng cho bạn: tên package, tên file cấu hình, tên CLI và các định danh native. Tài liệu cpp.js cuối cùng vẫn còn trực tuyến tại [cpp.js.org](https://cpp.js.org/).',
    '1. Requirements': '1. Yêu cầu',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged. Until the first stable release, crossbind packages are on the npm `{tag}` tag, so install commands carry `{suffix}`.':
        'crossbind cần **Node.js 24.20 trở lên**; cpp.js cần 18. Docker, CMake 3.28+ cho di động, và Xcode với CocoaPods cho iOS không thay đổi. Cho đến bản ổn định đầu tiên, các package crossbind nằm trên tag npm `{tag}`, nên các lệnh cài đặt có `{suffix}`.',
    '2. Replace the packages': '2. Thay thế các package',
    'A 1.x package carried the Web, Android and iOS binaries together. A 2.x library is split per platform: `-wasm` for the browser, Node.js and edge, `-android` and `-ios` for apps and React Native, `-wasi` for WASI. `crossbind add` installs the meta package, `@crossbind/extension-gdal`, with the variant of each platform you build.':
        'Một package 1.x mang chung binary cho Web, Android và iOS. Một thư viện 2.x được tách theo nền tảng: `-wasm` cho trình duyệt, Node.js và edge, `-android` và `-ios` cho ứng dụng và React Native, `-wasi` cho WASI. `crossbind add` cài package meta, `@crossbind/extension-gdal`, cùng biến thể của mỗi nền tảng bạn build.',
    'All eleven 1.x libraries (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP and zlib) are published, with new ones beside them; [Libraries](/extensions/#libraries) lists them.':
        'Cả mười một thư viện 1.x (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP và zlib) đều đã được phát hành, cùng các thư viện mới bên cạnh; [Thư viện](/extensions/#libraries) liệt kê chúng.',
    '3. Rename and update the config': '3. Đổi tên và cập nhật cấu hình',
    'Rename `cppjs.config.js` to `crossbind.config.js`. Move project settings to the top level and list the extensions the project uses.':
        'Đổi tên `cppjs.config.js` thành `crossbind.config.js`. Chuyển cài đặt dự án lên cấp cao nhất và liệt kê các extension mà dự án dùng.',
    '**Libraries become extensions.** `dependencies: [proj]` becomes `extensions: [proj()]`, imported from `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` installs it with its packages for the platforms you build.':
        '**Thư viện trở thành extension.** `dependencies: [proj]` trở thành `extensions: [proj()]`, import từ `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` cài nó cùng các package của nó cho những nền tảng bạn build.',
    '**Per-platform settings move.** Select platforms and outputs in the project. Write data, environment and flags as functions when they vary by target.':
        '**Cài đặt theo nền tảng được chuyển chỗ.** Chọn nền tảng và đầu ra trong dự án. Viết dữ liệu, môi trường và flag dưới dạng hàm khi chúng thay đổi theo target.',
    'For the settings available in the new format, see [Configuration](/reference/config/crossbind-config/).':
        'Để biết các cài đặt có trong định dạng mới, xem [Cấu hình](/reference/config/crossbind-config/).',
    '4. Swap the bundler plugin': '4. Thay plugin bundler',
    "Rollup, Webpack and Rspack take the same `crossbind()` where the cpp.js plugin was; Webpack and Rspack also drop the plugin's `getRule()` and `getDevServerConfig()` lines, as `crossbind()` adds both. Metro's config goes inside `crossbind(...)`, and a React Native app installs `@crossbind/extension-react-native` and `@crossbind/extension-react-native-ios` in place of `@cpp.js/plugin-react-native`. See [Bundler plugins](/reference/extension-options/tools/) and [React Native](/guide/react-native/#metro).":
        'Rollup, Webpack và Rspack nhận cùng `crossbind()` ở chỗ plugin cpp.js từng nằm; Webpack và Rspack còn bỏ các dòng `getRule()` và `getDevServerConfig()` của plugin, vì `crossbind()` thêm cả hai. Cấu hình của Metro nằm bên trong `crossbind(...)`, và một ứng dụng React Native cài `@crossbind/extension-react-native` và `@crossbind/extension-react-native-ios` thay cho `@cpp.js/plugin-react-native`. Xem [Plugin bundler](/reference/extension-options/tools/) và [React Native](/guide/react-native/#metro).',
    '5. Update the JavaScript': '5. Cập nhật code JavaScript',
    'Header imports keep their paths, with the new package names for libraries, such as `@crossbind/extension-gdal/gdal.h`. `initNative()` takes options, which `initCppJs()` did not: worker mode, persistent storage, environment variables ([Runtime API](/reference/js/init-native/#options)).':
        'Các import file header giữ nguyên đường dẫn, với tên package mới cho các thư viện, như `@crossbind/extension-gdal/gdal.h`. `initNative()` nhận tùy chọn, điều mà `initCppJs()` không làm: chế độ worker, lưu trữ bền vững, biến môi trường ([Runtime API](/reference/js/init-native/#options)).',
    'The helpers on the returned module keep their names: `toArray`, `toVector`, `getFileBytes`, `getFileList` and `autoMountFiles`. Two things moved:':
        'Các hàm hỗ trợ trên module được trả về giữ nguyên tên: `toArray`, `toVector`, `getFileBytes`, `getFileList` và `autoMountFiles`. Hai thứ đã thay đổi:',
    '`generateVirtualPath()` is now `getRandomPath()`.': '`generateVirtualPath()` giờ là `getRandomPath()`.',
    'Browser files no longer live under `/virtual/`. They mount under `/memfs/<app>/`, or `/opfs/<app>/` with persistent storage ([Files](/guide/files/)). `autoMountFiles` returns the new paths, so code that only uses what it returns keeps working; hard-coded `/virtual/...` paths do not.':
        'File trên trình duyệt không còn nằm dưới `/virtual/`. Chúng được mount dưới `/memfs/<app>/`, hoặc `/opfs/<app>/` với lưu trữ bền vững ([File](/guide/files/)). `autoMountFiles` trả về các đường dẫn mới, nên code chỉ dùng những gì nó trả về vẫn hoạt động; các đường dẫn `/virtual/...` viết cứng thì không.',
    '`process.env.CROSSBIND_APP_PLATFORM`, from earlier 2.0 betas, is now `process.env.CROSSBIND_PLATFORM` ([Page and device](/reference/app/page/#the-device)): the build replaces only the new name.':
        '`process.env.CROSSBIND_APP_PLATFORM`, từ các bản beta 2.0 trước, giờ là `process.env.CROSSBIND_PLATFORM` ([Trang và thiết bị](/reference/app/page/#the-device)): bản build chỉ thay thế tên mới.',
    '6. CLI and output names': '6. Tên CLI và đầu ra',
    'Run `crossbind build`. Use `-p` for platforms, `-a` for architectures, `-t` for threading (`st` or `mt`), `-o` for outputs and `-b` for the build type. For example, `crossbind build -p wasm -o node -t st` builds the single-threaded Node module.':
        'Chạy `crossbind build`. Dùng `-p` cho nền tảng, `-a` cho kiến trúc, `-t` cho threading (`st` hoặc `mt`), `-o` cho đầu ra và `-b` cho kiểu build. Ví dụ, `crossbind build -p wasm -o node -t st` build module Node đơn luồng.',
    'Run `crossbind config` to inspect the settings, `crossbind config set NAME value` to change one or `crossbind config delete NAME` to remove it.':
        'Chạy `crossbind config` để xem các cài đặt, `crossbind config set NAME value` để thay đổi một cài đặt hoặc `crossbind config delete NAME` để xóa nó.',
    'With `CROSSBIND_RUNNER=docker-exec crossbind build` the container starts automatically. `crossbind docker-exec delete` removes the containers for the workspace and interrupts any builds still using them.':
        'Với `CROSSBIND_RUNNER=docker-exec crossbind build`, container khởi động tự động. `crossbind docker-exec delete` xóa các container của workspace và làm gián đoạn mọi bản build vẫn đang dùng chúng.',
    'Earlier versions could save a default runner when you changed another setting. Crossbind reads `DOCKER_RUN`, `DOCKER_EXEC` and `LOCAL` in `~/.crossbind/config.json` as `docker`, `docker-exec` and `local` without rewriting the file. To save the new name, run `crossbind config set RUNNER docker`, for example. For `REMOTE`, choose `remote` for your own server or `cloud` for crossbind cloud. `CROSSBIND_RUNNER` takes precedence over the file and requires the new names.':
        'Các phiên bản trước có thể lưu runner mặc định khi bạn thay đổi một cài đặt khác. crossbind đọc `DOCKER_RUN`, `DOCKER_EXEC` và `LOCAL` trong `~/.crossbind/config.json` thành `docker`, `docker-exec` và `local` mà không ghi lại file. Để lưu tên mới, hãy chạy, ví dụ, `crossbind config set RUNNER docker`. Với `REMOTE`, chọn `remote` cho máy chủ của riêng bạn hoặc `cloud` cho crossbind cloud. `CROSSBIND_RUNNER` được ưu tiên hơn file và yêu cầu các tên mới.',
    'New in 2.x.': 'Mới trong 2.x.',
    '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: the target is part of the file name.':
        '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: target là một phần của tên file.',
    '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, for example `wasm-wasm32-mt-release` or `android-arm64-v8a-mt-release`. Only a library writes it: an app keeps its own archive in `.crossbind/prebuilt/`, and a `dist/prebuilt/` an earlier version left in an app is no longer used, so delete it.':
        '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, ví dụ `wasm-wasm32-mt-release` hoặc `android-arm64-v8a-mt-release`. Chỉ thư viện mới ghi thư mục này: ứng dụng giữ archive của chính nó trong `.crossbind/prebuilt/`, và một `dist/prebuilt/` mà phiên bản trước để lại trong ứng dụng không còn được dùng, nên hãy xóa nó.',
    'A script or a Cloudflare Worker that imports the built module by file name needs the new path; [Node.js](/guide/node/) and [Edge](/guide/edge/) show the current names.':
        'Một script hoặc một Cloudflare Worker import module đã build theo tên file cần đường dẫn mới; [Node.js](/guide/node/) và [Edge](/guide/edge/) hiển thị các tên hiện tại.',
    '7. Rebuild native apps': '7. Build lại ứng dụng native',
    'iOS frameworks are identified as `dev.crossbind.<name>` instead of `org.js.cpp.<name>`. In a React Native project run `pod install` again and rebuild both platforms; the JavaScript side needs nothing beyond step 5.':
        'Framework iOS được định danh là `dev.crossbind.<name>` thay vì `org.js.cpp.<name>`. Trong một dự án React Native, hãy chạy lại `pod install` và build lại cả hai nền tảng; phía JavaScript không cần gì thêm ngoài bước 5.',
    'What you gain, optional': 'Những gì bạn có thêm, tùy chọn',
    '[Rust](/guide/rust/): `.rs` imports, `cargo({ … })` and `rust({ crate })` packages.':
        '[Rust](/guide/rust/): import `.rs`, `cargo({ … })` và package `rust({ crate })`.',
    "[Executables](/guide/executables/): `platform: 'wasi'` builds and the `-standalone-wasi` command tools.":
        "[File thực thi](/guide/executables/): bản build `platform: 'wasi'` và các công cụ lệnh `-standalone-wasi`.",
    "[Threads and workers](/guide/threads/): `threading: 'mt'` and worker mode.":
        "[Thread và worker](/guide/threads/): `threading: 'mt'` và chế độ worker.",
    '[Files](/guide/files/): persistent OPFS storage in the browser.':
        '[File](/guide/files/): lưu trữ OPFS bền vững trong trình duyệt.',
    'Generated TypeScript types through `dts`, see [Configuration](/reference/config/crossbind-config/).':
        'Kiểu TypeScript được tạo qua `dts`, xem [Cấu hình](/reference/config/crossbind-config/).',
    Checklist: 'Danh sách kiểm tra',
    'Node.js 24.20 or newer.': 'Node.js 24.20 trở lên.',
    'Packages swapped; one library variant per platform.': 'Đã thay package; một biến thể thư viện cho mỗi nền tảng.',
    '`crossbind.config.js` renamed, dependency imports and target settings updated.':
        'Đã đổi tên `crossbind.config.js`, cập nhật import của dependency và cài đặt target.',
    'Bundler plugin import renamed.': 'Đã đổi tên import của plugin bundler.',
    '`initCppJs` is `initNative`; no hard-coded `/virtual/` paths.':
        '`initCppJs` là `initNative`; không có đường dẫn `/virtual/` viết cứng.',
    'Build scripts use the new CLI flags and output names.': 'Script build dùng các flag CLI và tên đầu ra mới.',
    'Mobile: pods reinstalled, both apps rebuilt.': 'Di động: đã cài lại pod, đã build lại cả hai ứng dụng.',
    Versions: 'Phiên bản',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current; the [changelog](/changelog/) covers both lines.':
        'cpp.js 1.0.4, từ tháng 1 năm 2025, là bản phát hành 1.x cuối cùng. crossbind {release} là phiên bản hiện tại; [nhật ký thay đổi](/changelog/) bao gồm cả hai dòng.',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged.':
        'crossbind cần **Node.js 24.20 trở lên**; cpp.js cần 18. Docker, CMake 3.28+ cho di động, và Xcode với CocoaPods cho iOS không thay đổi.',
};
