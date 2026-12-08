// The guide's "Node.js" page (src/guide/pages/node.js) in Chinese (China), keyed by its English.
export default {
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        '在 Node.js 中以 WebAssembly 或原生 Node-API 插件的形式运行 C++，并直接导入头文件。',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js 可以用两种方式运行你的 C++：作为 WebAssembly，一个 `.wasm` 文件适用于所有操作系统；或作为 Node-API 插件，即为每个平台构建的原生代码。两者都遵循 `initNative()` 的约定，因此同样的应用代码在两者上都能运行。',
    'Which one': '选择哪一种',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Node-API 插件',
    Output: '输出',
    'one `.wasm` and a loader, for every OS and CPU': '一个 `.wasm` 和一个加载器，适用于所有操作系统和 CPU',
    'a `.node` file per platform, and a loader that picks one': '每个平台一个 `.node` 文件，以及一个从中挑选的加载器',
    'Built on': '构建环境',
    'any machine with Docker': '任何装有 Docker 的机器',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'Linux 和 Windows 插件可在任何主机上用 Docker 构建，macOS 插件需在 Mac 上构建',
    Files: '文件',
    '`m.FS` reads and writes the host disk': '`m.FS` 读写主机磁盘',
    'C++ uses the OS directly; there is no `m.FS`': 'C++ 直接使用操作系统；没有 `m.FS`',
    Threads: '线程',
    '`-r mt` runs pthreads, with no setup': '`-r mt` 即可运行 pthreads，无需任何设置',
    'one Node environment per process, so no `worker_threads`': '每个进程只有一个 Node 环境，因此不支持 `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        '以下情况请选择插件：用于 [Electron](/guide/electron/) 的主进程、需要原生内存或系统访问，或想要无需构建就使用预编译库。它并不会自动更快：有些调用在插件中更快，有些则在 wasm 上更快（[实测数据](/guide/performance/#speed)），所以在切换之前请先测量你的工作负载。',
    'Install `crossbind`, point `paths.output` at `dist` and build with `-e node`:':
        '安装 `crossbind`，把 `paths.output` 指向 `dist`，然后用 `-e node` 构建：',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker.':
        '加载器 `dist/my-app-wasm-wasm32-st-release.node.js` 是 CommonJS 格式，因此 `require` 和 `import` 都可以加载它。调用是同步的：Node.js 不通过 worker 运行模块。',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "同一次构建还会生成 `dist/node/wasm.mjs`，它直接导出所有已绑定的名称：`import { initNative, Native } from '../dist/node/wasm.mjs'`。",
    'Import headers directly': '直接导入头文件',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Node.js 应用也可以像使用打包工具的应用那样导入原生代码：它自己的头文件、库的头文件、`conan:` 头文件、`.rs` 文件或 `cargo:` crate。',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        '开发时，请通过 `crossbind/node/dev` 启动 Node：当原生源码、配置或导入发生变化时，它会在应用启动前先进行构建。第二行还会在 `src/native` 中的文件发生变化时重启应用：',
    '`crossbind build -e node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -e node` 会在你的源码中找到这些导入，绑定它们，并生成为其提供服务的钩子 `dist/node/wasm.register.mjs`。已部署的应用用这些钩子启动，不需要 crossbind：',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        '构建时没有看到的导入（例如在运行时计算出的模块说明符）会失败，直到你重新构建。也可以用 `require()` 引入头文件；请在 `initNative()` 完成后再读取其中的名称。',
    'Files and threads': '文件与线程',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-r mt` for a multithreaded module, which Node runs with no setup; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` 就是主机的文件系统：C++ 打开的是相对于 `process.cwd()` 的真实路径，`/memfs/` 则位于内存中。库读取的数据文件会放在 `dist/data` 中；请把它们与加载器一起发布。用 `-r mt` 构建可得到多线程模块，Node 无需任何设置即可运行它；`dist/node/wasm.mjs` 只适用于单线程构建。',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        '插件是运行在 Node 进程内的原生代码：每个平台和架构一个 `.node` 文件，外加一个挑选正确文件的 CommonJS 加载器（在 Linux 上还会按 C 库来挑选）。',
    Prebuilt: '预编译',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        '每个库都以 `@crossbind/extension-<name>-standalone-napi` 的形式发布预编译的插件：无需构建，无需 Docker，也无需 crossbind。npm 只会安装适合当前机器的插件。这些包需要 Node.js 22.12 或更高版本。',
    'Your own addon': '你自己的插件',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `output: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "当应用有自己的 C++ 代码时，就构建一个插件。在 `crossbind` 旁安装 Node-API 宿主，在配置中保留 `output: 'dist'`，然后用 `-p host` 为本机平台构建：",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/libraries/).':
        '这会为每个架构写出一个插件（例如 `dist/my-app.darwin-arm64.node`）、加载器 `dist/my-app.native.cjs`、包含每个绑定名称的 `dist/node/napi.mjs`，以及 `dist/data` 中的库数据文件。库需要它的桌面包，例如 `@crossbind/extension-zlib-linux`，由 `crossbind add -p` 安装；参见[预编译库](/guide/libraries/)。',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        '导入钩子的工作方式相同：安装了 `@crossbind/core-embind-napi` 后，`crossbind/node/dev` 会构建插件而不是 wasm，已部署的应用则用 `--import ./dist/node/napi.register.mjs` 启动。',
    Platform: '平台',
    'Runs on': '运行于',
    "a Mac with Xcode's command line tools": '装有 Xcode 命令行工具的 Mac',
    'macOS 11 or later': 'macOS 11 或更高版本',
    'any host, in Docker': '任何主机，在 Docker 中',
    'glibc 2.28 or later': 'glibc 2.28 或更高版本',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 或更高版本（Alpine 3.21 及更新版本）',
    'Windows 10 or later': 'Windows 10 或更高版本',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p darwin,linux,linuxmusl,win32` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker. To publish addons so npm installs only the one a machine needs, see [Publishing packages](/guide/publishing/#package-types).":
        '`-p host` 会选择本机的平台（在 Linux 上，根据 C 库选择 `linux` 或 `linuxmusl`）；`-p darwin,linux,linuxmusl,win32` 会构建全部四个平台，每个平台都包括 arm64 和 x64。Mac 无需 Docker 即可构建自己的插件。若要发布插件，并让 npm 只安装机器所需的那一个，请参见[发布包](/guide/publishing/#package-types)。',
    Limits: '限制',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**每个进程只有一个 Node 环境。**插件无法在 `worker_threads` worker 中再次加载；在那里调用 `initNative()` 会以错误拒绝。',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them.':
        '**Linux 插件只能在构建时所针对的 C 库上加载。**如果应用可能在 Alpine 上运行，请同时发布 `linux` 和 `linuxmusl`；加载器会在两者之间进行选择。',
    '**The browser build does not run in Node.** A `-e browser` loader is built for the web only; build with `-e node`.':
        '**浏览器构建无法在 Node 中运行。**`-e browser` 加载器只为 Web 构建；请用 `-e node` 构建。',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        '完整的应用：{wasm}、{native} 和 {standalone}。每个也都是模板：`{create} my-app Backend Node.js WebAssembly`，最后一个词换成 `Node-API` 或 `Standalone` 即可。',
};
