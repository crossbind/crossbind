// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Vietnamese, keyed by its English.
export default {
    'crossbind.build.js': 'crossbind.build.js',
    "Every export of a package's build hooks file, and when the CLI calls each.":
        'Mọi export của file build hook của một package, và thời điểm CLI gọi từng export.',
    "A package author's file: how to fetch and build the upstream library a package wraps. Apps never write it. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        'File của tác giả package: cách tải và build thư viện gốc mà package bọc. Ứng dụng không bao giờ viết file này. Bản build gộp các export của nó vào `config.build` của `crossbind.config.js` bên cạnh.',
    Shape: 'Cấu trúc',
    Source: 'Mã nguồn',
    'The URL of the upstream tarball, which the CLI downloads and extracts into `state.config.paths.build`. `version` is the `nativeVersion` field of `package.json`.':
        'URL của tarball của thư viện gốc, thứ CLI tải về và giải nén vào `state.config.paths.build`. `version` là trường `nativeVersion` của `package.json`.',
    'Other https URLs that serve the same tarball. When the download from `getURL` fails, or its bytes miss `sha256`, the CLI tries these in order. License and SBOM rows still name `getURL`.':
        'Các URL https khác phục vụ cùng tarball. Khi lần tải từ `getURL` thất bại, hoặc các byte của nó không khớp `sha256`, CLI thử lần lượt các URL này. Các dòng giấy phép và SBOM vẫn nêu `getURL`.',
    'The checksum of the tarball `getURL` returns, checked on download. License and SBOM rows and the provenance block of a `-bin` package take it from here, and a package that publishes binaries needs it.':
        'Checksum của tarball mà `getURL` trả về, được kiểm tra khi tải về. Các dòng giấy phép và SBOM cùng khối provenance của một package `-bin` lấy nó từ đây, và một package phát hành binary cần nó.',
    'Build system': 'Hệ thống build',
    "`'cmake'` runs CMake's configure and build steps. `'configure'` runs `./configure && make`, for an autotools project, as [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl) does.":
        "`'cmake'` chạy các bước configure và build của CMake. `'configure'` chạy `./configure && make`, cho một dự án autotools, như [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl) làm.",
    "With `buildType: 'configure'`: the configure script to run. OpenSSL's is `./Configure`, with a capital C.":
        "Với `buildType: 'configure'`: script configure cần chạy. Script của OpenSSL là `./Configure`, với chữ C viết hoa.",
    "With `buildType: 'configure'`: the make step split into phases, where one `make` is not enough, as OpenSSL needs `make all` and then `make install`.":
        "Với `buildType: 'configure'`: bước make được chia thành các giai đoạn, khi một lần `make` là chưa đủ, như OpenSSL cần `make all` rồi `make install`.",
    'Tools and vendored copies': 'Công cụ và bản sao đi kèm',
    'In a `-bin` package alone: the map of its tools. From it the build derives the npm command shims, `.npmignore`, `crossbind-bin.json` and the multicall tool, and writes `crossbind.provenance` and the compound license into `package.json`. Its schema is in [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).':
        'Chỉ trong một package `-bin`: bản đồ các công cụ của nó. Từ đó, bản build suy ra các shim lệnh npm, `.npmignore`, `crossbind-bin.json` và công cụ multicall, rồi ghi `crossbind.provenance` cùng giấy phép kết hợp vào `package.json`. Schema của nó nằm trong [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).',
    "Third-party code the upstream compiles into the artifact, by platform, as GDAL's built-in codecs. `crossbind licenses` makes notice and SBOM rows of them, with license texts from the source tree, which the build copies to `dist/licenses/<name>/`, so a package installed from npm still has them.":
        'Code bên thứ ba mà thư viện gốc biên dịch vào artifact, theo nền tảng, như các codec có sẵn của GDAL. `crossbind licenses` tạo các dòng thông báo giấy phép và SBOM cho chúng, với văn bản giấy phép từ cây mã nguồn, được bản build sao chép vào `dist/licenses/<name>/`, nên một package cài từ npm vẫn có chúng.',
    'Configure step': 'Bước configure',
    "Extra CMake `-D` flags, or arguments of `configure`. `target` is the build target, `{ platform, arch, runtime, … }`; `depPaths` the paths of this target's dependencies, `depPaths.<libName>.header` and `.lib`; `ext` `'so'` on Android and `'a'` elsewhere; and `buildPath` the target's build folder. Branch on `target.platform`, as `'wasm'`, `'android'` or `'ios'`, and on `target.runtime`, `'st'` or `'mt'`.":
        "Các flag `-D` bổ sung của CMake, hoặc tham số của `configure`. `target` là target của bản build, `{ platform, arch, runtime, … }`; `depPaths` là đường dẫn của các dependency của target này, `depPaths.<libName>.header` và `.lib`; `ext` là `'so'` trên Android và `'a'` ở nơi khác; còn `buildPath` là thư mục build của target. Rẽ nhánh theo `target.platform`, như `'wasm'`, `'android'` hoặc `'ios'`, và theo `target.runtime`, `'st'` hoặc `'mt'`.",
    'Environment variables of the build, as `CFLAGS`, `CXXFLAGS` and `LDFLAGS`, each a `NAME=value` string. Not `targetSpecs[].specs.env` of `crossbind.config.js`, which sets the environment the code runs in.':
        'Biến môi trường của bản build, như `CFLAGS`, `CXXFLAGS` và `LDFLAGS`, mỗi biến là một chuỗi `NAME=value`. Không phải `targetSpecs[].specs.env` của `crossbind.config.js`, thứ đặt môi trường mà code chạy trong đó.',
    'Libraries added to the link line beyond those `dependencies` link. Rarely needed: most upstream libraries declare their own.':
        'Các thư viện được thêm vào dòng link ngoài những thư viện mà `dependencies` link. Hiếm khi cần: phần lớn thư viện gốc tự khai báo thư viện của chúng.',
    'Changing the source': 'Thay đổi mã nguồn',
    "Changes the extracted source before configure: `regex` is matched against the files `paths` names, globs relative to `state.config.paths.build`, and replaced with `replacement`. GDAL's wasm build gates a CPU intrinsic this way, curl's swaps in Emscripten's Fetch API, and SQLite's Android build fixes its Makefile.":
        'Thay đổi mã nguồn đã giải nén trước bước configure: `regex` được so khớp với các file mà `paths` nêu, là các glob tương đối với `state.config.paths.build`, và được thay bằng `replacement`. Bản build wasm của GDAL chặn một CPU intrinsic theo cách này, bản build của curl thay bằng Fetch API của Emscripten, và bản build Android của SQLite sửa Makefile của nó.',
    "`replaceList` as a function, for a regex or a replacement made from the target and its dependencies' paths.":
        '`replaceList` dưới dạng hàm, cho một regex hoặc một chuỗi thay thế được tạo từ target và đường dẫn của các dependency của nó.',
    'Unified diffs against the released source, with paths relative to its root, applied once with `git apply` before `replaceList`, so git must be on the `PATH`. A patch that does not apply stops the build, and adding, changing or dropping one extracts the source again and rebuilds every target. `advisories` names what a patch fixes, so the dependency bot stops reporting those advisories against the pinned release. A patch goes once a release includes it. zlib, jpegturbo and expat carry upstream security fixes this way.':
        'Các unified diff so với mã nguồn đã phát hành, với đường dẫn tương đối với thư mục gốc của nó, được áp dụng một lần bằng `git apply` trước `replaceList`, nên git phải có trong `PATH`. Một bản vá không áp dụng được sẽ làm dừng bản build, và việc thêm, thay đổi hoặc bỏ một bản vá sẽ giải nén lại mã nguồn và build lại mọi target. `advisories` nêu những gì một bản vá sửa, để bot dependency ngừng báo các advisory đó cho bản phát hành được ghim. Một bản vá được bỏ đi khi một bản phát hành đã bao gồm nó. zlib, jpegturbo và expat mang các bản sửa lỗi bảo mật của thư viện gốc theo cách này.',
    'Files copied into the build folder before configure, each to the paths it lists. GDAL adds an empty `.cpp` this way, which makes the linker include object files it would miss.':
        'Các file được sao chép vào thư mục build trước bước configure, mỗi file tới các đường dẫn mà nó liệt kê. GDAL thêm một file `.cpp` rỗng theo cách này, khiến linker đưa vào các object file mà nó sẽ bỏ sót.',
    'Files shipped beside the built artifacts, each to the paths it lists under the output folder. OpenSSL ships its CA bundle this way.':
        'Các file được phát hành cạnh artifact đã build, mỗi file tới các đường dẫn mà nó liệt kê dưới thư mục đầu ra. OpenSSL phát hành CA bundle của nó theo cách này.',
    Lifecycle: 'Vòng đời',
    'Changes `state` once, after the configuration loads and before any target builds. Most packages never need it.':
        'Thay đổi `state` một lần, sau khi cấu hình được tải và trước khi bất kỳ target nào được build. Phần lớn package không bao giờ cần nó.',
    "Commands run before CMake's configure step, as an autotools project regenerates its configure script after `replaceList` changes it.":
        'Các lệnh chạy trước bước configure của CMake, như khi một dự án autotools tạo lại script configure của nó sau khi `replaceList` thay đổi script đó.',
    'How the CLI uses these hooks': 'Cách CLI dùng các hook này',
    'For each platform package (`-wasm`, `-android`, `-ios` and the rest), the build:':
        'Với mỗi package nền tảng (`-wasm`, `-android`, `-ios` và các package còn lại), bản build:',
    "Reads the package's `nativeVersion` from `package.json`.": 'Đọc `nativeVersion` của package từ `package.json`.',
    'Calls `getURL(version)` to populate `state.config.paths.build`, then each of `getMirrors(version)` in turn while a download fails or misses the `sha256`.':
        'Gọi `getURL(version)` để điền `state.config.paths.build`, rồi lần lượt từng URL của `getMirrors(version)` trong khi lần tải về thất bại hoặc không khớp `sha256`.',
    "Builds it: with `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; with `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.":
        "Build nó: với `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; với `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.",
    'Collects artifacts (`.a`, `include/`, …) into `state.config.paths.output`.':
        'Thu thập artifact (`.a`, `include/`, …) vào `state.config.paths.output`.',
};
