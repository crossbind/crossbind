// The guide's "Executables" page (src/guide/pages/executables.js) in Chinese (China), keyed by its English.
export default {
    Executables: '可执行文件',
    'Native executables, WASI commands, prebuilt command-line tools, and library archives in your own build.':
        '原生可执行文件、WASI 命令、预编译的命令行工具，以及在你自己的构建中使用库归档。',
    "For programs with no JavaScript host, crossbind links your `main()` and the libraries it uses into a native executable for macOS, Linux and Windows, or a WASI command for wasmtime. You can also run the command-line tools of {count} libraries straight from npm, or link the libraries' archives into a build of your own.":
        '对于没有 JavaScript 宿主的程序，crossbind 会把你的 `main()` 及其用到的库链接成面向 macOS、Linux 和 Windows 的原生可执行文件，或面向 wasmtime 的 WASI 命令。你还可以直接从 npm 运行 {count} 个库的命令行工具，或把库的归档链接进你自己的构建。',
    '`-o executable` links the `main(int, char**)` in `src/native` into an executable. A library joins through its desktop packages, which `crossbind add -p` installs for the platforms you build:':
        '`-o executable` 会把 `src/native` 中的 `main(int, char**)` 链接成可执行文件。库通过其桌面包加入，这些包由 `crossbind add -p` 为你构建的平台安装：',
    'Writes `dist/<name>.linux-<arch>`. Runs on glibc 2.28 or later and needs only libc, libm, libdl, libpthread and libgcc_s.':
        '生成 `dist/<name>.linux-<arch>`。可在 glibc 2.28 或更高版本上运行，只需要 libc、libm、libdl、libpthread 和 libgcc_s。',
    'Writes `dist/<name>.linuxmusl-<arch>`, fully static: it runs on any Linux, musl or glibc.':
        '生成完全静态链接的 `dist/<name>.linuxmusl-<arch>`：它可以在任何 Linux 上运行，无论是 musl 还是 glibc。',
    'Writes `dist/<name>.darwin-<arch>`. Runs on macOS 11 or later.':
        '生成 `dist/<name>.darwin-<arch>`。可在 macOS 11 或更高版本上运行。',
    'Writes `dist/<name>.win32-<arch>.exe`, with the C++ runtime linked in. Runs on Windows 10 or later.':
        '生成链接了 C++ 运行时的 `dist/<name>.win32-<arch>.exe`。可在 Windows 10 或更高版本上运行。',
    "`<arch>` is `arm64` or `x64`; a debug build adds `.debug` before the extension. `-p host` builds this machine's platform for both; `-p linux,linuxmusl,macos,windows` builds all four. Linux and Windows executables build in Docker, macOS ones only on a Mac with Xcode's command line tools.":
        '`<arch>` 为 `arm64` 或 `x64`；调试构建会在扩展名之前加上 `.debug`。`-p host` 会为本机平台构建这两种架构；`-p linux,linuxmusl,macos,windows` 会构建全部四个平台。Linux 和 Windows 可执行文件在 Docker 中构建，macOS 可执行文件只能在装有 Xcode 命令行工具的 Mac 上构建。',
    "Your own archive links whole; a library's archive keeps only what `main` reaches.":
        '你自己的归档会被整体链接；库的归档只保留 `main` 所涉及的部分。',
    "A library's data, such as `GDAL_DATA` and `proj.db`, is copied to `dist/data`, but nothing points the executable at it: set `GDAL_DATA` and `PROJ_DATA` before running it.":
        '库的数据（例如 `GDAL_DATA` 和 `proj.db`）会被复制到 `dist/data`，但不会有任何东西把可执行文件指向它：运行前请设置 `GDAL_DATA` 和 `PROJ_DATA`。',
    '`-o node-addon,executable` makes the addon and the executable from the same archives. A Rust package (`rust({ crate })`) makes no executable.':
        '`-o node-addon,executable` 会用同一批归档生成插件和可执行文件。Rust 包（`rust({ crate })`）不生成可执行文件。',
    "An executable also carries toolchain code: LLVM's C++ runtime on Linux and Windows, parts of the mingw-w64 runtime on Windows and musl's C library in the musl build. `npx crossbind licenses --platform <platform> -o executable --notices` writes their notices with the packages'.":
        '可执行文件中还包含工具链代码：Linux 和 Windows 上的 LLVM C++ 运行时、Windows 上 mingw-w64 运行时的一部分，以及 musl 构建中的 musl C 库。`npx crossbind licenses --platform <platform> -o executable --notices` 会把它们的许可声明与各个包的许可声明一起写出。',
    'WASI commands': 'WASI 命令',
    '`-p wasi -o wasi-cli` builds the same kind of program into a `wasm32-wasip3` command, with no JavaScript. It runs on a WASI 0.3 runtime with Wasm 3.0 exceptions, such as wasmtime 47 or newer. Libraries link from their `-wasi` packages, which `crossbind add -p wasi` installs; the `-wasm` ones do not link here.':
        '`-p wasi -o wasi-cli` 会把同类程序构建成一个 `wasm32-wasip3` 命令，不含 JavaScript。它运行在支持 Wasm 3.0 异常的 WASI 0.3 运行环境上，例如 wasmtime 47 或更新版本。库从其 `-wasi` 包链接，这些包由 `crossbind add -p wasi` 安装；`-wasm` 包不会在这里链接。',
    "The command and its dependencies' `data/` folder land in `outDir`. The program sees only the folders you preopen with `--dir` and the variables you pass with `--env`; sockets work once granted with `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [PROJ's page](/extensions/proj/#wasi-program) has the whole program, and every library page ends with one like it.":
        '命令及其依赖的 `data/` 文件夹会放在 `outDir` 中。程序只能看到你用 `--dir` 预先打开的文件夹，以及你用 `--env` 传入的变量；用 `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y` 授权后，套接字即可使用。[PROJ 的页面](/extensions/proj/#wasi-program)中有完整的程序，每个库页面的末尾也都有一个类似的程序。',
    "curl's `-wasi` package speaks the protocols of the other platforms over `wasi:sockets`, with TLS from OpenSSL's and no CA path built in: pass `CURLOPT_CAINFO`. OpenSSL's package ships one, `ssl/certs/cacert.pem`.":
        'curl 的 `-wasi` 包通过 `wasi:sockets` 支持与其他平台相同的协议，TLS 来自 OpenSSL 的包，且没有内置 CA 路径：请传入 `CURLOPT_CAINFO`。OpenSSL 的包附带了一个：`ssl/certs/cacert.pem`。',
    'The build runs in the `web` Docker image, which ships the wasi-sdk. To build on the host instead, point crossbind at a wasi-sdk 34 or newer with the `wasm32-wasip3` sysroot:':
        '构建在自带 wasi-sdk 的 `web` Docker 镜像中运行。若要改为在主机上构建，请让 crossbind 指向带有 `wasm32-wasip3` sysroot 的 wasi-sdk 34 或更新版本：',
    'Single-threaded: the WASI threads ABI is still in flux.': '仅支持单线程：WASI 线程 ABI 仍在变化之中。',
    'No processes and no dynamic loading. What crossbind stubs out, such as the `dlopen` family, fails at run time instead of at instantiation.':
        '不支持进程，也不支持动态加载。crossbind 用桩代码替代的部分（例如 `dlopen` 系列函数）会在运行时失败，而不是在实例化时失败。',
    'No Rust: there is no `wasm32-wasip3` Rust target yet.': '不支持 Rust：目前还没有 `wasm32-wasip3` 的 Rust target。',
    'Prebuilt tools on npm': 'npm 上的预编译工具',
    'Where an upstream project ships command-line tools, a `-standalone-wasi` package carries them prebuilt for `wasm32-wasip3`. Nothing compiles; wasmtime 47 or newer has to be on `PATH`:':
        '如果上游项目提供命令行工具，`-standalone-wasi` 包会附带为 `wasm32-wasip3` 预编译的版本。无需任何编译；`PATH` 中需要有 wasmtime 47 或更新版本：',
    "Each tool installs as `<tool>-wasi`, so it never shadows a native one. It sees only the current folder, so paths must be inside it. The data a package needs (such as GDAL's and PROJ's data and OpenSSL's CA bundle) and network access come set up. To run a tool without installing it: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.":
        '每个工具都以 `<tool>-wasi` 的名称安装，因此永远不会遮蔽同名的原生工具。它只能看到当前文件夹，所以路径必须位于其中。包所需的数据（例如 GDAL 和 PROJ 的数据，以及 OpenSSL 的 CA 证书包）和网络访问都已设置好。不安装而直接运行工具：`npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`。',
    Library: '库',
    Commands: '命令',
    "A package's npm `license` field covers everything linked into it, and the package ships the license texts, an SBOM and a provenance record of its build.":
        '包在 npm 上的 `license` 字段涵盖链接进其中的所有内容，并且包中附带许可证文本、SBOM 以及其构建的来源证明记录。',
    'Your own command on npm': '在 npm 上发布你自己的命令',
    'Install crossbind and the libraries as development dependencies. Build a WASI command and ship the module with a small executable launcher. This example needs Node.js and Wasmtime on PATH.':
        '把 crossbind 和这些库安装为开发依赖。构建一个 WASI 命令，并把模块和一个小型可执行启动器一起发布。这个示例需要 PATH 中有 Node.js 和 Wasmtime。',
    'Run `npm run build` before `npm pack`. Install the tarball in an empty directory and run the command there. A custom launcher controls its own Wasmtime options. The launchers generated for a library’s programs forward the names in `passEnv`.':
        '在 `npm pack` 之前运行 `npm run build`。在一个空目录中安装 tarball，并在那里运行该命令。自定义启动器自行控制它的 Wasmtime 选项。为库的程序生成的启动器会转发 `passEnv` 中的名称。',
    'Prebuilt archives in your own build': '在你自己的构建中使用预编译归档',
    'Each desktop package, `@crossbind/extension-<name>-<platform>` for `darwin`, `linux`, `linuxmusl` and `win32`, ships one install tree per architecture that a C or C++ build of your own can link:':
        '每个桌面平台包（`darwin`、`linux`、`linuxmusl` 和 `win32` 的 `@crossbind/extension-<name>-<platform>`）都为每个架构附带一个安装目录树，你自己的 C 或 C++ 构建可以链接它：',
    'Built with': '构建工具',
    'Runs on': '运行于',
    'clang 19 and a static libc++ 19, against Debian 10 packages': 'clang 19 和静态 libc++ 19，基于 Debian 10 的软件包',
    'glibc 2.28 or later': 'glibc 2.28 或更高版本',
    'clang 19 and a static libc++ 19, against Alpine packages': 'clang 19 和静态 libc++ 19，基于 Alpine 的软件包',
    'musl 1.2.5 or later': 'musl 1.2.5 或更高版本',
    "Xcode's clang and the system libc++": 'Xcode 的 clang 和系统的 libc++',
    'macOS 11 or later': 'macOS 11 或更高版本',
    'llvm-mingw': 'llvm-mingw',
    'Windows 10 or later, through the Universal C Runtime': 'Windows 10 或更高版本，通过 Universal C Runtime',
    "**pkg-config and CMake.** The pkg-config files work wherever the tree lands, but a package names its dependencies by library name only (`-lproj`), so put every dependency's `lib/pkgconfig` on `PKG_CONFIG_PATH` too. Where upstream installs CMake configs, point `CMAKE_PREFIX_PATH` at the tree.":
        '**pkg-config 和 CMake。**无论目录树放在哪里，pkg-config 文件都能正常工作，但包只按库名称引用它的依赖（`-lproj`），因此还要把每个依赖的 `lib/pkgconfig` 加入 `PKG_CONFIG_PATH`。如果上游安装了 CMake 配置文件，请把 `CMAKE_PREFIX_PATH` 指向该目录树。',
    '**C++ means libc++.** A package with C++ code, or one that links such a package, needs clang with `-stdlib=libc++`, and libc++ 19 or later on Linux: GEOS, PROJ and Lerc, and what links them, such as libtiff, libgeotiff, SpatiaLite and GDAL. C packages such as zlib, zstd, SQLite and Expat link with any compiler.':
        '**C++ 意味着 libc++。**含有 C++ 代码的包，或链接了这类包的包，需要使用带 `-stdlib=libc++` 的 clang，在 Linux 上还需要 libc++ 19 或更高版本：GEOS、PROJ 和 Lerc，以及链接它们的库，例如 libtiff、libgeotiff、SpatiaLite 和 GDAL。zlib、zstd、SQLite 和 Expat 等 C 包可以用任何编译器链接。',
    '**Data has to be pointed at.** Set `GDAL_DATA` and `PROJ_DATA` to the `share/gdal` and `share/proj` directories of their packages; the path compiled into the archives belongs to the machine that built them.':
        '**需要指明数据的位置。**把 `GDAL_DATA` 和 `PROJ_DATA` 设置为对应包中的 `share/gdal` 和 `share/proj` 目录；编译进归档的路径属于构建它们的那台机器。',
    '[examples/native-executable]({repo}/tree/main/examples/native-executable) is a complete program, a `main()` with a library linked in for every desktop platform, and `{create} -- my-tool Native Executable` scaffolds it.':
        '[examples/native-executable]({repo}/tree/main/examples/native-executable) 是一个完整的程序：一个为每个桌面平台链接了库的 `main()`；用 `{create} -- my-tool Native Executable` 即可创建它。',
    '[{name}]({href})': '[{name}]({href})',
    '{count} commands': '{count} 个命令',
    'Native executables': '原生可执行文件',
    Package: '包',
    Platform: '平台',
};
