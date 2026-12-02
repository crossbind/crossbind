// The Libraries page (src/ports/pages.js) and the frame every library's page shares, its install tabs
// (src/ports/platforms.js) and target labels (src/ports/catalog.js), in Chinese (China), keyed by the English.
export default {
    '`wasm32`, single-threaded and multi-threaded': '`wasm32`，单线程和多线程',
    '`arm64-v8a` devices and the `x86_64` emulator': '`arm64-v8a` 设备和 `x86_64` 模拟器',
    '`arm64` devices and simulators': '`arm64` 设备和模拟器',
    macOS: 'macOS',
    '`arm64` and `x64`, macOS 11 or later': '`arm64` 和 `x64`，macOS 11 或更高版本',
    Linux: 'Linux',
    '`x64` and `arm64`, glibc 2.28 or later': '`x64` 和 `arm64`，glibc 2.28 或更高版本',
    'Linux (musl)': 'Linux（musl）',
    '`x64` and `arm64`, musl 1.2.5 or later': '`x64` 和 `arm64`，musl 1.2.5 或更高版本',
    Windows: 'Windows',
    '`x64` and `arm64`, Windows 10 or later': '`x64` 和 `arm64`，Windows 10 或更高版本',
    '`wasm32-wasip3`, single-threaded': '`wasm32-wasip3`，单线程',
    'Built for': '构建目标',
    'Runs in browsers; Node.js and edge runtimes use the same package. Built for {builds}.':
        '在浏览器中运行；Node.js 和边缘运行环境也使用同一个包。构建目标：{builds}。',
    'crossbind itself comes with your bundler plugin; [Bundler plugins]({href}) has Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js.':
        'crossbind 本身随你的打包工具插件一起提供；[打包工具插件]({href})介绍了 Vite、Webpack、Rspack、Rsbuild、Rollup、esbuild、Bun 和 Next.js 的用法。',
    'Prebuilt addon': '预编译插件',
    'The prebuilt package needs no build: npm installs the addon of the machine, and every binding is an export.':
        '预编译包无需构建：npm 会安装适合本机的插件，每个绑定都是一个导出。',
    'The `-wasm` package runs in Node.js too, as one file for every platform and with no native build. Start Node through crossbind, and it builds whenever the native imports change.':
        '`-wasm` 包也可以在 Node.js 中运行：所有平台共用一个文件，无需原生构建。通过 crossbind 启动 Node，它就会在原生导入改变时重新构建。',
    '[Node.js]({href}#wasm) has the build a deployed app starts with.': '[Node.js]({href}#wasm) 介绍了部署的应用启动时所用的构建。',
    'With C++ of your own': '使用你自己的 C++',
    'Build the addon': '构建插件',
    'Your own headers and the library build into one addon. Install the platform packages you ship; the addon and its loader, `dist/<name>.native.cjs`, land in `dist`.':
        '你自己的头文件和这个库会构建成一个插件。请安装你要发布的平台包；插件及其加载器 `dist/<name>.native.cjs` 会输出到 `dist` 中。',
    "`-p host` builds this machine's platform. [Node.js]({href}#addon) has the whole flow.":
        '`-p host` 会构建本机的平台。[Node.js]({href}#addon) 介绍了完整流程。',
    'Cloudflare Workers, and the edge runtimes that follow their model, run the `-wasm` package single-threaded, with no Worker and no OPFS. A Worker has no bundler plugin, so it reaches {name} through a header of your own in `src/native`.':
        'Cloudflare Workers 以及遵循其模型的边缘运行环境，会以单线程方式运行 `-wasm` 包，不使用 Web Worker，也没有 OPFS。Cloudflare Worker 没有打包工具插件，因此要通过 `src/native` 中你自己的头文件来使用 {name}。',
    "A free Worker gets 10 ms of CPU a request, and every plan caps a Worker's size: check the library's `.wasm` against yours. [Edge]({href}#cloudflare-workers) has the rest.":
        '免费的 Worker 每个请求只有 10 ms 的 CPU 时间，而且每种套餐都限制 Worker 的大小：请对照你的套餐检查这个库的 `.wasm` 大小。其余内容见[边缘]({href}#cloudflare-workers)。',
    'WASI 0.3': 'WASI 0.3',
    'Spin, wasmCloud and `wasmtime serve` run an HTTP component, one that exports `wasi:http/handler`: a handler of your own in `src/native`, with {name} from the `-wasi` package linked in.':
        'Spin、wasmCloud 和 `wasmtime serve` 可以运行 HTTP 组件，即导出 `wasi:http/handler` 的组件：它是 `src/native` 中你自己的处理程序，并链接了 `-wasi` 包中的 {name}。',
    'The handler gets each request with its whole body. [Edge]({href}#http) has what it does and does not do yet.':
        '处理程序会收到带有完整请求体的每个请求。[边缘]({href}#http)介绍了它目前能做什么、还不能做什么。',
    "Electron's main process loads the same Node-API addon as Node.js, with no rebuild for each Electron version. Load it there and hand the window its results over IPC; the window has no Node.js.":
        'Electron 的主进程加载与 Node.js 相同的 Node-API 插件，无需为每个 Electron 版本重新构建。在主进程中加载它，再通过 IPC 把结果交给窗口；窗口中没有 Node.js。',
    "A packaged app keeps the addon and its data outside the asar archive, where native code can read them: `asarUnpack: ['node_modules/@crossbind/**']` in electron-builder. [Electron]({href}) has the whole setup.":
        "打包后的应用要把插件及其数据放在 asar 归档之外，原生代码才能读取它们：在 electron-builder 中设置 `asarUnpack: ['node_modules/@crossbind/**']`。[Electron]({href}) 介绍了完整的设置。",
    'Built for {platform} {builds}.': '为 {platform} 构建：{builds}。',
    'Built for {platform} {builds}, and {other} {otherBuilds}.': '为 {platform} 构建：{builds}；为 {other} 构建：{otherBuilds}。',
    'The whole flow, Expo included, is on the [React Native]({href}) page.':
        '完整流程（包括 Expo）见 [React Native]({href}) 页面。',
    "Run {name}'s own command-line tools as they are, or build a program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.":
        '可以直接运行 {name} 自带的命令行工具，也可以构建你自己的程序：在 `src/native` 中写 `main(int, char**)`，把 {name} 作为依赖，构建为原生可执行文件或 WASI 命令。',
    'A program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.':
        '你自己的程序：在 `src/native` 中写 `main(int, char**)`，把 {name} 作为依赖，构建为原生可执行文件或 WASI 命令。',
    'Prebuilt tools': '预编译工具',
    'One upstream command ships as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        '一个上游命令以面向 `wasm32-wasip3` 构建的 npm 可执行文件形式发布。它们需要 `PATH` 中有 `wasmtime`，不需要编译器——参见[可执行文件]({href}#tools)。',
    '{count} upstream commands ship as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        '{count} 个上游命令以面向 `wasm32-wasip3` 构建的 npm 可执行文件形式发布。它们需要 `PATH` 中有 `wasmtime`，不需要编译器——参见[可执行文件]({href}#tools)。',
    'All {count} commands': '全部 {count} 个命令',
    "`-p host` builds this machine's platform, `-p linux,linuxmusl,darwin,win32` all four; the musl executable is fully static.":
        '`-p host` 会构建本机的平台，`-p linux,linuxmusl,darwin,win32` 会构建全部四个平台；musl 可执行文件是完全静态的。',
    '[The command-line tool under Examples](#{id}) is a whole program built this way.':
        '[示例中的命令行工具](#{id})就是用这种方式构建的完整程序。',
    'With your own build system': '使用你自己的构建系统',
    'Each platform package ships headers, static archives and pkg-config files under `dist/prebuilt/<platform>-<arch>-mt-release`: put its `lib/pkgconfig` on `PKG_CONFIG_PATH`, or the tree on `CMAKE_PREFIX_PATH` where upstream installs CMake configs. A C++ library, and anything that links one, needs clang with `-stdlib=libc++`. [Executables]({href}#archives) has the rules.':
        '每个平台包都会在 `dist/prebuilt/<platform>-<arch>-mt-release` 下附带头文件、静态归档和 pkg-config 文件：把它的 `lib/pkgconfig` 加入 `PKG_CONFIG_PATH`；如果上游会安装 CMake 配置，也可以把整个目录加入 `CMAKE_PREFIX_PATH`。C++ 库以及链接 C++ 库的任何内容，都需要带 `-stdlib=libc++` 的 clang。规则见[可执行文件]({href}#archives)。',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file. The last is a whole C++ program, built for WASI.":
        '每个示例都由一个小小的 C++ 头文件和调用它的 JavaScript 组成，并附有构建本站时它输出的内容。**仅 JavaScript** 标签页直接使用 {name} 自己的头文件完成同样的事，不需要 C++ 文件。最后一个是为 WASI 构建的完整 C++ 程序。',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file.":
        '每个示例都由一个小小的 C++ 头文件和调用它的 JavaScript 组成，并附有构建本站时它输出的内容。**仅 JavaScript** 标签页直接使用 {name} 自己的头文件完成同样的事，不需要 C++ 文件。',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The last is a whole C++ program, built for WASI.':
        '每个示例都由一个小小的 C++ 头文件和调用它的 JavaScript 组成，并附有构建本站时它输出的内容。最后一个是为 WASI 构建的完整 C++ 程序。',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built.':
        '每个示例都由一个小小的 C++ 头文件和调用它的 JavaScript 组成，并附有构建本站时它输出的内容。',
    'Setup for the JavaScript only examples': '仅 JavaScript 示例的设置',
    'Imported straight from JavaScript, the headers need this configuration today; its comments say why.':
        '直接从 JavaScript 导入时，这些头文件目前需要以下配置；其中的注释说明了原因。',
    '{summary}. Prebuilt for {targets}.': '{summary}。预编译目标：{targets}。',
    'no published target yet': '尚无已发布的目标',
    '{summary}.': '{summary}。',
    'Port recipe': 'port 配方',
    'Upstream source': '上游源码',
    'Web and Node.js': 'Web 和 Node.js',
    'WASI library': 'WASI 库',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {targets} and {last}.':
        '预编译的 C 和 C++ 库，每个都从固定版本的上游源码编译，并为 {targets} 和 {last} 发布。',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {last}.':
        '预编译的 C 和 C++ 库，每个都从固定版本的上游源码编译，并为 {last} 发布。',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source.': '预编译的 C 和 C++ 库，每个都从固定版本的上游源码编译。',
    '{libraries} C and C++ libraries prebuilt for the web, Node.js, iOS, Android and WASI, plus the command-line tools of {tools} of them as npm executables.':
        '{libraries} 个为 Web、Node.js、iOS、Android 和 WASI 预编译的 C 和 C++ 库，其中 {tools} 个还以 npm 可执行文件的形式提供命令行工具。',
    '{count} of them also ship their command-line tools as npm executables that run on wasmtime; see [Executables]({href}#tools).':
        '其中 {count} 个还以可在 wasmtime 上运行的 npm 可执行文件形式提供命令行工具；参见[可执行文件]({href}#tools)。',
};
