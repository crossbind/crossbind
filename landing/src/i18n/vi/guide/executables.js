// The guide's "Executables" page (src/guide/pages/executables.js) in Vietnamese, keyed by its English.
export default {
    Executables: 'File thực thi',
    'Native executables, WASI commands, prebuilt command-line tools, and library archives in your own build.':
        'File thực thi native, lệnh WASI, công cụ dòng lệnh build sẵn, và archive của thư viện trong bản build của riêng bạn.',
    "For programs with no JavaScript host, crossbind links your `main()` and the libraries it uses into a native executable for macOS, Linux and Windows, or a WASI command for wasmtime. You can also run the command-line tools of {count} libraries straight from npm, or link the libraries' archives into a build of your own.":
        'Với các chương trình không có môi trường JavaScript, crossbind link `main()` của bạn và các thư viện mà nó dùng thành một file thực thi native cho macOS, Linux và Windows, hoặc một lệnh WASI cho wasmtime. Bạn cũng có thể chạy các công cụ dòng lệnh của {count} thư viện trực tiếp từ npm, hoặc link archive của các thư viện vào một bản build của riêng bạn.',
    '`-e native` links the `main(int, char**)` in `src/native` into an executable. A library joins through its desktop packages, which `crossbind add -p` installs for the platforms you build:':
        '`-e native` link hàm `main(int, char**)` trong `src/native` thành một file thực thi. Một thư viện tham gia qua các package desktop của nó, được `crossbind add -p` cài cho các nền tảng bạn build:',
    'Writes `dist/<name>.linux-<arch>`. Runs on glibc 2.28 or later and needs only libc, libm, libdl, libpthread and libgcc_s.':
        'Ghi `dist/<name>.linux-<arch>`. Chạy trên glibc 2.28 trở lên và chỉ cần libc, libm, libdl, libpthread và libgcc_s.',
    'Writes `dist/<name>.linuxmusl-<arch>`, fully static: it runs on any Linux, musl or glibc.':
        'Ghi `dist/<name>.linuxmusl-<arch>`, hoàn toàn tĩnh: nó chạy trên mọi Linux, musl hay glibc.',
    'Writes `dist/<name>.darwin-<arch>`. Runs on macOS 11 or later.':
        'Ghi `dist/<name>.darwin-<arch>`. Chạy trên macOS 11 trở lên.',
    'Writes `dist/<name>.win32-<arch>.exe`, with the C++ runtime linked in. Runs on Windows 10 or later.':
        'Ghi `dist/<name>.win32-<arch>.exe`, với runtime C++ được link vào. Chạy trên Windows 10 trở lên.',
    "`<arch>` is `arm64` or `x64`; a debug build adds `.debug` before the extension. `-p host` builds this machine's platform for both; `-p linux,linuxmusl,darwin,win32` builds all four. Linux and Windows executables build in Docker, macOS ones only on a Mac with Xcode's command line tools.":
        '`<arch>` là `arm64` hoặc `x64`; một bản build debug thêm `.debug` trước phần mở rộng. `-p host` build nền tảng của máy này cho cả hai; `-p linux,linuxmusl,darwin,win32` build cả bốn. File thực thi Linux và Windows được build trong Docker, file thực thi macOS chỉ build được trên máy Mac có công cụ dòng lệnh của Xcode.',
    "Your own archive links whole; a library's archive keeps only what `main` reaches.":
        'Archive của bạn được link nguyên vẹn; archive của một thư viện chỉ giữ những gì `main` chạm tới.',
    "A library's data, such as `GDAL_DATA` and `proj.db`, is copied to `dist/data`, but nothing points the executable at it: set `GDAL_DATA` and `PROJ_DATA` before running it.":
        'Dữ liệu của một thư viện, như `GDAL_DATA` và `proj.db`, được sao chép vào `dist/data`, nhưng không có gì trỏ file thực thi tới đó: hãy đặt `GDAL_DATA` và `PROJ_DATA` trước khi chạy nó.',
    '`-e node,native` makes the addon and the executable from the same archives. A Rust package (`rust({ crate })`) makes no executable.':
        '`-e node,native` tạo addon và file thực thi từ cùng các archive. Một package Rust (`rust({ crate })`) không tạo file thực thi.',
    "An executable also carries toolchain code: LLVM's C++ runtime on Linux and Windows, parts of the mingw-w64 runtime on Windows and musl's C library in the musl build. `npx crossbind licenses --platform <platform> -e native --notices` writes their notices with the packages'.":
        'Một file thực thi cũng mang theo code của toolchain: runtime C++ của LLVM trên Linux và Windows, một phần runtime mingw-w64 trên Windows và thư viện C của musl trong bản build musl. `npx crossbind licenses --platform <platform> -e native --notices` ghi các thông báo giấy phép của chúng cùng của các package.',
    'WASI commands': 'Lệnh WASI',
    '`-p wasi -e wasi` builds the same kind of program into a `wasm32-wasip3` command, with no JavaScript. It runs on a WASI 0.3 runtime with Wasm 3.0 exceptions, such as wasmtime 47 or newer. Libraries link from their `-wasi` packages, which `crossbind add -p wasi` installs; the `-wasm` ones do not link here.':
        '`-p wasi -e wasi` build cùng loại chương trình thành một lệnh `wasm32-wasip3`, không có JavaScript. Nó chạy trên runtime WASI 0.3 có exception của Wasm 3.0, như wasmtime 47 trở lên. Các thư viện được link từ package `-wasi` của chúng, được `crossbind add -p wasi` cài; các package `-wasm` không được link ở đây.',
    "The command and its dependencies' `data/` folder land in `paths.output`. The program sees only the folders you preopen with `--dir` and the variables you pass with `--env`; sockets work once granted with `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [PROJ's page](/extensions/proj/#wasi-program) has the whole program, and every library page ends with one like it.":
        'Lệnh và thư mục `data/` của các dependency được đặt trong `paths.output`. Chương trình chỉ thấy các thư mục bạn mở trước bằng `--dir` và các biến bạn truyền bằng `--env`; socket hoạt động khi được cấp quyền bằng `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [Trang PROJ](/extensions/proj/#wasi-program) có toàn bộ chương trình, và trang của mọi thư viện đều kết thúc bằng một chương trình tương tự.',
    "curl's `-wasi` package speaks the protocols of the other platforms over `wasi:sockets`, with TLS from OpenSSL's and no CA path built in: pass `CURLOPT_CAINFO`. OpenSSL's package ships one, `ssl/certs/cacert.pem`.":
        'Package `-wasi` của curl dùng các giao thức giống như trên các nền tảng khác qua `wasi:sockets`, với TLS từ package của OpenSSL và không có sẵn đường dẫn CA nào: hãy truyền `CURLOPT_CAINFO`. Package của OpenSSL có kèm một file, `ssl/certs/cacert.pem`.',
    'The build runs in the `web` Docker image, which ships the wasi-sdk. To build on the host instead, point crossbind at a wasi-sdk 34 or newer with the `wasm32-wasip3` sysroot:':
        'Bản build chạy trong image Docker `web`, image có sẵn wasi-sdk. Để build trên host, hãy trỏ crossbind tới một wasi-sdk 34 trở lên có sysroot `wasm32-wasip3`:',
    'Single-threaded: the WASI threads ABI is still in flux.': 'Đơn luồng: ABI thread của WASI vẫn đang thay đổi.',
    'No processes and no dynamic loading. What crossbind stubs out, such as the `dlopen` family, fails at run time instead of at instantiation.':
        'Không có process và không tải động. Những gì crossbind thay bằng stub, như họ hàm `dlopen`, sẽ lỗi lúc chạy thay vì lúc khởi tạo instance.',
    'No Rust: there is no `wasm32-wasip3` Rust target yet.': 'Không có Rust: chưa có target Rust `wasm32-wasip3`.',
    'Prebuilt tools on npm': 'Công cụ build sẵn trên npm',
    'Where an upstream project ships command-line tools, a `-standalone-wasi` package carries them prebuilt for `wasm32-wasip3`. Nothing compiles; wasmtime 47 or newer has to be on `PATH`:':
        'Ở nơi một dự án gốc (upstream) phát hành công cụ dòng lệnh, một package `-standalone-wasi` mang chúng dưới dạng build sẵn cho `wasm32-wasip3`. Không có gì phải biên dịch; wasmtime 47 trở lên phải có trong `PATH`:',
    "Each tool installs as `<tool>-wasi`, so it never shadows a native one. It sees only the current folder, so paths must be inside it. The data a package needs (such as GDAL's and PROJ's data and OpenSSL's CA bundle) and network access come set up. To run a tool without installing it: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.":
        'Mỗi công cụ được cài dưới tên `<tool>-wasi`, nên nó không bao giờ che khuất công cụ native. Nó chỉ thấy thư mục hiện tại, nên các đường dẫn phải nằm bên trong đó. Dữ liệu mà package cần (như dữ liệu của GDAL và PROJ và bộ CA của OpenSSL) và quyền truy cập mạng đều được thiết lập sẵn. Để chạy một công cụ mà không cài: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.',
    Library: 'Thư viện',
    Commands: 'Lệnh',
    "A package's npm `license` field covers everything linked into it, and the package ships the license texts, an SBOM and a provenance record of its build.":
        'Trường `license` trên npm của một package bao trùm mọi thứ được link vào nó, và package kèm theo văn bản giấy phép, một SBOM và một bản ghi nguồn gốc của bản build.',
    'Your own command on npm': 'Lệnh của riêng bạn trên npm',
    "A `main()` of your own becomes an npm command as the libraries' tools do: name it in the config's `bin` map and give the package an output of its own.":
        'Một `main()` của riêng bạn trở thành một lệnh npm như công cụ của các thư viện: nêu tên nó trong map `bin` của cấu hình và cho package một thư mục đầu ra riêng.',
    'Install crossbind as a dependency, beside the libraries the config imports, since the command runs with them. `crossbind build -p wasi -e wasi -b release` then also writes `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` with its `crossbind-bin.json`, and `bin/wordfreq-wasi.mjs`, which runs the command through `crossbind/wasi-run` as the `-standalone-wasi` packages do: it mounts the working folder and the data of the libraries the config depends on. Whoever installs the package needs wasmtime 47 or newer on `PATH`:':
        'Cài crossbind làm dependency, cùng với các thư viện mà cấu hình import, vì lệnh chạy cùng chúng. Khi đó `crossbind build -p wasi -e wasi -b release` cũng ghi `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` cùng `crossbind-bin.json` của nó, và `bin/wordfreq-wasi.mjs`, file chạy lệnh qua `crossbind/wasi-run` như các package `-standalone-wasi`: nó mount thư mục làm việc và dữ liệu của các thư viện mà cấu hình phụ thuộc. Người cài package cần wasmtime 47 trở lên trong `PATH`:',
    "The map names one command, of `kind: 'binary'`, and it becomes `<tool>-wasi`.":
        "Map nêu một lệnh, với `kind: 'binary'`, và lệnh đó trở thành `<tool>-wasi`.",
    "Beside the command the build writes the `sbom.cdx.json` and `THIRD-PARTY-LICENSES.md` of what it links, the libraries and the wasi-sdk runtime. Your `LICENSE` and `package.json`'s `license` stay yours.":
        'Cạnh lệnh, bản build ghi `sbom.cdx.json` và `THIRD-PARTY-LICENSES.md` của những gì nó link, các thư viện và runtime wasi-sdk. `LICENSE` của bạn và `license` trong `package.json` vẫn là của bạn.',
    "The build stops, naming the line to add, when `paths.output` is the build folder or when `package.json`'s `bin` lacks the command; it never edits `package.json`.":
        'Bản build dừng lại và nêu dòng cần thêm khi `paths.output` là thư mục build hoặc khi `bin` của `package.json` thiếu lệnh; nó không bao giờ sửa `package.json`.',
    "`files` names `dist/prebuilt/*/bin/*`: the folder's own pattern, `dist/prebuilt/*/bin/`, packs none of its files.":
        '`files` nêu `dist/prebuilt/*/bin/*`: pattern của chính thư mục, `dist/prebuilt/*/bin/`, không đóng gói file nào trong đó.',
    'Prebuilt archives in your own build': 'Archive build sẵn trong bản build của riêng bạn',
    'Each desktop package, `@crossbind/extension-<name>-<platform>` for `darwin`, `linux`, `linuxmusl` and `win32`, ships one install tree per architecture that a C or C++ build of your own can link:':
        'Mỗi package desktop, `@crossbind/extension-<name>-<platform>` cho `darwin`, `linux`, `linuxmusl` và `win32`, kèm một cây cài đặt cho mỗi kiến trúc mà một bản build C hoặc C++ của riêng bạn có thể link:',
    'Built with': 'Build bằng',
    'Runs on': 'Chạy trên',
    'clang 19 and a static libc++ 19, against Debian 10 packages':
        'clang 19 và libc++ 19 tĩnh, dựa trên các package của Debian 10',
    'glibc 2.28 or later': 'glibc 2.28 trở lên',
    'clang 19 and a static libc++ 19, against Alpine packages':
        'clang 19 và libc++ 19 tĩnh, dựa trên các package của Alpine',
    'musl 1.2.5 or later': 'musl 1.2.5 trở lên',
    "Xcode's clang and the system libc++": 'clang của Xcode và libc++ của hệ thống',
    'macOS 11 or later': 'macOS 11 trở lên',
    'llvm-mingw': 'llvm-mingw',
    'Windows 10 or later, through the Universal C Runtime': 'Windows 10 trở lên, qua Universal C Runtime',
    "**pkg-config and CMake.** The pkg-config files work wherever the tree lands, but a package names its dependencies by library name only (`-lproj`), so put every dependency's `lib/pkgconfig` on `PKG_CONFIG_PATH` too. Where upstream installs CMake configs, point `CMAKE_PREFIX_PATH` at the tree.":
        '**pkg-config và CMake.** Các file pkg-config hoạt động ở bất cứ đâu cây được đặt, nhưng một package chỉ nêu tên các dependency của nó theo tên thư viện (`-lproj`), nên hãy đưa cả `lib/pkgconfig` của mọi dependency vào `PKG_CONFIG_PATH`. Ở nơi dự án gốc cài các file cấu hình CMake, hãy trỏ `CMAKE_PREFIX_PATH` tới cây đó.',
    '**C++ means libc++.** A package with C++ code, or one that links such a package, needs clang with `-stdlib=libc++`, and libc++ 19 or later on Linux: GEOS, PROJ and Lerc, and what links them, such as libtiff, libgeotiff, SpatiaLite and GDAL. C packages such as zlib, zstd, SQLite and Expat link with any compiler.':
        '**C++ nghĩa là libc++.** Một package có code C++, hoặc link một package như vậy, cần clang với `-stdlib=libc++`, và libc++ 19 trở lên trên Linux: GEOS, PROJ và Lerc, và những gì link chúng, như libtiff, libgeotiff, SpatiaLite và GDAL. Các package C như zlib, zstd, SQLite và Expat link được với mọi trình biên dịch.',
    '**Data has to be pointed at.** Set `GDAL_DATA` and `PROJ_DATA` to the `share/gdal` and `share/proj` directories of their packages; the path compiled into the archives belongs to the machine that built them.':
        '**Phải chỉ đường tới dữ liệu.** Hãy đặt `GDAL_DATA` và `PROJ_DATA` tới các thư mục `share/gdal` và `share/proj` của package tương ứng; đường dẫn được biên dịch vào các archive thuộc về máy đã build chúng.',
    '[examples/native-executable]({repo}/tree/main/examples/native-executable) is a complete program, a `main()` with a library linked in for every desktop platform, and `{create} -- my-tool Native Executable` scaffolds it.':
        '[examples/native-executable]({repo}/tree/main/examples/native-executable) là một chương trình hoàn chỉnh, một hàm `main()` có link một thư viện cho mọi nền tảng desktop, và `{create} -- my-tool Native Executable` tạo khung cho nó.',
    '[{name}]({href})': '[{name}]({href})',
    '{count} commands': '{count} lệnh',
    'Native executables': 'File thực thi native',
    Package: 'Package',
    Platform: 'Nền tảng',
};
