// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in Chinese (Taiwan), keyed by its English.
export default {
    'crossbind build': 'crossbind build',
    build: 'build',
    "Compiles the project's native code for each platform, architecture and runtime.": '為每個平台、架構和執行階段編譯專案的原生程式碼。',
    "`crossbind build` compiles the project's native code. Bundler plugins and React Native run it for you.":
        '`crossbind build` 會編譯專案的原生程式碼。打包工具外掛和 React Native 會替你執行它。',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`、`wasi`、`android`、`ios`、`darwin`、`linux`、`linuxmusl`、`win32`，或代表這台機器桌面平台的 `host`。',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`、`wasi`、`android` 和 `ios`；桌面平台只有在指定時才會建置',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`、`wasm64`、`arm64-v8a`、`x86_64`、`iphoneos`、`iphonesimulator`、`arm64` 或 `x64`。',
    'every arch but `wasm64`': '`wasm64` 以外的所有架構',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st`（單執行緒）或 `mt`（多執行緒）。',
    both: '兩者都建置',
    '`release` or `debug`.': '`release` 或 `debug`。',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        '要產生的二進位檔：`browser`、`edge`、`node`、`native`、`wasi`、`http` 或 `app`。請見下文。',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`crossbind.config.js` 中的 `target.runtimeEnv`；沒有設定時，只產生封存檔',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        '從原始碼建置所有依賴套件（`all`）或指定的依賴套件（以逗號分隔），放進 `.crossbind/deps/`。`CROSSBIND_REBUILD_DEPS` 的作用相同。',
    'the prebuilt dependencies': '預編譯的依賴套件',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        '也會把應用程式的 JavaScript 匯入的內容綁定到 `browser` 模組中，並寫出 `browser/imports.json`，供自行解析匯入的頁面使用，playground 就是這樣做的。使用打包工具時，由外掛完成這項工作。',
    'a `browser` module binds only the headers in `paths.native`': '`browser` 模組只綁定 `paths.native` 中的標頭檔',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        '清單類型的選項可以用逗號分隔，也可以重複使用：`-p darwin,linux` 或 `-p darwin -p linux`。並非每種組合都存在：`android`、`ios` 和桌面平台只建置 `mt`，`wasi` 和 `edge` 是單執行緒的，`ios` 和 `darwin` 只能在 Mac 上建置（在其他機器上會被略過）。',
    'What `-e` makes on each platform:': '`-e` 在每個平台上會產生什麼：',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        '在 `wasm` 上：`browser`、`edge` 和 `node` 各自產生一個模組及其載入器。',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        '在桌面平台上：`node` 產生 Node-API 附加元件，`native` 產生執行檔。',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        '在 `wasi` 上：`wasi` 產生指令，`http` 產生 wasi:http 元件。',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        '在任何應用程式平台上：`app` 會產生不含頁面的應用程式，頁面由 `app build` 加入。在 `darwin`、`linux` 和 `win32` 上，這就是應用程式本身；在 `ios` 和 `android` 上，則是一個 Xcode 或 Gradle 專案。',
    'Android and iOS take no other value: React Native links their archives.':
        'Android 和 iOS 不接受其他值：React Native 會連結它們的封存檔。',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        '詳情請見[瀏覽器](/guide/browser/)、[Node.js](/guide/node/) 和[執行檔](/guide/executables/)。',
    '**What it touches:**': '**影響範圍：**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        '每個步驟都會在固定版本工具鏈映像檔的容器中執行，或在[遠端建置](/guide/remote-builds/)指定的位置執行。`ios` 和 `darwin` 會在 Mac 上用 Xcode 編譯。',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        '它會寫入 `.crossbind/` 中的快取、輸出資料夾（`paths.output`，預設為 `.crossbind/build`），以及 `~/.crossbind/cache/` 中的共用快取；沒有建置在執行時，隨時都可以刪除這些共用快取，之後 `DOCKER_EXEC` 容器會重新建立。',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        '使用 Conan 套件或 crate 的專案，會在設定檔旁取得 `conan.lock` 和 `crossbind.cargo.lock`。',
    'It downloads the crates, Conan packages and sources a build needs.': '它會下載建置需要的 crate、Conan 套件和原始碼。',
};
