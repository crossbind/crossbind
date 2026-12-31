// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Chinese (China), keyed by its English.
export default {
    Configuration: '配置',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        '在项目根目录的 crossbind.config.js 或 crossbind.config.mjs 中设置构建默认值。',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        '在项目根目录的 `crossbind.config.js` 或 `crossbind.config.mjs` 中设置构建默认值。该文件导出一个对象。运行时选项属于 [initNative](/reference/js/init-native/)。',
    'A browser project': '浏览器项目',
    'Project and extensions': '项目和扩展',
    'Base name for files. Defaults to the package name without its scope.': '文件的基本名称，默认为去掉作用域的包名。',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        '扩展描述符的数组，或以 `{ platform }` 为参数并返回这样一个数组的函数。导入包，并用它的选项调用它的默认导出。',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "要去掉的扩展名称，例如 `['deb', 'zip']`。必需的包可能会使这一选择无效。",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        '按扩展名称修改[库设置](/reference/config/overrides/)。',
    Directories: '目录',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        '包含原生源码的一个文件夹或文件夹列表。路径相对于项目。',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        '存放最终文件的文件夹，默认为 `dist`。如果应用的 Web 工具写入 `dist`，请使用 `release`。两个目录必须分开，通过符号链接也不能重叠。',
    'C++ sources': 'C++ 源码',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "把任何额外的目录交给 [C++ 扩展](/reference/extension-options/cpp/)，例如 `cpp({ headerDir: ['include'] })`。",
    Targets: '目标',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        '一个名称或列表。内置选项包括 `browser`、`edge`、`node`、`node-addon`、`executable`、`wasi-cli` 和 `wasi-http`。扩展可以添加 `app` 和 `react-native` 等输出。',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        '平台列表。用 `host` 表示本机，或选择 `macos`、`windows`、`linux`、`linuxmusl`、`ios`、`android`、`wasm` 或 `wasi`。',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        '一个架构、一个数组，或选择架构的函数。macOS 应用默认合并 arm64 和 x64。',
    'Select `st` or `mt`, or an array, for outputs that support a choice.': '对于可以选择的输出，选择 `st` 或 `mt`，或者一个数组。',
    'Settings that vary by target': '随目标变化的设置',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        '以下设置也接受以目标为参数的函数。返回 `null` 或 `undefined` 会让该目标的设置保持默认值。直接写出的设置要给出声明类型的值。',
    'List of compiler arguments for project sources.': '用于项目源码的编译器参数列表。',
    'List of linker arguments.': '链接器参数列表。',
    'Map environment names to string values.': '把环境变量名称映射到字符串值。',
    'Map data files to their destinations in the build.': '把数据文件映射到它们在构建中的目标位置。',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "要转发给 WASI 程序的名称，或以 `*` 结尾的前缀。只有应用项目可以用 `['*']` 选择全部变量。",
    'Apps and stores': '应用和商店',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "有多个工具都有配置文件时，按名称选择一个工具。自定义构建请给出命令数组，例如 `['node', 'build.mjs']`。",
    'List of store names to use by default for upload, release and store commands.': '上传、发布和商店命令默认使用的商店名称列表。',
    'An explicit `page` applies to all page outputs. Omit it to let each static output use its own `source` alongside your bundler. In `files`, list exact relative paths with stable ASCII filenames and no spaces.':
        '显式设置的 `page` 适用于所有页面输出。省略后，各静态输出可与打包工具并用，并使用各自的 `source`。在 `files` 中列出准确的相对路径，使用不含空格的固定 ASCII 文件名。',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        '输出扩展声明它生成的内容。应用的标识和显示选项在 [app()](/reference/app/window/) 上设置。库的归档和配方细节在 [library](/reference/extension-api/libraries/) 上设置。',
    QuickJS: 'QuickJS',
    'Use the [QuickJS extension](/extensions/quickjs/) to build a release executable on macOS or for Linux ARM64. Supply a Rust file, a C++ header with declarations in `quickjs_api`, or both. This example uses Rust on an Apple silicon Mac.':
        '使用 [QuickJS 扩展](/extensions/quickjs/)在 macOS 上构建发布版可执行文件，也可以为 Linux ARM64 构建。请提供 Rust 文件或在 `quickjs_api` 命名空间中包含声明的 C++ 头文件，也可以同时提供这两种文件。本例在搭载 Apple 芯片的 Mac 上使用 Rust。',
    'The script prints `42`. Each script runs in its own context. For C++ add `header` to `quickjs()` and list the source folders in `nativeDir`.':
        '脚本会输出 `42`。每个脚本都在独立的上下文中运行。要使用 C++，请将 `header` 添加到 `quickjs()`，并在 `nativeDir` 中列出源码目录。',
    'QuickJS runs queued promise jobs. Top-level `await` must finish without external events.':
        'QuickJS 会执行队列中的 Promise 任务。顶层 `await` 必须能够在没有外部事件的情况下完成。',
    'Set `CROSSBIND_QUICKJS_CACHE` to an absolute directory outside `node_modules` to store the QuickJS source archive. The default is `~/.crossbind/cache/quickjs`.':
        '要存放 QuickJS 源码压缩包，请将 `CROSSBIND_QUICKJS_CACHE` 设为 `node_modules` 之外的目录的绝对路径。默认路径为 `~/.crossbind/cache/quickjs`。',
    'AWS Lambda': 'AWS Lambda',
    'The [Lambda extension](/extensions/lambda/) packages `index.mjs` as `index.handler`. Use `handler` to select a different source file. Omit `prebuilt` to [build from source](/guide/node/#functions).':
        '[Lambda 扩展](/extensions/lambda/)将 `index.mjs` 打包，入口为 `index.handler`。用 `handler` 选择其他源文件。要[从源码构建](/guide/node/#functions)，请省略 `prebuilt`。',
    'For Lambda and Vercel, `prebuilt` is a directory relative to the project root. For each `{arch}`, include `<name>.linux-<arch>.node`, `<name>.native.cjs` and any `data/` files. Replace `<name>` with the project name.':
        '对于 Lambda 和 Vercel，`prebuilt` 指定相对于项目根目录的目录。每个 `{arch}` 目录中都应包含 `<name>.linux-<arch>.node`、`<name>.native.cjs` 以及 `data/` 中的所有文件（如果有）。将 `<name>` 替换为项目名称。',
    'Lambda and Vercel dependencies': 'Lambda 和 Vercel 依赖项',
    'In installed dependencies, the build bundles JavaScript and JSON loaded by `import` or `require` with literal paths. `#imports` must resolve to files inside the same package. Project code cannot import relative `.json` files.':
        '对于已安装的依赖包，构建会打包通过 `import` 或 `require` 使用字符串字面量路径加载的 JavaScript 和 JSON。`#imports` 必须指向同一包内的文件。项目代码不能通过相对路径导入 `.json` 文件。',
    'Use `runtimePackages` for packages that read files at runtime, compute `require` paths or use `__dirname` or `__filename`. Map each direct dependency to package-relative files. The build includes `package.json` automatically and expands `{arch}` to the target CPU.':
        '对于在运行时读取文件、动态计算 `require` 路径或使用 `__dirname` 或 `__filename` 的包，请使用 `runtimePackages`。将每个直接依赖项映射到相对于包目录的文件路径。构建会自动包含 `package.json`，并将 `{arch}` 替换为目标 CPU 架构。',
    'For a JSON file in `runtimePackages`, use `with { type: \'json\' }` in the ESM import. JSON exports only `default`.':
        '通过 ESM 导入 `runtimePackages` 中的 JSON 文件时，请使用 `with { type: \'json\' }`。JSON 仅导出 `default`。',
    'Only handlers built with `prebuilt` can import bindings from the virtual module `crossbind/native`. Node.js cannot load it directly. These examples use an addon that exports `rustDouble`.':
        '只有用 `prebuilt` 构建的处理函数才能从虚拟模块 `crossbind/native` 导入绑定。Node.js 无法直接加载该模块。以下示例使用导出 `rustDouble` 的原生插件。',
    Vercel: 'Vercel',
    'The [Vercel extension](/extensions/vercel/) bundles the default export of `serve.mjs` for the Node.js runtime. Set `handler` to change the source file. Each architecture gets its own Build Output API v3 directory.':
        '[Vercel 扩展](/extensions/vercel/)为 Node.js 运行时打包 `serve.mjs` 的默认导出。用 `handler` 更改源文件。每种架构都有单独的 Build Output API v3 目录。',
    'Raspberry Pi': 'Raspberry Pi',
    'The [Raspberry Pi extension](/extensions/raspberry-pi/) builds a fullscreen Linux ARM64 kiosk as a Debian package. `labwc: true` writes a separate `.labwc` snippet and leaves autostart unchanged. For an existing app with a bundler, use `piDeb()` and set `without` to `["deb", "tar-gz"]`.':
        '[Raspberry Pi 扩展](/extensions/raspberry-pi/)将 Linux ARM64 全屏自助终端应用构建为 Debian 软件包。`labwc: true` 会将配置片段写入单独的 `.labwc` 文件，并保留现有的自动启动设置。如果应用已使用打包工具，请调用 `piDeb()` 并将 `without` 设为 `["deb", "tar-gz"]`。',
    'In `piKiosk()`, use a synchronous `prepare(directory)` to edit only the listed copies.':
        '在 `piKiosk()` 中使用同步函数 `prepare(directory)`，只修改列表中文件的副本。',
    FreeBSD: 'FreeBSD',
    'The [FreeBSD extension](/extensions/freebsd/) uses Clang on FreeBSD amd64. To cross-compile, put `clang`, `clang++` and `ld.lld` on `PATH`. Set `CROSSBIND_FREEBSD_SYSROOT` or the `sysroot` option to the absolute path of an extracted FreeBSD 14.4 amd64 base system.':
        '[FreeBSD 扩展](/extensions/freebsd/)在 FreeBSD amd64 上使用 Clang。要交叉编译，请将 `clang`、`clang++` 和 `ld.lld` 加入 `PATH`。将 `CROSSBIND_FREEBSD_SYSROOT` 或 `sysroot` 选项设为解压后的 FreeBSD 14.4 amd64 基础系统的绝对路径。',
    'Fastly Compute': 'Fastly Compute',
    'The [Fastly extension](/extensions/fastly/) packages an HTTP handler locally. Match the project name in `fastly.toml`. A prebuilt Wasm module must export `_start` and import `fastly_http_resp.send_downstream`.':
        '[Fastly 扩展](/extensions/fastly/)在本地打包 HTTP 处理程序。请确保项目名称与 `fastly.toml` 中的名称一致。预构建的 Wasm 模块必须导出 `_start` 并导入 `fastly_http_resp.send_downstream`。',
    'The build downloads missing archives and checks their hashes before running `Fastly CLI 18.0.0` and, for C++, `WASI SDK 35`. Rust builds also fetch the `wasm32-wasip1` standard library.':
        '构建时会下载缺少的压缩包并校验哈希值，然后运行 `Fastly CLI 18.0.0`。C++ 构建还会运行 `WASI SDK 35`，Rust 构建还会下载 `wasm32-wasip1` 标准库。',
    'Run `npx crossbind build` to create `handler.tar.gz`. To build from source, select `fastly-cpp` for `main.cpp` or `fastly-rust` for `main.rs` with `Cargo.toml` and `Cargo.lock`. Override these paths with `cpp` or `rust` and list additional source files in `inputs`.':
        '运行 `npx crossbind build` 即可生成 `handler.tar.gz`。从源码构建时，选择 `fastly-cpp` 可使用 `main.cpp`，选择 `fastly-rust` 则会同时使用 `main.rs`、`Cargo.toml` 和 `Cargo.lock`。可以用 `cpp` 或 `rust` 覆盖默认路径，并在 `inputs` 中列出其他源码文件。',
    '`fastly-rust` requires Rust 1.99.1. To change the cache directory from `~/.crossbind/cache/fastly`, set `CROSSBIND_FASTLY_CACHE` to an absolute path. With `CROSSBIND_FASTLY_OFFLINE=1`, missing archives stop the build and Cargo uses `--frozen`.':
        '`fastly-rust` 需要 Rust 1.99.1。要更改默认缓存目录 `~/.crossbind/cache/fastly`，请将 `CROSSBIND_FASTLY_CACHE` 设为绝对路径。设置 `CROSSBIND_FASTLY_OFFLINE=1` 后，如果缺少所需的压缩包，构建就会停止，Cargo 会使用 `--frozen`。',
    'Browser extensions': '浏览器扩展',
    'The [browser extension package](/extensions/web-extension/) copies the files you list from `source`. Include a Manifest V3 popup and service worker. Firefox uses the worker as a background script. Declare the data your extension actually collects.':
        '[浏览器扩展包](/extensions/web-extension/)会从 `source` 复制你列出的文件。请包含符合 Manifest V3 规范的弹出窗口和 service worker。Firefox 会将该 worker用作后台脚本。请声明扩展实际收集的数据。',
    'Put `zip` on `PATH` for Chrome and Firefox. All three browsers use the offline profile. Set `connect-src \'self\'` and `script-src \'self\' \'wasm-unsafe-eval\'` exactly as shown.':
        '为 Chrome 和 Firefox 将 `zip` 添加到 `PATH`。三种浏览器都使用离线配置。请严格按示例设置 `connect-src \'self\'` 和 `script-src \'self\' \'wasm-unsafe-eval\'`。',
    'Run `npx crossbind build` to create the two ZIPs and a Firefox source archive. On macOS with Xcode, also import `safari`, add `safari` to `output` and add the following call to `extensions`. Supply a 1024 × 1024 PNG at the project root. Both the macOS and iOS apps are unsigned.':
        '运行 `npx crossbind build` 即可生成两个 ZIP 文件和一个 Firefox 源码归档。若在装有 Xcode 的 macOS 上构建，还需导入 `safari`，将 `safari` 添加到 `output`，并将以下调用添加到 `extensions`。请在项目根目录中提供一张 1024 × 1024 像素的 PNG 图片。生成的 macOS 和 iOS 应用均未签名。',
    'All three extensions can edit the staged files and manifest in `prepare(directory, context, manifest)`. Return `{ files: [...] }` listing any new files.':
        '三种扩展都可以在 `prepare(directory, context, manifest)` 中修改暂存文件和清单。返回 `{ files: [...] }`，列出所有新增文件。',
    Figma: 'Figma',
    'The [Figma extension](/extensions/figma/) copies the listed files to `figma/`. Set `main` to `code.js` and `ui` to `ui.html` in `src/manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in the UI script.':
        '[Figma 扩展](/extensions/figma/)将列出的文件复制到 `figma/`。在 `src/manifest.json` 中将 `main` 设为 `code.js`，`ui` 设为 `ui.html`。在界面脚本中插入一次 `new Uint8Array([/* crossbind.wasm */])`。',
    Obsidian: 'Obsidian',
    'The [Obsidian extension](/extensions/obsidian/) names the plugin folder after the `id` in `manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in `main.js`. Omit `styles.css` from `files` if unused.':
        '[Obsidian 扩展](/extensions/obsidian/)用 `manifest.json` 中的 `id` 值命名插件文件夹。在 `main.js` 中插入一次 `new Uint8Array([/* crossbind.wasm */])`。如果不用 `styles.css`，请从 `files` 中移除它。',
    'Figma and Obsidian accept a `wasm` path relative to `root` or a function that takes the build context and returns a `Uint8Array`, optionally through a promise. Omit `wasm` if the script already contains the bytes.':
        '在 Figma 和 Obsidian 中，`wasm` 可以是相对于 `root` 的路径，也可以是接收构建上下文并直接或通过 Promise 返回 `Uint8Array` 的函数。如果脚本已包含这些字节，请省略 `wasm`。',
    'VS Code': 'VS Code',
    'The [VS Code extension](/extensions/vscode/) uses `vsce` on `PATH` to build two VSIX packages. First bundle the scripts named by `main` and `browser` in `package.json`. Each package includes its script and the shared `files`. List extra assets under `host` or `web`.':
        '[VS Code 扩展](/extensions/vscode/)使用 `PATH` 中的 `vsce` 生成两个 VSIX 包。先打包 `package.json` 中 `main` 和 `browser` 指定的脚本。每个包都包含各自的脚本和 `files` 中的共享文件。在 `host` 或 `web` 中列出其他资源。',
    'Build on macOS or Linux with `@vscode/vsce` 4.1.1.':
        '请在 macOS 或 Linux 上使用 `@vscode/vsce` 4.1.1 构建。',
    'Adobe UXP': 'Adobe UXP',
    'On macOS the [Adobe UXP extension](/extensions/uxp/) reads a Photoshop manifest v6. Set `host.app` to `PS`, `host.minVersion` to `24.2.0` or later, `requiredPermissions.enableAddon` to `true` and `addon.name` to `counter.uxpaddon`.':
        '在 macOS 上，[Adobe UXP 扩展](/extensions/uxp/)会读取 Photoshop v6 清单。将 `host.app` 设为 `PS`，`host.minVersion` 设为 `24.2.0` 或更高版本，`requiredPermissions.enableAddon` 设为 `true`，`addon.name` 设为 `counter.uxpaddon`。',
    'Map each plugin path in `files` to a source under `root`. Set `main` to `main.js`. Guard Node-API registration with `CROSSBIND_NODE_CHECK`. Run `npx crossbind build` to create `dist/counter.node` for local tests. Set `NODE_INCLUDE_DIR` if Node headers are elsewhere.':
        '在 `files` 中，将每个插件路径映射到 `root` 下的源文件。将 `main` 设为 `main.js`。仅在定义了 `CROSSBIND_NODE_CHECK` 时注册 Node-API 模块。运行 `npx crossbind build` 生成用于本地测试的 `dist/counter.node`。如果 Node 头文件位于其他目录，请设置 `NODE_INCLUDE_DIR`。',
    'For Photoshop, select `uxp` and point `UXP_HYBRID_SDK` at the extracted SDK. Alternatively, replace `cpp`, `headers` and `rust` with `prebuilt: "counter.uxpaddon"`. The local plugin in `dist/<id>/` includes `mac/<arch>/counter.uxpaddon`. Packaging as `.ccx` is separate.':
        '要为 Photoshop 构建插件，请选择 `uxp` 并将 `UXP_HYBRID_SDK` 指向解压后的 SDK。也可以用 `prebuilt: "counter.uxpaddon"` 替换 `cpp`、`headers` 和 `rust`。`dist/<id>/` 中的本地插件包含 `mac/<arch>/counter.uxpaddon`。需要另行打包为 `.ccx`。',
    '`uxp-node` tests the native code in Node.js. Verify the plugin separately in Photoshop.':
        '`uxp-node` 在 Node.js 中测试原生代码。请在 Photoshop 中单独验证插件。',
    'Tizen TV / webOS TV': 'Tizen TV / webOS TV',
    'The [TV extension](/extensions/tv/) packages one page for Samsung and LG. Place `config.xml`, `appinfo.json` and a square PNG at the project root. Both manifests should reference `index.html` and `icon.png`.':
        '[电视扩展](/extensions/tv/)将同一页面分别打包供三星和 LG 使用。将 `config.xml`、`appinfo.json` 和一张正方形 PNG 图片放在项目根目录中。两个清单都应引用 `index.html` 和 `icon.png`。',
    'Both outputs accept a custom `manifest` path. Return `{ files: [...] }` from `prepare(directory, context)` for generated assets. On Tizen, `archive` names the widget file.':
        '两种输出都可使用 `manifest` 自定义路径。在 `prepare(directory, context)` 中返回 `{ files: [...] }`，列出生成的资源。Tizen 使用 `archive` 指定小组件文件名。',
    'With `source: null`, webOS reuses the page selected by `page`. List assets in `files` and omit `exclude` from `appinfo.json`.':
        '设置 `source: null` 后，webOS 会复用 `page` 选定的页面。在 `files` 中列出资源，并省略 `appinfo.json` 中的 `exclude`。',
    'The unsigned Tizen widget needs `zip` and `unzip`. The webOS IPK requires `ares-package` and the `tv` profile in `ares-config`. Run `npx crossbind build` to create both archives.':
        '未签名的 Tizen 小组件需要 `zip` 和 `unzip`。webOS 的 IPK 包需要 `ares-package` 和 `ares-config` 中的 `tv` 配置。运行 `npx crossbind build` 即可生成两个归档文件。',
    'Android TV / Wear OS': 'Android TV / Wear OS',
    'For Android TV and Wear OS, set `ANDROID_HOME` to an SDK with platform 36, Build Tools 37.0.0 and NDK 30.0.16248370. Install JDK 17 or later and Gradle 9.8.1. Gradle runs offline and needs its dependencies cached. Check the tools with `npx crossbind doctor`.':
        '对于 Android TV 和 Wear OS，请将 `ANDROID_HOME` 设为包含平台 36、Build Tools 37.0.0 和 NDK 30.0.16248370 的 SDK 路径。安装 JDK 17 或更高版本和 Gradle 9.8.1。Gradle 离线运行，因此需要提前缓存依赖项。使用 `npx crossbind doctor` 检查工具。',
    'On macOS or Linux, run the command for your target once online. `prepare()` downloads the Gradle dependencies to `GRADLE_USER_HOME` (default `~/.gradle`).':
        '在 macOS 或 Linux 上联网运行一次目标平台对应的命令。`prepare()` 会将 Gradle 依赖项下载到 `GRADLE_USER_HOME`（默认为 `~/.gradle`）。',
    'Under `main`, supply `AndroidManifest.xml`, `java/`, `res/` and any `assets/`. Use the Java namespace as `id`. List JNI sources in `cpp` and extra headers in `headers`. The default `library` name is `screen`.':
        '在 `main` 下提供 `AndroidManifest.xml`、`java/`、`res/` 和可选的 `assets/`。使用 Java 命名空间作为 `id`。在 `cpp` 中列出 JNI 源文件，在 `headers` 中列出其他头文件。`library` 的默认名称为 `screen`。',
    'Select `arm64` once to build both ABIs. Each output produces `<name>-<output>.apk` and `<name>-<output>.aab` in `dist/`, signed with a debug key for testing.':
        '选择一次 `arm64` 即可为两种 ABI 构建应用。每个输出都会在 `dist/` 下生成 `<name>-<output>.apk` 和 `<name>-<output>.aab`，使用调试密钥签名，供测试使用。',
    'Android TV': 'Android TV',
    'Beside [`app()`](/guide/apps/#config), `androidTV({ banner })` gives the app a package of its own for TVs. The banner is a PNG of 320 × 180, by which a TV shows the app.':
        '与 [`app()`](/guide/apps/#config) 一起使用时，`androidTV({ banner })` 会为应用提供单独的电视安装包。横幅是一张 320 × 180 的 PNG，电视用它来展示应用。',
    '`crossbind build -p android -o android-tv` builds that package alone: `<name>-android-tv.apk`, and an `.aab` with an upload key. It runs from Android 12 on and holds 32-bit code too, which many a TV runs alone. Google Play takes it apart from the phone’s, on a TV track and with a build number of its own.':
        '`crossbind build -p android -o android-tv` 只构建这个安装包：`<name>-android-tv.apk`，有上传密钥时还会生成 `.aab`。它可在 Android 12 及更高版本上运行，并且包含许多电视唯一能运行的 32 位代码。Google Play 将它与手机安装包分开接收，使用 TV 轨道和单独的构建号。',
    'In 32-bit code, `std::fstream` does not seek past 2 GiB in a file and `std::filesystem::resize_file` does not make a file larger than that, a limit of the NDK’s C++ library. Use `fopen` and `fseeko` for such files.':
        '在 32 位代码中，`std::fstream` 无法定位到文件中 2 GiB 之后的位置，`std::filesystem::resize_file` 也无法把文件扩大到超过该大小。这是 NDK 的 C++ 库的限制。处理这类文件时，请使用 `fopen` 和 `fseeko`。',
    'In the page, `takeArrows()` from `@crossbind/extension-android-tv/page` has the arrows of the remote move the focus from control to control. On any other device it does nothing.':
        '在页面中，`@crossbind/extension-android-tv/page` 的 `takeArrows()` 让遥控器的方向键把焦点从一个控件移到另一个控件。在其他任何设备上，它不执行任何操作。',
    'Without `app()`, the extension builds a TV app of your own Android sources. Prepare it once:':
        '不使用 `app()` 时，该扩展会用你自己的 Android 源代码构建电视应用。只需准备一次：',
    'This one builds for ARMv7 and ARM64 from API 31. Require `android.software.leanback` in the manifest, declare a `LEANBACK_LAUNCHER` activity and a banner, and make `android.hardware.touchscreen` optional.':
        '此应用面向 API 31 及以上版本的 ARMv7 和 ARM64 设备构建。在清单中将 `android.software.leanback` 设为必需，将 `android.hardware.touchscreen` 设为可选。声明一个具有 `LEANBACK_LAUNCHER` 类别的 Activity 和一个横幅。',
    'Wear OS': 'Wear OS',
    'The [Wear OS extension](/extensions/wear-os/) builds for ARM64 and x64 from API 33. Require `android.hardware.type.watch` in the manifest, declare a `LAUNCHER` activity and set `com.google.android.wearable.standalone` to `true`.':
        '[Wear OS 扩展](/extensions/wear-os/)为 API 33 及以上版本的 ARM64 和 x64 设备构建应用。在清单中将 `android.hardware.type.watch` 设为必需，声明一个具有 `LAUNCHER` 类别的 Activity，并将 `com.google.android.wearable.standalone` 设为 `true`。',
    SwiftUI: 'SwiftUI',
    'On a Mac, install Xcode, the selected SDKs and XcodeGen. For all three platforms, call `swiftui()` once. List `swift` files, the `cpp` source and the bridging `header` relative to `root`. Use `headers` for extra headers and `resources` for files to copy to the bundle root.':
        '在 Mac 上安装 Xcode、所选的 SDK 和 XcodeGen。三个平台只需调用一次 `swiftui()`。使用相对于 `root` 的路径指定 `swift` 文件、`cpp` 源文件和 `header` 桥接头文件。在 `headers` 中列出其他头文件，在 `resources` 中列出要复制到应用包根目录的文件。',
    'The minimum OS defaults to each SDK version. Setting `deployment` overrides it for all platforms. List individual files with unique basenames in `resources`.':
        '最低系统版本默认为各 SDK 的版本。`deployment` 会覆盖所有平台的默认值。请在 `resources` 中逐个列出文件名互不重复的文件。',
    'Optionally set `rust` to a `no_std` crate directory with a `Cargo.lock` file. Its object must have no unresolved symbols. Install Rust nightly with `rust-src` and select the toolchain with `CROSSBIND_APPLE_RUST_TOOLCHAIN`.':
        '可以将 `rust` 设为包含 `Cargo.lock` 文件的 `no_std` crate 目录。目标文件中不能有未解析的符号。请安装 Rust nightly 和 `rust-src`，并使用 `CROSSBIND_APPLE_RUST_TOOLCHAIN` 选择工具链。',
    '`npx crossbind build` writes `Counter.app` and `lib<sdk>-arm64.a` under `dist/<platform>/<arch>/`. Device apps are unsigned. Simulator apps use an ad hoc signature.':
        '`npx crossbind build` 会将 `Counter.app` 和 `lib<sdk>-arm64.a` 写入 `dist/<platform>/<arch>/`。真机应用未签名，模拟器应用使用临时签名。',
    visionOS: 'visionOS',
    'The [visionOS extension](/extensions/visionos/) uses `xros` for the device and `xrsimulator` for the simulator.':
        '[visionOS 扩展](/extensions/visionos/)为真机使用 `xros`，为模拟器使用 `xrsimulator`。',
    tvOS: 'tvOS',
    'The [tvOS extension](/extensions/tvos/) uses `appletvos` for Apple TV and `appletvsimulator` for the simulator.':
        '[tvOS 扩展](/extensions/tvos/)为 Apple TV 使用 `appletvos`，为模拟器使用 `appletvsimulator`。',
    watchOS: 'watchOS',
    'The [watchOS extension](/extensions/watchos/) uses `watchos` for Apple Watch and `watchsimulator` for the simulator. ARM64 device builds require watchOS 26.0 or later.':
        '[watchOS 扩展](/extensions/watchos/)为 Apple Watch 使用 `watchos`，为模拟器使用 `watchsimulator`。为 ARM64 真机构建应用需要 watchOS 26.0 或更高版本。',
    'HarmonyOS NEXT': 'HarmonyOS NEXT',
    'The [HarmonyOS extension](/extensions/harmonyos/) prepares an ARM64 module in `dist/entry/` without an SDK. Each module key names a native library. Import `libcounter.so` and `librustcounter.so` in ArkTS. The bridge receives the module name as `CROSSBIND_HARMONY_NAME`.':
        '[HarmonyOS 扩展](/extensions/harmonyos/)无需 SDK 即可在 `dist/entry/` 中准备 ARM64 模块。每个模块的键决定原生库的名称。在 ArkTS 中导入 `libcounter.so` 和 `librustcounter.so`。桥接代码通过 `CROSSBIND_HARMONY_NAME` 获取模块名。',
    'Merge `dist/entry/` into an existing application module.':
        '将 `dist/entry/` 合并到现有应用模块中。',
    'To build `dist/arm64-v8a/*.so`, select `harmonyos-native` and set `OHOS_NDK_HOME` to the SDK’s `openharmony/native` directory. Rust needs `aarch64-unknown-linux-ohos`. Set `OHOS_RUST_SYSROOT` for a custom sysroot. Build the HAP separately in DevEco Studio. The app needs a matching `libc++_shared.so` from the SDK.':
        '要构建 `dist/arm64-v8a/*.so`，请选择 `harmonyos-native`，并将 `OHOS_NDK_HOME` 指向 SDK 的 `openharmony/native` 目录。Rust 需要 `aarch64-unknown-linux-ohos` 目标。使用自定义 sysroot 时，请设置 `OHOS_RUST_SYSROOT`。请在 DevEco Studio 中单独构建 HAP。应用需包含与 SDK 匹配的 `libc++_shared.so`。',
    'To test with Node-API 7, select `harmonyos-node`, platform `macos` or `linux`, and `arch: process.arch`. Use `CROSSBIND_HARMONY_NODE` to select the Node code in the bridge. CMake 3.18 or later builds `dist/host/*.node` for local tests.':
        '要用 Node-API 7 测试，请将输出设为 `harmonyos-node`，平台选为 `macos` 或 `linux`，并指定 `arch: process.arch`。在桥接代码中使用 `CROSSBIND_HARMONY_NODE` 选择 Node 代码。CMake 3.18 或更高版本会构建用于本地测试的 `dist/host/*.node`。',
    Godot: 'Godot',
    'Install the [Godot extension](/extensions/godot/) and matching export templates. Enable the crossbind plugin in Godot. For Gradle and [OpenXR](/reference/js/xr/#godot), keep `godot()` to export an ARM64 APK, or an app bundle for Google Play.':
        '安装 [Godot 扩展](/extensions/godot/)和匹配的导出模板。在 Godot 中启用 crossbind 插件。使用 Gradle 和 [OpenXR](/reference/js/xr/#godot) 时，保留 `godot()` 即可导出 ARM64 APK，或面向 Google Play 的 app bundle。',
    'For Android phones, this configuration includes `arm64-v8a` and `x86_64`. Use the stock APK template, disable Gradle and set `package/unique_name` to an explicit ID such as `com.example.game`.':
        '对于 Android 手机，此配置包含 `arm64-v8a` 和 `x86_64`。使用默认 APK 模板，禁用 Gradle，并将 `package/unique_name` 设为明确的 ID，例如 `com.example.game`。',
    'Install JDK 17 and `python3`. Point `ANDROID_HOME` at an SDK with Build Tools 35 or later.':
        '安装 JDK 17 和 `python3`。将 `ANDROID_HOME` 指向包含 Build Tools 35 或更高版本的 SDK。',
    'Debug builds and releases without an upload key produce an APK signed for testing. For a release APK and AAB, configure the [upload key](/guide/google-play/#upload-key) and set `BUNDLETOOL_CLASSPATH` to the bundletool JAR and its dependencies.':
        '调试构建和未配置上传密钥的发布构建会生成使用测试签名的 APK。要生成发布用的 APK 和 AAB，请配置[上传密钥](/guide/google-play/#upload-key)，并在 `BUNDLETOOL_CLASSPATH` 中指定 bundletool 的 JAR 文件及其依赖项。',
    'For an AAB, use Godot 4.6.3 with matching templates. The build requires `targetSdkVersion` of at least 36 and `compileSdkVersion` at least as high.':
        '构建 AAB 时，请使用 Godot 4.6.3 及对应的模板。构建要求 `targetSdkVersion` 至少为 36，且 `compileSdkVersion` 不低于该目标版本。',
    "For a TV, keep `godot()` and set `arch: ['arm64', 'arm']`, since many a TV runs 32-bit code alone. In the preset, select `arm64-v8a` and `armeabi-v7a`, use the Gradle build, set `gradle_build/min_sdk` to `31` and turn on `package/show_in_android_tv`. For Google Play, add a banner and an optional `android.hardware.touchscreen` to the manifest of the project’s Android build template.":
        "面向电视时，请保留 `godot()` 并设置 `arch: ['arm64', 'arm']`，因为许多电视只能运行 32 位代码。在预设中选择 `arm64-v8a` 和 `armeabi-v7a`，使用 Gradle 构建，将 `gradle_build/min_sdk` 设为 `31`，并启用 `package/show_in_android_tv`。要发布到 Google Play，请在项目的 Android 构建模板的清单中添加横幅，并将 `android.hardware.touchscreen` 声明为可选。",
    'Change `platforms` for other targets. macOS builds are universal by default. On Windows and Linux, each preset selects one CPU with `binary_format/architecture` (`x86_64` or `arm64`).':
        '如需针对其他目标构建，请修改 `platforms`。macOS 默认生成通用构建。在 Windows 和 Linux 上，每个预设通过 `binary_format/architecture` 选择一种 CPU 架构（`x86_64` 或 `arm64`）。',
    'Linux and Windows default to x64. For ARM64, pass `-a arm64` and set `binary_format/architecture` to `arm64` in the preset. In a project with a preset for each CPU, `-a` picks the preset.':
        'Linux 和 Windows 默认使用 x64。如需 ARM64，请传入 `-a arm64`，并在预设中将 `binary_format/architecture` 设为 `arm64`。如果项目为每种 CPU 各有一个预设，则由 `-a` 选择预设。',
    'On a Mac with Xcode, set `application/export_project_only=true` and `application/bundle_identifier` in the iOS preset. The device build produces an unsigned `.xcarchive` and the simulator build an unsigned `.app`.':
        '在安装了 Xcode 的 Mac 上，在 iOS 预设中设置 `application/export_project_only=true` 和 `application/bundle_identifier`。真机构建会生成未签名的 `.xcarchive`，模拟器构建会生成未签名的 `.app`。',
    'The iOS simulator template in Godot 4.6.1 contains only `x86_64`. An `arm64` simulator needs a compatible template and GDExtension.':
        'Godot 4.6.1 的 iOS 模拟器模板仅包含 `x86_64`。`arm64` 模拟器需要兼容的模板和 GDExtension。',
    'Rust dependencies require an `arm64` simulator template. Use `-a device` to build just the device archive.':
        'Rust 依赖项需要 `arm64` 模拟器模板。如需仅构建设备归档，请使用 `-a device`。',
    Unity: 'Unity',
    'On macOS, the [Unity extension](/extensions/unity/) packages C# scripts and native libraries for Unity 6000.3. Each key in `libraries` names a library. Supply a C++ source, a standalone Rust file or a `.dylib` for the host architecture.':
        '在 macOS 上，[Unity 扩展](/extensions/unity/)将 C# 脚本和原生库打包供 Unity 6000.3 使用。`libraries` 中的每个键代表一个库名。请提供 C++ 源文件、独立的 Rust 文件或与主机架构匹配的 `.dylib` 文件。',
    'The package `displayName` defaults to `assembly`.':
        '包的 `displayName` 默认为 `assembly`。',
    'List extra C++ headers in `headers` and C# tests in `tests`. Run `npx crossbind build` to create `dist/org.example.counter-1.0.0.tgz` with an ad hoc signature on `libcounter.dylib`. Packaging works without Unity Editor.':
        '在 `headers` 中列出额外的 C++ 头文件，在 `tests` 中列出 C# 测试。运行 `npx crossbind build` 即可生成 `dist/org.example.counter-1.0.0.tgz`，其中的 `libcounter.dylib` 带有临时签名。打包时无需 Unity Editor。',
    'Unreal Engine': 'Unreal Engine',
    'The [Unreal Engine extension](/extensions/unreal/) uses `zip` to package plugin sources and prebuilt Win64 DLLs in `Counter-Win64.zip`. Declare the DLLs in `RuntimeDependencies` in the build rules. Packaging skips UnrealBuildTool.':
        '[Unreal Engine 扩展](/extensions/unreal/)使用 `zip` 将插件源代码和预编译的 Win64 DLL 打包到 `Counter-Win64.zip`。在构建规则的 `RuntimeDependencies` 中声明这些 DLL。打包过程不会运行 UnrealBuildTool。',
    'In `Counter.uplugin`, set `FileVersion` to `3` and `SupportedTargetPlatforms` to `["Win64"]`. Declare one `Runtime` module named `Counter` with `PlatformAllowList` set to `["Win64"]`.':
        '在 `Counter.uplugin` 中，将 `FileVersion` 设为 `3`，将 `SupportedTargetPlatforms` 设为 `["Win64"]`。只声明一个名为 `Counter` 的 `Runtime` 模块，并将 `PlatformAllowList` 设为 `["Win64"]`。',
    Defold: 'Defold',
    'On a Mac with Apple silicon, the [Defold extension](/extensions/defold/) builds `libcounter.a` for `arm64-osx` without calling Extender. Match the name in `ext.manifest` to `DM_DECLARE_EXTENSION` in the C++ bridge.':
        '在搭载 Apple 芯片的 Mac 上，[Defold 扩展](/extensions/defold/)无需调用 Extender 即可为 `arm64-osx` 构建 `libcounter.a`。`ext.manifest` 中的名称应与 C++ 桥接代码中用 `DM_DECLARE_EXTENSION` 声明的名称一致。',
    'Supply `cpp`, a standalone `rust` source or both. The `library` option defaults to `name`. Copy either `dist/cpp/counter/` or `dist/rust/counter/` into the game.':
        '在 `cpp` 中指定 C++ 源文件，在 `rust` 中指定独立的 Rust 源文件。可以只提供其中一个，也可以同时提供两个。`library` 选项默认使用 `name` 的值。只将 `dist/cpp/counter/` 和 `dist/rust/counter/` 中的一个目录复制到游戏中。',
    'Cocos Creator': 'Cocos Creator',
    'On macOS, the [Cocos Creator extension](/extensions/cocos/) maps each destination in `files` to a source under `root`. It packages the TypeScript, CMake and native sources in `Counter-Creator-3.8.7.zip` without compiling them.':
        '在 macOS 上，[Cocos Creator 扩展](/extensions/cocos/)将 `files` 中的每个目标路径映射到 `root` 下的源文件。它会将 TypeScript、CMake 和原生源文件直接打包到 `Counter-Creator-3.8.7.zip`，跳过编译。',
    'Each source must be nonempty and at most 1 MiB, with a total limit of 32 MiB. First export the macOS project so that `native/engine/mac/CMakeLists.txt` exists.':
        '每个源文件必须非空且不超过 1 MiB，总大小不得超过 32 MiB。请先导出 macOS 项目以生成 `native/engine/mac/CMakeLists.txt`。',
    'Install `zip` and `unzip`. To add a trusted archive to an exported Creator 3.8.7 project, call the named export `install(project, archive, { name: "Counter", files: Object.keys(files) })`. It preserves local edits.':
        '请安装 `zip` 和 `unzip`。要将可信的压缩包添加到从 Creator 3.8.7 导出的项目，请调用具名导出的函数 `install(project, archive, { name: "Counter", files: Object.keys(files) })`。本地修改会保留。',
    'Steam Deck': 'Steam Deck',
    'The [Steam Deck extension](/extensions/steam-deck/) uses `tar` on macOS or Linux to package the entire `export/` directory. Supply a Linux x64 executable linked statically or against glibc. Exclude symlinks and reserve `launch.sh` for the launcher.':
        '[Steam Deck 扩展](/extensions/steam-deck/)在 macOS 或 Linux 上使用 `tar` 打包整个 `export/` 目录。请提供静态链接或链接到 glibc 的 Linux x64 可执行文件。排除符号链接，并为启动器保留 `launch.sh` 文件名。',
    'Replace the sample IDs. The `.steam.tar.gz` archive includes a local SteamPipe preview. The build runs without signing in or uploading files. If your Linux x64 app already declares its executable, use its existing `output` with `steamDeck({ appId, depotId })` and omit `deckGame()`.':
        '请替换示例中的 ID。`.steam.tar.gz` 压缩包包含 SteamPipe 本地预览。构建过程不会登录或上传文件。如果 Linux x64 应用已声明可执行文件，请保留原有的 `output` 和 `steamDeck({ appId, depotId })` 并省略 `deckGame()`。',
    'Type declarations': '类型声明',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        '用 `sync` 或 `promise` 指定生成的声明风格。如果 `linkFlags` 中有 `-sJSPI`，它会自动成为 `promise`。',
    'License metadata': '许可证元数据',
    'Tag identifying the source revision in the license information.': '在许可证信息中标识源码修订版本的标签。',
    'Runtime settings': '运行时设置',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        '一次构建可以同时面向多个平台。[在命令行中选择输出](/reference/cli/build/)可以缩小范围。worker 和文件在初始化模块时配置。',
    none: '无',
    App: '应用',
    Export: '导出',
};
