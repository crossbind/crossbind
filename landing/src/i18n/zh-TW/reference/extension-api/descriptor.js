// The reference's "Descriptor and roles" page (src/reference/pages/extension-api/descriptor.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Extension descriptors': '擴充功能描述元',
    'Import the package root in the build config and call its default export.': '在建置設定中匯入套件的根，並呼叫它的預設匯出。',
    'Import the package root in the build config and call its default export. The returned descriptor states what this extension supplies and which extensions it needs.':
        '在建置設定中匯入套件的根，並呼叫它的預設匯出。傳回的描述元說明該擴充功能提供什麼，以及它需要哪些擴充功能。',
    'A native app part': '應用程式的原生部分',
    'Stable extension name used in diagnostics, `without` and extension commands.':
        '在診斷、`without` 和擴充功能指令中使用的穩定擴充功能名稱。',
    'Absolute package folder for the extension’s files.': '擴充功能檔案所在的套件資料夾的絕對路徑。',
    'Other extensions this one brings. Declare the packages it imports as dependencies.':
        '該擴充功能帶入的其他擴充功能。把它匯入的套件宣告為依賴套件。',
    'Platforms where the extension works.': '該擴充功能可以運作的平台。',
    'Options received from the project.': '從專案接收的選項。',
    'Contributions to a channel opened by another extension. An app opens `app:part`.':
        '對另一個擴充功能所開放之通道的貢獻。應用程式開放 `app:part`。',
    '`contract` names the version of this API the extension is written for. This crossbind takes versions `13` to `15`. Name the oldest one that has everything the extension uses, so it builds with as many crossbind versions as it can.':
        '`contract` 寫明擴充功能所針對的此 API 版本。此 crossbind 支援版本 `13` 到 `15`。請寫明包含擴充功能所用全部功能的最舊版本，這樣擴充功能就能用盡可能多的 crossbind 版本建置。',
    'The oldest version this crossbind takes.': '此 crossbind 支援的最舊版本。',
    'Adds `usePage()` and `nativePart()` to the [native code](/reference/extension-api/native/), `assets`, `hybridManifests` and `window.hybrid` to the [Android part](/reference/extension-api/mobile/), `inStore` to [a part](/reference/extension-api/descriptor/#parts) and `output()` to [a command](/reference/extension-api/publishers/#commands).':
        '為[原生程式碼](/reference/extension-api/native/)新增 `usePage()` 和 `nativePart()`，為 [Android 部分](/reference/extension-api/mobile/)新增 `assets`、`hybridManifests` 和 `window.hybrid`，為[部分](/reference/extension-api/descriptor/#parts)新增 `inStore`，為[指令](/reference/extension-api/publishers/#commands)新增 `output()`。',
    'Adds `tv` and the Java class `BackHolder` to the [Android part](/reference/extension-api/mobile/), and `optIn: false` to [an output](/reference/extension-api/api/#the-api). The `install` of a [package source](/reference/extension-api/libraries/#package-sources) receives `libraries`, those the project links.':
        '為 [Android 部分](/reference/extension-api/mobile/)新增 `tv` 和 Java 類別 `BackHolder`，為[輸出](/reference/extension-api/api/#the-api)新增 `optIn: false`。[套件來源](/reference/extension-api/libraries/#package-sources)的 `install` 會收到 `libraries`，也就是專案所連結的函式庫。',
    'On any other version the build stops and says what to update: the extension or crossbind. An extension that also works with versions from before a breaking change lists them, as in `contract: [12, 13]`. To use a newer function only where the host has it, check `#if CROSSBIND_EXTENSION_CONTRACT >= 15` in C++ and `Extension.CONTRACT` in Java. [The contract](/guide/using-extensions/#contract) says which changes raise the version.':
        '遇到其他任何版本時，建置會停止，並說明需要更新擴充功能還是 crossbind。如果擴充功能也能用於破壞性變更之前的版本，請將它們一併列出，例如 `contract: [12, 13]`。若只想在宿主具備某個較新的函式時才使用它，請在 C++ 中檢查 `#if CROSSBIND_EXTENSION_CONTRACT >= 15`，在 Java 中檢查 `Extension.CONTRACT`。哪些變更會提高版本號，請參閱[約定](/guide/using-extensions/#contract)。',
    'Parts and roles': '部分和角色',
    'Set `roles` to the roles a part implements. If a part takes `tray` only on macOS, other platforms keep the host’s tray. Set `app:part.options` to a JSON value or return one from a function of `{ platform, app, project }`. The native entry reads it through `registry.options()`. A part that updates the app provides `update`. List third-party code in `bundled` so `crossbind licenses` can include it.':
        '把 `roles` 設為該部分實作的角色。如果某個部分只在 macOS 上擔任 `tray` 角色，其他平台會保留宿主的系統匣。把 `app:part.options` 設為一個 JSON 值，或從以 `{ platform, app, project }` 為參數的函式中傳回它。原生進入點透過 `registry.options()` 讀取它。更新應用程式的部分提供 `update`。在 `bundled` 中列出第三方程式碼，讓 `crossbind licenses` 能包含它們。',
    'A build for a store that updates its apps itself leaves out an extension whose part has `update`. To have another part there instead, give it as `inStore` beside `update`.':
        '為自行更新應用程式的商店建置時，會移除部分中帶有 `update` 的擴充功能。要在那裡改用另一個部分，請在 `update` 旁以 `inStore` 提供它。',
    'Put shared files under `sources` and platform-specific files under `macos`, `linux`, `windows`, `ios` or `android`. A platform may add `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` and `maven` as appropriate. See [mobile parts](/reference/extension-api/mobile/), [native code](/reference/extension-api/native/) and [page requests](/reference/extension-api/page/).':
        '把共用檔案放在 `sources` 下，把平台專用檔案放在 `macos`、`linux`、`windows`、`ios` 或 `android` 下。平台可以視需要加入 `frameworks`、`libraries`、`plist`、`entitlements`、`manifest` 和 `maven`。請參閱[行動裝置部分](/reference/extension-api/mobile/)、[原生程式碼](/reference/extension-api/native/)和[頁面請求](/reference/extension-api/page/)。',
    "On macOS and iOS, `localizedPlist` gives a text of the `plist` in the app’s other languages, as `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. The build writes those of the languages `app({ languages })` lists.":
        "在 macOS 和 iOS 上，`localizedPlist` 用應用程式的其他語言提供 `plist` 中的文字，例如 `{ tr: { NSLocalNetworkUsageDescription: '…' } }`。建置會寫入 `app({ languages })` 所列語言的文字。",
    'In `app:part`, use `ios.swiftPackages` for Swift products pinned to an exact version, `ios.xcodeSources` for Swift files compiled in the app target and `android.strings` for public identifiers in Android resources.':
        '在 `app:part` 中，使用 `ios.swiftPackages` 指定固定版本的 Swift 產品，使用 `ios.xcodeSources` 指定在應用程式目標中編譯的 Swift 檔案，使用 `android.strings` 設定 Android 資源中的公開識別碼。',
    'Other contributions': '其他貢獻',
    '[Archives, recipes and package sources](/reference/extension-api/libraries/).':
        '[封存檔、配方和套件來源](/reference/extension-api/libraries/)。',
    '[Source files and bindings](/reference/extension-api/languages/).':
        '[原始檔和綁定](/reference/extension-api/languages/)。',
    '[Build and serve a page](/reference/extension-api/languages/#integrations).':
        '[建置並提供頁面](/reference/extension-api/languages/#integrations)。',
    'Describe a platform’s machines and toolchain.': '描述平台的機器和工具鏈。',
    'Return one command as an array of strings for each step. The step supplies `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (names only), `hasNetwork` and `isHeavy`. For package sources, `step.sourceRoot` gives a stable `{ host, container }` mount that covers the store and the work directory. A persistent runner can use it in place of the separate mounts. The runner decides how to mount tools and whether heavy jobs must take turns. The app extension requires `runner.usesDocker = true` for its local Docker image builds. It can read its own `settings`. These are omitted when serializing the step. A runner that transfers files sets `runner.transfersFiles = true` so package sources must declare the store folders to return. A runner that handles `step.cache` (the local directory and sccache variable names) sets `runner.supportsSccache = true`. An optional `runner.describe(settings, { exec, hasImage })` returns lines for `crossbind doctor`.':
        '為每個步驟傳回一個指令，形式為字串陣列。步驟提供 `image`、`argv`、`cwd`、`env`、`mounts`、`tools`、`secrets`（僅名稱）、`hasNetwork` 和 `isHeavy`。對於套件來源，`step.sourceRoot` 提供一個穩定的 `{ host, container }` 掛載，涵蓋套件存放區和工作目錄。長期執行的執行器可以用它代替各個單獨的掛載。如何掛載工具、繁重的工作是否必須輪流執行，由執行器決定。應用程式擴充功能要求 `runner.usesDocker = true`，用於它在本機建置 Docker 映像檔。執行器可以讀取自己的 `settings`，序列化步驟時會省略這些設定。傳輸檔案的執行器會設定 `runner.transfersFiles = true`，因此套件來源必須宣告要取回的套件存放區資料夾。處理 `step.cache`（本機目錄和 sccache 變數名稱）的執行器會設定 `runner.supportsSccache = true`。選用的 `runner.describe(settings, { exec, hasImage })` 傳回供 `crossbind doctor` 顯示的行。',
    '[Build files for selected targets](/reference/extension-api/api/).': '[為所選目標建置檔案](/reference/extension-api/api/)。',
    '[Make a distribution file](/reference/extension-api/publishers/#installers).':
        '[產生散布檔案](/reference/extension-api/publishers/#installers)。',
    '[Send files or a project](/reference/extension-api/publishers/).':
        '[傳送檔案或專案](/reference/extension-api/publishers/)。',
    '[Add commands](/reference/extension-api/publishers/#commands) under the extension name.':
        '在擴充功能名稱下[加入指令](/reference/extension-api/publishers/#commands)。',
    'Declare settings the extension reads on this machine.': '宣告擴充功能在這台機器上讀取的設定。',
    'Describe keys the project can manage with `crossbind key`.': '描述專案可以用 `crossbind key` 管理的金鑰。',
};
