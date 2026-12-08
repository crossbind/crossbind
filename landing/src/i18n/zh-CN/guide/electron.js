// The guide's "Electron" page (src/guide/pages/electron.js) in Chinese (China), keyed by its English.
export default {
    Electron: 'Electron',
    "Load a Node-API addon in Electron's main process, call it from the window, and package the app.":
        '在 Electron 主进程中加载 Node-API 插件，从窗口调用它，并打包应用。',
    "Electron's main process is Node.js, so it loads the same Node-API addon crossbind builds for [Node.js](/guide/node/#addon). The window has no Node.js: a preload script exposes the calls it needs, and the main process answers them over IPC.":
        'Electron 的主进程就是 Node.js，因此它加载的是 crossbind 为 [Node.js](/guide/node/#addon) 构建的同一个 Node-API 插件。窗口中没有 Node.js：预加载脚本会暴露窗口所需的调用，主进程则通过 IPC 响应它们。',
    Setup: '设置',
    'Start from the template:': '从模板开始：',
    'Or, in an existing app, add this config and build the addon:': '或者，在已有的应用中添加这份配置并构建插件：',
    "C++ goes in `src/native`. The build writes this machine's addons, one per architecture, as `dist/my-app.<platform>-<arch>.node`, and the loader `dist/my-app.native.cjs`, which picks one at run time. `-p darwin,linux,win32` builds all three desktop platforms.":
        'C++ 代码放在 `src/native` 中。构建会为本机生成插件，每个架构一个，命名为 `dist/my-app.<platform>-<arch>.node`，还会生成在运行时从中挑选的加载器 `dist/my-app.native.cjs`。`-p darwin,linux,win32` 会构建全部三个桌面平台。',
    'The addon in the main process': '主进程中的插件',
    'Load the addon in the main process and answer the window over IPC:': '在主进程中加载插件，并通过 IPC 响应窗口：',
    "The page calls `await window.native.sample()` and keeps Electron's sandbox. A prebuilt library works the same way: install its `-standalone-napi` package and import it in the main process, as on [Node.js](/guide/node/#addon).":
        '页面调用 `await window.native.sample()`，并保留 Electron 的沙盒。预编译的库用法相同：安装它的 `-standalone-napi` 包，然后像在 [Node.js](/guide/node/#addon) 中一样在主进程中导入它。',
    'Nothing is rebuilt per Electron version: Node-API is ABI-stable, so the same addon loads in Node.js and in Electron, on Windows too, and `electron-rebuild` is not needed.':
        '无需为每个 Electron 版本重新构建：Node-API 的 ABI 是稳定的，因此同一个插件既能在 Node.js 中加载，也能在 Electron 中加载（Windows 上也一样），不需要 `electron-rebuild`。',
    Packaging: '打包',
    "Keep crossbind's output outside the asar archive: a library's native code reads its data, such as `proj.db`, with file APIs that cannot open a file inside the archive. With electron-builder:":
        '请把 crossbind 的输出放在 asar 归档之外：库的原生代码用文件 API 读取它的数据（例如 `proj.db`），而这些 API 无法打开归档中的文件。使用 electron-builder 时：',
    "`directories.output` moves electron-builder's output out of `dist`, where crossbind writes, and `dist/prebuilt` (the static archives the addon was linked from) stays out of the app. Package each platform with its addons in `dist`; the loader picks the one for the machine.":
        '`directories.output` 把 electron-builder 的输出移出 crossbind 写入的 `dist`，而 `dist/prebuilt`（插件链接所用的静态归档）则不会进入应用。打包每个平台时，请让 `dist` 中包含它的插件；加载器会挑选适合当前机器的那一个。',
    "A library's `-standalone-napi` package keeps its data in its own `dist/data`, so unpack `node_modules/@crossbind/**` as well. Electron Forge takes `packagerConfig.asar.unpackDir: 'dist'`, and under pnpm it also wants `node-linker=hoisted`.":
        "库的 `-standalone-napi` 包把数据放在它自己的 `dist/data` 中，因此也要解包 `node_modules/@crossbind/**`。Electron Forge 使用 `packagerConfig.asar.unpackDir: 'dist'`，在 pnpm 下还需要 `node-linker=hoisted`。",
    Limits: '限制',
    "**macOS addons build only on a Mac** with Xcode's command line tools. Linux and Windows addons build in Docker on any host, a Mac included.":
        '**macOS 插件只能在 Mac 上构建**，并且需要 Xcode 命令行工具。Linux 和 Windows 插件可以在任何主机（包括 Mac）上用 Docker 构建。',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker of the main process; `initNative()` there rejects with an error.':
        '**每个进程只有一个 Node 环境。**插件无法在主进程的 `worker_threads` worker 中再次加载；在那里调用 `initNative()` 会以错误拒绝。',
    '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) is a complete app with electron-builder packaging, and a test that CI runs on macOS, Linux and Windows.':
        '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) 是一个使用 electron-builder 打包的完整应用，还附带一个由 CI 在 macOS、Linux 和 Windows 上运行的测试。',
};
