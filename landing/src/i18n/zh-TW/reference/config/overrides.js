// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Chinese (Taiwan), keyed by its English.
export default {
    '33': '33',
    'Override points': '覆寫點',
    'The sixteen places a build can be changed, from the least invasive to the most, and the defaults they change.':
        '可以變更建置的十六個地方（從侵入性最小到最大），以及它們所變更的預設值。',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. These are the sixteen places to change one, in five layers from the least invasive to the most; start with the least invasive one that does the job.':
        'crossbind 為每個建置選項、環境變數、路徑和工具鏈都選好了預設值。以下是可以變更它們的十六個地方，分為五層，從侵入性最小到最大；請從能完成工作、侵入性最小的那一個開始。',
    'Layer 1: Target filter (narrow the build matrix)': '第 1 層：目標篩選（縮小建置矩陣）',
    '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}':
        '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}',
    'Restrict which built-in targets build. It changes no default; it skips the targets you do not need.':
        '限制要建置哪些內建目標。它不變更任何預設值，只是略過你不需要的目標。',
    "When to reach for this **first**: shipping faster (don't build iOS for an internal Node tool), or constraining a per-package build (a wasm-only package has no reason to define ios/android variants).":
        '**最先**考慮它的時機：想更快交付時（不要為內部的 Node 工具建置 iOS），或想限制單一套件的建置時（只支援 wasm 的套件沒有理由定義 ios/android 變體）。',
    'Layer 2: Per-target declarative overrides': '第 2 層：依目標的宣告式覆寫',
    '2. targetSpecs[].specs.cmake.compileOptions': '2. targetSpecs[].specs.cmake.compileOptions',
    "Add compiler flags to the sources crossbind compiles with its own CMakeLists (your native sources and the generated bindings) for matching targets. Entries from dependencies are added too. CMake configure flags (`-D…`) for an upstream library belong in its recipe's `getBuildParams` (#11); an array under `specs.cmake` is rejected.":
        '為相符的目標，對 crossbind 用自己的 CMakeLists 編譯的原始碼（你的原生原始碼和產生的綁定）加入編譯器選項。來自依賴套件的項目也會一併加入。上游函式庫的 CMake 設定選項（`-D…`）應放在其配方的 `getBuildParams` 中（#11）；`specs.cmake` 下的陣列會被拒絕。',
    '3. targetSpecs[].specs.binary.emccFlags': '3. targetSpecs[].specs.binary.emccFlags',
    'Append `-s` / `-O` flags to emcc command. Wasm only.': '向 emcc 指令附加 `-s` / `-O` 選項。僅限 Wasm。',
    '4. targetSpecs[].specs.env': '4. targetSpecs[].specs.env',
    'Environment variables of the running module. A value can be a pure function of `(state, target)`, which crossbind calls wherever it reads the env ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), and `_CROSSBIND_DATA_PATH_` in a value becomes the runtime data folder. `crossbind.config.js` has no top-level `env`.':
        '執行中模組的環境變數。值可以是 `(state, target)` 的純函式，crossbind 在每個讀取 env 的地方都會呼叫它（[ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)），值中的 `_CROSSBIND_DATA_PATH_` 會變成執行階段的資料目錄。`crossbind.config.js` 沒有頂層的 `env`。',
    '5. targetSpecs[].specs.data': '5. targetSpecs[].specs.data',
    'Bundle data files into the `.data` preload.': '把資料檔案封裝進 `.data` 預先載入。',
    '6. targetSpecs[].specs.ignoreLibName': '6. targetSpecs[].specs.ignoreLibName',
    'Suppress specific `.a` names from the link line. Use when an upstream lib clashes with another transitive dep.':
        '從連結命令列中排除特定的 `.a` 名稱。在上游函式庫與另一個間接依賴套件衝突時使用。',
    'Layer 3: crossbind.config.js global': '第 3 層：crossbind.config.js 全域設定',
    '7. functions.isEnabled: (target) => boolean': '7. functions.isEnabled: (target) => boolean',
    'Override the default "is this target buildable?" check (default: returns true if the target\'s output binary already exists). Useful for skipping heavy targets in CI subsets.':
        '覆寫預設的「這個目標是否可以建置？」檢查（預設：如果目標的輸出二進位檔已經存在，就回傳 true）。適合在 CI 子集中略過耗時的目標。',
    '8. extensions: [...], without and overrides': '8. extensions: [...]、without 和 overrides',
    "`extensions` lists what the project builds with: libraries, package sources, languages and an app's extensions, each called with its options, as `gdal({ features: ['jpeg2000'] })` ([The graph](/reference/extension-api/libraries/#the-graph)). A library's platform packages link in the order their `package.json` files give (pnpm topological per ADR-0002), and a library of the graph whose `target.runtime` is `'mt'` auto-promotes you to `mt`.":
        "`extensions` 列出專案建置時使用的內容：函式庫、套件來源、語言和應用程式的擴充功能，每一項都以其選項呼叫，例如 `gdal({ features: ['jpeg2000'] })`（[依賴關係圖](/reference/extension-api/libraries/#the-graph)）。函式庫的平台套件依其 `package.json` 檔案給出的順序連結（依 ADR-0002 採用 pnpm 的拓撲順序），依賴關係圖中只要有一個函式庫的 `target.runtime` 為 `'mt'`，就會自動把你提升為 `mt`。",
    "`without: ['lerc']` leaves out a library or an extension the graph would bring, and `overrides: { proj: { getBuildParams } }` rebuilds a library from source with other flags ([Customizing a build](/guide/customizing-a-build/)). Both are read in the project being built alone.":
        "`without: ['lerc']` 會排除依賴關係圖原本會帶來的函式庫或擴充功能，`overrides: { proj: { getBuildParams } }` 會用其他選項從原始碼重新建置某個函式庫（[自訂建置](/guide/customizing-a-build/)）。兩者都只在被建置的專案中讀取。",
    '9. paths.cmake': '9. paths.cmake',
    "Point at a custom `CMakeLists.txt` instead of the project default. Rarely needed: crossbind's bundled CMakeLists works for almost every project.":
        '指向自訂的 `CMakeLists.txt`，而不是專案預設的那一個。很少需要：crossbind 附帶的 CMakeLists 幾乎適用於所有專案。',
    'Layer 4: crossbind.build.js hooks (package authors only)': '第 4 層：crossbind.build.js hook（僅限套件作者）',
    "These are for the authors of the library families in `extensions/`, wrapping an upstream library. Consumer apps don't write `crossbind.build.js`.":
        '這些供 `extensions/` 中包裝上游函式庫之函式庫系列的作者使用。使用這些函式庫的應用程式不撰寫 `crossbind.build.js`。',
    '10. getURL: (version) => string': '10. getURL: (version) => string',
    'Source acquisition: the CLI downloads the tarball at this URL and extracts it.':
        '取得原始碼：CLI 會下載這個 URL 上的 tarball 並解壓縮。',
    '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]':
        '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]',
    "Returns flags appended to `cmake configure` (or `configureProgram`, default `./configure`, if `buildType: 'configure'`). Receives the current `target`, this target's dependency paths (`depPaths.<libName>.header`, `.lib`), the library extension (`'so'` on Android, `'a'` elsewhere) and the target's build directory.":
        "回傳附加到 `cmake configure` 的選項（如果是 `buildType: 'configure'`，則附加到 `configureProgram`，預設為 `./configure`）。它接收目前的 `target`、該目標的依賴路徑（`depPaths.<libName>.header`、`.lib`）、函式庫的副檔名（Android 上為 `'so'`，其他平台為 `'a'`），以及該目標的建置資料夾。",
    '12. getExtraLibs: (target) => string[]': '12. getExtraLibs: (target) => string[]',
    'Returns extra libs to add to the link line beyond what `dependencies` already wires up.':
        '回傳在 `dependencies` 已接上的函式庫之外，要加入連結命令列的額外函式庫。',
    '13. env: ((target) => string[]) | string[]': '13. env: ((target) => string[]) | string[]',
    'Build-time env vars (CFLAGS, CXXFLAGS, LDFLAGS as string literals). Different from `targetSpecs[].specs.env` (#4), which is runtime.':
        '建置時的環境變數（CFLAGS、CXXFLAGS、LDFLAGS，以字串常值給出）。不同於 `targetSpecs[].specs.env`（#4），後者作用於執行階段。',
    '14. replaceList: [{regex, replacement, paths}] or sourceReplaceList: (target, depPaths) => Array<...>':
        '14. replaceList: [{regex, replacement, paths}] 或 sourceReplaceList: (target, depPaths) => Array<...>',
    "Patch upstream source via regex. Use when the upstream lib has CPU intrinsics, raw pointers, or platform-specific assembly that doesn't compile for your target.":
        '以規則運算式修補上游原始碼。在上游函式庫含有無法為你的目標編譯的 CPU 內建函式、原始指標或平台特定的組合語言時使用。',
    'Real example: gdal-wasm uses this to gate CPU intrinsics; curl-wasm uses it to swap socket calls for `emscripten_fetch`.':
        '實際範例：gdal-wasm 用它封鎖 CPU 內建函式；curl-wasm 用它把 socket 呼叫換成 `emscripten_fetch`。',
    "`replaceList` patches the extracted source once, for every target. `sourceReplaceList` runs per target in a `configure` build, on the target's copy of the source.":
        '`replaceList` 會為所有目標修補一次解壓縮後的原始碼。`sourceReplaceList` 在 `configure` 建置中依目標執行，作用於該目標的原始碼副本。',
    "An upstream fix the pinned release lacks goes in `patches` instead, as the unified diff upstream published: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. It is applied with `git apply` before `replaceList`, and a patch that does not apply stops the build ([crossbind.build.js](/reference/config/crossbind-build/)).":
        "所固定的版本缺少的上游修正則改放在 `patches` 中，使用上游發布的統一格式 diff：`patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`。它會在 `replaceList` 之前以 `git apply` 套用，無法套用的修補程式會讓建置停止（[crossbind.build.js](/reference/config/crossbind-build/)）。",
    '15. beforeRun: (cmakeDir) => Array<{program, parameters}>':
        '15. beforeRun: (cmakeDir) => Array<{program, parameters}>',
    'Run shell commands before cmake configure (e.g. `autoreconf -fi` for autotools projects).':
        '在 cmake 設定步驟之前執行 shell 指令（例如為 autotools 專案執行 `autoreconf -fi`）。',
    "16. copyToSource / copyToDist: { 'src': ['dest', ...] }":
        "16. copyToSource / copyToDist: { 'src': ['dest', ...] }",
    "`copyToSource` injects files into the build dir before configure (gdal's empty.cpp linker hint). `copyToDist` ships extra files alongside artifacts (openssl's cacert.pem).":
        '`copyToSource` 在設定步驟之前把檔案放入建置資料夾（gdal 給連結器提示用的 empty.cpp）。`copyToDist` 隨產物一起附帶額外的檔案（openssl 的 cacert.pem）。',
    'Layer 5: System (machine-wide)': '第 5 層：系統（整台機器）',
    '~/.crossbind/config.json: host-wide keys': '~/.crossbind/config.json：整台主機的鍵',
    'Required for iOS device builds (not the simulator).': 'iOS 實機建置時必要（模擬器不需要）。',
    "This machine's upload key, which signs an Android app's release and its bundle; `crossbind app key upload` sets it ([The upload key](/guide/google-play/#upload-key)). Env: `CROSSBIND_ANDROID_KEYSTORE`.":
        '這台機器的上傳金鑰，用來簽署 Android 應用程式的發行版及其 bundle；由 `crossbind app key upload` 設定（[上傳金鑰](/guide/google-play/#upload-key)）。環境變數：`CROSSBIND_ANDROID_KEYSTORE`。',
    "The upload key's alias in `ANDROID_KEYSTORE`. Env: `CROSSBIND_ANDROID_KEY_ALIAS`.":
        '上傳金鑰在 `ANDROID_KEYSTORE` 中的別名。環境變數：`CROSSBIND_ANDROID_KEY_ALIAS`。',
    "The `.p8` file of an App Store Connect API key, with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go in place of Xcode's account and Apple notarizes a macOS app ([Signing a macOS app](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` keeps its full path and refuses the key's own text. Env: `CROSSBIND_APPLE_API_KEY`.":
        'App Store Connect API 金鑰的 `.p8` 檔案：`crossbind app store --send` 和 `crossbind app release` 用它存取 App Store Connect，上傳用它取代 Xcode 的帳號，Apple 也用它為 macOS 應用程式公證（[簽署 macOS 應用程式](/reference/app/installers/#signing-a-macos-app)）。`crossbind config set` 會保存它的完整路徑，並拒絕金鑰本身的文字。環境變數：`CROSSBIND_APPLE_API_KEY`。',
    "The key's ID, which the file's name gives where it is `AuthKey_<key id>.p8`. Env: `CROSSBIND_APPLE_API_KEY_ID`.":
        '金鑰的 ID；如果檔名是 `AuthKey_<key id>.p8`，檔名本身就會給出 ID。環境變數：`CROSSBIND_APPLE_API_KEY_ID`。',
    "The key's issuer ID, which App Store Connect shows above its keys. Env: `CROSSBIND_APPLE_API_ISSUER`.":
        '金鑰的 issuer ID，App Store Connect 會在金鑰清單上方顯示它。環境變數：`CROSSBIND_APPLE_API_ISSUER`。',
    "Where toolchain steps run. `'DOCKER_EXEC'` reuses a long-lived container that you create yourself. crossbind never creates one; when it is missing or wrong, it prints the exact `docker run` command, name and both mounts. `'LOCAL'` skips Docker and needs every toolchain installed. `'REMOTE'` sends each image's steps to that image's runner, without waiting on the lock below, and stops a step whose image has no address ([Remote builds](/guide/remote-builds/)). On a Mac, `@crossbind/bridge-tools` makes every bridge but Android's under any runner, so a macOS or iOS build, which Xcode compiles, runs on the Mac alone. Under either Docker runner, builds running at the same time compile one at a time, as their containers share the memory of Docker's VM; a waiting build says so and names `~/.crossbind/docker-compile.lock`. Env: `CROSSBIND_RUNNER`.":
        "工具鏈步驟在哪裡執行。`'DOCKER_EXEC'` 會重複使用一個由你自己建立的長期執行容器。crossbind 從不建立它；容器不存在或不正確時，crossbind 會印出確切的 `docker run` 指令、名稱和兩個掛載。`'LOCAL'` 會略過 Docker，需要安裝所有工具鏈。`'REMOTE'` 會把每個映像檔的步驟送到該映像檔的執行器，不等待下面的鎖，並停止映像檔沒有位址的步驟（[遠端建置](/guide/remote-builds/)）。在 Mac 上，無論使用哪種執行器，`@crossbind/bridge-tools` 都會產生除 Android 以外的所有橋接層，因此由 Xcode 編譯的 macOS 或 iOS 建置只在 Mac 上執行。在任一種 Docker 執行器下，同時執行的建置會一次編譯一個，因為它們的容器共用 Docker 虛擬機器的記憶體；正在等待的建置會說明這一點，並指出 `~/.crossbind/docker-compile.lock`。環境變數：`CROSSBIND_RUNNER`。",
    "Under `RUNNER=REMOTE`, the address of that image's runner. Its token comes only from `CROSSBIND_TOKEN_<IMAGE>` in the environment. Env: `CROSSBIND_REMOTE_URL_<IMAGE>`.":
        '在 `RUNNER=REMOTE` 下，該映像檔之執行器的位址。它的權杖只來自環境中的 `CROSSBIND_TOKEN_<IMAGE>`。環境變數：`CROSSBIND_REMOTE_URL_<IMAGE>`。',
    'Under `RUNNER=REMOTE`, the runner of every image without an address of its own; its token comes from `CROSSBIND_TOKEN`. Env: `CROSSBIND_REMOTE_URL`.':
        '在 `RUNNER=REMOTE` 下，所有沒有自己位址之映像檔的執行器；它的權杖來自 `CROSSBIND_TOKEN`。環境變數：`CROSSBIND_REMOTE_URL`。',
    'A registry prefix to pull the build images from, such as `registry.example.dev/crossbind`. crossbind appends the release digest, so builds stay reproducible. Env: `CROSSBIND_REGISTRY_MIRROR`.':
        '拉取建置映像檔時使用的 registry 前綴，例如 `registry.example.dev/crossbind`。crossbind 會附加發行版的摘要，因此建置仍然可重現。環境變數：`CROSSBIND_REGISTRY_MIRROR`。',
    'The image for wasm and wasi builds instead of the pinned one. A reference without the release digest loses the reproducibility guarantee. Env: `CROSSBIND_IMAGE_WEB`.':
        '用於 wasm 和 wasi 建置、取代固定映像檔的映像檔。不帶發行版摘要的參照會失去可重現性的保證。環境變數：`CROSSBIND_IMAGE_WEB`。',
    'The same, for android builds. Env: `CROSSBIND_IMAGE_ANDROID`.': '同上，用於 android 建置。環境變數：`CROSSBIND_IMAGE_ANDROID`。',
    'The same, for Android apps, which build and package in the android-app image. Env: `CROSSBIND_IMAGE_ANDROID_APP`.':
        '同上，用於在 android-app 映像檔中建置和封裝的 Android 應用程式。環境變數：`CROSSBIND_IMAGE_ANDROID_APP`。',
    "Environment only. An image of this machine's Docker that builds of that image mount as Rust's tool image, to test one. It loses the reproducibility guarantee. Mounting an image takes Docker Engine 28 or later.":
        '僅限環境變數。這台機器 Docker 中的一個映像檔：使用那個映像檔的建置會把它掛載為 Rust 的工具映像檔，以便測試某個工具映像檔。它會失去可重現性的保證。掛載映像檔需要 Docker Engine 28 或更新版本。',
    "These apply to every crossbind project on the machine. Use them sparingly: they don't travel with the project.":
        '這些設定適用於這台機器上的每個 crossbind 專案。請謹慎使用：它們不會隨專案一起移動。',
    "`~/.crossbind/` keeps the rest of what crossbind has on the machine: the crossbind cloud sign-in (`credentials.json`), the Android upload key (`keys/`), Android's debug key (`android/`) and, on Windows, extensions' secrets (`secrets/`). What crossbind downloads or builds again (crates, Conan packages, Hermes, Gradle's caches) is in `~/.crossbind/cache/`, which can be deleted whenever no build runs. Earlier releases kept the settings in `~/.crossbind.json` and their caches in `~/.crossbind/` itself; the first run after upgrading from one moves the settings to `~/.crossbind/config.json` and deletes those caches, which builds then download again into `cache/`. A `RUNNER=DOCKER_EXEC` container mounts parts of `cache/`: make it again after the upgrade, and after deleting `cache/`.":
        '`~/.crossbind/` 保存 crossbind 在這台機器上的其他內容：crossbind cloud 的登入資訊（`credentials.json`）、Android 上傳金鑰（`keys/`）、Android 的除錯金鑰（`android/`），以及在 Windows 上，擴充功能的機密資訊（`secrets/`）。crossbind 會再次下載或建置的內容（crate、Conan 套件、Hermes、Gradle 的快取）位於 `~/.crossbind/cache/` 中，只要沒有建置在執行，隨時都可以刪除。早期的版本把設定保存在 `~/.crossbind.json` 中，把快取直接保存在 `~/.crossbind/` 中；從這些版本升級後的第一次執行會把設定移到 `~/.crossbind/config.json`，並刪除那些快取，之後的建置會把它們重新下載到 `cache/` 中。`RUNNER=DOCKER_EXEC` 容器會掛載 `cache/` 的一部分：升級之後，以及刪除 `cache/` 之後，請重新建立它。',
    '`CROSSBIND_SCCACHE=1`, set in the environment only, sends every C, C++, Objective-C and Objective-C++ compile through [sccache](https://github.com/mozilla/sccache), which its own `SCCACHE_*` variables point at a cache: a folder by default, or S3 and R2 with `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` and the `AWS_*` keys.':
        '`CROSSBIND_SCCACHE=1`（只能在環境中設定）會讓每個 C、C++、Objective-C 和 Objective-C++ 編譯都經過 [sccache](https://github.com/mozilla/sccache)，由它自己的 `SCCACHE_*` 變數指定快取：預設為一個資料夾，或透過 `SCCACHE_BUCKET`、`SCCACHE_ENDPOINT`、`SCCACHE_REGION` 和 `AWS_*` 金鑰使用 S3 和 R2。',
    "A wasm build compiles without it: sccache can cache none of emscripten's compiles.":
        'wasm 建置在編譯時不使用它：sccache 無法快取 emscripten 的任何編譯。',
    "crossbind appends the target's platform and architecture to `SCCACHE_C_CUSTOM_CACHE_BUSTER`, which sccache hashes into every key, as the Windows image's compilers take their target from their own names.":
        'crossbind 會把目標的平台和架構附加到 `SCCACHE_C_CUSTOM_CACHE_BUSTER`，sccache 會把它雜湊進每個鍵，因為 Windows 映像檔的編譯器是從自己的名稱取得目標的。',
    "A Mac needs sccache on the `PATH` (`brew install sccache`). Docker builds run the image's own, from image family 1.0.21, and get the settings by name, so no key sits on the command line; `SCCACHE_DIR` is mounted, and under `DOCKER_EXEC` it must be inside the project.":
        'Mac 需要 `PATH` 中有 sccache（`brew install sccache`）。Docker 建置從映像檔系列 1.0.21 起執行映像檔自己的 sccache，並依名稱取得設定，因此命令列上不會出現任何金鑰；`SCCACHE_DIR` 會被掛載，在 `DOCKER_EXEC` 下它必須位於專案內。',
    "`RUNNER=REMOTE` refuses it, as the runner would need your cache's keys.": '`RUNNER=REMOTE` 會拒絕它，因為執行器將需要你的快取的金鑰。',
    'Defaults reference': '預設值參考',
    'Emscripten flags (always-on, set by buildWasm.js)': 'Emscripten 選項（一律開啟，由 buildWasm.js 設定）',
    '🔒 leave it, ✅ safe to override, ⚠️ change it only for the reason given.': '🔒 保持不變，✅ 可以安全覆寫，⚠️ 只在給出的理由下變更。',
    '🔒 **`-O3`**, release: maximum optimization. Leave it unless you are debugging a codegen issue.':
        '🔒 **`-O3`**，release：最大程度的最佳化。除非你在除錯程式碼產生的問題，否則保持不變。',
    '✅ **`-O0`**, debug: no optimization.': '✅ **`-O0`**，debug：不最佳化。',
    '🔒 **`-msimd128`**, wasm: the SIMD128 instruction set.': '🔒 **`-msimd128`**，wasm：SIMD128 指令集。',
    '🔒 **`-sMEMORY64=1`**, wasm64 only: 64-bit memory, set by `target.arch`, not by a flag.':
        '🔒 **`-sMEMORY64=1`**，僅限 wasm64：64 位元記憶體，由 `target.arch` 設定，而不是由選項設定。',
    "✅ **`-sSTACK_SIZE=1MB`** (and `-sSTACK_OVERFLOW_CHECK=1` in debug), when the link includes Rust: the stack for Rust code; a C++ build keeps Emscripten's 64KB. A size in the config wins (see `STACK_SIZE` below).":
        '✅ **`-sSTACK_SIZE=1MB`**（debug 中還有 `-sSTACK_OVERFLOW_CHECK=1`），在連結包含 Rust 時：用於 Rust 程式碼的堆疊；C++ 建置保留 Emscripten 的 64KB。設定中指定的大小優先（見下文的 `STACK_SIZE`）。',
    '✅ **`-pthread`** and **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, mt only: a thread pool of at most 2 workers, 1 where `hardwareConcurrency` is unavailable. `PTHREAD_POOL_SIZE` is tunable (see below).':
        '✅ **`-pthread`** 和 **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**，僅限 mt：最多 2 個 worker 的執行緒集區，在無法取得 `hardwareConcurrency` 時為 1 個。`PTHREAD_POOL_SIZE` 可以調整（見下文）。',
    '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, mt only: abort when more pthreads are asked for than the pool holds; no growth. Lower it to `1` (warn and grow) or `0` (grow silently) only if your code starts threads without bound.':
        '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**，僅限 mt：要求的 pthread 多於集區所能容納的數量時中止；不擴充。只有在你的程式碼會無限制地啟動執行緒時，才把它降為 `1`（警告並擴充）或 `0`（靜默擴充）。',
    '🔒 **`-lembind`**, always: the embind binding library. Required.': '🔒 **`-lembind`**，一律：embind 綁定函式庫。必要。',
    '✅ **`-Wl,--whole-archive`**, the Bridge archive only: keeps embind registrations (static initializers) alive. `export.wholeArchive: true` on the app restores the old all-archives layout; a library can declare the same in its own config.':
        '✅ **`-Wl,--whole-archive`**，僅限 Bridge 封存檔：讓 embind 的註冊（靜態初始設定式）保持存活。在應用程式上設定 `export.wholeArchive: true` 會恢復舊的全部封存檔配置；函式庫也可以在自己的設定中宣告同樣的內容。',
    '🔒 **`-fwasm-exceptions`**, always: C++ exceptions through Wasm EH. Required for `throw` to work.':
        '🔒 **`-fwasm-exceptions`**，一律：以 Wasm EH 實作 C++ 例外。`throw` 要能運作就必須有它。',
    '🔒 **`-sWASM=1`**, always: wasm output, not asm.js.': '🔒 **`-sWASM=1`**，一律：輸出 wasm，而不是 asm.js。',
    "🔒 **`-sMODULARIZE=1`**, always: the ES module wrapper crossbind's bundling depends on.":
        '🔒 **`-sMODULARIZE=1`**，一律：crossbind 的打包所依賴的 ES 模組包裝。',
    '🔒 **`-sDYNAMIC_EXECUTION=0`**, always: no `eval` or `new Function`. Required under a strict Content Security Policy.':
        '🔒 **`-sDYNAMIC_EXECUTION=0`**，一律：不使用 `eval` 或 `new Function`。在嚴格的內容安全政策下必要。',
    '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, always: the function table size. Raise it on "Cannot enlarge function table".':
        '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**，一律：函式表的大小。出現「Cannot enlarge function table」時調高它。',
    '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, always: the heap grows at run time. Do not disable it.':
        '🔒 **`-sALLOW_MEMORY_GROWTH=1`**，一律：堆積會在執行階段增長。不要停用它。',
    "🔒 **`-sFORCE_FILESYSTEM=1`**, always: always includes the filesystem, which crossbind's fs adapters depend on.":
        '🔒 **`-sFORCE_FILESYSTEM=1`**，一律：一律包含檔案系統，crossbind 的 fs 轉接器依賴它。',
    '🔒 **`-sWASMFS`**, browser and node: the new filesystem backend, which OPFS depends on.':
        '🔒 **`-sWASMFS`**，browser 和 node：新的檔案系統後端，OPFS 依賴它。',
    "🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` and `fdatasync` on a host file succeed instead of trapping in WasmFS's Node backend.":
        '🔒 **`-Wl,--wrap=__wasi_fd_sync`、`-Wl,--wrap=__syscall_fdatasync`**，node：對宿主檔案的 `fsync` 和 `fdatasync` 會成功，而不會在 WasmFS 的 Node 後端中觸發 trap。',
    "🔒 **`-sEXPORT_NAME=Module2`**, always: the JavaScript namespace crossbind's bundling depends on.":
        '🔒 **`-sEXPORT_NAME=Module2`**，一律：crossbind 的打包所依賴的 JavaScript 命名空間。',
    'Emscripten 6.0.13 enables WebAssembly BigInt integration for every supported engine. Crossbind therefore relies on that toolchain default instead of passing the deprecated `WASM_BIGINT` setting; `i64` values still cross the JavaScript boundary as `bigint`.':
        'Emscripten 6.0.13 為每個支援的引擎啟用 WebAssembly BigInt 整合。因此，crossbind 依賴這個工具鏈預設值，而不再傳遞已淘汰的 `WASM_BIGINT` 設定；`i64` 值仍然以 `bigint` 跨越 JavaScript 邊界。',
    'Per-runtimeEnv flags': '依 runtimeEnv 的選項',
    runtimeEnv: 'runtimeEnv',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    'CMake flags (set by getCmakeParameters.js)': 'CMake 選項（由 getCmakeParameters.js 設定）',
    '🔒 **`-DPROJECT_NAME`**: `general.name`; internal.': '🔒 **`-DPROJECT_NAME`**：`general.name`；內部使用。',
    '🔒 **`-DPROJECT_TARGET_*`**: the platform, arch, runtime and buildType, for routing.':
        '🔒 **`-DPROJECT_TARGET_*`**：平台、架構、執行階段和 buildType，用於路由。',
    '🔒 **`-DBUILD_TYPE=STATIC`**, wasm and ios: static libraries, which emcc and iOS frameworks require.':
        '🔒 **`-DBUILD_TYPE=STATIC`**，wasm 和 ios：靜態函式庫，emcc 和 iOS 框架需要它。',
    "🔒 **`-DBUILD_TYPE=SHARED`**, android: shared libraries, which Android's dynamic loading requires.":
        '🔒 **`-DBUILD_TYPE=SHARED`**，android：共用函式庫，Android 的動態載入需要它。',
    '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm and ios: the inverse of the above.':
        '🔒 **`-DBUILD_SHARED_LIBS=OFF`**，wasm 和 ios：與上一項相反。',
    '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, per platform: the toolchain pin.':
        '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**，依平台：工具鏈的固定版本。',
    '🔒 **`-DANDROID_PLATFORM=android-33`**, android: the NDK API level, fixed (see Android API level below).':
        '🔒 **`-DANDROID_PLATFORM=android-33`**，android：NDK API 層級，固定不變（見下文的 Android API 層級）。',
    '🔒 **`-DANDROID_STL=c++_shared`**, android: one C++ runtime. Every library of an app links the one `libc++_shared.so` it ships, as Android compares `type_info` by address.':
        '🔒 **`-DANDROID_STL=c++_shared`**，android：單一的 C++ 執行階段。應用程式的每個函式庫都連結應用程式附帶的那一個 `libc++_shared.so`，因為 Android 依位址比較 `type_info`。',
    '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: the iOS minimum, fixed (see iOS deployment target below).':
        '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**，ios：iOS 最低版本，固定不變（見下文的 iOS 部署目標）。',
    'System defaults': '系統預設值',
    Variable: '變數',
    Source: '來源',
    'Android NDK': 'Android NDK',
    'Docker image pin': 'Docker 映像檔固定版本',
    'Android API': 'Android API',
    'CMake flag': 'CMake 選項',
    'iOS deployment': 'iOS 部署目標',
    '15.1': '15.1',
    Bitcode: 'Bitcode',
    'embedded (release) / marker (debug)': '內嵌（release）/ 標記（debug）',
    'iOS only': '僅限 iOS',
    'Emscripten cache': 'Emscripten 快取',
    '`/emsdk/upstream/emscripten/cache` in the web image': 'web 映像檔中的 `/emsdk/upstream/emscripten/cache`',
    'WASI flags (`-p wasi`)': 'WASI 選項（`-p wasi`）',
    "Compile (C and C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` for C++). The explicit `--target` matters: the sdk's clang still defaults to wasip1. The `-mexception-handling` target feature is what unlocks wasi-libc's `setjmp.h`; engines only run the standard EH format, hence the legacy toggle.":
        '編譯（C 和 C++）：`--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false`（C++ 還要加上 `-fwasm-exceptions`）。明確指定 `--target` 很重要：sdk 的 clang 預設仍是 wasip1。`-mexception-handling` 這個目標特性才能啟用 wasi-libc 的 `setjmp.h`；引擎只執行標準的 EH 格式，因此需要 legacy 開關。',
    'Link (after every archive, as order matters): `-lunwind -lsetjmp -lwasi-emulated-*`, plus `assets/wasi-runtime/stubs.c` (clean-failing `dlopen` family, no-op `pthread_atfork`).':
        '連結（放在所有封存檔之後，因為順序很重要）：`-lunwind -lsetjmp -lwasi-emulated-*`，再加上 `assets/wasi-runtime/stubs.c`（會乾淨地失敗的 `dlopen` 系列函式，以及不執行任何動作的 `pthread_atfork`）。',
    "`-Wl,--wrap=lseek` routes `SEEK_END` through `fstat` and an absolute `SEEK_SET`. This keeps subsequent writes at the returned position with wasi-sdk 34's p3 libc, including negative end-relative offsets.":
        '`-Wl,--wrap=lseek` 會讓 `SEEK_END` 改經由 `fstat` 和絕對的 `SEEK_SET` 處理。如此一來，在 wasi-sdk 34 的 p3 libc 中，後續的寫入會落在回傳的位置，包括相對於結尾的負位移。',
    'Extra flags per target: `targetSpecs[].specs.binary.wasiFlags`.':
        '依目標的額外選項：`targetSpecs[].specs.binary.wasiFlags`。',
};
