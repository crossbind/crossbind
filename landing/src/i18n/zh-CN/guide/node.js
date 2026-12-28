// The guide's "Node.js" page (src/guide/pages/node.js) in Chinese (China), keyed by its English.
export default {
    "Bun and Deno":
        "Bun 和 Deno",
    "After building the addon, preload the generated hooks to import headers and Rust modules. This example uses an Apple silicon Mac. Give Deno FFI access only to the `.node` file for your machine.":
        "构建插件后，预加载生成的钩子以导入头文件和 Rust 模块。本例使用搭载 Apple 芯片的 Mac。仅允许 Deno 通过 FFI 访问适用于本机的 `.node` 文件。",
    'With an existing addon, use `prebuilt` for [Lambda](/reference/config/crossbind-config/#lambda) or [Vercel](/reference/config/crossbind-config/#vercel). Existing imports from `@crossbind/extension-node-addon/functions` still work.':
        '如果已有原生插件，可通过 `prebuilt` 将其用于 [Lambda](/reference/config/crossbind-config/#lambda) 或 [Vercel](/reference/config/crossbind-config/#vercel)。现有代码仍可从 `@crossbind/extension-node-addon/functions` 导入。',
    "Run `crossbind doctor` to check the handler and its imports. Lambda also needs `zip` on `PATH`.":
        "运行 `crossbind doctor` 检查处理函数及其导入的模块。Lambda 还需要在 `PATH` 中找到 `zip`。",
    'Lambda and Vercel functions':
        'Lambda 和 Vercel 函数',
    'Build a Node.js 24 function for Linux with glibc. For each architecture, `crossbind build -b release` writes a Lambda ZIP and a Vercel directory. Choose the files for the CPU that runs the function.':
        '为使用 glibc 的 Linux 构建 Node.js 24 函数。`crossbind build -b release` 会为每种架构生成一个供 Lambda 使用的 ZIP 文件和一个供 Vercel 使用的目录。请根据运行函数的 CPU 选择对应的文件。',
    'Export `handler` from `index.mjs` for Lambda and a default HTTP handler from `serve.mjs` for Vercel. Import local headers and Rust files as usual. Check [which dependencies the build can bundle](/reference/config/crossbind-config/#function-dependencies).':
        '对于 Lambda，从 `index.mjs` 导出 `handler`。对于 Vercel，将 HTTP 处理器作为 `serve.mjs` 的默认导出。照常导入本地头文件和 Rust 文件。请查看[构建时可以打包哪些依赖项](/reference/config/crossbind-config/#function-dependencies)。',
    'For a package that loads files at runtime, declare it as a dependency and list each required file relative to its installed directory. The build includes its `package.json` and replaces `{arch}` with `arm64` or `x64`. Supply a Linux glibc Node-API binary for each CPU. `import(name)` in the handler accepts only listed package names.':
        '如果某个包在运行时加载文件，请将它声明为依赖，并列出每个所需文件相对于该包安装目录的路径。构建时，crossbind 会将该包的 `package.json` 一并打包，并将 `{arch}` 替换为 `arm64` 或 `x64`。请为每种 CPU 架构提供适用于 Linux glibc 环境的 Node-API 二进制文件。处理器中的 `import(name)` 只接受列表中的包名。',
    'The build creates the files locally. It does not deploy them.':
        '构建只会在本地生成文件，不会部署这些文件。',
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        '在 Node.js 中以 WebAssembly 或原生 Node-API 插件的形式运行 C++，并直接导入头文件。',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js 可以用两种方式运行你的 C++：作为 WebAssembly，一个 `.wasm` 文件适用于所有操作系统；或作为 Node-API 插件，即为每个平台构建的原生代码。两者都遵循 `initNative()` 的约定，因此同样的应用代码在两者上都能运行。',
    'Which one': '选择哪一种',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Node-API 插件',
    'one `.wasm` and a loader, for every OS and CPU': '一个 `.wasm` 和一个加载器，适用于所有操作系统和 CPU',
    'a `.node` file per platform, and a loader that picks one': '每个平台一个 `.node` 文件，以及一个从中挑选的加载器',
    'Built on': '构建环境',
    'any machine with Docker': '任何装有 Docker 的机器',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'Linux 和 Windows 插件可在任何主机上用 Docker 构建，macOS 插件需在 Mac 上构建',
    '`m.FS` reads and writes the host disk': '`m.FS` 读写主机磁盘',
    'C++ uses the OS directly; there is no `m.FS`': 'C++ 直接使用操作系统；没有 `m.FS`',
    Threads: '线程',
    '`-t mt` runs pthreads, with no setup': '`-t mt` 即可运行 pthreads，无需任何设置',
    'one Node environment per process, so no `worker_threads`': '每个进程只有一个 Node 环境，因此不支持 `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        '以下情况请选择插件：用于 [Electron](/guide/electron/) 的主进程、需要原生内存或系统访问，或想要无需构建就使用预编译库。它并不会自动更快：有些调用在插件中更快，有些则在 wasm 上更快（[实测数据](/guide/performance/#speed)），所以在切换之前请先测量你的工作负载。',
    'Install `crossbind`, point `outDir` at `dist` and build with `-o node`:':
        '安装 `crossbind`，把 `outDir` 指向 `dist`，然后用 `-o node` 构建：',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker. In a module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) they return promises.':
        '加载器 `dist/my-app-wasm-wasm32-st-release.node.js` 是 CommonJS 格式，因此 `require` 和 `import` 都可以加载它。调用是同步的：Node.js 不通过 worker 运行模块。在用 [`-sJSPI`](/reference/bindings/cpp/#jspi) 链接的模块中，调用会返回 Promise。',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "同一次构建还会生成 `dist/node/wasm.mjs`，它直接导出所有已绑定的名称：`import { initNative, Native } from '../dist/node/wasm.mjs'`。",
    'Import headers directly': '直接导入头文件',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Node.js 应用也可以像使用打包工具的应用那样导入原生代码：它自己的头文件、库的头文件、`conan:` 头文件、`.rs` 文件或 `cargo:` crate。',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        '开发时，请通过 `crossbind/node/dev` 启动 Node：当原生源码、配置或导入发生变化时，它会在应用启动前先进行构建。第二行还会在 `src/native` 中的文件发生变化时重启应用：',
    '`crossbind build -o node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -o node` 会在你的源码中找到这些导入，绑定它们，并生成为其提供服务的钩子 `dist/node/wasm.register.mjs`。已部署的应用用这些钩子启动，不需要 crossbind：',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        '构建时没有看到的导入（例如在运行时计算出的模块说明符）会失败，直到你重新构建。也可以用 `require()` 引入头文件；请在 `initNative()` 完成后再读取其中的名称。',
    'The build reads `import`, `export … from`, `import()` and `require()` with a string literal, in your own `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` and `.cts` files, outside `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` and dot folders. From there:':
        '构建会读取你自己的 `.js`、`.mjs`、`.cjs`、`.ts`、`.mts` 和 `.cts` 文件中带字符串字面量的 `import`、`export … from`、`import()` 和 `require()`，`node_modules`、`dist`、`build`、`target`、`ios`、`android`、`Pods` 以及以点开头的文件夹除外。在此基础上：',
    'A name first imported since the last build, a constant or a function of a dependency, stops Node at the import with `does not provide an export named` until you build again.':
        '自上次构建以来首次导入的名称（依赖的常量或函数）会让 Node 在导入处以 `does not provide an export named` 停止，直到你再次构建。',
    'A `cargo:` or `conan:` import that the config does not declare fails the build.':
        '配置中未声明的 `cargo:` 或 `conan:` 导入会导致构建失败。',
    'A relative import needs its file on disk when the app runs, since Node checks that it exists; a package, `conan:` or `cargo:` import does not.':
        '相对导入在应用运行时需要对应的文件存在于磁盘上，因为 Node 会检查它是否存在；包导入、`conan:` 或 `cargo:` 导入则不需要。',
    '`require()` takes the whole module, so the header binds every constant and function it has.':
        '`require()` 获取整个模块，因此头文件中的每个常量和函数都会被绑定。',
    'A build whose sources import nothing native writes no hooks, and removes those an earlier build wrote.':
        '如果源码中没有导入任何原生内容，构建就不会写出钩子，并会删除之前的构建写出的钩子。',
    '`crossbind/node/dev` writes the build\'s output to stderr, and a build that fails stops the app with its error; a start with nothing changed costs a few tens of milliseconds. A running process cannot swap the binary it loaded: a native import added while the app runs takes a restart, which `--watch` does, and a dependency rebuilt in place takes a `crossbind build`. A command that starts Node itself takes the hooks as `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.':
        '`crossbind/node/dev` 会把构建的输出写到 stderr，构建失败时会以其错误停止应用；在没有任何改动时启动只需几十毫秒。正在运行的进程无法替换它已加载的二进制文件：应用运行期间新增的原生导入需要重新启动（`--watch` 会自动完成），原地重新构建的依赖则需要运行 `crossbind build`。自己启动 Node 的命令可以通过 `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"` 使用这些钩子。',
    'Files and threads': '文件与线程',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-t mt` for a multithreaded module, which Node runs with no setup, though its first `initNative()` takes longer while the worker threads start; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` 就是主机的文件系统：C++ 打开的是相对于 `process.cwd()` 的真实路径，`/memfs/` 则位于内存中。库读取的数据文件会放在 `dist/data` 中；请把它们与加载器一起发布。用 `-t mt` 构建可得到多线程模块，Node 无需任何设置即可运行它，不过它的第一次 `initNative()` 会因为要启动 worker 线程而耗时更长；`dist/node/wasm.mjs` 只适用于单线程构建。',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        '插件是运行在 Node 进程内的原生代码：每个平台和架构一个 `.node` 文件，外加一个挑选正确文件的 CommonJS 加载器（在 Linux 上还会按 C 库来挑选）。',
    Prebuilt: '预编译',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        '每个库都以 `@crossbind/extension-<name>-standalone-napi` 的形式发布预编译的插件：无需构建，无需 Docker，也无需 crossbind。npm 只会安装适合当前机器的插件。这些包需要 Node.js 22.12 或更高版本。',
    'Your own addon': '你自己的插件',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `outDir: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "当应用有自己的 C++ 代码时，就构建一个插件。在 `crossbind` 旁安装 Node-API 宿主，在配置中保留 `outDir: 'dist'`，然后用 `-p host` 为本机平台构建：",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`; a debug build (`-b debug`) writes `my-app.native.debug.cjs` and `.debug.node` addons. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/prebuilt-libraries/).':
        '这会为每个架构写出一个插件（例如 `dist/my-app.darwin-arm64.node`）、加载器 `dist/my-app.native.cjs`、包含每个绑定名称的 `dist/node/napi.mjs`，以及 `dist/data` 中的库数据文件；调试构建（`-b debug`）会写出 `my-app.native.debug.cjs` 和 `.debug.node` 插件。库需要它的桌面包，例如 `@crossbind/extension-zlib-linux`，由 `crossbind add -p` 安装；参见[预编译库](/guide/prebuilt-libraries/)。',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        '导入钩子的工作方式相同：安装了 `@crossbind/core-embind-napi` 后，`crossbind/node/dev` 会构建插件而不是 wasm，已部署的应用则用 `--import ./dist/node/napi.register.mjs` 启动。',
    'Runs on': '运行于',
    "a Mac with Xcode's command line tools": '装有 Xcode 命令行工具的 Mac',
    'macOS 11 or later': 'macOS 11 或更高版本',
    'any host, in Docker': '任何主机，在 Docker 中',
    'glibc 2.28 or later': 'glibc 2.28 或更高版本',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 或更高版本（Alpine 3.21 及更新版本）',
    'Windows 10 or later': 'Windows 10 或更高版本',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p macos,linux,linuxmusl,windows` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker.":
        '`-p host` 会选择本机的平台（在 Linux 上，根据 C 库选择 `linux` 或 `linuxmusl`）；`-p macos,linux,linuxmusl,windows` 会构建全部四个平台，每个平台都包括 arm64 和 x64。Mac 无需 Docker 即可构建自己的插件。',
    "A Linux or Windows addon carries its C++ runtime; a macOS addon uses the system's. A Windows addon also carries parts of the mingw-w64 runtime and winpthreads, whose licenses ask for their notices when you distribute it: `crossbind licenses --platform windows --notices` lists them.":
        'Linux 或 Windows 插件附带它自己的 C++ 运行时；macOS 插件使用系统的运行时。Windows 插件还附带 mingw-w64 运行时和 winpthreads 的部分内容，分发插件时，它们的许可证要求附上许可声明：`crossbind licenses --platform windows --notices` 会列出这些声明。',
    "Rust, a `.rs` file or a `cargo:` crate, builds in Docker for Linux and Windows. A macOS addon builds it with this machine's Rust and the cargo target of each architecture, as `rustup target add x86_64-apple-darwin` on an arm64 Mac.":
        'Rust（`.rs` 文件或 `cargo:` crate）在 Docker 中为 Linux 和 Windows 构建。macOS 插件则使用本机的 Rust 和每个架构的 cargo 目标来构建它，例如在 arm64 Mac 上运行 `rustup target add x86_64-apple-darwin`。',
    'Publish addons as packages': '将插件发布为包',
    'To publish a library so that npm installs only the addon a machine needs, split it as the `@crossbind/extension-<name>-standalone-napi` packages are:':
        '若要发布一个库，并让 npm 只安装机器所需的插件，请像 `@crossbind/extension-<name>-standalone-napi` 包那样拆分它：',
    'One package per platform you publish for, named `<package>-<platform>-<arch>`, as `my-lib-linux-x64`. It sets `os`, `cpu` and, on Linux, `libc`, points `main` at its addon in `dist`, and builds it itself: `crossbind build -p linux -a x64 -o node-addon -b release`. Its `crossbind.config.js` binds what the package users install binds.':
        '为你发布的每个平台准备一个包，命名为 `<package>-<platform>-<arch>`，例如 `my-lib-linux-x64`。它设置 `os`、`cpu`（在 Linux 上还有 `libc`），让 `main` 指向 `dist` 中的插件，并自己构建该插件：`crossbind build -p linux -a x64 -o node-addon -b release`。它的 `crossbind.config.js` 绑定的内容与用户安装的那个包相同。',
    'The package users install lists those in `optionalDependencies`. Its build, `crossbind build -p <platforms> -o node-addon -b release`, links no addon: it writes the loader, `dist/node/napi.mjs` with its types, and the data.':
        '用户安装的那个包在 `optionalDependencies` 中列出这些平台包。它的构建 `crossbind build -p <platforms> -o node-addon -b release` 不链接任何插件：它写出加载器、带类型的 `dist/node/napi.mjs` 以及数据。',
    "List as many platforms as you publish for. On a machine none of them covers, `initNative()` rejects, naming the platforms the package has addons for. `crossbind licenses -o node --package`, with `--platform <platform>` for one platform, writes each package's `LICENSE`, `sbom.cdx.json` and `license` field.":
        '你为多少个平台发布，就列出多少个平台。在这些平台都不覆盖的机器上，`initNative()` 会被拒绝，并列出该包提供了插件的平台。`crossbind licenses -o node --package`（针对单个平台时加上 `--platform <platform>`）会写出每个包的 `LICENSE`、`sbom.cdx.json` 和 `license` 字段。',
    Limits: '限制',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**每个进程只有一个 Node 环境。**插件无法在 `worker_threads` worker 中再次加载；在那里调用 `initNative()` 会以错误拒绝。',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them, while a glibc addon loaded by hand under musl crashes the process.':
        '**Linux 插件只能在构建时所针对的 C 库上加载。**如果应用可能在 Alpine 上运行，请同时发布 `linux` 和 `linuxmusl`；加载器会在两者之间进行选择，而在 musl 下手动加载 glibc 插件会导致进程崩溃。',
    '**The browser build does not run in Node.** A `-o browser` loader is built for the web only; build with `-o node`.':
        '**浏览器构建无法在 Node 中运行。**`-o browser` 加载器只为 Web 构建；请用 `-o node` 构建。',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        '完整的应用：{wasm}、{native} 和 {standalone}。每个也都是模板：`{create} my-app Backend Node.js WebAssembly`，最后一个词换成 `Node-API` 或 `Standalone` 即可。',
    Output: '输出',
    Files: '文件',
    Platform: '平台',
};
