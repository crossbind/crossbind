// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in Chinese (China), keyed by its English.
export default {
    'crossbind build': 'crossbind build',
    build: 'build',
    "Compiles the project's native code for each platform, architecture and runtime.": '为每个平台、架构和运行时编译项目的原生代码。',
    "`crossbind build` compiles the project's native code. Bundler plugins and React Native run it for you.":
        '`crossbind build` 编译项目的原生代码。打包工具插件和 React Native 会替你运行它。',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`、`wasi`、`android`、`ios`、`darwin`、`linux`、`linuxmusl`、`win32`，或表示本机桌面平台的 `host`。',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`、`wasi`、`android` 和 `ios`；桌面平台只有在指定时才会构建',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`、`wasm64`、`arm64-v8a`、`x86_64`、`iphoneos`、`iphonesimulator`、`arm64` 或 `x64`。',
    'every arch but `wasm64`': '除 `wasm64` 之外的所有架构',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st`（单线程）或 `mt`（多线程）。',
    both: '两者都构建',
    '`release` or `debug`.': '`release` 或 `debug`。',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        '要生成的二进制文件：`browser`、`edge`、`node`、`native`、`wasi`、`http` 或 `app`。见下文。',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`crossbind.config.js` 中的 `target.runtimeEnv`；没有设置时，只生成归档',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        '从源码构建全部依赖（`all`）或指定的依赖（以逗号分隔），放入 `.crossbind/deps/`。`CROSSBIND_REBUILD_DEPS` 的作用相同。',
    'the prebuilt dependencies': '预编译的依赖',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        '还会把应用的 JavaScript 导入的内容绑定到 `browser` 模块中，并写出 `browser/imports.json`，供自行解析导入的页面使用，演练场就是这样做的。使用打包工具时，由插件完成这项工作。',
    'a `browser` module binds only the headers in `paths.native`': '`browser` 模块只绑定 `paths.native` 中的头文件',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        '列表类选项可以用逗号分隔，也可以重复使用：`-p darwin,linux` 或 `-p darwin -p linux`。并非所有组合都存在：`android`、`ios` 和桌面平台只构建 `mt`，`wasi` 和 `edge` 是单线程的，`ios` 和 `darwin` 只能在 Mac 上构建（在其他机器上会被跳过）。',
    'What `-e` makes on each platform:': '`-e` 在每个平台上生成什么：',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        '在 `wasm` 上：`browser`、`edge` 和 `node` 各自生成一个模块及其加载器。',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        '在桌面平台上：`node` 生成 Node-API 插件，`native` 生成可执行文件。',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        '在 `wasi` 上：`wasi` 生成命令，`http` 生成 wasi:http 组件。',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        '在任何应用平台上：`app` 生成不含页面的应用，页面由 `app build` 添加。在 `darwin`、`linux` 和 `win32` 上，这就是应用本身；在 `ios` 和 `android` 上，则是一个 Xcode 或 Gradle 项目。',
    'Android and iOS take no other value: React Native links their archives.':
        'Android 和 iOS 不接受其他值：React Native 会链接它们的归档。',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        '详见[浏览器](/guide/browser/)、[Node.js](/guide/node/) 和[可执行文件](/guide/executables/)。',
    '**What it touches:**': '**影响范围：**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        '每个步骤都在固定版本工具链镜像的容器中运行，或在[远程构建](/guide/remote-builds/)指定的位置运行。`ios` 和 `darwin` 在 Mac 上用 Xcode 编译。',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        '它会写入 `.crossbind/` 中的缓存、输出文件夹（`paths.output`，默认为 `.crossbind/build`），以及 `~/.crossbind/cache/` 中的共享缓存；没有构建在运行时，可以随时删除这些共享缓存，之后 `DOCKER_EXEC` 容器会被重新创建。',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        '使用 Conan 包或 crate 的项目，会在其配置文件旁得到 `conan.lock` 和 `crossbind.cargo.lock`。',
    'It downloads the crates, Conan packages and sources a build needs.': '它会下载构建所需的 crate、Conan 包和源码。',
};
