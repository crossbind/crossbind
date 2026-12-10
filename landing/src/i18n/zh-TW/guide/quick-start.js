// The guide's "Quick start" page (src/guide/pages/quick-start.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Quick start': '快速入門',
    'Prerequisites, a new project or an existing one, and your first call into C++.': '必要條件、新專案或既有專案，以及你對 C++ 的第一次呼叫。',
    "Scaffold a new project, or add crossbind to an app you already have. Either way you end up with `crossbind()` in your bundler's config, a `crossbind.config.js` and a header you import from JavaScript.":
        '建立新專案，或把 crossbind 加入你現有的應用程式。不論哪種方式，最後你都會有：打包工具設定中的 `crossbind()`、一個 `crossbind.config.js`，以及一個從 JavaScript 匯入的標頭檔。',
    'Rather try it first?': '想先試試看？',
    'The [tutorial](/tutorial/) runs in your browser with nothing to install: short steps from a first function to Rust and packages.':
        '[教學](/tutorial/)在你的瀏覽器中執行，不需要安裝任何東西：從第一個函式到 Rust 和套件，一步步簡短地帶你走完。',
    Prerequisites: '必要條件',
    'The toolchains come as Docker images, so you need little on your machine:':
        '工具鏈以 Docker 映像檔的形式提供，所以你的電腦上只需要安裝很少的東西：',
    '**Docker**, for the WebAssembly, WASI and Android toolchains. The first build pulls the images. Without Docker, [Remote builds](/guide/remote-builds/) run them on another machine.':
        '**Docker**，用於 WebAssembly、WASI 和 Android 工具鏈。第一次建置會拉取映像檔。沒有 Docker 時，可以用[遠端建置](/guide/remote-builds/)在另一台機器上執行它們。',
    '**Node.js 24.20+**.': '**Node.js 24.20+**。',
    '**CMake 3.28+**, for mobile only.': '**CMake 3.28+**，僅用於行動裝置。',
    '**Xcode** and **CocoaPods**, for iOS only, on a Mac. Xcode must find Node.js; see [React Native](/guide/react-native/#ios).':
        '**Xcode** 和 **CocoaPods**，僅用於 iOS，需安裝在 Mac 上。Xcode 必須能找到 Node.js；請參閱 [React Native](/guide/react-native/#ios)。',
    '**A Rust toolchain** (`cargo` and the platform targets), only for Rust on iOS or macOS, or with `RUNNER=LOCAL`. Other builds run cargo in the image. See [Rust](/guide/rust/).':
        '**Rust 工具鏈**（`cargo` 和對應平台的 target），只有為 iOS 或 macOS 建置 Rust，或使用 `RUNNER=LOCAL` 時才需要。其他建置會在映像檔中執行 cargo。請參閱 [Rust](/guide/rust/)。',
    '**wasmtime**, only to run WASI output and the prebuilt `-standalone-wasi` tools.':
        '**wasmtime**，僅用於執行 WASI 產物和預編譯的 `-standalone-wasi` 工具。',
    'Set it up with a coding agent': '用 AI 程式代理設定',
    'Using a coding agent such as Claude Code, Codex, Cursor or Copilot? Paste this line into it. The agent installs the crossbind skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        '正在使用 Claude Code、Codex、Cursor 或 Copilot 等 AI 程式代理嗎？把這一行貼給它。AI 代理會依照[這些說明](/agent/prompt.md)安裝 crossbind skill，把 crossbind 加入專案，並從 JavaScript 驗證一次呼叫。',
    'Prefer to do it yourself? Keep going.': '想自己動手？請繼續往下看。',
    'A new project': '新專案',
    'The scaffolder sets up the bundler with `crossbind()` and a starter `crossbind.config.js`. Answer the prompts; if unsure, pick Web, React and Vite. For a desktop or mobile app, pick Desktop and App, then follow [Apps](/guide/apps/).':
        '專案產生器會設定好帶有 `crossbind()` 的打包工具，以及一個起始用的 `crossbind.config.js`。依提示回答；如果不確定，就選 Web、React 和 Vite。要做桌面或行動應用程式，請選 Desktop 和 App，然後依照[應用程式](/guide/apps/)操作。',
    'Arguments answer the prompts in order, for CI and scripts:': '在 CI 和腳本中，可以用引數依序回答這些提示：',
    'Then install, start the dev server, and skip to [your first call](#first-call).':
        '接著安裝依賴、啟動開發伺服器，然後跳到[第一次呼叫](#first-call)。',
    'An existing project': '既有專案',
    "Install crossbind and add `crossbind()` to your bundler's plugins. Vite is shown here; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js are on [Bundler plugins](/reference/extension-options/tools/), Metro on [React Native](/guide/react-native/#metro).":
        '安裝 crossbind，並把 `crossbind()` 加入打包工具的外掛中。這裡以 Vite 為例；Webpack、Rspack、Rsbuild、Rollup、esbuild、Bun 和 Next.js 請見[打包工具外掛](/reference/extension-options/tools/)，Metro 請見 [React Native](/guide/react-native/#metro)。',
    'Versions on this page': '本頁中的版本',
    'Install commands here follow the npm `{tag}` tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        '這裡的安裝指令跟隨 npm 的 `{tag}` 標籤。建置本頁時，它對應的是 `{brand}@{release}`（[更新紀錄]({changelog})）和 `create-crossbind@{creator}`。日後要安裝相同的版本，請固定版本號：',
    '`crossbind()` reads `crossbind.config.js` from your project root. The minimal one sets `paths.config`, which every other path resolves from:':
        '`crossbind()` 會從專案根目錄讀取 `crossbind.config.js`。最精簡的設定只需設定 `paths.config`，其他所有路徑都以它為基準解析：',
    'Everything else it takes: [Configuration](/reference/config/crossbind-config/).':
        '其餘所有選項：[設定](/reference/config/crossbind-config/)。',
    'Your first call': '第一次呼叫',
    'C++ lives in `src/native`. Declare the class in a header: the binder reads only headers.':
        'C++ 程式碼放在 `src/native` 中。在標頭檔中宣告類別：綁定器只讀取標頭檔。',
    'Import the header from your app and call it. The header module exports `initNative()`; one call starts every native module you imported. In a browser the module runs in a Web Worker by default, so each call returns a promise.':
        '在應用程式中匯入標頭檔並呼叫它。標頭檔模組會匯出 `initNative()`；呼叫一次就能啟動你匯入的所有原生模組。在瀏覽器中，模組預設在 Web Worker 中執行，因此每次呼叫都會回傳一個 Promise。',
    'First build': '第一次建置',
    'The first `npm run dev` compiles in Docker and takes a while. Later builds reuse the cache, and editing the header reloads the page.':
        '第一次執行 `npm run dev` 會在 Docker 中編譯，需要一些時間。之後的建置會重複使用快取，編輯標頭檔會重新載入頁面。',
    'Build for production': '建置正式版本',
    "Your bundler's build compiles a release build through `crossbind()`.": '打包工具的建置會透過 `crossbind()` 編譯出發行版本。',
    'Building for another platform? Each one has its own page: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Apps](/guide/apps/), [React Native](/guide/react-native/) and [Executables](/guide/executables/).':
        '要為其他平台建置？每個平台都有自己的頁面：[Node.js](/guide/node/)、[邊緣](/guide/edge/)、[Electron](/guide/electron/)、[應用程式](/guide/apps/)、[React Native](/guide/react-native/) 和[執行檔](/guide/executables/)。',
    'Where to next': '接下來',
    '[C++](/guide/cpp/): what binds, and the C++ and JavaScript types.':
        '[C++](/guide/cpp/)：哪些內容可以綁定，以及 C++ 與 JavaScript 的型別對應。',
    '[Prebuilt libraries](/guide/prebuilt-libraries/): use a prebuilt library instead of compiling one.':
        '[預編譯函式庫](/guide/prebuilt-libraries/)：使用預編譯函式庫，而不必自己編譯。',
    '[Files](/guide/files/): where files live in the browser, in Node.js and on the edge.':
        '[檔案](/guide/files/)：在瀏覽器、Node.js 和邊緣環境中，檔案存放在哪裡。',
    '[Troubleshooting](/guide/troubleshooting/): when the first build fails.':
        '[疑難排解](/guide/troubleshooting/)：第一次建置失敗時。',
    'Install commands here follow the default npm tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        '這裡的安裝指令跟隨 npm 的預設標籤。建置本頁時，它對應的是 `{brand}@{release}`（[更新紀錄]({changelog})）和 `create-crossbind@{creator}`。日後要安裝相同的版本，請固定版本號：',
};
