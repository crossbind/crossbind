// The guide's "Extensions" page (src/guide/pages/using-extensions.js) in Chinese (Taiwan), keyed by its English.
export default {
    'What an extension of a crossbind app is, how to add, replace, leave out or write one, what it reaches and what the contract promises.':
        'crossbind 應用程式的擴充功能是什麼、如何加入、取代、移除或撰寫擴充功能、它能存取什麼，以及約定承諾了什麼。',
    "Almost everything a crossbind app does beyond running your page and native code comes from npm packages: the dialogs, the menus, the updater, the installers, the store uploads. Yours use the same contract, so you can add to an app, replace a part or take one out. [The catalog](/extensions/) lists crossbind's own.":
        '除了執行你的頁面和原生程式碼之外，crossbind 應用程式所做的幾乎一切都來自 npm 套件：對話框、選單、更新程式、安裝程式、商店上傳。你的擴充功能使用同樣的約定，所以你可以為應用程式加入功能、取代某個部分或移除某個部分。[目錄](/extensions/)列出了 crossbind 自己的擴充功能。',
    'What an extension is': '什麼是擴充功能',
    "A package with three parts: a descriptor the build reads, native code the app's host compiles in, and functions your page imports. Below is a whole one, from `examples/app-extension`.":
        '一個由三個部分組成的套件：建置時讀取的描述元、應用程式宿主編譯進去的原生程式碼，以及你的頁面匯入的函式。以下是一個完整的擴充功能，來自 `examples/app-extension`。',
    'The build reads the descriptor with your config and compiles the sources into the app. A call from the page goes by name, `starter.greet`, to the function the extension registered, with JSON values and bytes either way.':
        '建置會連同你的設定一起讀取描述元，並把原始碼編譯進應用程式。頁面發出的呼叫會依名稱（`starter.greet`）送到擴充功能註冊的函式，雙向都可以傳遞 JSON 值和位元組。',
    'Code that is the same everywhere goes in `app:part.sources`. What one platform needs goes under `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` or `app:part.android`, in Objective-C, Swift, Java or Kotlin where that is what the platform speaks.':
        '各平台共用的程式碼放在 `app:part.sources` 中。某個平台需要的程式碼放在 `app:part.macos`、`app:part.ios`、`app:part.linux`、`app:part.windows` 或 `app:part.android` 下，可以用該平台使用的語言撰寫，例如 Objective-C、Swift、Java 或 Kotlin。',
    Descriptor: '描述元',
    'Native code': '原生程式碼',
    'Page functions': '頁面函式',
    'Your config': '你的設定',
    'Your page': '你的頁面',
    'Add one': '加入擴充功能',
    '`crossbind add` installs the package with your package manager and lists it in your config. The next build compiles it in.':
        '`crossbind add` 會用你的套件管理器安裝這個套件，並在你的設定中列出它。下一次建置會把它編譯進去。',
    "Only the extensions `extensions` lists are built in, with those they bring and the host's own; nothing loads at run time. An extension's options are its call's, as `shell({ openPath: ['logs'] })` gives the host's `shell` one.":
        "只有 `extensions` 中列出的擴充功能（連同它們帶來的擴充功能和宿主自己的擴充功能）會被建置進去；執行時不會載入任何擴充功能。擴充功能的選項就是呼叫它時傳入的引數，例如 `shell({ openPath: ['logs'] })` 為宿主的 `shell` 設定了一個選項。",
    "A build checks each extension as the config loads, before anything compiles, and what they give together, as their Info.plist keys and Android manifests, as it writes each platform's project. In Docker it sees the project's workspace root, and a package linked in from outside it, as a sibling folder's, read-only.":
        '建置會在載入設定時（在編譯任何內容之前）檢查每個擴充功能，並在寫出各平台的專案時檢查它們共同提供的內容，例如它們的 Info.plist 鍵和 Android 資訊清單。在 Docker 中，它以唯讀方式看到專案的工作區根目錄，以及從它外部連結進來的套件（例如同層資料夾中的套件）。',
    'Replace one': '取代擴充功能',
    "Each default holds roles. Take a role with `roles` and the default gives up that role alone: here `menu` keeps the menus and notifications while this extension answers `tray.set` and `tray.remove`, and the page's code stays as it is. The `page-*` extensions are roles too: a browser-like app takes `page-navigation` to decide where its pages go.":
        '每個預設擴充功能都擔任若干角色。用 `roles` 接手某個角色後，預設擴充功能只會讓出這一個角色：在這裡，`menu` 仍然負責選單和通知，而這個擴充功能負責回應 `tray.set` 和 `tray.remove`，頁面的程式碼保持不變。`page-*` 擴充功能也是角色：類似瀏覽器的應用程式可以接手 `page-navigation`，自行決定頁面要前往哪裡。',
    "Or give an extension the name of a default other than a `page-*` one: it takes that default's whole place, with a warning. This is how to replace a store or an installer, with an extension named `google-play`, `dmg` and so on.":
        '或者，給擴充功能取一個和某個預設擴充功能（`page-*` 除外）相同的名稱：它會完全取代那個預設擴充功能，並發出警告。取代商店或安裝程式就是用這個方式，例如使用名為 `google-play`、`dmg` 等的擴充功能。',
    'Leave one out': '移除擴充功能',
    "Its native code, commands, stores and installers go with it. A setting that nothing would honor stops the build: `without: ['links']` beside `app({ urlSchemes })` is an error. Name unwanted packagers in `without` as well.":
        "它的原生程式碼、指令、商店和安裝程式都會一起移除。沒有任何擴充功能能執行的設定會讓建置停止：在設定了 `app({ urlSchemes })` 的同時使用 `without: ['links']` 會產生錯誤。不需要的封裝器也請在 `without` 中列出。",
    'Write one': '撰寫擴充功能',
    'The template is the extension above, ready to rename; [Writing an extension](/guide/writing-an-extension/) takes it from a name to a publish. Publish it with the npm keyword `crossbind-extension` so others can [find it](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).':
        '範本就是上面的擴充功能，改個名字就能使用；[撰寫擴充功能](/guide/writing-an-extension/)會帶你從命名一路走到發布。發布時請加上 npm 關鍵字 `crossbind-extension`，讓其他人能[找到它](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension)。',
    'On the Extensions page': '在擴充功能頁面上',
    'The [Extensions page](/extensions/) lists every package npm finds by the keyword `crossbind-extension` whose latest version takes `crossbind` as a peer dependency, as npm serves it when the site is built: its name, its description and its repository, none of its README and none of its code. Deprecating it on npm takes it off the page.':
        '[擴充功能頁面](/extensions/)列出 npm 透過關鍵字 `crossbind-extension` 找到、且最新版本將 `crossbind` 作為 peer 相依性的每個套件，內容與建置網站時 npm 提供的一致：名稱、說明和儲存庫，不含 README，也不含任何程式碼。在 npm 上將其標記為棄用（deprecate）後，它就會從頁面上移除。',
    'Name the heading it goes under in its `package.json`, as `crossbind.category`: `geo`, `image`, `database`, `crypto`, `network`, `text` or `compression` for a library, `system`, `links` or `webview` for what an app does, `publishing` or `installers` for how it ships, `integrations`, `languages` or `sources` for a tool. Any other goes under Other.':
        '在其 `package.json` 中以 `crossbind.category` 寫明它所屬的標題：函式庫用 `geo`、`image`、`database`、`crypto`、`network`、`text` 或 `compression`，應用程式功能用 `system`、`links` 或 `webview`，應用程式分發用 `publishing` 或 `installers`，工具用 `integrations`、`languages` 或 `sources`。其他任何值都歸入「其他」。',
    '**Community** marks every package crossbind did not publish, which crossbind does not review.':
        '**社群**標記所有不是 crossbind 發布的套件，crossbind 不會審查它們。',
    '**Provenance** marks one npm holds a provenance attestation for: a CI workflow built it from its public repository. Publishing from CI with `npm publish --provenance`, or through a trusted publisher, gives it one.':
        '**來源證明**標記 npm 保有來源證明的套件：它由 CI 工作流程從其公開儲存庫建置。在 CI 中以 `npm publish --provenance` 發布，或透過受信任的發布者（trusted publisher）發布，即可取得來源證明。',
    "**Outdated** marks one whose `crossbind` range takes neither the site's version nor the stable release it leads to.":
        '**已過時**標記 `crossbind` 版本範圍既不包含網站的版本、也不包含它將通往的穩定版的套件。',
    'What it reaches': '它能存取什麼',
    'An extension reaches what the defaults do, through the same calls. The [Extension API](/reference/extension-api/descriptor/) describes each in full.':
        '擴充功能能透過同樣的呼叫，存取預設擴充功能所能存取的一切。[擴充功能 API](/reference/extension-api/descriptor/) 詳細說明了每一項。',
    '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, each with what it declares, as `app:part.urlSchemes`':
        '`onOpenUrl`、`onOpenFiles`、`onUserActivity`、`onShortcutItem`，各自需要宣告對應的內容，例如 `app:part.urlSchemes`',
    '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, each with `roles` under `app:part`':
        '`onNavigation`、`onHttpAuthentication`、`onDownload`、`onDrop`、`onPageDialog`、`onPagePermission`、`onFileInput`，各自需要 `app:part` 下的 `roles`',
    "`packager`, `publisher`, `commands`, each with an `api` in place of crossbind's own modules":
        '`packager`、`publisher`、`commands`，各自取得一個 `api`，用來取代 crossbind 自己的模組',
    'The contract': '約定',
    "An extension names the contract version it is written for, `contract: 13`, and a build stops on one it does not take: [Versions](/reference/extension-api/descriptor/#versions) lists what each one added. The contract is the [Extension API](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` and Android's `dev.crossbind.app.Extension` and `ExtensionHost`; nothing else of crossbind's is part of it.":
        '擴充功能會寫明它所針對的約定版本（`contract: 13`），遇到不支援的版本時建置會停止：[版本](/reference/extension-api/descriptor/#versions)列出了每個版本新增的內容。約定包括[擴充功能 API](/reference/extension-api/descriptor/)、`<crossbind/extension.h>`、`<crossbind/app.h>`，以及 Android 的 `dev.crossbind.app.Extension` 和 `ExtensionHost`；crossbind 的其他任何部分都不屬於約定。',
    'Additions raise the newest version, and extensions written for older ones keep building. A breaking change raises the oldest version too: until crossbind 2.0.0 it may come in any release, marked as breaking in the notes; from 2.0.0 only in a major version.':
        '新增的內容會提高最新的版本號，為舊版本撰寫的擴充功能仍可繼續建置。破壞性變更也會提高最舊的版本號：在 crossbind 2.0.0 之前，它可能出現在任何版本中，並在版本資訊中標示為破壞性變更；從 2.0.0 起，只會出現在主要版本中。',
    'Good to know': '值得了解',
    '**Some enter only where asked.** Those that open the app, as `links` and `files`, stay out of a build unless the config asks for them, and the updater, the stores, quick actions and Handoff only once you add them.':
        '**有些只在需要時才加入。** 會開啟應用程式的擴充功能，例如 `links` 和 `files`，除非設定要求，否則不會進入建置；更新程式、商店、快速動作和 Handoff 只有在你加入後才會加入。',
    "**What stays in the host.** The windows, the app's folders, quitting, events, calls by name and handing links and files to their owners: a page imports these from `@crossbind/extension-app/page`. Extensions can use the underlying functions from `@crossbind/core-app-page`.":
        '**留在宿主中的部分。**視窗、應用程式的資料夾、結束、事件、依名稱呼叫，以及把連結和檔案交給負責它們的處理者：頁面從 `@crossbind/extension-app/page` 匯入這些功能。擴充功能可以使用 `@crossbind/core-app-page` 中的底層函式。',
    '**Compiled in, not loaded.** Adding or removing one takes a rebuild, and nothing loads at run time, so what an app ships is what its config listed.':
        '**編譯進應用程式，而不是在執行時載入。**加入或移除擴充功能都需要重新建置，執行時不會載入任何東西，所以應用程式發布的內容就是它的設定中列出的內容。',
    "**Yours to vet.** An extension's native code runs in your app's process with your app's rights. crossbind has not reviewed the ones others publish under [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): read one as you would any native dependency.":
        '**需要你自己審查。**擴充功能的原生程式碼會以你的應用程式的權限，在應用程式的行程中執行。crossbind 沒有審查他人以 [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension) 發布的擴充功能：請像對待任何原生依賴一樣閱讀它的程式碼。',
    '**Leave one out for what an app exposes, not for size:** the defaults add little ([measured](/guide/performance/#size)).':
        '**移除擴充功能是為了控制應用程式公開的功能，而不是為了縮小體積：**預設擴充功能增加的體積很小（[實測數據](/guide/performance/#size)）。',
    '**A TypeScript page** reads the defaults\' types with `/// <reference types="@crossbind/extension-app/app" />`, as it reads `vite/client`\'s, because a bundler plugin puts `@crossbind/extension-app/page` together.':
        '**TypeScript 頁面**會透過 `/// <reference types="@crossbind/extension-app/app" />` 讀取預設擴充功能的型別，就像讀取 `vite/client` 的型別一樣，因為 `@crossbind/extension-app/page` 是由打包工具外掛組合起來的。',
    Extensions: '擴充功能',
};
