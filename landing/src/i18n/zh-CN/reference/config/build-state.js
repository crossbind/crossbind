// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Chinese (China), keyed by its English.
export default {
    'Build state and targets': '构建状态与目标',
    'The state and target objects a build hook receives, and every built-in target.':
        '构建钩子接收的 state 和 target 对象，以及所有内置目标。',
    'A `crossbind.build.js` hook receives a `state` object and a `target` object. This page lists every key of both and the built-in targets.':
        '`crossbind.build.js` 钩子接收一个 `state` 对象和一个 `target` 对象。本页列出两者的所有键以及内置目标。',
    'The state object': 'state 对象',
    'state.config (the resolved configuration)': 'state.config（解析后的配置）',
    'The output of `loadConfig()` in `src/state/loadConfig.js`. Every key:':
        '`src/state/loadConfig.js` 中 `loadConfig()` 的输出。所有键：',
    'state.cache': 'state.cache',
    'Persisted to `.crossbind/cache.json` between builds:': '在构建之间持久保存到 `.crossbind/cache.json`：',
    '`isSourceNewer` checks mtime against this cache to decide whether to rebuild a target.':
        '`isSourceNewer` 会对照这个缓存检查 mtime，以决定是否重新构建某个目标。',
    'Alongside `cache.json`, the build writes fingerprint files next to its artifacts and treats a mismatch as a cache miss even when the artifact exists:':
        '除了 `cache.json`，构建还会在其产物旁写入指纹文件，即使产物存在，只要指纹不匹配就视为缓存未命中：',
    "The Bridge lib's bridge-file set (names + contents, and each bridge's `.key`: the hash of what it was made from, its header included), so a lib built from a smaller bridge set, or from a header that has changed since, cannot satisfy later builds.":
        'Bridge 库的桥接文件集合（名称 + 内容，以及每个桥接文件的 `.key`：生成它所用内容的哈希，包括其头文件），因此由较小的桥接文件集合、或由之后已改变的头文件构建的库，无法满足后续的构建。',
    'The config `emccFlags`, which also feed compile-time state (`CROSSBIND_JSPI`).':
        '配置中的 `emccFlags`，它也会影响编译期状态（`CROSSBIND_JSPI`）。',
    "The final link's inputs: resolved `emccFlags`, the lib list with each archive's size+mtime, the preloaded data map, the runtime assets bundled into the artifact (`assets/js-runtime` + `assets/cpp-runtime`, content-hashed), and the link layout (which archives are `--whole-archive`d, so flipping `export.wholeArchive` relinks automatically).":
        '最终链接的输入：解析后的 `emccFlags`、带有每个归档大小 + mtime 的库列表、预加载的数据映射、打包进产物的运行时资源（`assets/js-runtime` + `assets/cpp-runtime`，按内容哈希），以及链接布局（哪些归档使用了 `--whole-archive`，因此切换 `export.wholeArchive` 会自动重新链接）。',
    'So changing `emccFlags`, adding or removing a `.h` import, rebuilding a dependency package or editing the crossbind runtime relinks by itself, with no `.crossbind` clear. `crossbind build` does not stop at an existing dist file either: the link fingerprint decides, and a wiped dist forces a fresh link. Clear `.crossbind` only when the toolchain itself changes (the Docker image or emsdk).':
        '因此，修改 `emccFlags`、添加或删除 `.h` 导入、重新构建依赖包或编辑 crossbind 运行时，都会自动重新链接，无需清除 `.crossbind`。`crossbind build` 也不会因为已有的 dist 文件而停止：由链接指纹决定，清空 dist 会强制重新链接。只有在工具链本身改变时（Docker 镜像或 emsdk），才需要清除 `.crossbind`。',
    'state.system': 'state.system',
    'Loaded from `~/.crossbind/config.json`, merged with defaults from `core/crossbind/src/utils/systemKeys.js`:':
        '从 `~/.crossbind/config.json` 加载，并与 `core/crossbind/src/utils/systemKeys.js` 中的默认值合并：',
    'The target object': 'target 对象',
    'A single entry from `state.targets[]`. Every key:': '`state.targets[]` 中的一个条目。所有键：',
    'The 32 built-in targets': '32 个内置目标',
    'From `core/crossbind/src/utils/targets.js` (the single source; state and the wasi bin runner both read it):':
        '来自 `core/crossbind/src/utils/targets.js`（唯一的来源；state 和 wasi bin 运行器都读取它）：',
    Wasm32: 'Wasm32',
    platform: 'platform',
    arch: 'arch',
    runtime: 'runtime',
    buildType: 'buildType',
    runtimeEnv: 'runtimeEnv',
    wasm: 'wasm',
    wasm32: 'wasm32',
    st: 'st',
    release: 'release',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    debug: 'debug',
    mt: 'mt',
    "**mt has no `edge` runtimeEnv.** Edge runtimes (Cloudflare Workers, Deno Deploy) don't expose Web Workers / SharedArrayBuffer. See [Edge](/guide/edge/#limits).":
        '**mt 没有 `edge` runtimeEnv。**边缘运行环境（Cloudflare Workers、Deno Deploy）不提供 Web Workers / SharedArrayBuffer。参见[边缘](/guide/edge/#limits)。',
    'Wasm64 (memory-64; same axes)': 'Wasm64（memory-64；维度相同）',
    "Same shape as wasm32 above, but `arch: 'wasm64'`. Used when you need >4GB linear memory. Browser support is partial (Chrome 119+).":
        "结构与上面的 wasm32 相同，但 `arch: 'wasm64'`。在需要超过 4GB 线性内存时使用。浏览器支持有限（Chrome 119+）。",
    WASI: 'WASI',
    wasi: 'wasi',
    http: 'http',
    '**Single-module builds** (`wasm32-wasip3`): `wasi` makes a command and `http` an HTTP component (a `wasi:http/handler` export) of the same archives; both run under a WASI runtime like wasmtime, not a JS host. See [Executables and WASI](/guide/executables/#wasi).':
        '**单模块构建**（`wasm32-wasip3`）：`wasi` 用同一批归档生成一个命令，`http` 生成一个 HTTP 组件（导出 `wasi:http/handler`）；两者都在 wasmtime 等 WASI 运行时下运行，而不是在 JS 宿主中。参见[可执行文件与 WASI](/guide/executables/#wasi)。',
    Android: 'Android',
    android: 'android',
    'arm64-v8a': 'arm64-v8a',
    x86_64: 'x86_64',
    '**Android is always `mt`.** No single-thread variant. NDK API 33, NDK {ndk}.':
        '**Android 始终为 `mt`。**没有单线程版本。NDK API 33，NDK {ndk}。',
    iOS: 'iOS',
    ios: 'ios',
    iphoneos: 'iphoneos',
    iphonesimulator: 'iphonesimulator',
    "**iOS is always `mt`.** No single-thread variant. iOS deployment target 15.1 (Xcode 27 accepts nothing below 15.0; React Native's floor is 15.1); bitcode embedded.":
        '**iOS 始终为 `mt`。**没有单线程版本。iOS 部署目标为 15.1（Xcode 27 不接受低于 15.0 的版本；React Native 的下限是 15.1）；嵌入了 bitcode。',
    targetSpecs: 'targetSpecs',
    'The entries of `targetSpecs[]` are on the configuration page: [targetSpecs](/reference/config/crossbind-config/#target-specs).':
        '`targetSpecs[]` 的条目见配置页面：[targetSpecs](/reference/config/crossbind-config/#target-specs)。',
    "When you write a hook, here's what to do": '编写钩子时该怎么做',
    'You want to': '你想要',
    'Use this': '使用',
    'Read which target is being built': '读取正在构建的目标',
    'Find where source code is': '查找源码所在位置',
    '`state.config.paths.build` (extracted upstream sources land here)': '`state.config.paths.build`（解压后的上游源码放在这里）',
    'Find where artifacts go': '查找产物的输出位置',
    "Find a dep's installed headers/libs": '查找依赖已安装的头文件/库',
    '`state.allDependencyPaths[target.path][libName].header` / `.lib`':
        '`state.allDependencyPaths[target.path][libName].header` / `.lib`',
    'Add a CMake configure flag (`-D…`) to a recipe build': '为配方构建添加 CMake 配置标志（`-D…`）',
    '`getBuildParams` return value': '`getBuildParams` 的返回值',
    'Add a compiler flag to the sources crossbind compiles itself': '为 crossbind 自行编译的源码添加编译器标志',
    'Add an emcc flag': '添加 emcc 标志',
    'Inject env to the running Wasm': '向运行中的 Wasm 注入环境变量',
    'Patch upstream source': '修补上游源码',
    '`crossbind.build.js` `replaceList` or `sourceReplaceList(target, depPaths)` hook':
        '`crossbind.build.js` 的 `replaceList` 或 `sourceReplaceList(target, depPaths)` 钩子',
    'Bundle data files into the .data preload': '把数据文件打包进 .data 预加载',
    '`targetSpecs[].specs.data` or platform-variant `data: {}`': '`targetSpecs[].specs.data` 或平台变体的 `data: {}`',
    'Run something before cmake': '在 cmake 之前运行某些命令',
};
