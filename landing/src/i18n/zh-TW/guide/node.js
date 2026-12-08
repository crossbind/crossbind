// The guide's "Node.js" page (src/guide/pages/node.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        '在 Node.js 中以 WebAssembly 或原生 Node-API 附加元件的形式執行 C++，並直接匯入標頭檔。',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js 可以用兩種方式執行你的 C++：作為 WebAssembly，一個 `.wasm` 檔案適用於所有作業系統；或作為 Node-API 附加元件，也就是為每個平台建置的原生程式碼。兩者都遵循 `initNative()` 的約定，所以同樣的應用程式程式碼在兩者上都能執行。',
    'Which one': '選擇哪一種',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Node-API 附加元件',
    Output: '輸出',
    'one `.wasm` and a loader, for every OS and CPU': '一個 `.wasm` 和一個載入器，適用於所有作業系統和 CPU',
    'a `.node` file per platform, and a loader that picks one': '每個平台一個 `.node` 檔案，以及一個從中挑選的載入器',
    'Built on': '建置環境',
    'any machine with Docker': '任何裝有 Docker 的機器',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'Linux 和 Windows 附加元件可在任何主機上用 Docker 建置，macOS 附加元件需在 Mac 上建置',
    Files: '檔案',
    '`m.FS` reads and writes the host disk': '`m.FS` 讀寫主機的磁碟',
    'C++ uses the OS directly; there is no `m.FS`': 'C++ 直接使用作業系統；沒有 `m.FS`',
    Threads: '執行緒',
    '`-r mt` runs pthreads, with no setup': '`-r mt` 就能執行 pthreads，不需要任何設定',
    'one Node environment per process, so no `worker_threads`': '每個行程只有一個 Node 環境，所以不支援 `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        '以下情況請選擇附加元件：用於 [Electron](/guide/electron/) 的主行程、需要原生記憶體或系統存取，或想要不經建置就使用預編譯函式庫。它不會自動變得更快：有些呼叫在附加元件中比較快，有些則在 wasm 上比較快（[實測數據](/guide/performance/#speed)），所以切換之前請先測量你的工作負載。',
    'Install `crossbind`, point `paths.output` at `dist` and build with `-e node`:':
        '安裝 `crossbind`，把 `paths.output` 指向 `dist`，然後用 `-e node` 建置：',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker.':
        '載入器 `dist/my-app-wasm-wasm32-st-release.node.js` 是 CommonJS 格式，所以 `require` 和 `import` 都可以載入它。呼叫是同步的：Node.js 不透過 worker 執行模組。',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "同一次建置還會寫出 `dist/node/wasm.mjs`，它會直接匯出所有已綁定的名稱：`import { initNative, Native } from '../dist/node/wasm.mjs'`。",
    'Import headers directly': '直接匯入標頭檔',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Node.js 應用程式也可以像使用打包工具的應用程式那樣匯入原生程式碼：它自己的標頭檔、函式庫的標頭檔、`conan:` 標頭檔、`.rs` 檔案或 `cargo:` crate。',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        '開發時，請透過 `crossbind/node/dev` 啟動 Node：當原生原始碼、設定或匯入有變更時，它會在應用程式啟動前先建置。第二行還會在 `src/native` 中的檔案變更時重新啟動應用程式：',
    '`crossbind build -e node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -e node` 會在你的原始碼中找到這些匯入、綁定它們，並寫出提供它們的 hook：`dist/node/wasm.register.mjs`。已部署的應用程式用這些 hook 啟動，不需要 crossbind：',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        '建置時沒看到的匯入（例如在執行時才算出的匯入路徑）會失敗，直到你重新建置為止。也可以用 `require()` 載入標頭檔；請在 `initNative()` 完成後再讀取其中的名稱。',
    'Files and threads': '檔案與執行緒',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-r mt` for a multithreaded module, which Node runs with no setup; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` 就是主機的檔案系統：C++ 開啟的是相對於 `process.cwd()` 的真實路徑，`/memfs/` 則位於記憶體中。函式庫讀取的資料檔案會放在 `dist/data` 中；請把它們和載入器一起發布。用 `-r mt` 建置可得到多執行緒模組，Node 不需要任何設定就能執行它；`dist/node/wasm.mjs` 只適用於單執行緒建置。',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        '附加元件是在 Node 行程內執行的原生程式碼：每個平台和架構一個 `.node` 檔案，再加上一個挑選正確檔案的 CommonJS 載入器（在 Linux 上還會依 C 函式庫挑選）。',
    Prebuilt: '預編譯',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        '每個函式庫都以 `@crossbind/extension-<name>-standalone-napi` 的形式發布預編譯的附加元件：不需要建置、不需要 Docker，也不需要 crossbind。npm 只會安裝適合這台機器的附加元件。這些套件需要 Node.js 22.12 或更新版本。',
    'Your own addon': '你自己的附加元件',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `output: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "當應用程式有自己的 C++ 程式碼時，就建置一個附加元件。在 `crossbind` 旁安裝 Node-API 宿主，在設定中保留 `output: 'dist'`，然後用 `-p host` 為這台機器的平台建置：",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/libraries/).':
        '這會為每個架構寫出一個附加元件（例如 `dist/my-app.darwin-arm64.node`）、載入器 `dist/my-app.native.cjs`、包含每個綁定名稱的 `dist/node/napi.mjs`，以及 `dist/data` 中的函式庫資料檔。函式庫需要它的桌面套件，例如 `@crossbind/extension-zlib-linux`，由 `crossbind add -p` 安裝；請參閱[預編譯函式庫](/guide/libraries/)。',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        '匯入 hook 的運作方式相同：安裝了 `@crossbind/core-embind-napi` 後，`crossbind/node/dev` 會建置附加元件而不是 wasm，已部署的應用程式則用 `--import ./dist/node/napi.register.mjs` 啟動。',
    Platform: '平台',
    'Runs on': '執行環境',
    "a Mac with Xcode's command line tools": '裝有 Xcode 命令列工具的 Mac',
    'macOS 11 or later': 'macOS 11 或更新版本',
    'any host, in Docker': '任何主機，在 Docker 中',
    'glibc 2.28 or later': 'glibc 2.28 或更新版本',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 或更新版本（Alpine 3.21 及更新版本）',
    'Windows 10 or later': 'Windows 10 或更新版本',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p darwin,linux,linuxmusl,win32` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker. To publish addons so npm installs only the one a machine needs, see [Publishing packages](/guide/publishing/#package-types).":
        '`-p host` 會選擇這台機器的平台（在 Linux 上，依 C 函式庫選擇 `linux` 或 `linuxmusl`）；`-p darwin,linux,linuxmusl,win32` 會建置全部四個平台，每個平台都包括 arm64 和 x64。Mac 不需要 Docker 就能建置自己的附加元件。若要發布附加元件，並讓 npm 只安裝機器所需的那一個，請參閱[發布套件](/guide/publishing/#package-types)。',
    Limits: '限制',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**每個行程只有一個 Node 環境。**附加元件無法在 `worker_threads` worker 中再次載入；在那裡呼叫 `initNative()` 會以錯誤拒絕。',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them.':
        '**Linux 附加元件只能在建置時所針對的 C 函式庫上載入。**如果應用程式可能在 Alpine 上執行，請同時發布 `linux` 和 `linuxmusl`；載入器會在兩者之間選擇。',
    '**The browser build does not run in Node.** A `-e browser` loader is built for the web only; build with `-e node`.':
        '**瀏覽器建置無法在 Node 中執行。**`-e browser` 載入器只為 Web 建置；請用 `-e node` 建置。',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        '完整的應用程式：{wasm}、{native} 和 {standalone}。每個也都是範本：`{create} my-app Backend Node.js WebAssembly`，最後一個詞換成 `Node-API` 或 `Standalone` 即可。',
};
