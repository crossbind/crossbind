// The reference's "Packaging and testing" page (src/reference/pages/extension-api/packaging.js) in Chinese (Taiwan), keyed by its English.
export default {
    Group: '群組',
    'Extension categories': '擴充功能類別',
    'Choose one `crossbind.category` ID for the feature your extension exposes. The catalog derives the group from that ID. Community packages with a missing or unknown ID appear under Other. Add search terms to npm `keywords`.':
        '依照擴充功能提供的功能選擇一個 `crossbind.category` ID。目錄會根據該 ID 決定群組。沒有 ID 或 ID 無法辨識的社群套件會列在「其他」下。請將搜尋字詞加入 npm 的 `keywords`。',
    'Packaging and testing': '封裝與測試',
    "What an extension's package holds, and how to test it.": '擴充功能的套件包含哪些內容，以及如何測試它。',
    "What an extension's package holds, and how it is tested.": '擴充功能的套件包含哪些內容，以及測試它的方式。',
    'The package': '套件',
    "An extension's `package.json`:": '擴充功能的 `package.json`：',
    'names it `@<scope>/extension-<name>`, or `crossbind-extension-<name>` without a scope;':
        '把它命名為 `@<scope>/extension-<name>`，沒有範圍（scope）時則為 `crossbind-extension-<name>`；',
    'exports the descriptor at the package root and the page functions through `./page`;':
        '在套件的根匯出描述元，並透過 `./page` 匯出頁面函式；',
    'lists the native sources in `files`;': '在 `files` 中列出原生原始碼；',
    'names the crossbind versions it works with as a peer dependency of `crossbind`;':
        '以 `crossbind` 的對等依賴寫明它適用的 crossbind 版本；',
    'has the keyword `crossbind-extension`, by which npm finds extensions;':
        '帶有關鍵字 `crossbind-extension`，npm 憑它找到擴充功能；',
    'has the license of the code it carries, its own and any it wraps, as an SPDX expression.':
        '以 SPDX 運算式寫明它所附帶程式碼的授權，包括它自己的程式碼和它包裝的任何程式碼。',
    'Install a packed copy in a clean project to check that the package root exposes the descriptor and the page entry has its types.':
        '把封裝好的副本安裝到一個乾淨的專案中，檢查套件的根是否提供描述元，以及頁面進入點是否帶有型別。',
    "Its `crossbind.extension.js` gives the extension's `contract`, as [Versions](/reference/extension-api/descriptor/#versions) says. The native code an extension builds from is in the package, pinned with it; a build downloads none.":
        '它的 `crossbind.extension.js` 給出擴充功能的 `contract`，如[版本](/reference/extension-api/descriptor/#versions)所述。擴充功能建置所用的原生程式碼都在套件中，隨套件一起固定版本；建置不會下載任何原生程式碼。',
    '`{create} -- <name> Extension` scaffolds one, `crossbind-extension-<name>`, from `examples/app-extension`.':
        '`{create} -- <name> Extension` 會從 `examples/app-extension` 產生一個名為 `crossbind-extension-<name>` 的擴充功能。',
    Testing: '測試',
    "Native code has its checks in an app: the page calls the extension's functions and checks what they answer, on each platform the extension takes. crossbind's own run in `e2e/desktop-app`, whose page checks the clipboard on macOS, Linux, Windows, the iOS Simulator and the Android emulator, and the page's requests through extensions of its own that take the roles `page-dialogs`, `page-permissions`, `page-downloads` and `page-navigation`, with functions of the roles' names: a download saved and one cancelled, without a dialog, and navigations of the top frame and a frame refused, each of the page that made it. Its probe extension takes every part an extension adds to an app, as its page checks: C beside C++, with folders and macros of its own, an Apple app's Info.plist key, an iOS app's privacy reasons, an Android app's permission, manifest elements and resources, `invoke()`, `onStart` before the window, `onWindow`'s window, the app's, `appId()`, `onPage` with the page each call comes from, a hook of a role it does not hold, which the host refuses, the window's `onClose`, `onActive`, `onQuitRequest`, macOS's `onReopen`, the files of its type and the https links of its site, which reach it as the app's own reach the page, its route, a body and a file in its ranges, with the page that asks, calls with messages, cancels and bytes, of its C++ and on Android of its Java, the files it carries, the Dock's menu, the user activities and quick action taps it hands the app's delegates, as the system does, the host's notification center, as a notification is shown and answered, the push token and a silent push, and its events through `registry.events()`, for every page, for the page in front, for one page and held, as a desktop page opens a second window and the probe sees each close. It serves origins of the role `project` too, whose proxy fetches the built page from the run's endpoint, as from a dev server, and the page opens one in its window: what the page gets there, the roles of its calls, the tokens, frames and navigations of each origin, the origin's end and its storage when served again, the host's `fetch()` and the proxy. `e2e/app-page-requests` keeps the host's own, whose dialogs its run answers as the app's user would, on Linux and Windows. The JavaScript is unit-tested as any package's.":
        '原生程式碼在應用程式中接受檢查：頁面呼叫擴充功能的函式並檢查它們的回應，在擴充功能支援的每個平台上都是如此。crossbind 自己的擴充功能在 `e2e/desktop-app` 中執行，它的頁面會在 macOS、Linux、Windows、iOS 模擬器和 Android 模擬器上檢查剪貼簿，並透過它自己的、接手 `page-dialogs`、`page-permissions`、`page-downloads` 和 `page-navigation` 角色並帶有以這些角色命名之函式的擴充功能，檢查頁面的請求：一次儲存的下載和一次取消的下載（都沒有對話框），以及頂層框架和某個框架被拒絕的導覽，每一項都來自發出它的頁面。它的 probe 擴充功能使用擴充功能能為應用程式加入的每個部分，並由其頁面逐一檢查：與 C++ 並存的 C，帶有自己的資料夾和巨集；Apple 應用程式的 Info.plist 鍵、iOS 應用程式的隱私權理由、Android 應用程式的權限、資訊清單元素和資源；`invoke()`、視窗出現之前的 `onStart`、`onWindow` 取得的視窗（即應用程式的視窗）、`appId()`、帶有每個呼叫來源頁面的 `onPage`、宿主會拒絕的、它並未擔任之角色的 hook、視窗的 `onClose`、`onActive`、`onQuitRequest`、macOS 的 `onReopen`；它的類型的檔案和它的網站的 https 連結，它們會像應用程式自己的檔案和連結到達頁面那樣到達它；它的路由，以範圍回應的主體和檔案，以及發出請求的頁面；帶有訊息、取消和位元組的呼叫，來自它的 C++，以及在 Android 上來自它的 Java；它附帶的檔案、Dock 選單、它像系統那樣交給應用程式 delegate 的使用者活動和快速動作點按、宿主的通知中心（在顯示通知和回應通知時）、推播權杖和靜默推播，以及它透過 `registry.events()` 傳送的事件：傳給每個頁面、傳給位於最前面的頁面、傳給某個頁面以及被保留的事件，此時桌面頁面會開啟第二個視窗，probe 會看到每個視窗關閉。它也提供 `project` 角色的來源，其代理伺服器會像從開發伺服器那樣，從本次執行的端點取得建置好的頁面，頁面會在自己的視窗中開啟這樣的一個來源：頁面在那裡取得的內容、其呼叫的角色、每個來源的權杖、框架和導覽、來源的結束以及再次提供時的儲存空間、宿主的 `fetch()` 和代理伺服器。`e2e/app-page-requests` 保留宿主自己的擴充功能，在 Linux 和 Windows 上，它的執行會像應用程式的使用者那樣回應其對話框。JavaScript 則像任何套件的 JavaScript 一樣進行單元測試。',
};
