// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Chinese (China), keyed by its English.
export default {
    'Targets and build state': '目标和构建状态',
    'A platform defines the machines available to a build.': '平台定义构建可用的机器。',
    'A platform defines the machines available to a build. An output specifies which of those machines it can use. Crossbind selects their compatible combinations before invoking a tool.':
        '平台定义构建可用的机器。输出指定它可以使用其中哪些机器。crossbind 在调用工具之前选出它们相互兼容的组合。',
    'One target': '单个目标',
    'The public platform name, such as `macos`.': '公开的平台名称，例如 `macos`。',
    'The architecture or device choice for the platform.': '该平台的架构或设备选择。',
    '`st` or `mt`.': '`st` 或 `mt`。',
    '`release` by default, or `debug`.': '默认为 `release`，或 `debug`。',
    'The selected output. A compiler can share an archive across outputs, so `compileFlags` is evaluated without an output.':
        '所选的输出。编译器可以在不同输出之间共享归档，因此 `compileFlags` 在没有输出的情况下求值。',
    'Machine information provided by the platform.': '平台提供的机器信息。',
    'Choosing targets': '选择目标',
    'A project can choose several outputs and platforms. Use `crossbind build -p host` to select the current machine’s platform. Request a single architecture with `-a`.':
        '项目可以选择多个输出和平台。使用 `crossbind build -p host` 选择当前机器的平台。用 `-a` 请求单一架构。',
    'Browser, edge and Node outputs use `wasm`. The default is wasm32 and single-threaded. A multithreaded browser build needs cross-origin isolation.':
        '浏览器、edge 和 Node 输出使用 `wasm`。默认是 wasm32 和单线程。多线程的浏览器构建需要跨源隔离。',
    Memory64: 'Memory64',
    'Choose `-a wasm64` explicitly when supported by the output and runtime.': '在输出和运行时都支持时，明确选择 `-a wasm64`。',
    WASI: 'WASI',
    'Choose `wasi-cli` for a command or `wasi-http` for an HTTP component on `wasi`.':
        '在 `wasi` 上，命令选择 `wasi-cli`，HTTP 组件选择 `wasi-http`。',
    Android: 'Android',
    'The machines are `arm64`, `x64` and the 32-bit `arm`, which a TV may run alone. A library’s own package builds all three. An app builds `arm` in its package for TVs, and no other output does unless you name it. React Native requests its native module from Gradle.':
        '可用的机器有 `arm64`、`x64` 和 32 位的 `arm`，有些电视只能运行最后一种。库自己的包会构建全部三种。应用在其电视安装包中构建 `arm`，其他输出则不会构建它，除非你明确指定。React Native 通过 Gradle 请求它的原生模块。',
    'Extension context': '扩展上下文',
    'Read the arguments of your extension callback. The [descriptor](/reference/extension-api/descriptor/) determines which callbacks crossbind calls.':
        '读取扩展回调函数的参数。[描述符](/reference/extension-api/descriptor/)决定 crossbind 调用哪些回调函数。',
    '[Project settings](/reference/config/crossbind-config/) apply to the selected target. Extensions receive their own options.':
        '[项目设置](/reference/config/crossbind-config/)作用于所选的目标。扩展接收它们自己的选项。',
    Reuse: '复用',
    'The project’s `.crossbind` folder holds intermediate files. New lists of bound headers can create separate bridge directories. An unchanged header list reuses the same directory.':
        '项目的 `.crossbind` 文件夹保存中间文件。新的绑定头文件列表可能会创建单独的桥接目录。头文件列表不变时会复用同一个目录。',
    'Machine settings': '本机设置',
    '[Machine settings](/reference/cli/config/) belong to the extensions that declare them.':
        '[本机设置](/reference/cli/config/)属于声明它们的扩展。',
    'Target-specific settings': '特定于目标的设置',
    'Use [functions of the target](/reference/config/crossbind-config/#target-specs) for flags, environment and data.':
        '选项、环境变量和数据使用[以目标为参数的函数](/reference/config/crossbind-config/#target-specs)。',
    'Build tools': '构建工具',
    'Use [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) for recipe helpers.':
        '配方的辅助工具使用 [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies)。',
    iOS: 'iOS',
    'Use `device` or `simulator` to distinguish the SDKs.': '用 `device` 或 `simulator` 区分 SDK。',
};
