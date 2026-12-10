// The guide's "Performance and size" page (src/guide/pages/performance.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Performance and size': '效能與大小',
    'What ships in a crossbind binary, the build defaults, the flags safe to change, and how to measure speed.':
        'crossbind 二進位檔中包含什麼、建置的預設值、可以安全修改的選項，以及如何測量速度。',
    'Every build links only what your imports reach and compiles with production flags. Most apps need none of the settings below, and native code is faster only where a measurement says so.':
        '每次建置都只會連結你的匯入用得到的內容，並以正式環境的選項編譯。大多數應用程式都不需要下面的任何設定，而且只有在測量結果這麼顯示時，原生程式碼才比較快。',
    'What ends up in the binary': '哪些內容會進入二進位檔',
    'Libraries link statically, so only the parts your bindings reach ship. Release builds compile with `-O3`; dev servers serve debug builds, so measure size and speed on a production build.':
        '函式庫是靜態連結的，所以只有綁定用得到的部分會發布出去。發行建置以 `-O3` 編譯；開發伺服器提供的是除錯建置，所以請在正式環境的建置上測量大小和速度。',
    "The bindings decide what is reachable. From a dependency's header only what you import binds ([C++](/guide/cpp/#imports)), and library code that nothing you import reaches stays out:":
        '綁定決定了哪些內容用得到。依賴套件的標頭檔中，只有你匯入的內容會被綁定（[C++](/guide/cpp/#imports)），你匯入的內容都用不到的函式庫程式碼則不會被納入：',
    "`import * as`, `import()`, `require` and a bare `import 'x.h'` bind the whole header. On this site's library demos (2.0.0-beta.63), binding only the imported functions shrank the wasm by 47% for GEOS, 40% for OpenSSL, 11% for zlib and 4% for GDAL.":
        "`import * as`、`import()`、`require` 和單獨的 `import 'x.h'` 會綁定整個標頭檔。在本網站的函式庫示範中（2.0.0-beta.63），只綁定匯入的函式讓 wasm 縮小了：GEOS 47%、OpenSSL 40%、zlib 11%、GDAL 4%。",
    'Android ships libraries whole': 'Android 會完整附上函式庫',
    'crossbind builds Android libraries as shared libraries (`.so`), which keep everything they export: on Android, importing fewer functions trims the bindings, not the libraries.':
        'crossbind 會把 Android 函式庫建置成共用函式庫（`.so`），共用函式庫會保留它匯出的所有內容：在 Android 上，少匯入一些函式只能精簡綁定，無法精簡函式庫本身。',
    'Two more things add to what ships: the [data files](/guide/data-files/) you declare, and `export.wholeArchive: true`, which links every archive whole (for libraries whose members register themselves from static initializers).':
        '還有兩樣東西會增加發布的內容：你宣告的[資料檔案](/guide/data-files/)，以及 `export.wholeArchive: true`，它會完整連結每個封存檔（用於成員透過靜態初始設定式自行註冊的函式庫）。',
    'An [app](/guide/apps/) ships no browser engine. The sample app is 6.7 MB on an arm64 Mac, 1.8 MB zipped, 6 MB of it Hermes, the JavaScript engine the bindings run in; it shows its first native result 0.34 s after launch on an M-series Mac. Its Windows executable is 4.6 MB on x64, its iOS app 4.7 MB, and its Android release APK 14.8 MB with both ABIs, of which Google Play delivers one. Leaving out every default extension a plain app has saved 0.22 MB of 12.82 MB on macOS and 0.23 MB of 5.20 MB on Linux.':
        '[應用程式](/guide/apps/)不附帶瀏覽器引擎。範例應用程式在 arm64 Mac 上為 6.7 MB，壓縮後為 1.8 MB，其中 6 MB 是 Hermes，也就是執行綁定的 JavaScript 引擎；在 M 系列 Mac 上，它在啟動 0.34 秒後顯示第一個原生計算結果。它的 Windows 執行檔在 x64 上為 4.6 MB，iOS 應用程式為 4.7 MB，包含兩種 ABI 的 Android 發行版 APK 為 14.8 MB，而 Google Play 只會提供其中一種。拿掉一般應用程式的所有預設擴充功能後，在 macOS 上省下 12.82 MB 中的 0.22 MB，在 Linux 上省下 5.20 MB 中的 0.23 MB。',
    'Speed: measure, do not assume': '速度：要測量，不要假設',
    'Native code is not automatically faster than JavaScript. Every call converts its arguments and results, and for a small function that can cost more than the work. What a call costs depends on what crosses. Measured in Node.js on an M-series Mac:':
        '原生程式碼並不會自動比 JavaScript 快。每次呼叫都要轉換引數和結果，對小型函式來說，這部分的成本可能比函式本身的工作還高。一次呼叫的成本取決於跨越邊界的是什麼。以下是在 M 系列 Mac 上的 Node.js 中實測的數據：',
    Call: '呼叫',
    wasm: 'wasm',
    'Node-API addon': 'Node-API 附加元件',
    'returns a short `std::string`': '回傳短的 `std::string`',
    'about 160 ns': '約 160 ns',
    'about 70 ns': '約 70 ns',
    'takes a short `std::string`': '接受短的 `std::string`',
    'about 155 ns': '約 155 ns',
    'about 85 ns': '約 85 ns',
    'takes a `const char*`': '接受 `const char*`',
    'about 0.33 µs': '約 0.33 µs',
    'about 1.2 µs': '約 1.2 µs',
    'calls back into JavaScript': '回呼 JavaScript',
    'about 0.5 µs': '約 0.5 µs',
    'about 2.1 µs': '約 2.1 µs',
    'Compute-bound runs went either way. Before moving work to native code:': '運算密集的測試結果則互有勝負。在把工作移到原生程式碼之前：',
    '**Benchmark the real workload** against the JavaScript you would otherwise ship, with representative inputs, on a production build.':
        '**用真實的工作負載做基準測試**：在正式環境的建置上，用具代表性的輸入，和你原本會發布的 JavaScript 比較。',
    '**Keep loops on the native side.** One call that runs a whole pipeline crosses the boundary once; a call per element crosses it every time.':
        '**把迴圈留在原生端。**一次執行整個處理流程的呼叫只會跨越邊界一次；逐一處理每個元素的呼叫則每次都要跨越。',
    "**Count the worker hop.** In a browser `useWorker` is on by default, so every call is also a message to the module's worker and back ([Runtime API](/reference/js/init-native/#worker)).":
        '**把 worker 的往返也算進去。**在瀏覽器中，`useWorker` 預設開啟，所以每次呼叫也包括一則傳給模組 worker 再傳回來的訊息（[Runtime API](/reference/js/init-native/#worker)）。',
    "**Profile with the browser's tools:** the Performance tab for time spent in JavaScript and wasm, the Memory tab for the heap, and Lighthouse for the download, which counts toward the page's load metrics.":
        '**用瀏覽器的工具分析效能：**用「效能」（Performance）面板查看 JavaScript 和 wasm 所花的時間，用「記憶體」（Memory）面板查看堆積，用 Lighthouse 查看下載，因為下載會計入頁面的載入指標。',
    "To see where the time goes, the browser's Performance tab splits a run between JavaScript and wasm, and its Memory tab shows how the heap allocates. Lighthouse counts the wasm's download in the page's first paints.":
        '要查看時間花在哪裡，瀏覽器的「Performance」面板會把一次執行分成 JavaScript 和 wasm 兩部分，「Memory」面板則顯示堆積的配置情形。Lighthouse 會把 wasm 的下載計入頁面的首次繪製。',
    'The defaults': '預設值',
    'Every wasm build gets these. If the app works, leave them.': '每個 wasm 建置都會使用這些設定。如果應用程式運作正常，就不要動它們。',
    'An `-O` flag of your own comes later and replaces it.': '你自己的 `-O` 選項會放在後面，並取代它。',
    '`-O3` in release builds, none in debug': '發行建置使用 `-O3`，除錯建置不使用',
    'On in every wasm build.': '在每個 wasm 建置中都開啟。',
    'A C++ throw reaches JavaScript as an `Error`.': 'C++ 拋出的例外會以 `Error` 的形式送達 JavaScript。',
    "Starts at Emscripten's initial size and grows on demand.": '從 Emscripten 的初始大小開始，視需要成長。',
    'A fixed size with no guard page.': '大小固定，沒有保護頁。',
    '64 KB, or 1 MB when the link includes Rust': '64 KB；連結中包含 Rust 時為 1 MB',
    'At most two pthread workers; asking for more aborts.': '最多兩個 pthread worker；要求更多會導致中止。',
    '`-pthread`, a pool of `Math.min(navigator.hardwareConcurrency || 1, 2)` workers, `PTHREAD_POOL_SIZE_STRICT=2`':
        '`-pthread`、由 `Math.min(navigator.hardwareConcurrency || 1, 2)` 個 worker 組成的集區、`PTHREAD_POOL_SIZE_STRICT=2`',
    'Raise it on `Cannot enlarge function table`.': '出現 `Cannot enlarge function table` 時調高它。',
    '`m.FS`, OPFS and data files rely on them.': '`m.FS`、OPFS 和資料檔案都依賴它們。',
    '`FORCE_FILESYSTEM=1` in every build, `WASMFS` in browser and Node.js builds':
        '每個建置都使用 `FORCE_FILESYSTEM=1`，瀏覽器和 Node.js 建置使用 `WASMFS`',
    'The module runs under a strict Content Security Policy.': '模組可以在嚴格的內容安全政策（CSP）下執行。',
    'Strings crossing the boundary need it in Firefox and WebKit.': '在 Firefox 和 WebKit 中，跨越邊界的字串需要它。',
    'Safe overrides': '可以安全覆寫的設定',
    'Emscripten flags go in `binary.emccFlags` of a `targetSpecs` entry. Filter the entry by `platform`, `arch`, `runtime`, `buildType` or `runtimeEnv` so a flag reaches only the builds that need it.':
        'Emscripten 選項寫在 `targetSpecs` 項目的 `binary.emccFlags` 中。請依 `platform`、`arch`、`runtime`、`buildType` 或 `runtimeEnv` 篩選項目，讓選項只作用到需要它的建置。',
    'Flags worth changing, and when:': '值得修改的選項，以及修改的時機：',
    'Startup allocates a lot, such as a model or a large dataset, and you see pauses while the heap grows.':
        '啟動時要配置大量記憶體（例如模型或大型資料集），而且你在堆積成長時看到停頓。',
    'The C++ uses large local arrays or deep recursion. An overflow is silent in a release build: later, unrelated calls fail with `unreachable` or `memory access out of bounds`. Add `-sSTACK_OVERFLOW_CHECK=2` to find the function.':
        'C++ 使用了大型區域陣列或深層遞迴。在發行建置中，溢位不會有任何提示：之後，一些不相關的呼叫會以 `unreachable` 或 `memory access out of bounds` 失敗。加上 `-sSTACK_OVERFLOW_CHECK=2` 可以找出是哪個函式。',
    'An `mt` build measurably scales past two threads. Strict mode 1 warns and grows the pool instead of aborting.':
        '經實測，`mt` 建置在超過兩個執行緒時仍能擴展。嚴格模式 1 會發出警告並擴大集區，而不是中止。',
    'A run fails with `Cannot enlarge function table`.': '執行時以 `Cannot enlarge function table` 失敗。',
    "A wasm32 heap cannot pass 4 GB. For more, build `wasm64`: `crossbind build -a wasm64` (a plain build skips it), or `target: { arch: 'wasm64' }` with a bundler plugin. Every flag crossbind sets is in [Override points](/reference/config/overrides/#defaults-reference).":
        "wasm32 的堆積不能超過 4 GB。如需更多，請建置 `wasm64`：使用 `crossbind build -a wasm64`（一般建置會略過它），或在打包工具外掛中使用 `target: { arch: 'wasm64' }`。crossbind 設定的所有選項都列在[覆寫點](/reference/config/overrides/#defaults-reference)中。",
    'What to leave alone': '不要更動的部分',
    '`-Os` or `-Oz` for a smaller file: an `-O` flag in `emccFlags` comes after the default `-O3` and replaces it, trading speed for size. Measure both on your own binary before keeping it: on the GDAL demo `-Oz` took 1.5% off the wasm and 0.1% off what brotli sends, since the libraries come compiled and the flag reaches only the link.':
        '為了縮小檔案而使用 `-Os` 或 `-Oz`：`emccFlags` 中的 `-O` 選項會放在預設的 `-O3` 之後並取代它，以速度換取大小。在決定保留之前，請在你自己的二進位檔上測量兩者：在 GDAL 示範中，`-Oz` 讓 wasm 縮小了 1.5%，讓 brotli 傳送的資料縮小了 0.1%，因為這些函式庫是預先編譯好的，這個選項只作用於連結階段。',
    'Turning off `ALLOW_MEMORY_GROWTH` for predictable allocation: the first allocation past the initial heap then fails with out of memory instead of growing.':
        '為了讓記憶體配置可預測而關閉 `ALLOW_MEMORY_GROWTH`：這樣一來，第一次超出初始堆積的配置就會因記憶體不足而失敗，而不是讓堆積成長。',
    'A pool of 32 pthreads for parallelism: each pthread is a Web Worker with its own startup, runtime and stack (only the heap is shared), so raise the pool only as far as a measurement shows the work scales.':
        '為了平行運算而使用 32 個 pthread 的集區：每個 pthread 都是一個 Web Worker，有自己的啟動成本、執行階段和堆疊（只有堆積是共用的），所以請只在測量顯示工作能擴展的範圍內調高集區大小。',
    'Flags that fight the defaults: the loader, `m.FS`, OPFS and data files depend on `MODULARIZE`, `WASMFS` and `FORCE_FILESYSTEM`; strict-CSP pages on `DYNAMIC_EXECUTION=0`; and C++ errors in JavaScript on `-fwasm-exceptions` (the standard library throws even when your own code does not).':
        '和預設值衝突的選項：載入器、`m.FS`、OPFS 和資料檔案依賴 `MODULARIZE`、`WASMFS` 和 `FORCE_FILESYSTEM`；嚴格 CSP 的頁面依賴 `DYNAMIC_EXECUTION=0`；JavaScript 中的 C++ 錯誤則依賴 `-fwasm-exceptions`（即使你自己的程式碼不會拋出例外，標準函式庫也會）。',
    Apps: '應用程式',
};
