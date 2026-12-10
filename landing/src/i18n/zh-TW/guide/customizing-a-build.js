// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Customizing a build': '自訂建置',
    "Change what crossbind builds: a setting per target, a dependency built your way, or a library's own recipe, starting with the least invasive.":
        '變更 crossbind 建置的內容：依目標的設定、以你的方式建置的依賴套件，或函式庫自己的配方，從侵入性最小的方式開始。',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. When one does not fit, change the least you can: a `targetSpecs` entry before a dependency override, and an override before a recipe of your own.':
        'crossbind 為每個建置選項、環境變數、路徑和工具鏈都選好了預設值。當某個預設值不合適時，盡量少改：先用 `targetSpecs` 項目，再考慮覆寫依賴套件；先用覆寫，再考慮撰寫自己的配方。',
    'Start with the least invasive': '從侵入性最小的方式開始',
    'Each override makes the build differ from the default in a way that is easy to miss: a `crossbind.build.js` hook doing what `targetSpecs[].specs.binary.emccFlags` could do makes the project harder to keep and to reason about. In order of preference:':
        '每一處覆寫都會讓建置以一種容易被忽略的方式偏離預設值：用 `crossbind.build.js` hook 去做 `targetSpecs[].specs.binary.emccFlags` 就能做的事，會讓專案更難維護、更難理解。依優先順序：',
    'No override: restate the constraint as a [target filter](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).':
        '不做覆寫：把限制改寫為一個[目標篩選器](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix)。',
    "`targetSpecs[].specs`, for a declarative change per target, the running module's environment variables included ([targetSpecs](/reference/config/crossbind-config/#target-specs)).":
        '`targetSpecs[].specs`，用於依目標進行宣告式修改，包括執行中模組的環境變數（[targetSpecs](/reference/config/crossbind-config/#target-specs)）。',
    "`crossbind.build.js` hooks, which a library's author writes to fetch its source and run its build ([below](#recipes)).":
        '`crossbind.build.js` hook，由函式庫的作者撰寫，用於取得原始碼並執行建置（[見下文](#recipes)）。',
    "`~/.crossbind/config.json`, for this machine's defaults.": '`~/.crossbind/config.json`，用於這台機器的預設值。',
    'You want to': '你想要',
    Use: '用法',
    'Change something for every build': '為所有建置變更某項設定',
    'Probably nothing: a `targetSpecs` entry with a precise filter': '多半不需要：改用帶有精確篩選條件的 `targetSpecs` 項目',
    'Change something for one platform, runtime or build type': '為某個平台、執行環境或建置類型變更某項設定',
    'A `targetSpecs` entry with that filter': '帶有該篩選條件的 `targetSpecs` 項目',
    'Pass an environment variable to the running module': '向執行中的模組傳入環境變數',
    '`targetSpecs[].specs.env`, a function where it depends on the state': '`targetSpecs[].specs.env`，依賴狀態時寫成函式',
    'Build a dependency another way, or leave it out': '以其他方式建置某個依賴套件，或將其移除',
    '`overrides` or `without` in `crossbind.config.js` ([below](#dependencies))':
        '`crossbind.config.js` 中的 `overrides` 或 `without`（[見下文](#dependencies)）',
    'Patch the source of a library you wrap': '修補你包裝的函式庫的原始碼',
    '`replaceList` or `sourceReplaceList` in its `crossbind.build.js`':
        '其 `crossbind.build.js` 中的 `replaceList` 或 `sourceReplaceList`',
    'Set the Xcode team, or pick a runner other than Docker': '設定 Xcode 團隊，或選擇 Docker 以外的執行器',
    'Every override point, with what it changes and an example: [Override points](/reference/config/overrides/).':
        '每個覆寫點、它變更的內容及範例：[覆寫點](/reference/config/overrides/)。',
    'Build a dependency your way': '以你的方式建置依賴套件',
    "An app that needs a library, as `@crossbind/extension-zlib`, built otherwise than its published prebuilt (another version, more build flags, patched sources, a feature its prebuilt lacks), or left out or replaced, says so with `overrides` and `without` in its `crossbind.config.js`. crossbind then rebuilds the named libraries from source on every platform, wasm through the bundler plugins, Android through the React Native Gradle plugin and iOS through `pod install`, and links them instead of the prebuilt ones. Both are read in the project being built alone: a library's own config changes nothing for the app that links it.":
        '如果應用程式需要某個函式庫（例如 `@crossbind/extension-zlib`）以不同於已發布預編譯版本的方式建置（換一個版本、更多建置選項、修補過的原始碼、預編譯版本缺少的 feature），或者要移除或取代它，就在應用程式的 `crossbind.config.js` 中用 `overrides` 和 `without` 宣告。crossbind 隨後會在每個平台上從原始碼重新建置這些函式庫：wasm 透過打包工具外掛，Android 透過 React Native Gradle 外掛，iOS 透過 `pod install`，並連結它們而不是預編譯版本。這兩項只在正在建置的專案中讀取：函式庫自己的設定不會對連結它的應用程式產生任何影響。',
    "A library's own features, as `gdal({ features: { jpeg2000: true, curl: false } })`, need no override: its call asks for them, and a prebuilt built otherwise rebuilds from source as one with a recipe override does ([Libraries](/reference/extension-api/libraries/#libraries)).":
        '函式庫自己的 feature（例如 `gdal({ features: { jpeg2000: true, curl: false } })`）不需要覆寫：呼叫本身就會要求它們，而以其他方式建置的預編譯版本會像有配方覆寫的函式庫一樣從原始碼重新建置（[函式庫](/reference/extension-api/libraries/#libraries)）。',
    "Overridable recipe keys: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (append by default; `{ set: [...] }` to replace), `getBuildParams` (chained: receives the base recipe function first, then the recipe's own arguments, which it must pass on to `base`), `targetSpecs`, `export`.":
        '可覆寫的配方鍵：`nativeVersion`、`getURL`、`buildType`、`env`、`copyToSource`、`copyToDist`、`beforeRun`、`useIOSCMake`、`sourceReplaceList`、`getExtraLibs`、`replaceList`（預設為附加；用 `{ set: [...] }` 取代）、`getBuildParams`（鏈式呼叫：先接收基礎配方函式，再接收配方自己的引數，並且必須把這些引數傳給 `base`）、`targetSpecs`、`export`。',
    'One-off rebuilds without a file: `CROSSBIND_REBUILD_DEPS=all` (or a comma-separated name list) as an environment variable, or `crossbind build --rebuild-deps <names>`.':
        '不需要檔案的一次性重新建置：設定環境變數 `CROSSBIND_REBUILD_DEPS=all`（或以逗號分隔的名稱清單），或者執行 `crossbind build --rebuild-deps <names>`。',
    "In a library's own build, an override or a `without` that changes a dependency is said at each build, and stops the build npm runs before publishing (`prepublishOnly`, `prepack`): its users would link the dependency as its recipe says. The old `crossbind.overrides.js` stops the build, naming where its entries go now.":
        '在函式庫自己的建置中，改變依賴套件的覆寫或 `without` 會在每次建置時提示，並且會讓 npm 在發布前執行的建置（`prepublishOnly`、`prepack`）停止：函式庫的使用者會依照依賴套件的配方來連結它。舊的 `crossbind.overrides.js` 會讓建置停止，並指出其中的項目現在應該放在哪裡。',
    'How a rebuild works': '重新建置是如何進行的',
    "The build compiles the dependency from source into `<app>/.crossbind/deps/<name>/` and writes a `.crossbind-rebuild.json` marker, keyed by a hash of its name, `nativeVersion`, package version and override. A new release of the dependency's package rebuilds it, since its recipe can build the same upstream release otherwise, as one that adds a patch does.":
        '建置會把依賴套件從原始碼編譯到 `<app>/.crossbind/deps/<name>/` 中，並寫入一個 `.crossbind-rebuild.json` 標記，其鍵是依賴套件名稱、`nativeVersion`、套件版本和覆寫內容的雜湊。依賴套件發布新版本時會重新建置它，因為新配方可能會以不同方式建置同一個上游版本，例如加入了修補程式的配方。',
    "Every config load takes a marker whose key still matches, and the dependency's paths switch to the rebuilt `dist`. This holds across processes: Android rebuilds as Gradle configures, and CMake's configure step picks the new paths up.":
        '每次載入設定時都會採用鍵仍然相符的標記，依賴套件的路徑會切換到重新建置的 `dist`。這在不同行程之間同樣有效：Android 在 Gradle 設定時重新建置，CMake 的設定步驟會取得新的路徑。',
    "The Android plugin passes a stamp of the rebuilt set to CMake (`-DCROSSBIND_DEPS_STAMP`), so changing the overrides runs CMake's configure again, with no `.cxx` folder to clean by hand.":
        'Android 外掛會把重新建置集合的戳記傳給 CMake（`-DCROSSBIND_DEPS_STAMP`），因此變更覆寫後 CMake 會重新執行設定步驟，不需要手動清理 `.cxx` 資料夾。',
    'Rebuilds go target by target: adding a platform or an ABI later compiles only the missing targets. Builds of the same dependency at once wait for each other on a lock file (`<name>.lock`).':
        '重新建置會逐個目標進行：之後再加入平台或 ABI 時，只會編譯缺少的目標。同一個依賴套件的多個建置同時進行時，會透過鎖定檔（`<name>.lock`）互相等待。',
    'Removing an override': '移除覆寫',
    "An override that changes the recipe, anything beyond `rebuild: true`, changes the marker's key, so deleting it goes back to the prebuilt artifacts at the next build.":
        '改變配方的覆寫（也就是 `rebuild: true` 以外的任何內容）會改變標記的鍵，因此刪除它之後，下一次建置會回到預編譯的產物。',
    'A bare `{ rebuild: true }` has the key of no override, as its output is the same, so its artifacts stay in use after you delete it. To bring the prebuilt ones back, drop the cache:':
        '單獨的 `{ rebuild: true }` 與沒有覆寫時的鍵相同，因為它的輸出也相同，所以刪除它之後，它的產物仍會繼續使用。要恢復預編譯的產物，請刪除快取：',
    'Sharp edges': '注意事項',
    '**Override functions are keyed by their source text.** A value they capture from outside does not change the key, so editing it keeps the old cache: write every value inside the function.':
        '**覆寫函式以其原始碼文字作為鍵。**函式從外部擷取的值不會改變鍵，因此修改這個值仍會使用舊的快取：請把所有值都寫在函式內部。',
    'An incomplete rebuild, as one a killed build left or one without `dist/prebuilt/CMakeLists.txt`, counts as missing and builds again; a process that only reads it logs a line and falls back to the prebuilt artifacts.':
        '不完整的重新建置（例如被終止的建置留下的，或缺少 `dist/prebuilt/CMakeLists.txt` 的）會被視為缺少並重新建置；只讀取它的行程會記錄一行日誌，並退回使用預編譯的產物。',
    'A dependency without a `crossbind.build` recipe, which publishes no source build, logs `using prebuilt` and is not rebuilt.':
        '沒有 `crossbind.build` 配方的依賴套件（也就是沒有發布原始碼建置的依賴套件）會記錄 `using prebuilt`，不會被重新建置。',
    "**iOS takes overrides as the pods install:** the podspec's prepare command runs the rebuild and vendors the xcframework. After changing `overrides` or `without`, run `pod install` again, as an Xcode build alone keeps the previous artifacts.":
        '**iOS 在安裝 pod 時套用覆寫：**podspec 的 prepare 指令會執行重新建置，並內附產生的 xcframework。變更 `overrides` 或 `without` 後，請重新執行 `pod install`，因為單獨的 Xcode 建置會保留先前的產物。',
    "A library's recipe": '函式庫的配方',
    "A library's `crossbind.build.js` says how to fetch and build the upstream code it wraps; an app never writes one. In crossbind's own libraries each platform variant has one, at `extensions/<name>/<platform>/crossbind.build.js`, which imports or extends the shared recipe in `extensions/<name>/base/build.mjs`. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        '函式庫的 `crossbind.build.js` 說明如何取得並建置它所包裝的上游程式碼；應用程式從來不需要撰寫它。在 crossbind 自己的函式庫中，每個平台變體都有一個，位於 `extensions/<name>/<platform>/crossbind.build.js`，它會匯入或擴充 `extensions/<name>/base/build.mjs` 中的共用配方。建置會把它的匯出合併到旁邊 `crossbind.config.js` 的 `config.build` 中。',
    'You need to': '你需要',
    'Download an upstream tarball': '下載上游 tarball',
    'Pass CMake or configure flags': '傳入 CMake 或 configure 選項',
    'Patch source files between the download and the build': '在下載和建置之間修補原始檔',
    '`replaceList`, or `sourceReplaceList` per target in a `configure` build':
        '`replaceList`；在 `configure` 建置中依目標使用 `sourceReplaceList`',
    'Backport an upstream fix the pinned release lacks': '向後移植固定版本缺少的上游修正',
    'Start with the simplest hook that works: most libraries need only `getURL`, `buildType` and `getBuildParams`. zlib, the smallest:':
        '從最簡單可行的 hook 開始：大多數函式庫只需要 `getURL`、`buildType` 和 `getBuildParams`。以最小的 zlib 為例：',
    "An autotools build, as OpenSSL's, names its configure program and passes flags per platform:":
        'autotools 建置（例如 OpenSSL 的）會指定它的 configure 程式，並依平台傳入選項：',
    "`replaceList` patches the extracted source once, for every target. A `configure` build can also patch each target's copy: `sourceReplaceList(target, depPaths)` runs after the source is copied into the target's build directory, and its `paths` are relative to that directory.":
        '`replaceList` 會為所有目標修補一次解壓縮後的原始碼。`configure` 建置還可以修補每個目標的副本：`sourceReplaceList(target, depPaths)` 會在原始碼被複製到目標的建置目錄後執行，它的 `paths` 是相對於該目錄的路徑。',
    'Every hook, with its arguments: [crossbind.build.js](/reference/config/crossbind-build/), and the `state` and `target` they receive: [Build state and targets](/reference/config/build-state/). Making a library package of your own: [Publishing a library](/guide/publishing-a-library/).':
        '所有 hook 及其引數：[crossbind.build.js](/reference/config/crossbind-build/)；hook 接收的 `state` 和 `target`：[建置狀態與目標](/reference/config/build-state/)。製作你自己的函式庫套件：[發布套件](/guide/publishing-a-library/)。',
    'Anti-patterns': '反模式',
    'Replacing the build runner with `build: async (state)` where `getBuildParams` would do: you re-implement what crossbind already does. Override flags first.':
        '在 `getBuildParams` 就夠用的情況下，用 `build: async (state)` 取代建置執行器：你會重新實作 crossbind 已經做好的事。請先覆寫選項。',
    "A project's settings in `~/.crossbind/config.json`: it is this machine's, and CI does not have it. They go in `crossbind.config.js`.":
        '把專案的設定寫在 `~/.crossbind/config.json` 中：這個檔案屬於這台機器，CI 上沒有它。這些設定應該寫在 `crossbind.config.js` 中。',
    'Emscripten flags in both `targetSpecs` and `getBuildParams`: pick one place.':
        '同時在 `targetSpecs` 和 `getBuildParams` 中設定 Emscripten 選項：請只選一處。',
    'Editing the extracted upstream source by hand instead of with `replaceList`: a `replaceList` patch holds across version bumps, a hand edit does not.':
        '手動編輯解壓縮後的上游原始碼，而不是使用 `replaceList`：`replaceList` 修補在版本升級後依然有效，手動編輯則不會。',
};
