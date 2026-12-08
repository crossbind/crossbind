// The guide's "Electron" page (src/guide/pages/electron.js) in Chinese (Taiwan), keyed by its English.
export default {
    Electron: 'Electron',
    "Load a Node-API addon in Electron's main process, call it from the window, and package the app.":
        '在 Electron 主行程中載入 Node-API 附加元件，從視窗呼叫它，並封裝應用程式。',
    "Electron's main process is Node.js, so it loads the same Node-API addon crossbind builds for [Node.js](/guide/node/#addon). The window has no Node.js: a preload script exposes the calls it needs, and the main process answers them over IPC.":
        'Electron 的主行程就是 Node.js，所以它載入的是 crossbind 為 [Node.js](/guide/node/#addon) 建置的同一個 Node-API 附加元件。視窗中沒有 Node.js：預載腳本會公開視窗需要的呼叫，主行程則透過 IPC 回應它們。',
    Setup: '設定',
    'Start from the template:': '從範本開始：',
    'Or, in an existing app, add this config and build the addon:': '或者，在現有的應用程式中加入這份設定並建置附加元件：',
    "C++ goes in `src/native`. The build writes this machine's addons, one per architecture, as `dist/my-app.<platform>-<arch>.node`, and the loader `dist/my-app.native.cjs`, which picks one at run time. `-p darwin,linux,win32` builds all three desktop platforms.":
        'C++ 程式碼放在 `src/native` 中。建置會為這台機器寫出附加元件，每個架構一個，命名為 `dist/my-app.<platform>-<arch>.node`，以及在執行時從中挑選的載入器 `dist/my-app.native.cjs`。`-p darwin,linux,win32` 會建置全部三個桌面平台。',
    'The addon in the main process': '主行程中的附加元件',
    'Load the addon in the main process and answer the window over IPC:': '在主行程中載入附加元件，並透過 IPC 回應視窗：',
    "The page calls `await window.native.sample()` and keeps Electron's sandbox. A prebuilt library works the same way: install its `-standalone-napi` package and import it in the main process, as on [Node.js](/guide/node/#addon).":
        '頁面呼叫 `await window.native.sample()`，並保留 Electron 的沙箱。預編譯的函式庫用法相同：安裝它的 `-standalone-napi` 套件，然後像在 [Node.js](/guide/node/#addon) 中一樣在主行程中匯入它。',
    'Nothing is rebuilt per Electron version: Node-API is ABI-stable, so the same addon loads in Node.js and in Electron, on Windows too, and `electron-rebuild` is not needed.':
        '不需要為每個 Electron 版本重新建置：Node-API 的 ABI 是穩定的，所以同一個附加元件既能在 Node.js 中載入，也能在 Electron 中載入（Windows 上也一樣），不需要 `electron-rebuild`。',
    Packaging: '封裝',
    "Keep crossbind's output outside the asar archive: a library's native code reads its data, such as `proj.db`, with file APIs that cannot open a file inside the archive. With electron-builder:":
        '請把 crossbind 的產物放在 asar 封存檔之外：函式庫的原生程式碼會用檔案 API 讀取它的資料（例如 `proj.db`），而這些 API 無法開啟封存檔中的檔案。使用 electron-builder 時：',
    "`directories.output` moves electron-builder's output out of `dist`, where crossbind writes, and `dist/prebuilt` (the static archives the addon was linked from) stays out of the app. Package each platform with its addons in `dist`; the loader picks the one for the machine.":
        '`directories.output` 會把 electron-builder 的產物移出 crossbind 寫入的 `dist`，而 `dist/prebuilt`（附加元件連結時使用的靜態封存檔）則不會進入應用程式。封裝每個平台時，請讓 `dist` 中有它的附加元件；載入器會挑選適合這台機器的那一個。',
    "A library's `-standalone-napi` package keeps its data in its own `dist/data`, so unpack `node_modules/@crossbind/**` as well. Electron Forge takes `packagerConfig.asar.unpackDir: 'dist'`, and under pnpm it also wants `node-linker=hoisted`.":
        "函式庫的 `-standalone-napi` 套件把資料放在它自己的 `dist/data` 中，因此也要解開 `node_modules/@crossbind/**`。Electron Forge 使用 `packagerConfig.asar.unpackDir: 'dist'`，在 pnpm 下還需要 `node-linker=hoisted`。",
    Limits: '限制',
    "**macOS addons build only on a Mac** with Xcode's command line tools. Linux and Windows addons build in Docker on any host, a Mac included.":
        '**macOS 附加元件只能在 Mac 上建置**，而且需要 Xcode 命令列工具。Linux 和 Windows 附加元件可以在任何主機（包括 Mac）上用 Docker 建置。',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker of the main process; `initNative()` there rejects with an error.':
        '**每個行程只有一個 Node 環境。**附加元件無法在主行程的 `worker_threads` worker 中再次載入；在那裡呼叫 `initNative()` 會以錯誤拒絕。',
    '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) is a complete app with electron-builder packaging, and a test that CI runs on macOS, Linux and Windows.':
        '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) 是一個使用 electron-builder 封裝的完整應用程式，還附有一個由 CI 在 macOS、Linux 和 Windows 上執行的測試。',
};
