// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Targets and build state': '目標和建置狀態',
    'A platform defines the machines available to a build.': '平台定義建置可用的機器。',
    'A platform defines the machines available to a build. An output specifies which of those machines it can use. Crossbind selects their compatible combinations before invoking a tool.':
        '平台定義建置可用的機器。輸出指定它可以使用其中哪些機器。crossbind 在呼叫工具之前選出它們彼此相容的組合。',
    'One target': '單一目標',
    'The public platform name, such as `macos`.': '公開的平台名稱，例如 `macos`。',
    'The architecture or device choice for the platform.': '該平台的架構或裝置選擇。',
    '`st` or `mt`.': '`st` 或 `mt`。',
    '`release` by default, or `debug`.': '預設為 `release`，或 `debug`。',
    'The selected output. A compiler can share an archive across outputs, so `compileFlags` is evaluated without an output.':
        '所選的輸出。編譯器可以在不同輸出之間共用封存檔，因此 `compileFlags` 在沒有輸出的情況下求值。',
    'Machine information provided by the platform.': '平台提供的機器資訊。',
    'Choosing targets': '選擇目標',
    'A project can choose several outputs and platforms. Use `crossbind build -p host` to select the current machine’s platform. Request a single architecture with `-a`.':
        '專案可以選擇多個輸出和平台。使用 `crossbind build -p host` 選擇目前機器的平台。用 `-a` 要求單一架構。',
    'Browser, edge and Node outputs use `wasm`. The default is wasm32 and single-threaded. A multithreaded browser build needs cross-origin isolation.':
        '瀏覽器、edge 和 Node 輸出使用 `wasm`。預設是 wasm32 和單執行緒。多執行緒的瀏覽器建置需要跨來源隔離。',
    Memory64: 'Memory64',
    'Choose `-a wasm64` explicitly when supported by the output and runtime.': '在輸出和執行階段都支援時，明確選擇 `-a wasm64`。',
    WASI: 'WASI',
    'Choose `wasi-cli` for a command or `wasi-http` for an HTTP component on `wasi`.':
        '在 `wasi` 上，指令選擇 `wasi-cli`，HTTP 元件選擇 `wasi-http`。',
    Android: 'Android',
    'The machines are `arm64`, `x64` and the 32-bit `arm`, which a TV may run alone. A library’s own package builds all three. An app builds `arm` in its package for TVs, and no other output does unless you name it. React Native requests its native module from Gradle.':
        '可用的機器有 `arm64`、`x64` 和 32 位元的 `arm`，有些電視只能執行最後一種。函式庫自己的套件會建置全部三種。應用程式在其電視安裝套件中建置 `arm`，其他輸出則不會建置它，除非你明確指定。React Native 透過 Gradle 要求它的原生模組。',
    'Extension context': '擴充功能上下文',
    'Read the arguments of your extension callback. The [descriptor](/reference/extension-api/descriptor/) determines which callbacks crossbind calls.':
        '讀取擴充功能回呼函式的參數。[描述元](/reference/extension-api/descriptor/)決定 crossbind 呼叫哪些回呼函式。',
    '[Project settings](/reference/config/crossbind-config/) apply to the selected target. Extensions receive their own options.':
        '[專案設定](/reference/config/crossbind-config/)套用於所選的目標。擴充功能接收它們自己的選項。',
    Reuse: '重複使用',
    'The project’s `.crossbind` folder holds intermediate files. New lists of bound headers can create separate bridge directories. An unchanged header list reuses the same directory.':
        '專案的 `.crossbind` 資料夾存放中間檔案。新的綁定標頭檔清單可能會建立單獨的橋接目錄。標頭檔清單不變時會重複使用同一個目錄。',
    'Machine settings': '本機設定',
    '[Machine settings](/reference/cli/config/) belong to the extensions that declare them.':
        '[本機設定](/reference/cli/config/)屬於宣告它們的擴充功能。',
    'Target-specific settings': '特定於目標的設定',
    'Use [functions of the target](/reference/config/crossbind-config/#target-specs) for flags, environment and data.':
        '選項、環境變數和資料使用[以目標為參數的函式](/reference/config/crossbind-config/#target-specs)。',
    'Build tools': '建置工具',
    'Use [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) for recipe helpers.':
        '配方的輔助工具使用 [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies)。',
    iOS: 'iOS',
    'Use `device` or `simulator` to distinguish the SDKs.': '用 `device` 或 `simulator` 區分 SDK。',
};
