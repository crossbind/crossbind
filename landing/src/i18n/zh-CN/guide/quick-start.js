// The guide's "Quick start" page (src/guide/pages/quick-start.js) in Chinese (China), keyed by its English.
export default {
    'Quick start': '快速开始',
    'Prerequisites, a new project or an existing one, and your first call into C++.': '前提条件、新项目或现有项目，以及你对 C++ 的第一次调用。',
    "Scaffold a new project, or add crossbind to an app you already have. Either way you end up with `crossbind()` in your bundler's config, a `crossbind.config.js` and a header you import from JavaScript.":
        '创建一个新项目，或者把 crossbind 添加到已有的应用中。无论哪种方式，最终你都会得到：打包工具配置中的 `crossbind()`、一个 `crossbind.config.js`，以及一个从 JavaScript 导入的头文件。',
    'Rather try it first?': '想先试一试？',
    'The [tutorial](/tutorial/) runs in your browser with nothing to install: short steps from a first function to Rust and packages.':
        '[教程](/tutorial/)在你的浏览器中运行，无需安装任何东西：从第一个函数到 Rust 和包，一步步简短地展开。',
    Prerequisites: '前提条件',
    'The toolchains come as Docker images, so you need little on your machine:':
        '工具链以 Docker 镜像的形式提供，所以你的机器上只需安装很少的东西：',
    '**Docker**, for the WebAssembly, WASI and Android toolchains. The first build pulls the images. Without Docker, [Remote builds](/guide/remote-builds/) run them on another machine.':
        '**Docker**，用于 WebAssembly、WASI 和 Android 工具链。首次构建会拉取镜像。没有 Docker 时，可以用[远程构建](/guide/remote-builds/)在另一台机器上运行它们。',
    '**Node.js 24.20+**.': '**Node.js 24.20+**。',
    '**CMake 3.28+**, for mobile only.': '**CMake 3.28+**，仅用于移动端。',
    '**Xcode** and **CocoaPods**, for iOS only, on a Mac. Xcode must find Node.js; see [React Native](/guide/react-native/#ios).':
        '**Xcode** 和 **CocoaPods**，仅用于 iOS，需在 Mac 上安装。Xcode 必须能找到 Node.js；参见 [React Native](/guide/react-native/#ios)。',
    '**A Rust toolchain** (`cargo` and the platform targets), only for Rust on iOS or macOS, or with `RUNNER=LOCAL`. Other builds run cargo in the image. See [Rust](/guide/rust/).':
        '**Rust 工具链**（`cargo` 和对应平台的 target），仅在为 iOS 或 macOS 构建 Rust，或使用 `RUNNER=LOCAL` 时需要。其他构建会在镜像中运行 cargo。参见 [Rust](/guide/rust/)。',
    '**wasmtime**, only to run WASI output and the prebuilt `-standalone-wasi` tools.':
        '**wasmtime**，仅用于运行 WASI 输出和预编译的 `-standalone-wasi` 工具。',
    'Set it up with a coding agent': '用编程智能体设置',
    'Using a coding agent such as Claude Code, Codex, Cursor or Copilot? Paste this line into it. The agent installs the crossbind skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        '在使用 Claude Code、Codex、Cursor 或 Copilot 等编程智能体？把这一行粘贴给它。智能体会按照[这些说明](/agent/prompt.md)安装 crossbind skill，把 crossbind 添加到项目中，并从 JavaScript 验证一次调用。',
    'Prefer to do it yourself? Keep going.': '想自己动手？请继续往下看。',
    'A new project': '新项目',
    'The scaffolder sets up the bundler with `crossbind()` and a starter `crossbind.config.js`. Answer the prompts; if unsure, pick Web, React and Vite. For a desktop or mobile app, pick Desktop and App, then follow [Apps](/guide/apps/).':
        '脚手架会配置好带有 `crossbind()` 的打包工具，以及一个初始的 `crossbind.config.js`。按提示作答；如果拿不准，就选 Web、React 和 Vite。要做桌面或移动应用，请选 Desktop 和 App，然后参照[应用](/guide/apps/)。',
    'Arguments answer the prompts in order, for CI and scripts:': '在 CI 和脚本中，可以用参数按顺序回答这些提示：',
    'Then install, start the dev server, and skip to [your first call](#first-call).':
        '然后安装依赖、启动开发服务器，并跳到[第一次调用](#first-call)。',
    'An existing project': '现有项目',
    "Install crossbind and add `crossbind()` to your bundler's plugins. Vite is shown here; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js are on [Bundler plugins](/reference/extension-options/tools/), Metro on [React Native](/guide/react-native/#metro).":
        '安装 crossbind，并把 `crossbind()` 添加到打包工具的插件中。这里以 Vite 为例；Webpack、Rspack、Rsbuild、Rollup、esbuild、Bun 和 Next.js 见[打包工具插件](/reference/extension-options/tools/)，Metro 见 [React Native](/guide/react-native/#metro)。',
    'Versions on this page': '本页中的版本',
    'Install commands here follow the npm `{tag}` tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        '这里的安装命令跟随 npm 的 `{tag}` 标签。构建本页时，它对应的是 `{brand}@{release}`（[更新日志]({changelog})）和 `create-crossbind@{creator}`。如果以后要安装相同的版本，请固定版本号：',
    '`crossbind()` reads `crossbind.config.js` from your project root. The minimal one sets `paths.config`, which every other path resolves from:':
        '`crossbind()` 会从项目根目录读取 `crossbind.config.js`。最简配置只需设置 `paths.config`，其他所有路径都以它为基准解析：',
    'Everything else it takes: [Configuration](/reference/config/crossbind-config/).':
        '其余所有选项：[配置](/reference/config/crossbind-config/)。',
    'Your first call': '第一次调用',
    'C++ lives in `src/native`. Declare the class in a header: the binder reads only headers.':
        'C++ 代码放在 `src/native` 中。在头文件中声明类：绑定器只读取头文件。',
    'Import the header from your app and call it. The header module exports `initNative()`; one call starts every native module you imported. In a browser the module runs in a Web Worker by default, so each call returns a promise.':
        '在应用中导入头文件并调用它。头文件模块导出 `initNative()`；调用一次即可启动你导入的所有原生模块。在浏览器中，模块默认在 Web Worker 中运行，因此每次调用都会返回一个 Promise。',
    'First build': '首次构建',
    'The first `npm run dev` compiles in Docker and takes a while. Later builds reuse the cache, and editing the header reloads the page.':
        '第一次 `npm run dev` 会在 Docker 中编译，需要一些时间。之后的构建会复用缓存，编辑头文件会刷新页面。',
    'Build for production': '构建生产版本',
    "Your bundler's build compiles a release build through `crossbind()`.": '打包工具的构建会通过 `crossbind()` 编译出发布版本。',
    'Building for another platform? Each one has its own page: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Apps](/guide/apps/), [React Native](/guide/react-native/) and [Executables](/guide/executables/).':
        '要为其他平台构建？每个平台都有自己的页面：[Node.js](/guide/node/)、[边缘](/guide/edge/)、[Electron](/guide/electron/)、[应用](/guide/apps/)、[React Native](/guide/react-native/) 和[可执行文件](/guide/executables/)。',
    'Where to next': '接下来',
    '[C++](/guide/cpp/): what binds, and the C++ and JavaScript types.':
        '[C++](/guide/cpp/)：哪些内容可以绑定，以及 C++ 与 JavaScript 的类型对应。',
    '[Prebuilt libraries](/guide/prebuilt-libraries/): use a prebuilt library instead of compiling one.':
        '[预编译库](/guide/prebuilt-libraries/)：使用预编译库，而不必自己编译。',
    '[Files](/guide/files/): where files live in the browser, in Node.js and on the edge.':
        '[文件](/guide/files/)：在浏览器、Node.js 和边缘运行环境中，文件存放在哪里。',
    '[Troubleshooting](/guide/troubleshooting/): when the first build fails.':
        '[故障排除](/guide/troubleshooting/)：首次构建失败时。',
    'Install commands here follow the default npm tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        '这里的安装命令跟随 npm 的默认标签。构建本页时，它对应的是 `{brand}@{release}`（[更新日志]({changelog})）和 `create-crossbind@{creator}`。如果以后要安装相同的版本，请固定版本号：',
};
