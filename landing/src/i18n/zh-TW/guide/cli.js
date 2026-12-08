// The guide's "CLI" page (src/guide/pages/cli.js) in Chinese (Taiwan), keyed by its English.
export default {
    CLI: 'CLI',
    'Every crossbind command and its options.': 'crossbind 的所有指令及其選項。',
    'The `crossbind` command builds native code, builds and opens apps, and manages extensions, licenses, build containers and settings. Bundler plugins and React Native run `crossbind build` for you.':
        '`crossbind` 指令可以建置原生程式碼、建置並開啟應用程式，以及管理擴充功能、授權條款、建置容器和設定。打包工具外掛和 React Native 會幫你執行 `crossbind build`。',
    'Commands at a glance': '指令一覽',
    Command: '指令',
    Does: '作用',
    'compiles the project': '編譯專案',
    'builds an app, opens it on the dev server, or makes the key pair for its updates': '建置應用程式、在開發伺服器上開啟它，或為它的更新產生金鑰組',
    'installs an extension and adds it to `crossbind.config.js`': '安裝擴充功能並把它加入 `crossbind.config.js`',
    'lists the licenses of the native dependencies': '列出原生依賴套件的授權條款',
    'deletes the dependencies built from source': '刪除從原始碼建置的依賴套件',
    'manages the toolchain containers': '管理工具鏈容器',
    'starts, removes or scaffolds build runners': '啟動、移除建置執行器，或產生它的部署檔案',
    'checks this machine and the project for what a build needs': '檢查這台機器和專案是否具備建置所需的條件',
    'your crossbind cloud account': '你的 crossbind cloud 帳號',
    'the machine settings in `~/.crossbind/config.json`': '`~/.crossbind/config.json` 中的本機設定',
    'Run it from a package script or with `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` and `--version` (`-V`) work anywhere; the other commands need a project in the current folder. `--help` after a command lists its options. Set `DEBUG=1` to see the whole error of a failure.':
        '可以從套件腳本執行它，或使用 `npx crossbind`。`doctor`、`login`、`logout`、`usage`、`account`、`config` 和 `--version`（`-V`）在任何位置都能使用；其他指令需要目前的資料夾中有一個專案。在指令後面加上 `--help` 會列出它的選項。設定 `DEBUG=1` 可以看到失敗時的完整錯誤。',
    build: 'build',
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
    app: 'app',
    'Opens the app on the dev server. Editing the page reloads it; editing native code rebuilds the host and opens the app again.':
        '在開發伺服器上開啟應用程式。編輯頁面會重新載入它；編輯原生程式碼會重新建置宿主，並再次開啟應用程式。',
    'Opens an iOS app on the connected iPhone or iPad, or the one named, instead of the Simulator.':
        '在已連接的 iPhone 或 iPad（或指定的裝置）上開啟 iOS 應用程式，而不是在模擬器中開啟。',
    'Builds the page and the host and writes the app to `dist/`.': '建置頁面和宿主，並把應用程式寫入 `dist/`。',
    "Says which keys sign the app and where each is kept. `app key upload` makes this machine's upload key for Google Play; `app key updater` prints a new key pair for a desktop app's updates: the public key for `updater({ publicKey })`, the private key for `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built.":
        '說明哪些金鑰會簽署應用程式，以及每個金鑰保存在哪裡。`app key upload` 會產生這台機器用於 Google Play 的上傳金鑰；`app key updater` 會為桌面應用程式的更新印出一組新的金鑰組：公鑰填入 `updater({ publicKey })`，私鑰則填入建置應用程式之處的 `CROSSBIND_UPDATER_PRIVATE_KEY`。',
    "`app` runs the project's tool, with `crossbind()` in its config: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup or Rolldown, or the command `app({ build })` names in `crossbind.config.js`, as an esbuild or Bun script. `-p` is `macos`, `linux`, `windows`, `ios` or `android`; without it, crossbind takes `CROSSBIND_APP_PLATFORM`, else this machine's desktop platform. The tool's own options, such as `--port` or `--mode`, pass through to it.":
        '`app` 會執行專案使用的工具（它的設定中有 `crossbind()`）：Vite、Rsbuild、Rspack、webpack、Next.js、Rollup 或 Rolldown，或者 `crossbind.config.js` 中 `app({ build })` 指定的指令（例如 esbuild 或 Bun 腳本）。`-p` 可以是 `macos`、`linux`、`windows`、`ios` 或 `android`；未指定時，crossbind 會使用 `CROSSBIND_APP_PLATFORM`，否則使用這台機器的桌面平台。工具自己的選項（例如 `--port` 或 `--mode`）會原樣傳給它。',
    "What each platform's build writes is listed in [Apps](/guide/apps/#develop). `app build -p android` signs with this machine's debug key, or with the upload key `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` and `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` name, and then also writes `dist/<name>-android.aab`, the bundle Google Play takes.":
        '每個平台的建置會寫出哪些檔案，列在[應用程式](/guide/apps/#develop)中。`app build -p android` 會用這台機器的除錯金鑰簽署，或用 `CROSSBIND_ANDROID_KEYSTORE`、`CROSSBIND_ANDROID_KEY_ALIAS` 和 `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` 指定的上傳金鑰簽署，這時還會寫出 `dist/<name>-android.aab`，也就是 Google Play 接受的 bundle。',
    "**What it touches:** Linux, Windows and Android apps build in the pinned Docker images, so they need `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`. Android's Gradle caches stay in `~/.crossbind/cache/android/` and its debug key in `~/.crossbind/android/`. An Android app opens through this machine's `adb`, which crossbind does not install. With `--device`, Xcode signs the app for its team with an account Xcode is signed in to, and registers the device with that team.":
        '**影響範圍：**Linux、Windows 和 Android 應用程式會在固定版本的 Docker 映像檔中建置，所以需要 `RUNNER=DOCKER_RUN` 或 `DOCKER_EXEC`。Android 的 Gradle 快取保存在 `~/.crossbind/cache/android/` 中，除錯金鑰保存在 `~/.crossbind/android/` 中。Android 應用程式會透過這台機器的 `adb` 開啟，crossbind 不會安裝它。使用 `--device` 時，Xcode 會用已登入 Xcode 的帳號為它的團隊簽署應用程式，並把裝置註冊到該團隊。',
    add: 'add',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        '用專案的套件管理工具安裝一個擴充功能套件（名稱、`name@version` 或路徑），並把它加入 `crossbind.config.js` 的 `extensions` 中。函式庫會連同專案所建置平台（或 `-p` 指定的平台）的套件一起安裝。對同一個套件再次執行不會改變任何內容。在 Windows 上，名稱或路徑不能包含空格、引號或其他 shell 會解析的字元。',
    licenses: 'licenses',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        '印出每個打包進來的原生依賴套件，以及它的 SPDX 授權條款、原生版本和原始碼 URL，並用 `!` 標示採用 copyleft 授權的套件。只有在選項要求時，它才會寫出檔案。',
    'Writes a third-party notices file in Markdown.': '寫出 Markdown 格式的第三方授權聲明檔案。',
    'Writes a CycloneDX SBOM.': '寫出 CycloneDX SBOM。',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`，或套件的 `crossbind.provenance.sbom` 中指定的路徑',
    'Writes the list with each license text.': '寫出附有每份授權條款全文的清單。',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        '當授權條款欄位缺少或不是有效的 SPDX 時，以非零狀態結束。使用 `-e` 時，如果二進位檔缺少某個打包進來的執行階段的授權條款所要求的聲明，也會以非零狀態結束。',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        '加入該平台的二進位檔在套件依賴關係圖之外靜態連結的內容：內建的第三方程式碼副本和工具鏈的執行階段函式庫。',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        '加入針對 `--platform` 的附加元件編譯進去的 crossbind 執行階段；未指定 `--platform` 時，加入它的載入器打包的執行階段。',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        '為 `--platform` 指定的應用程式，加入應用程式在其套件之外附帶的內容：crossbind 的執行階段、Hermes、JSI 的 `jsi.cpp` 和 webview/webview。',
    "Adds musl's libc, which a static musl executable links.": '加入 musl 的 libc，靜態的 musl 執行檔會連結它。',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        '搭配 `-e node`：寫出 Node-API 套件的 `LICENSE`、`sbom.cdx.json`，以及它 `package.json` 中的授權條款欄位。',
    'clean-deps': 'clean-deps',
    '`crossbind clean-deps [names...]` deletes the dependencies `--rebuild-deps` built from source (`.crossbind/deps/`), or only the ones named. The next build uses their prebuilt archives again.':
        '`crossbind clean-deps [names...]` 會刪除 `--rebuild-deps` 從原始碼建置的依賴套件（`.crossbind/deps/`），或只刪除指定的依賴套件。下一次建置會重新使用它們的預編譯封存檔。',
    docker: 'docker',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        '每個工具鏈映像檔和專案對應一個容器。`[image]` 可以是 `web`（預設）、`android`、`android-app`、`linux` 或 `windows`。',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in': '建立 `RUNNER=DOCKER_EXEC` 執行步驟用的長期執行容器',
    'starts it': '啟動它',
    'stops it': '停止它',
    'removes it': '移除它',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        '像建置步驟那樣，在 web 映像檔中執行一個程式，工作目錄為 `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        '預設的 `RUNNER=DOCKER_RUN` 不需要這些指令：它會為每個步驟啟動固定版本映像檔的一個新容器。',
    runner: 'runner',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        '在本機的 Docker 中啟動 `crossbind-local-runner-<role>`，並印出讓建置指向它的指令。',
    'Stops and removes that container.': '停止並移除該容器。',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        '為 `fly`、`cloudflare`、`cloudrun` 或 `azure` 寫出部署資料夾，並印出部署步驟和一個新的權杖。它不會啟動任何東西。',
    'Their options:': '它們的選項：',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        '執行器所帶的工具鏈：`web`、`android`、`linux` 或 `windows`。每個 runner 指令都接受它。',
    '`start`: the port it listens on.': '`start`：它監聽的連接埠。',
    '8787 to 8790, by role': '8787 到 8790，依角色而定',
    '`start`: the address it listens on.': '`start`：它監聽的位址。',
    '`start`: the token builds send to it.': '`start`：建置傳送給它的權杖。',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`，否則為新產生的權杖',
    '`init`: the folder to write.': '`init`：要寫出的資料夾。',
    '`init` for `cloudflare` only: 1 to 4 vCPUs.': '僅限 `cloudflare` 的 `init`：1 到 4 個 vCPU。',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        '建置如何使用執行器：[遠端建置](/guide/remote-builds/#own-runner)。',
    doctor: 'doctor',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        '檢查這台機器和目前資料夾中的專案是否具備 crossbind 建置所需的條件：Node；Docker，或 `RUNNER=REMOTE` 的執行器；在 Mac 上還有 Xcode、CMake 和 `@crossbind/bridge-tools`；專案的設定和擴充功能能否載入；對於應用程式，還有它的工具、`adb` 以及每個安裝程式所需的條件。擴充功能可以加入自己的檢查，例如 `@crossbind/extension-conan` 會檢查 `PATH` 上的 `conan`。',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        '每項檢查會輸出一行：通過時為 `✓`；警告為 `!`，會讓部分建置停止；問題為 `✗`，會讓建置停止；警告和問題都會說明該怎麼做。有問題時以結束代碼 1 結束。它不詢問任何內容，也不修改任何內容，因此也能在 CI 中執行；在專案之外，它只檢查這台機器。關於商店和為應用程式簽署的金鑰，請執行 `crossbind app store` 和 `crossbind app key`。',
    'login, logout, usage, account': 'login, logout, usage, account',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        '登入 crossbind cloud：在 crossbind.dev/device 用 Apple、Google 或 GitHub 登入，輸入終端機印出的代碼，再輸入頁面顯示的數字，所以它需要在終端機中執行。權杖保存在 `~/.crossbind/credentials.json` 中。',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        '清除並撤銷這台機器的權杖。`--all` 會撤銷所有登入該帳號之機器的權杖。',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        '依映像檔顯示本月的雲端建置時間和剩餘時間，以及今天 Playground 剩餘的編譯次數。',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        '刪除帳號，並讓所有機器登出。不加 `--yes` 時，它不會刪除任何內容。',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        '它們會與 `CLOUD_URL` 通訊：預設為 `https://api.crossbind.dev`，除非 `~/.crossbind/config.json` 或 `CROSSBIND_CLOUD_URL` 指定了其他位址。限制以及雲端保存的內容：[遠端建置](/guide/remote-builds/#cloud)。',
    config: 'config',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        '印出 `<key>` 以及名稱中包含它的每個鍵的值和預設值。',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        '在 `~/.crossbind/config.json` 中設定一個鍵。不明的鍵會被拒絕。',
    'Removes a key, so its default applies again.': '移除一個鍵，讓它的預設值重新生效。',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        '印出本機設定（`system`，預設）。`all` 會加上專案解析後的設定，`project` 則只印出專案設定，所以這兩者都需要一個專案。',
    'Lists every key with its description and default.': '列出每個鍵及其說明和預設值。',
    'The keys:': '可用的鍵：',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        '工具鏈步驟的執行位置：`DOCKER_RUN`、`DOCKER_EXEC`、`LOCAL` 或 `REMOTE`。環境變數：`CROSSBIND_RUNNER`。',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        '`RUNNER=REMOTE` 使用的執行器位址。環境變數：加上 `CROSSBIND_` 前綴的同名變數。',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        '帳號指令和雲端建置所使用的 crossbind cloud。環境變數：`CROSSBIND_CLOUD_URL`。',
    'The Xcode development team iOS builds sign with.': 'iOS 建置簽署時使用的 Xcode 開發團隊。',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        '本機的 wasi-sdk（34 或更新版本），用於 `RUNNER=LOCAL` 下的 WASI 建置。環境變數：`CROSSBIND_WASI_SDK_PATH`。',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        '拉取固定版本映像檔時使用的 registry 前綴；版本固定的摘要值保持不變。環境變數：`CROSSBIND_REGISTRY_MIRROR`。',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        '用來取代固定版本映像檔的映像檔。沒有版本固定的摘要值，建置就不再能重現。環境變數：`CROSSBIND_IMAGE_WEB` 等。',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        '執行器權杖不是設定鍵：`CROSSBIND_TOKEN` 和 `CROSSBIND_TOKEN_<IMAGE>` 只來自環境變數。',
    'npm create crossbind': 'npm create crossbind',
    'A separate package, `create-crossbind`, scaffolds a project from a template. It asks for a name, a folder and a template, and arguments answer in order: `<dir> <group> <framework|variant> [<variant>]`. The groups are Web, Mobile, Desktop, Backend, Cloud, Native, Library and Extension; `-- --help` lists every template. It writes the folder and prints the next steps; it installs nothing.':
        '另一個獨立的套件 `create-crossbind` 會從範本產生專案。它會詢問名稱、資料夾和範本，引數則依序回答這些問題：`<dir> <group> <framework|variant> [<variant>]`。群組有 Web、Mobile、Desktop、Backend、Cloud、Native、Library 和 Extension；`-- --help` 會列出所有範本。它會寫出資料夾並印出接下來的步驟；它不會安裝任何東西。',
};
