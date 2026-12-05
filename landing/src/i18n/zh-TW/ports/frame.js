// The Libraries page (src/ports/pages.js) and the frame every library's page shares, its install tabs
// (src/ports/platforms.js) and target labels (src/ports/catalog.js), in Chinese (Taiwan), keyed by the English.
export default {
    '`wasm32`, single-threaded and multi-threaded': '`wasm32`，單執行緒和多執行緒',
    '`arm64-v8a` devices and the `x86_64` emulator': '`arm64-v8a` 裝置和 `x86_64` 模擬器',
    '`arm64` devices and simulators': '`arm64` 裝置和模擬器',
    macOS: 'macOS',
    '`arm64` and `x64`, macOS 11 or later': '`arm64` 和 `x64`，macOS 11 或以上版本',
    Linux: 'Linux',
    '`x64` and `arm64`, glibc 2.28 or later': '`x64` 和 `arm64`，glibc 2.28 或以上版本',
    'Linux (musl)': 'Linux (musl)',
    '`x64` and `arm64`, musl 1.2.5 or later': '`x64` 和 `arm64`，musl 1.2.5 或以上版本',
    Windows: 'Windows',
    '`x64` and `arm64`, Windows 10 or later': '`x64` 和 `arm64`，Windows 10 或以上版本',
    '`wasm32-wasip3`, single-threaded': '`wasm32-wasip3`，單執行緒',
    'Built for': '建置目標',
    'Runs in browsers; Node.js and edge runtimes use the same package. Built for {builds}.':
        '在瀏覽器中執行；Node.js 和邊緣執行環境也使用同一個套件。建置目標：{builds}。',
    'crossbind itself comes with your bundler plugin; [Bundler plugins]({href}) has Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js.':
        'crossbind 本身會隨你的打包工具外掛一起提供；[打包工具外掛]({href})介紹了 Vite、Webpack、Rspack、Rsbuild、Rollup、esbuild、Bun 和 Next.js 的用法。',
    'Prebuilt addon': '預編譯的附加元件',
    'The prebuilt package needs no build: npm installs the addon of the machine, and every binding is an export.':
        '預編譯套件不需要建置：npm 會安裝適合這台電腦的附加元件，每個綁定都是一個匯出。',
    'The `-wasm` package runs in Node.js too, as one file for every platform and with no native build. Start Node through crossbind, and it builds whenever the native imports change.':
        '`-wasm` 套件也可以在 Node.js 中執行：所有平台共用一個檔案，不需要原生建置。透過 crossbind 啟動 Node，它就會在原生匯入變更時重新建置。',
    '[Node.js]({href}#wasm) has the build a deployed app starts with.': '[Node.js]({href}#wasm) 說明了部署後的應用程式啟動時所用的建置。',
    'With C++ of your own': '搭配你自己的 C++',
    'Build the addon': '建置附加元件',
    'Your own headers and the library build into one addon. Install the platform packages you ship; the addon and its loader, `dist/<name>.native.cjs`, land in `dist`.':
        '你自己的標頭檔和這個函式庫會建置成一個附加元件。請安裝你要發布的平台套件；附加元件及其載入器 `dist/<name>.native.cjs` 會輸出到 `dist` 中。',
    "`-p host` builds this machine's platform. [Node.js]({href}#addon) has the whole flow.":
        '`-p host` 會建置這台電腦的平台。[Node.js]({href}#addon) 說明了完整流程。',
    'Cloudflare Workers, and the edge runtimes that follow their model, run the `-wasm` package single-threaded, with no Worker and no OPFS. A Worker has no bundler plugin, so it reaches {name} through a header of your own in `src/native`.':
        'Cloudflare Workers 以及遵循其模型的邊緣執行環境，會以單執行緒執行 `-wasm` 套件，不使用 Web Worker，也沒有 OPFS。Cloudflare Worker 沒有打包工具外掛，所以要透過 `src/native` 中你自己的標頭檔來使用 {name}。',
    "A free Worker gets 10 ms of CPU a request, and every plan caps a Worker's size: check the library's `.wasm` against yours. [Edge]({href}#cloudflare-workers) has the rest.":
        '免費的 Worker 每個請求只有 10 ms 的 CPU 時間，而且每種方案都會限制 Worker 的大小：請拿這個函式庫的 `.wasm` 對照你的方案。其餘內容請參閱[邊緣]({href}#cloudflare-workers)。',
    'WASI 0.3': 'WASI 0.3',
    'Spin, wasmCloud and `wasmtime serve` run an HTTP component, one that exports `wasi:http/handler`: a handler of your own in `src/native`, with {name} from the `-wasi` package linked in.':
        'Spin、wasmCloud 和 `wasmtime serve` 可以執行 HTTP 元件，也就是匯出 `wasi:http/handler` 的元件：它是 `src/native` 中你自己的處理器，並連結了 `-wasi` 套件中的 {name}。',
    'The handler gets each request with its whole body. [Edge]({href}#http) has what it does and does not do yet.':
        '處理器收到的每個請求都帶有完整的本文。[邊緣]({href}#http)說明了它目前能做什麼、還不能做什麼。',
    "Electron's main process loads the same Node-API addon as Node.js, with no rebuild for each Electron version. Load it there and hand the window its results over IPC; the window has no Node.js.":
        'Electron 的主行程會載入和 Node.js 相同的 Node-API 附加元件，不需要為每個 Electron 版本重新建置。請在主行程中載入它，再透過 IPC 把結果交給視窗；視窗中沒有 Node.js。',
    "A packaged app keeps the addon and its data outside the asar archive, where native code can read them: `asarUnpack: ['node_modules/@crossbind/**']` in electron-builder. [Electron]({href}) has the whole setup.":
        "封裝後的應用程式要把附加元件及其資料放在 asar 封存檔之外，原生程式碼才能讀取它們：在 electron-builder 中設定 `asarUnpack: ['node_modules/@crossbind/**']`。[Electron]({href}) 說明了完整的設定。",
    'Built for {platform} {builds}.': '為 {platform} 建置：{builds}。',
    'Built for {platform} {builds}, and {other} {otherBuilds}.': '為 {platform} 建置：{builds}；為 {other} 建置：{otherBuilds}。',
    'The whole flow, Expo included, is on the [React Native]({href}) page.':
        '完整流程（包括 Expo）請參閱 [React Native]({href}) 頁面。',
    "Run {name}'s own command-line tools as they are, or build a program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.":
        '可以直接執行 {name} 自己的命令列工具，也可以建置你自己的程式：在 `src/native` 中撰寫 `main(int, char**)`，把 {name} 列為依賴套件，建置成原生執行檔或 WASI 指令。',
    'A program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.':
        '你自己的程式：在 `src/native` 中撰寫 `main(int, char**)`，把 {name} 列為依賴套件，建置成原生執行檔或 WASI 指令。',
    'Prebuilt tools': '預編譯工具',
    'One upstream command ships as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        '有一個上游指令以針對 `wasm32-wasip3` 建置的 npm 執行檔發布。它們需要 `PATH` 中有 `wasmtime`，不需要編譯器——請參閱[執行檔]({href}#tools)。',
    '{count} upstream commands ship as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        '{count} 個上游指令以針對 `wasm32-wasip3` 建置的 npm 執行檔發布。它們需要 `PATH` 中有 `wasmtime`，不需要編譯器——請參閱[執行檔]({href}#tools)。',
    'All {count} commands': '全部 {count} 個指令',
    "`-p host` builds this machine's platform, `-p linux,linuxmusl,darwin,win32` all four; the musl executable is fully static.":
        '`-p host` 會建置這台電腦的平台，`-p linux,linuxmusl,darwin,win32` 則會建置全部四個平台；musl 執行檔是完全靜態的。',
    '[The command-line tool under Examples](#{id}) is a whole program built this way.':
        '[範例中的命令列工具](#{id})就是用這種方式建置的完整程式。',
    'With your own build system': '搭配你自己的建置系統',
    'Each platform package ships headers, static archives and pkg-config files under `dist/prebuilt/<platform>-<arch>-mt-release`: put its `lib/pkgconfig` on `PKG_CONFIG_PATH`, or the tree on `CMAKE_PREFIX_PATH` where upstream installs CMake configs. A C++ library, and anything that links one, needs clang with `-stdlib=libc++`. [Executables]({href}#archives) has the rules.':
        '每個平台套件都會在 `dist/prebuilt/<platform>-<arch>-mt-release` 下附帶標頭檔、靜態封存檔和 pkg-config 檔案：把它的 `lib/pkgconfig` 加入 `PKG_CONFIG_PATH`；如果上游會安裝 CMake 設定檔，也可以把整個目錄加入 `CMAKE_PREFIX_PATH`。C++ 函式庫以及連結 C++ 函式庫的任何東西，都需要搭配 `-stdlib=libc++` 的 clang。規則請參閱[執行檔]({href}#archives)。',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file. The last is a whole C++ program, built for WASI.":
        '每個範例都由一個小小的 C++ 標頭檔和呼叫它的 JavaScript 組成，並附上建置本網站時它印出的內容。**僅 JavaScript** 分頁直接使用 {name} 自己的標頭檔做同樣的事，不需要 C++ 檔案。最後一個是為 WASI 建置的完整 C++ 程式。',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file.":
        '每個範例都由一個小小的 C++ 標頭檔和呼叫它的 JavaScript 組成，並附上建置本網站時它印出的內容。**僅 JavaScript** 分頁直接使用 {name} 自己的標頭檔做同樣的事，不需要 C++ 檔案。',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The last is a whole C++ program, built for WASI.':
        '每個範例都由一個小小的 C++ 標頭檔和呼叫它的 JavaScript 組成，並附上建置本網站時它印出的內容。最後一個是為 WASI 建置的完整 C++ 程式。',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built.':
        '每個範例都由一個小小的 C++ 標頭檔和呼叫它的 JavaScript 組成，並附上建置本網站時它印出的內容。',
    'Setup for the JavaScript only examples': '僅 JavaScript 範例的設定',
    'Imported straight from JavaScript, the headers need this configuration today; its comments say why.':
        '直接從 JavaScript 匯入時，這些標頭檔目前需要以下設定；其中的註解說明了原因。',
    '{summary}. Prebuilt for {targets}.': '{summary}。預編譯目標：{targets}。',
    'no published target yet': '尚無已發布的目標',
    '{summary}.': '{summary}。',
    'Port recipe': 'Port 配方',
    'Upstream source': '上游原始碼',
    'Web and Node.js': 'Web 和 Node.js',
    'WASI library': 'WASI 函式庫',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {targets} and {last}.':
        '預編譯的 C 和 C++ 函式庫，每個都從固定版本的上游原始碼編譯，並為 {targets} 和 {last} 發布。',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {last}.':
        '預編譯的 C 和 C++ 函式庫，每個都從固定版本的上游原始碼編譯，並為 {last} 發布。',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source.':
        '預編譯的 C 和 C++ 函式庫，每個都從固定版本的上游原始碼編譯。',
    '{libraries} C and C++ libraries prebuilt for the web, Node.js, iOS, Android and WASI, plus the command-line tools of {tools} of them as npm executables.':
        '{libraries} 個為 Web、Node.js、iOS、Android 和 WASI 預編譯的 C 和 C++ 函式庫，其中 {tools} 個還以 npm 執行檔的形式提供命令列工具。',
    '{count} of them also ship their command-line tools as npm executables that run on wasmtime; see [Executables]({href}#tools).':
        '其中 {count} 個還以可在 wasmtime 上執行的 npm 執行檔形式提供命令列工具；請參閱[執行檔]({href}#tools)。',
};
