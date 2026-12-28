// The guide's "Node.js" page (src/guide/pages/node.js) in Chinese (Taiwan), keyed by its English.
export default {
    "Bun and Deno":
        "Bun 和 Deno",
    "After building the addon, preload the generated hooks to import headers and Rust modules. This example uses an Apple silicon Mac. Give Deno FFI access only to the `.node` file for your machine.":
        "建置附加元件後，預先載入產生的掛鉤，即可匯入標頭檔和 Rust 模組。本例使用搭載 Apple 晶片的 Mac。僅允許 Deno 透過 FFI 存取適用於本機的 `.node` 檔案。",
    'With an existing addon, use `prebuilt` for [Lambda](/reference/config/crossbind-config/#lambda) or [Vercel](/reference/config/crossbind-config/#vercel). Existing imports from `@crossbind/extension-node-addon/functions` still work.':
        '已有原生附加元件時，可透過 `prebuilt` 將它用於 [Lambda](/reference/config/crossbind-config/#lambda) 或 [Vercel](/reference/config/crossbind-config/#vercel)。現有的程式碼仍可從 `@crossbind/extension-node-addon/functions` 匯入。',
    "Run `crossbind doctor` to check the handler and its imports. Lambda also needs `zip` on `PATH`.":
        "執行 `crossbind doctor` 檢查處理函式及其匯入的模組。Lambda 還需要在 `PATH` 中找到 `zip`。",
    'Lambda and Vercel functions':
        'Lambda 和 Vercel 函式',
    'Build a Node.js 24 function for Linux with glibc. For each architecture, `crossbind build -b release` writes a Lambda ZIP and a Vercel directory. Choose the files for the CPU that runs the function.':
        '為使用 glibc 的 Linux 建置 Node.js 24 函式。`crossbind build -b release` 會為每種架構產生一個供 Lambda 使用的 ZIP 檔和一個供 Vercel 使用的目錄。請依照執行函式的 CPU 選擇對應的檔案。',
    'Export `handler` from `index.mjs` for Lambda and a default HTTP handler from `serve.mjs` for Vercel. Import local headers and Rust files as usual. Check [which dependencies the build can bundle](/reference/config/crossbind-config/#function-dependencies).':
        '使用 Lambda 時，請從 `index.mjs` 匯出 `handler`。使用 Vercel 時，請將 HTTP 處理器設為 `serve.mjs` 的預設匯出。照常匯入本機的標頭檔和 Rust 檔案。請查看[建置時可打包哪些相依項目](/reference/config/crossbind-config/#function-dependencies)。',
    'For a package that loads files at runtime, declare it as a dependency and list each required file relative to its installed directory. The build includes its `package.json` and replaces `{arch}` with `arm64` or `x64`. Supply a Linux glibc Node-API binary for each CPU. `import(name)` in the handler accepts only listed package names.':
        '如果某個套件會在執行時載入檔案，請將它宣告為依賴套件，並列出每個所需檔案相對於該套件安裝目錄的路徑。建置時，crossbind 會一併打包該套件的 `package.json`，並將 `{arch}` 替換為 `arm64` 或 `x64`。請為每種 CPU 架構提供適用於 Linux glibc 環境的 Node-API 二進位檔。處理器中的 `import(name)` 只接受清單中的套件名稱。',
    'The build creates the files locally. It does not deploy them.':
        '建置時只會在本機產生檔案，不會部署這些檔案。',
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        '在 Node.js 中以 WebAssembly 或原生 Node-API 附加元件的形式執行 C++，並直接匯入標頭檔。',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js 可以用兩種方式執行你的 C++：作為 WebAssembly，一個 `.wasm` 檔案適用於所有作業系統；或作為 Node-API 附加元件，也就是為每個平台建置的原生程式碼。兩者都遵循 `initNative()` 的約定，所以同樣的應用程式程式碼在兩者上都能執行。',
    'Which one': '選擇哪一種',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Node-API 附加元件',
    'one `.wasm` and a loader, for every OS and CPU': '一個 `.wasm` 和一個載入器，適用於所有作業系統和 CPU',
    'a `.node` file per platform, and a loader that picks one': '每個平台一個 `.node` 檔案，以及一個從中挑選的載入器',
    'Built on': '建置環境',
    'any machine with Docker': '任何裝有 Docker 的機器',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'Linux 和 Windows 附加元件可在任何主機上用 Docker 建置，macOS 附加元件需在 Mac 上建置',
    '`m.FS` reads and writes the host disk': '`m.FS` 讀寫主機的磁碟',
    'C++ uses the OS directly; there is no `m.FS`': 'C++ 直接使用作業系統；沒有 `m.FS`',
    Threads: '執行緒',
    '`-t mt` runs pthreads, with no setup': '`-t mt` 就能執行 pthreads，不需要任何設定',
    'one Node environment per process, so no `worker_threads`': '每個行程只有一個 Node 環境，所以不支援 `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        '以下情況請選擇附加元件：用於 [Electron](/guide/electron/) 的主行程、需要原生記憶體或系統存取，或想要不經建置就使用預編譯函式庫。它不會自動變得更快：有些呼叫在附加元件中比較快，有些則在 wasm 上比較快（[實測數據](/guide/performance/#speed)），所以切換之前請先測量你的工作負載。',
    'Install `crossbind`, point `outDir` at `dist` and build with `-o node`:':
        '安裝 `crossbind`，把 `outDir` 指向 `dist`，然後用 `-o node` 建置：',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker. In a module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) they return promises.':
        '載入器 `dist/my-app-wasm-wasm32-st-release.node.js` 是 CommonJS 格式，所以 `require` 和 `import` 都可以載入它。呼叫是同步的：Node.js 不透過 worker 執行模組。在以 [`-sJSPI`](/reference/bindings/cpp/#jspi) 連結的模組中，呼叫會回傳 Promise。',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "同一次建置還會寫出 `dist/node/wasm.mjs`，它會直接匯出所有已綁定的名稱：`import { initNative, Native } from '../dist/node/wasm.mjs'`。",
    'Import headers directly': '直接匯入標頭檔',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Node.js 應用程式也可以像使用打包工具的應用程式那樣匯入原生程式碼：它自己的標頭檔、函式庫的標頭檔、`conan:` 標頭檔、`.rs` 檔案或 `cargo:` crate。',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        '開發時，請透過 `crossbind/node/dev` 啟動 Node：當原生原始碼、設定或匯入有變更時，它會在應用程式啟動前先建置。第二行還會在 `src/native` 中的檔案變更時重新啟動應用程式：',
    '`crossbind build -o node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -o node` 會在你的原始碼中找到這些匯入、綁定它們，並寫出提供它們的 hook：`dist/node/wasm.register.mjs`。已部署的應用程式用這些 hook 啟動，不需要 crossbind：',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        '建置時沒看到的匯入（例如在執行時才算出的匯入路徑）會失敗，直到你重新建置為止。也可以用 `require()` 載入標頭檔；請在 `initNative()` 完成後再讀取其中的名稱。',
    'The build reads `import`, `export … from`, `import()` and `require()` with a string literal, in your own `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` and `.cts` files, outside `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` and dot folders. From there:':
        '建置會讀取你自己的 `.js`、`.mjs`、`.cjs`、`.ts`、`.mts` 和 `.cts` 檔案中帶有字串常值的 `import`、`export … from`、`import()` 和 `require()`，`node_modules`、`dist`、`build`、`target`、`ios`、`android`、`Pods` 以及以點開頭的資料夾除外。在此基礎上：',
    'A name first imported since the last build, a constant or a function of a dependency, stops Node at the import with `does not provide an export named` until you build again.':
        '自上次建置以來首次匯入的名稱（依賴套件的常數或函式）會讓 Node 在匯入處以 `does not provide an export named` 停止，直到你再次建置。',
    'A `cargo:` or `conan:` import that the config does not declare fails the build.':
        '設定中未宣告的 `cargo:` 或 `conan:` 匯入會讓建置失敗。',
    'A relative import needs its file on disk when the app runs, since Node checks that it exists; a package, `conan:` or `cargo:` import does not.':
        '相對匯入在應用程式執行時需要對應的檔案存在於磁碟上，因為 Node 會檢查它是否存在；套件匯入、`conan:` 或 `cargo:` 匯入則不需要。',
    '`require()` takes the whole module, so the header binds every constant and function it has.':
        '`require()` 會取得整個模組，因此標頭檔中的每個常數和函式都會被綁定。',
    'A build whose sources import nothing native writes no hooks, and removes those an earlier build wrote.':
        '如果原始碼中沒有匯入任何原生內容，建置就不會寫出 hook，並會移除先前建置寫出的 hook。',
    '`crossbind/node/dev` writes the build\'s output to stderr, and a build that fails stops the app with its error; a start with nothing changed costs a few tens of milliseconds. A running process cannot swap the binary it loaded: a native import added while the app runs takes a restart, which `--watch` does, and a dependency rebuilt in place takes a `crossbind build`. A command that starts Node itself takes the hooks as `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.':
        '`crossbind/node/dev` 會把建置的輸出寫到 stderr，建置失敗時會以其錯誤停止應用程式；沒有任何變更時啟動只需幾十毫秒。執行中的行程無法替換它已載入的二進位檔：應用程式執行期間新增的原生匯入需要重新啟動（`--watch` 會自動完成），原地重新建置的依賴套件則需要執行 `crossbind build`。自行啟動 Node 的指令可以透過 `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"` 使用這些 hook。',
    'Files and threads': '檔案與執行緒',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-t mt` for a multithreaded module, which Node runs with no setup, though its first `initNative()` takes longer while the worker threads start; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` 就是主機的檔案系統：C++ 開啟的是相對於 `process.cwd()` 的真實路徑，`/memfs/` 則位於記憶體中。函式庫讀取的資料檔案會放在 `dist/data` 中；請把它們和載入器一起發布。用 `-t mt` 建置可得到多執行緒模組，Node 不需要任何設定就能執行它，不過它的第一次 `initNative()` 會因為要啟動 worker 執行緒而耗時較長；`dist/node/wasm.mjs` 只適用於單執行緒建置。',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        '附加元件是在 Node 行程內執行的原生程式碼：每個平台和架構一個 `.node` 檔案，再加上一個挑選正確檔案的 CommonJS 載入器（在 Linux 上還會依 C 函式庫挑選）。',
    Prebuilt: '預編譯',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        '每個函式庫都以 `@crossbind/extension-<name>-standalone-napi` 的形式發布預編譯的附加元件：不需要建置、不需要 Docker，也不需要 crossbind。npm 只會安裝適合這台機器的附加元件。這些套件需要 Node.js 22.12 或更新版本。',
    'Your own addon': '你自己的附加元件',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `outDir: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "當應用程式有自己的 C++ 程式碼時，就建置一個附加元件。在 `crossbind` 旁安裝 Node-API 宿主，在設定中保留 `outDir: 'dist'`，然後用 `-p host` 為這台機器的平台建置：",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`; a debug build (`-b debug`) writes `my-app.native.debug.cjs` and `.debug.node` addons. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/prebuilt-libraries/).':
        '這會為每個架構寫出一個附加元件（例如 `dist/my-app.darwin-arm64.node`）、載入器 `dist/my-app.native.cjs`、包含每個綁定名稱的 `dist/node/napi.mjs`，以及 `dist/data` 中的函式庫資料檔；除錯建置（`-b debug`）會寫出 `my-app.native.debug.cjs` 和 `.debug.node` 附加元件。函式庫需要它的桌面套件，例如 `@crossbind/extension-zlib-linux`，由 `crossbind add -p` 安裝；請參閱[預編譯函式庫](/guide/prebuilt-libraries/)。',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        '匯入 hook 的運作方式相同：安裝了 `@crossbind/core-embind-napi` 後，`crossbind/node/dev` 會建置附加元件而不是 wasm，已部署的應用程式則用 `--import ./dist/node/napi.register.mjs` 啟動。',
    'Runs on': '執行環境',
    "a Mac with Xcode's command line tools": '裝有 Xcode 命令列工具的 Mac',
    'macOS 11 or later': 'macOS 11 或更新版本',
    'any host, in Docker': '任何主機，在 Docker 中',
    'glibc 2.28 or later': 'glibc 2.28 或更新版本',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 或更新版本（Alpine 3.21 及更新版本）',
    'Windows 10 or later': 'Windows 10 或更新版本',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p macos,linux,linuxmusl,windows` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker.":
        '`-p host` 會選擇這台機器的平台（在 Linux 上，依 C 函式庫選擇 `linux` 或 `linuxmusl`）；`-p macos,linux,linuxmusl,windows` 會建置全部四個平台，每個平台都包括 arm64 和 x64。Mac 不需要 Docker 就能建置自己的附加元件。',
    "A Linux or Windows addon carries its C++ runtime; a macOS addon uses the system's. A Windows addon also carries parts of the mingw-w64 runtime and winpthreads, whose licenses ask for their notices when you distribute it: `crossbind licenses --platform windows --notices` lists them.":
        'Linux 或 Windows 附加元件附帶它自己的 C++ 執行階段；macOS 附加元件使用系統的執行階段。Windows 附加元件還附帶 mingw-w64 執行階段和 winpthreads 的部分內容，散布附加元件時，它們的授權條款要求附上授權聲明：`crossbind licenses --platform windows --notices` 會列出這些聲明。',
    "Rust, a `.rs` file or a `cargo:` crate, builds in Docker for Linux and Windows. A macOS addon builds it with this machine's Rust and the cargo target of each architecture, as `rustup target add x86_64-apple-darwin` on an arm64 Mac.":
        'Rust（`.rs` 檔案或 `cargo:` crate）在 Docker 中為 Linux 和 Windows 建置。macOS 附加元件則使用這台機器的 Rust 和每個架構的 cargo 目標來建置它，例如在 arm64 Mac 上執行 `rustup target add x86_64-apple-darwin`。',
    'Publish addons as packages': '將附加元件發布為套件',
    'To publish a library so that npm installs only the addon a machine needs, split it as the `@crossbind/extension-<name>-standalone-napi` packages are:':
        '若要發布一個函式庫，並讓 npm 只安裝機器所需的附加元件，請像 `@crossbind/extension-<name>-standalone-napi` 套件那樣拆分它：',
    'One package per platform you publish for, named `<package>-<platform>-<arch>`, as `my-lib-linux-x64`. It sets `os`, `cpu` and, on Linux, `libc`, points `main` at its addon in `dist`, and builds it itself: `crossbind build -p linux -a x64 -o node-addon -b release`. Its `crossbind.config.js` binds what the package users install binds.':
        '為你發布的每個平台準備一個套件，命名為 `<package>-<platform>-<arch>`，例如 `my-lib-linux-x64`。它設定 `os`、`cpu`（在 Linux 上還有 `libc`），讓 `main` 指向 `dist` 中的附加元件，並自行建置該附加元件：`crossbind build -p linux -a x64 -o node-addon -b release`。它的 `crossbind.config.js` 綁定的內容與使用者安裝的那個套件相同。',
    'The package users install lists those in `optionalDependencies`. Its build, `crossbind build -p <platforms> -o node-addon -b release`, links no addon: it writes the loader, `dist/node/napi.mjs` with its types, and the data.':
        '使用者安裝的那個套件在 `optionalDependencies` 中列出這些平台套件。它的建置 `crossbind build -p <platforms> -o node-addon -b release` 不連結任何附加元件：它會寫出載入器、帶有型別的 `dist/node/napi.mjs` 以及資料。',
    "List as many platforms as you publish for. On a machine none of them covers, `initNative()` rejects, naming the platforms the package has addons for. `crossbind licenses -o node --package`, with `--platform <platform>` for one platform, writes each package's `LICENSE`, `sbom.cdx.json` and `license` field.":
        '你為多少個平台發布，就列出多少個平台。在這些平台都不涵蓋的機器上，`initNative()` 會被拒絕，並列出該套件提供了附加元件的平台。`crossbind licenses -o node --package`（針對單一平台時加上 `--platform <platform>`）會寫出每個套件的 `LICENSE`、`sbom.cdx.json` 和 `license` 欄位。',
    Limits: '限制',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**每個行程只有一個 Node 環境。**附加元件無法在 `worker_threads` worker 中再次載入；在那裡呼叫 `initNative()` 會以錯誤拒絕。',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them, while a glibc addon loaded by hand under musl crashes the process.':
        '**Linux 附加元件只能在建置時所針對的 C 函式庫上載入。**如果應用程式可能在 Alpine 上執行，請同時發布 `linux` 和 `linuxmusl`；載入器會在兩者之間選擇，而在 musl 下手動載入 glibc 附加元件會導致行程崩潰。',
    '**The browser build does not run in Node.** A `-o browser` loader is built for the web only; build with `-o node`.':
        '**瀏覽器建置無法在 Node 中執行。**`-o browser` 載入器只為 Web 建置；請用 `-o node` 建置。',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        '完整的應用程式：{wasm}、{native} 和 {standalone}。每個也都是範本：`{create} my-app Backend Node.js WebAssembly`，最後一個詞換成 `Node-API` 或 `Standalone` 即可。',
    Output: '輸出',
    Files: '檔案',
    Platform: '平台',
};
