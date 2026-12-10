// The guide's "Writing an extension" page (src/guide/pages/writing-an-extension.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Writing an extension': '撰寫擴充功能',
    'Give an app a native function its host lacks, as a package any crossbind app lists: its shape, its steps and its checks.':
        '以任何 crossbind 應用程式都能列出的套件形式，為應用程式提供其宿主缺少的原生函式：它的結構、步驟和檢查。',
    "An extension adds functions to an app's host, which its page calls by name on every platform the extension takes. Write one when an app needs something of the device, as the clipboard, a sensor or a system dialog, that the web's own API cannot do in the system webview, or does worse.":
        '擴充功能會為應用程式的宿主加入函式，應用程式的頁面可以在擴充功能支援的每個平台上依名稱呼叫這些函式。當應用程式需要用到裝置的某種能力（例如剪貼簿、感測器或系統對話框），而網頁自己的 API 在系統 webview 中做不到或做得較差時，就撰寫一個擴充功能。',
    'What it is, and when': '擴充功能是什麼，何時使用',
    'An extension is a package that:': '擴充功能是這樣一個套件：',
    "adds functions to an app's host, which its page calls by name, on every platform it takes;":
        '為應用程式的宿主加入函式，頁面可以在它支援的每個平台上依名稱呼叫這些函式；',
    'builds from sources it carries, with no download;': '從它附帶的原始碼建置，不需要下載；',
    'checks every option the page gives, and rejects what it refuses with what mends it;':
        '檢查頁面傳入的每個選項，拒絕它不接受的選項，並說明如何修正；',
    'has page-side checks that pass in an app on each of its platforms.': '帶有頁面端的檢查，並在它支援的每個平台上的應用程式中通過。',
    "For C or C++ the page calls as a library, with no host of its own, publish the library instead ([Publishing a library](/guide/publishing-a-library/)). For code of one app alone, keep the extension in the app's repository and list it in its `crossbind.config.js` with `root` its folder, as a package would give. For the packages of another package manager, which a project declares and imports as it does Conan's, write a package source, which needs no app ([Package sources](/reference/extension-api/libraries/#package-sources)).":
        '如果頁面把 C 或 C++ 當作函式庫來呼叫，而不需要宿主參與，請改為發布函式庫（[發布套件](/guide/publishing-a-library/)）。如果程式碼只屬於一個應用程式，請把擴充功能放在應用程式的儲存庫中，並在應用程式的 `crossbind.config.js` 中列出它，把 `root` 設為它的資料夾，就像套件會提供的那樣。如果要支援另一個套件管理器的套件（專案像使用 Conan 的套件一樣宣告並匯入它們），請撰寫一個套件來源，它不需要應用程式（[套件來源](/reference/extension-api/libraries/#package-sources)）。',
    'The package': '套件',
    "`{create} -- <name> Extension` makes a start: `crossbind-extension-<name>`, with one function every platform compiles from `native/<name>.cpp`, the page's module and types, and a README, named after the project.":
        '`{create} -- <name> Extension` 會建立一個起點：`crossbind-extension-<name>`，其中包含一個每個平台都會從 `native/<name>.cpp` 編譯的函式、頁面的模組和型別，以及一個以專案命名的 README。',
    "Compare it with crossbind's [clipboard extension](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard):":
        '可以把它與 crossbind 的[剪貼簿擴充功能](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard)對照：',
    "Every platform compiles `app.sources`, so a source there that calls a platform's code needs that code on every platform. An extension that takes some platforms alone gives its sources per platform, the entry among them; on a platform it gives none, the page's call rejects as the host has no such function: say so in the README.":
        '每個平台都會編譯 `app.sources`，因此其中呼叫某個平台程式碼的原始檔，需要該程式碼在每個平台上都存在。只支援部分平台的擴充功能要依平台提供原始檔（包括進入點原始檔）；在它沒有提供原始檔的平台上，由於宿主沒有這樣的函式，頁面的呼叫會被拒絕：請在 README 中說明這一點。',
    Steps: '步驟',
    'The [Extension API](/reference/extension-api/descriptor/) is the contract in full; the steps are the order of the work:':
        '[擴充功能 API](/reference/extension-api/descriptor/) 是完整的約定；下面的步驟是工作的順序：',
    "**Name it.** Lowercase letters and digits, from a letter, dashes between. Look on npm for the keyword `crossbind-extension` first, so two extensions do not take one name, which stops an app that lists both: crossbind keeps `app`, `events`, `windows`, `crossbind` and those that start with `page-`, one named as a role of the host's stops the build, and one named as an extension of the host's takes its place. Give it `contract: 11`, the version of the contract it is written for, and `replaces` for each role of the host's it takes.":
        '**命名。**使用小寫字母和數字，以字母開頭，中間用連字號分隔。先在 npm 上搜尋關鍵字 `crossbind-extension`，避免兩個擴充功能使用同一個名稱，否則同時列出兩者的應用程式會停止建置：crossbind 保留了 `app`、`events`、`windows`、`crossbind` 以及以 `page-` 開頭的名稱，與宿主的某個角色同名的擴充功能會讓建置停止，而與宿主的某個擴充功能同名的擴充功能會取代它。為它設定 `contract: 11`（它所針對的約定版本），並為它接管的宿主的每個角色設定 `replaces`。',
    "**Write the shared C++.** The entry registers each function as `<name>.<function>`, which the app checks as it starts, checks the options, and hands the call to the platform's code. A function that waits, as one that reads a file, goes `inBackground()`; one that calls the platform's UI goes `onMainThread()`, which runs it after what waits there, or through the Java on Android. What the extension starts as the app runs it starts in `onStart`, and what it keeps for a page it lets go of in `onPage`.":
        '**撰寫共用的 C++。**進入點會把每個函式註冊為 `<name>.<function>`（應用程式在啟動時會檢查這些註冊），檢查選項，並把呼叫交給平台的程式碼。需要等待的函式（例如讀取檔案的函式）使用 `inBackground()`；呼叫平台 UI 的函式使用 `onMainThread()`，它會在主執行緒上已排入的工作之後執行，在 Android 上則透過 Java 執行。擴充功能在應用程式執行時要啟動的內容在 `onStart` 中啟動，為某個頁面保留的內容在 `onPage` 中釋放。',
    '**Write each platform.** Each answers the call once, from any thread. A failure rejects with `crossbind: ` and what happened; a function never does nothing.':
        '**撰寫各平台的程式碼。**每個平台都要對呼叫回應一次，可以在任何執行緒上進行。失敗時以 `crossbind: ` 加上發生的情況拒絕；函式絕不能什麼都不做。',
    "**Declare what each platform links and takes** in `crossbind.extension.js`, never by editing the app's generated projects: its folders of includes and macros, frameworks, libraries and entitlements, an Apple app's Info.plist keys, as a usage description with a reason the extension's options take from the app, an iOS app's privacy reasons, an Android app's permissions, manifest elements and resources, and in `app.licenses` the code of others it carries. An iOS app extension, as a widget, is a target the descriptor declares in `app.ios.targets`, whose own sources Xcode compiles apart from the host's.":
        '**在 `crossbind.extension.js` 中宣告每個平台連結和需要的內容**，絕不要透過編輯應用程式產生的專案來達成：include 和巨集所在的資料夾、框架、函式庫和權利（entitlement），Apple 應用程式的 Info.plist 鍵（例如使用說明，其理由由擴充功能的選項從應用程式取得），iOS 應用程式的隱私理由，Android 應用程式的權限、資訊清單元素和資源，以及在 `app.licenses` 中宣告它附帶的他人程式碼。iOS App 延伸功能（例如小工具）是描述元在 `app.ios.targets` 中宣告的目標，Xcode 會把它自己的原始碼與宿主的原始碼分開編譯。',
    "**Write the page's module and types.** Each function checks its arguments before it calls `invoke`, so a wrong type fails at once, with the extension's name.":
        '**撰寫頁面的模組和型別。**每個函式在呼叫 `invoke` 之前會先檢查引數，這樣錯誤的型別會立即失敗，並帶上擴充功能的名稱。',
    "**Try it in an app.** `npm pack` it, and `crossbind add` the tarball in an app, which installs it and lists it in the app's `crossbind.config.js`; then build each platform: `crossbind app build -p macos`, `linux`, `windows`, `ios` and `android`. Linux and Windows build in crossbind's Docker images. A build sees the project's `paths.base` alone, its folder unless set, so a package linked in from beside the app, as a workspace's, takes `paths: { base: '..' }` or above both; a packed tarball installed into the app takes nothing.":
        "**在應用程式中試用。**用 `npm pack` 打包它，並在應用程式中用 `crossbind add` 加入該 tarball，這會安裝它並把它列入應用程式的 `crossbind.config.js`；然後建置每個平台：`crossbind app build -p macos`、`linux`、`windows`、`ios` 和 `android`。Linux 和 Windows 會在 crossbind 的 Docker 映像檔中建置。建置只看得到專案的 `paths.base`（未設定時為專案資料夾），因此從應用程式旁連結進來的套件（例如工作區中的套件）需要設定 `paths: { base: '..' }` 或更上層的目錄；打包成 tarball 並安裝到應用程式中的則不需要。",
    "**Check it.** The app's page calls each function and checks its answer, on each platform: on the desktop with `crossbind app dev`, on iOS in the Simulator and on Android in the emulator. crossbind's own extensions have their checks in `e2e/desktop-app/src/main.js`, as `checkClipboard`. How crossbind checks its own: [Testing](/reference/extension-api/packaging/#testing).":
        '**驗證。**在每個平台上，由應用程式的頁面呼叫每個函式並檢查其回傳結果：桌面上用 `crossbind app dev`，iOS 上用 iOS 模擬器，Android 上用 Android 模擬器。crossbind 自己的擴充功能把檢查寫在 `e2e/desktop-app/src/main.js` 中，例如 `checkClipboard`。crossbind 如何檢查自己的擴充功能：[測試](/reference/extension-api/packaging/#testing)。',
    "**Publish.** `npm publish` with the package's license as its SPDX expression, the keyword `crossbind-extension`, `crossbind` as a peer dependency of the versions it was checked with, and `crossbind.category` naming the heading crossbind.dev's Extensions page lists it under: `geo`, `image`, `database`, `crypto`, `network`, `text`, `compression`, `system`, `links`, `webview`, `publishing`, `installers`, `integrations`, `languages` or `sources`. Publish from CI with `npm publish --provenance`, or through a trusted publisher, for the page's Provenance mark.":
        '**發布。**用 `npm publish` 發布，套件的授權寫成 SPDX 運算式，加上關鍵字 `crossbind-extension`，把 `crossbind` 設為對等依賴套件（peer dependency）並寫上驗證過的版本，再用 `crossbind.category` 指定 crossbind.dev 擴充功能頁面要把它列在哪個標題下：`geo`、`image`、`database`、`crypto`、`network`、`text`、`compression`、`system`、`links`、`webview`、`publishing`、`installers`、`integrations`、`languages` 或 `sources`。若要在頁面上取得「Provenance」標記，請在 CI 中用 `npm publish --provenance` 發布，或透過受信任的發布者（trusted publisher）發布。',
    'Beyond functions': '函式之外',
    'An extension takes more than calls, through the same registry, each with its section in the Extension API:':
        '透過同一個 registry，擴充功能能處理的不只是呼叫，每一項在擴充功能 API 中都有對應的章節：',
    'URLs the page loads, as `<img>` and `<video>` do: `registry.route()`, [Routes](/reference/extension-api/routes/#routes).':
        '頁面載入的 URL（例如 `<img>` 和 `<video>` 載入的）：`registry.route()`，[路由](/reference/extension-api/routes/#routes)。',
    "Progress before an answer, and the page's cancel: `call.send()`, `call.onCancel()`, [Messages, cancels and bytes](/reference/extension-api/messages/).":
        '回傳結果之前的進度，以及頁面的取消：`call.send()`、`call.onCancel()`，[訊息、取消與位元組](/reference/extension-api/messages/)。',
    "What it starts as the app runs, the app's windows, pages, state before its user, quit and reopening: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [The native side](/reference/extension-api/native/).":
        '應用程式執行時它要啟動的內容，以及應用程式的視窗、頁面、在使用者面前的狀態、結束和重新開啟：`onStart`、`onWindow`、`onWindowClosed`、`onPage`、`onActive`、`onClose`、`onQuitRequest`、`onQuit`、`onReopen`，[原生端](/reference/extension-api/native/)。',
    'Events the page listens for: `registry.events()`, [The native side](/reference/extension-api/native/).':
        '頁面監聽的事件：`registry.events()`，[原生端](/reference/extension-api/native/)。',
    'Launches, and the links, files, user activities and quick actions the system opens the app with: `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, with what the descriptor declares, [Launches and links](/reference/extension-api/links/#launches-and-links).':
        '啟動，以及系統用來開啟應用程式的連結、檔案、使用者活動和快速動作：`onLaunch`、`onOpenUrl`、`onOpenFiles`、`onUserActivity`、`onShortcutItem`，以及描述元所宣告的內容，[啟動與連結](/reference/extension-api/links/#launches-and-links)。',
    'Notifications and push on iOS and macOS: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [Notifications and push](/reference/extension-api/links/#notifications-and-push).':
        'iOS 和 macOS 上的通知與推播：`onNotification`、`addNotificationCategories()`、`registerForPush()`、`onPushToken`、`onPushTokenFailure`、`onPushMessage`，[通知與推播](/reference/extension-api/links/#notifications-and-push)。',
    "The page's navigations, downloads, drops, dialogs, permissions and file inputs: the hooks of the role of each, which an extension takes from the host's with `replaces`, [The page's requests](/reference/extension-api/page/#the-page-s-requests).":
        '頁面的瀏覽、下載、拖放、對話框、權限和檔案輸入：各自角色的 hook，擴充功能用 `replaces` 從宿主接管這些角色，[頁面的請求](/reference/extension-api/page/#the-page-s-requests)。',
    "What one of the host's own does, as its tray: `replaces`, [The host's own extensions](/reference/extension-api/host/#the-host-s-own-extensions).":
        '宿主自己的某個擴充功能所做的事（例如系統匣）：`replaces`，[宿主自己的擴充功能](/reference/extension-api/host/#the-host-s-own-extensions)。',
    'Files the app carries for it, as models: `app.files`, `registry.files()`, [What an extension is](/reference/extension-api/descriptor/#what-an-extension-is).':
        '應用程式為它附帶的檔案（例如模型）：`app.files`、`registry.files()`，[什麼是擴充功能](/reference/extension-api/descriptor/#what-an-extension-is)。',
    'A store the app is published to, or what installs a desktop app: `publisher`, `installer`, [Publishers](/reference/extension-api/publishers/#publishers), [Installers](/reference/extension-api/publishers/#installers).':
        '應用程式上架的商店，或安裝桌面應用程式的程式：`publisher`、`installer`，[發布器](/reference/extension-api/publishers/#publishers)、[安裝程式](/reference/extension-api/publishers/#installers)。',
    'A command of `crossbind app`: `commands`, [Commands](/reference/extension-api/publishers/#commands).':
        '`crossbind app` 的指令：`commands`，[指令](/reference/extension-api/publishers/#commands)。',
    'A widget, a share extension or a notification service of an iOS app, and the App Group it shares with the app: `app.ios.targets`, [iOS app extensions](/reference/extension-api/mobile/#ios-app-extensions).':
        'iOS 應用程式的小工具、分享延伸功能或通知服務延伸功能，以及它與應用程式共用的 App Group：`app.ios.targets`，[iOS App 延伸功能](/reference/extension-api/mobile/#ios-app-extensions)。',
    "What the system hands an app at launch reaches the owner the descriptor names: a scheme, a file type, a site, a user activity's type or a quick action has one owner, the app or one extension, and an extension that declares one calls its hook. What the host keeps for itself, [What the host keeps](/reference/extension-api/limits/#what-the-host-keeps) lists.":
        '系統在啟動時交給應用程式的內容，會到達描述元所指定的所有者：一個 scheme、檔案類型、網站、使用者活動類型或快速動作只有一個所有者，也就是應用程式或某一個擴充功能，宣告了它的擴充功能會呼叫相應的 hook。宿主為自己保留的內容請見[宿主保留的內容](/reference/extension-api/limits/#what-the-host-keeps)。',
    'Before you publish': '發布之前',
    "Every option the page gives is checked in C++, and in the page's module.": '頁面傳入的每個選項都在 C++ 和頁面的模組中經過檢查。',
    'Each call is answered once on every path, a failure as well.': '每個呼叫在每條路徑上都只回應一次，失敗時也是如此。',
    "Nothing holds up the module's thread.": '沒有任何內容阻塞模組的執行緒。',
    "Nothing reaches beyond what the page could do itself without the app's opt-in in the extension's options.":
        '如果應用程式沒有在擴充功能的選項中明確選擇啟用，擴充功能不會做超出頁面本身能力範圍的事。',
    'Each platform the README names has passed its page-side checks.': 'README 中列出的每個平台都已通過頁面端的檢查。',
    'The package carries every source it builds from, and no binary; `app.licenses` names the code of others in it.':
        '套件附帶了建置所需的全部原始碼，不含任何二進位檔；`app.licenses` 列出了其中他人的程式碼。',
    "The extension gives the `contract` it is written for, and `replaces` for each role of the host's it takes.":
        '擴充功能給出了它所針對的 `contract`，並為它接管的宿主的每個角色給出了 `replaces`。',
    "Each hook does its work on the thread its section names, and hands what the page should hear of on through `registry.events()`, with `hold()` where it may come before the page listens, as a launch's does.":
        '每個 hook 都在其章節所指定的執行緒上工作，並透過 `registry.events()` 把頁面應該知道的內容傳下去；對於可能在頁面開始監聽之前到來的內容（例如啟動時的內容），使用 `hold()`。',
    'Each scheme, file type, site, user activity type and quick action the extension owns is in its descriptor, and the hook that gets them is called on each platform the system hands them over on.':
        '擴充功能擁有的每個 scheme、檔案類型、網站、使用者活動類型和快速動作都寫在它的描述元中，而且在系統會交出它們的每個平台上，接收它們的 hook 都會被呼叫。',
    'The files it carries are its own, inside its folder, with no link.': '它附帶的檔案都是它自己的，位於它的資料夾內，沒有連結。',
};
