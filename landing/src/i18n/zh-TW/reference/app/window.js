// The reference's "Identity and window" page (src/reference/pages/app/window.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Identity and window': '識別與視窗',
    "The app's name, identity, window, windows, icon and what the app holds.": '應用程式的名稱、識別、視窗、更多視窗、圖示，以及應用程式附帶的內容。',
    'The settings of `app()` that name an app and shape its window: its identity, its window and other windows, its icon, and what it carries.':
        '`app()` 中為應用程式命名並設定其視窗的設定：它的識別、視窗和其他視窗、圖示，以及它附帶的內容。',
    'Every setting': '所有設定',
    'The bundle id of a macOS or iOS app and the application id of an Android app, which takes no hyphens.':
        'macOS 或 iOS 應用程式的 Bundle ID，以及 Android 應用程式的應用程式 ID（不能含有連字號）。',
    '`dev.crossbind.<general.name>`, on Android with an underscore for each hyphen':
        '`dev.crossbind.<general.name>`，在 Android 上每個連字號換成底線',
    'The Apple team that signs an iOS app ([iOS](/reference/app/ios-and-android/#ios)).':
        '簽署 iOS 應用程式的 Apple 團隊（[iOS](/reference/app/ios-and-android/#ios)）。',
    '`XCODE_DEVELOPMENT_TEAM` of `~/.crossbind/config.json`': '`~/.crossbind/config.json` 中的 `XCODE_DEVELOPMENT_TEAM`',
    "The name the app shows: its window's title, its macOS menus, its Windows file description and the label under its icon on iOS and Android. Text without a quotation mark, a backslash or a control character ([The window](#the-window)).":
        '應用程式顯示的名稱：視窗標題、macOS 選單、Windows 檔案描述，以及 iOS 和 Android 上圖示下方的標籤。文字中不能含有引號、反斜線或控制字元（[視窗](#the-window)）。',
    "The line a macOS app's About panel and a Windows executable's details show, text as `name` is.":
        'macOS 應用程式的「關於」面板和 Windows 執行檔的詳細資料中顯示的那一行文字，規則與 `name` 相同。',
    none: '無',
    "One of Apple's app categories, as `public.app-category.<category>` names them: macOS shows the app under it, and a Linux menu under the freedesktop category closest to it ([The window](#the-window)).":
        'Apple 的應用程式類別之一，名稱與 `public.app-category.<category>` 中的寫法相同：macOS 會把應用程式列在該類別下，Linux 選單則把它列在最接近的 freedesktop 類別下（[視窗](#the-window)）。',
    'The desktop window: the size of its page, its limits, whether it resizes and opens full screen, and its background color ([The window](#the-window)).':
        '桌面視窗：頁面的大小、大小限制、是否可以調整大小和以全螢幕開啟，以及背景顏色（[視窗](#the-window)）。',
    "The program and its arguments that build the page where no integration finds the tool by its config file, as `['node', 'build.mjs']` or `['bun', 'build.bun.mjs']`. It comes before any tool's config ([The tool](/reference/cli/app/#tool)).":
        "在沒有任何整合能透過設定檔找到工具時，用來建置頁面的程式及其引數，例如 `['node', 'build.mjs']` 或 `['bun', 'build.bun.mjs']`。它優先於任何工具的設定（[工具](/reference/cli/app/#tool)）。",
    'The schemes whose links open the app, as `myapp://…` ([Links](/reference/app/links/#links)).':
        '其連結會開啟應用程式的 scheme，例如 `myapp://…`（[連結](/reference/app/links/#links)）。',
    'The types of files the app opens ([Files](/reference/app/links/#files)).':
        '應用程式能開啟的檔案類型（[檔案](/reference/app/links/#files)）。',
    "The https links of the app's sites that open it on iOS and Android ([The app's sites](/reference/app/links/#the-app-s-sites)).":
        '在 iOS 和 Android 上會開啟應用程式的應用程式網站 https 連結（[應用程式的網站](/reference/app/links/#the-app-s-sites)）。',
    'The user activities an iOS or macOS app continues, as Handoff does ([User activities](/reference/app/links/#user-activities)).':
        'iOS 或 macOS 應用程式可以接續的使用者活動，就像「接力」那樣（[使用者活動](/reference/app/links/#user-activities)）。',
    "The quick actions a long press of an iOS or Android app's icon shows ([Quick actions](/reference/app/links/#quick-actions)).":
        '長按 iOS 或 Android 應用程式的圖示時顯示的快速動作（[快速動作](/reference/app/links/#quick-actions)）。',
    'The devices the page may use through `getUserMedia()` and `navigator.geolocation`, each with the reason iOS shows when it asks ([Devices](/reference/app/page/#devices)).':
        '頁面可以透過 `getUserMedia()` 和 `navigator.geolocation` 使用的裝置，每一項都附有 iOS 詢問時顯示的理由（[裝置](/reference/app/page/#devices)）。',
    "The origins beyond the app's own whose pages load in the app, as `{ load: ['https://docs.example.com'] }`; any other link opens in the browser ([Security](/reference/app/security/)).":
        "除了應用程式自己的來源之外，其頁面可以在應用程式中載入的來源，例如 `{ load: ['https://docs.example.com'] }`；其他任何連結都會在瀏覽器中開啟（[安全性](/reference/app/security/)）。",
    "Whether an iOS app uses encryption that export rules do not exempt: `false` for none or only the system's, as HTTPS, and `true` for its own. A legal statement, so it has no default ([iOS](/reference/app/ios-and-android/#ios)).":
        'iOS 應用程式是否使用了出口管制規定未豁免的加密：不使用加密或只使用系統的加密（例如 HTTPS）時為 `false`，使用自己的加密時為 `true`。這是一項法律聲明，因此沒有預設值（[iOS](/reference/app/ios-and-android/#ios)）。',
    "Apple's reasons for the required reason API an iOS app calls, by category: `fileTimestamp`, `systemBootTime`, `diskSpace`, `activeKeyboards` and `userDefaults` ([iOS](/reference/app/ios-and-android/#ios)).":
        'iOS 應用程式呼叫要求說明理由的 API 時所用的 Apple 理由，依類別給出：`fileTimestamp`、`systemBootTime`、`diskSpace`、`activeKeyboards` 和 `userDefaults`（[iOS](/reference/app/ios-and-android/#ios)）。',
    "`multipleWindows`, whether an iPad's user and the page open more windows, and `appGroup`, the App Group the app shares with the app extensions its extensions add ([iOS](/reference/app/ios-and-android/#ios)).":
        '`multipleWindows`：iPad 使用者和頁面能否開啟更多視窗；`appGroup`：應用程式與其擴充功能加入的 App 延伸功能共用的 App Group（[iOS](/reference/app/ios-and-android/#ios)）。',
    '`{ multipleWindows: false }`, and the App Group `group.<id>`':
        '`{ multipleWindows: false }`，以及 App Group `group.<id>`',
    '`sandbox`, whether a macOS app runs in the App Sandbox, which the Mac App Store takes alone ([The App Sandbox](/reference/app/installers/#the-app-sandbox)).':
        '`sandbox`：macOS 應用程式是否在 App Sandbox 中執行，Mac App Store 只接受這樣的應用程式（[App Sandbox](/reference/app/installers/#the-app-sandbox)）。',
    "The project's files and folders the app carries for its own native code, read-only ([What the app holds](#what-the-app-holds)).":
        '應用程式為自己的原生程式碼附帶的專案檔案和資料夾，唯讀（[應用程式附帶的內容](#what-the-app-holds)）。',
    "A square PNG, at best 1024 × 1024, from which the build makes each platform's icon ([The icon](#the-icon)).":
        '一張正方形 PNG，最好是 1024 × 1024，建置會用它產生各平台的圖示（[圖示](#the-icon)）。',
    "the system's": '系統預設的',
    "The installers a desktop build makes: of crossbind's, `dmg`, `deb`, `tar-gz`, `nsis`, `zip` and `msix`, and of its extensions'. A name that is no installer stops the build ([Installers](/reference/app/installers/#installers)).":
        '桌面建置產生的安裝程式：crossbind 內建的 `dmg`、`deb`、`tar-gz`、`nsis`、`zip` 和 `msix`，以及其擴充功能提供的安裝程式。不是安裝程式的名稱會讓建置停止（[安裝程式](/reference/app/installers/#installers)）。',
    "each of the platform's, but `msix`": '該平台的所有安裝程式，`msix` 除外',
    'The stores `crossbind app upload`, `release` and `store` go to, in order ([Stores](/reference/app/stores/)).':
        '`crossbind app upload`、`release` 和 `store` 依序作用的商店（[應用程式商店](/reference/app/stores/)）。',
    'the store that goes first for the platform': '該平台排在第一位的商店',
    "An extension's settings are its call's, as `updater({ url, publicKey })`, `msix({ name, publisher, publisherDisplayName })`, `shell({ openPath })` and `instance({ single })`. A setting given to `app()` that neither crossbind nor an extension the config lists reads stops the build.":
        '擴充功能的設定寫在它自己的呼叫中，例如 `updater({ url, publicKey })`、`msix({ name, publisher, publisherDisplayName })`、`shell({ openPath })` 和 `instance({ single })`。傳給 `app()` 的設定如果 crossbind 和設定中列出的擴充功能都不讀取，建置就會停止。',
    'The window': '視窗',
    "`app({ name })` in `crossbind.config.js` is the name the app shows: its window's title, its macOS menus, its Windows file description and the label under its icon on iOS and Android; without it, the app shows `general.name`. A Windows app's executable also carries `package.json`'s version, which Windows takes as up to four numbers from 0 to 65535 and a prerelease part, as 1.2.3-beta.1. `app({ copyright })` is the line a macOS app's About panel and a Windows executable's details show. `app({ category })`, one of Apple's app categories (`developer-tools`, `games`, `puzzle-games` and the rest of `public.app-category.*`), is the one macOS shows the app under, and a Linux menu shows it under the freedesktop main category closest to it: Development for `developer-tools`, Game for any of the games, Utility for those with none of their own. `app({ window })` sizes the desktop window, and colors what the app shows behind its page:":
        '`crossbind.config.js` 中的 `app({ name })` 是應用程式顯示的名稱：視窗標題、macOS 選單、Windows 檔案描述，以及 iOS 和 Android 上圖示下方的標籤；沒有它時，應用程式會顯示 `general.name`。Windows 應用程式的執行檔還帶有 `package.json` 中的版本，Windows 會把它讀成最多四個介於 0 到 65535 之間的數字加上發行前部分，例如 1.2.3-beta.1。`app({ copyright })` 是 macOS 應用程式的「關於」面板和 Windows 執行檔的詳細資料中顯示的那一行文字。`app({ category })` 是 Apple 的應用程式類別之一（`developer-tools`、`games`、`puzzle-games` 以及 `public.app-category.*` 中的其他類別），macOS 會把應用程式列在該類別下，Linux 選單則把它列在最接近的 freedesktop 主類別下：`developer-tools` 對應 Development，各種遊戲類別對應 Game，沒有對應類別的則歸入 Utility。`app({ window })` 設定桌面視窗的大小，並為應用程式在頁面後方顯示的內容設定顏色：',
    "The sizes are the page's, in whole pixels up to 16384, whatever frame the window adds around it; a display too small for the window holds it to its own size. The window opens in the middle of the screen, at 1024 × 768 without `width` and `height`, resizes unless `resizable` is false, and shrinks and grows to any size without `minWidth`, `minHeight`, `maxWidth` and `maxHeight`, which need a window that resizes. `fullscreen: true` opens it full screen, which macOS's View menu leaves; on Windows and Linux the app gives no way out of it. An option the build cannot honour stops it, naming the option.":
        '這些尺寸是頁面的尺寸，以整數像素為單位，最大 16384，不包括視窗在其周圍加上的邊框；如果顯示器太小，放不下視窗，視窗會被限制在顯示器的大小之內。視窗會在螢幕中央開啟，沒有 `width` 和 `height` 時為 1024 × 768；除非 `resizable` 為 false，否則視窗可以調整大小；沒有 `minWidth`、`minHeight`、`maxWidth` 和 `maxHeight` 時，視窗可以縮放到任意大小，這些選項要求視窗可以調整大小。`fullscreen: true` 會以全螢幕開啟視窗，可以透過 macOS 的「View」選單離開；在 Windows 和 Linux 上，應用程式不提供離開全螢幕的方法。建置無法滿足的選項會讓建置停止，並指出該選項。',
    "`titleBar: 'hidden'` lays a macOS app's page under its title bar: the title and the bar's background go, and its buttons stay at the window's top left, over the page, which draws its own toolbar there and leaves them room. The page moves the window by an element of `data-crossbind-drag`, as a window without a frame does. Windows and Linux keep their title bar; `'visible'`, the default, keeps it on macOS as well.":
        "`titleBar: 'hidden'` 會把 macOS 應用程式的頁面鋪到標題列下面：標題和標題列的背景會消失，按鈕則留在視窗左上角、覆蓋在頁面上，頁面在那裡繪製自己的工具列，並為這些按鈕留出空間。頁面透過帶有 `data-crossbind-drag` 的元素移動視窗，與無邊框視窗相同。Windows 和 Linux 會保留它們的標題列；預設值 `'visible'` 在 macOS 上也會保留標題列。",
    "`backgroundColor`, as `#rrggbb`, is what the app shows until its page paints, and behind a page without a background of its own: in the window on the desktop, and from the launch screen on iOS and Android, where the system bars' icons turn light on a dark color and dark on a light one. Without it, each platform shows its own. A page that follows the system's light and dark appearance gives two, `{ light: '#f2f2f2', dark: '#1e1e1e' }`: an iOS or Android app shows the one of the appearance the system has, from its launch screen on and as the system switches, and a desktop the light one.":
        "`backgroundColor`（形式為 `#rrggbb`）是應用程式在頁面繪製之前，以及在沒有自己背景的頁面後方顯示的顏色：桌面上顯示在視窗中，iOS 和 Android 上則從啟動畫面開始顯示，系統列的圖示在深色上會變成淺色，在淺色上則變成深色。沒有它時，各平台會顯示自己的預設顏色。跟隨系統淺色和深色外觀的頁面可以給出兩個值 `{ light: '#f2f2f2', dark: '#1e1e1e' }`：iOS 或 Android 應用程式從啟動畫面開始顯示與系統目前外觀對應的顏色，並隨系統切換而切換，桌面則顯示淺色的那一個。",
    'On the desktop the page shows an element full screen with `element.requestFullscreen()`, as in a browser: the window fills the screen until the page leaves it. On Windows and Linux a menu bar the page set stays above the element.':
        '在桌面上，頁面可以像在瀏覽器中一樣，用 `element.requestFullscreen()` 以全螢幕顯示某個元素：視窗會填滿螢幕，直到頁面離開全螢幕。在 Windows 和 Linux 上，頁面設定的選單列會保留在該元素上方。',
    "A macOS app opens with the app, Edit, View and Window menus every Mac app has, so ⌘C, ⌘V, ⌘Z, ⌘A, ⌘W and ⌘Q reach it, and the page may set its own ([Menus](/reference/js/app/#menus)). The host's extensions answer the page's requests, and an extension may take their roles:":
        'macOS 應用程式開啟時帶有每個 Mac 應用程式都有的應用程式選單，以及「Edit」、「View」和「Window」選單，因此 ⌘C、⌘V、⌘Z、⌘A、⌘W 和 ⌘Q 都能作用，頁面也可以設定自己的選單（[選單](/reference/js/app/#menus)）。宿主的擴充功能負責回應頁面的請求，擴充功能可以接手它們的角色：',
    "`alert()`, `confirm()` and `prompt()` show as the system's own dialogs, titled with the app's name, and the page waits for their answer, as in a browser; a page of an origin an extension serves gets them titled with that origin's label, as a project's name, and they close as the origin ends; `beforeunload` never asks, and the page leaves at once. A file input shows the system's picker. The host's `page-dialogs` and `page-files` show them ([The page's requests](/reference/extension-api/page/#the-page-s-requests)).":
        '`alert()`、`confirm()` 和 `prompt()` 會顯示成系統自己的對話框，標題是應用程式的名稱，頁面會像在瀏覽器中一樣等待對話框的回應；如果頁面的來源由某個擴充功能提供，標題則是該來源的標籤（例如專案的名稱），而且對話框會在該來源結束時關閉；`beforeunload` 從不詢問，頁面會立即離開。檔案輸入會顯示系統的選擇器。宿主的 `page-dialogs` 和 `page-files` 負責顯示它們（[頁面的請求](/reference/extension-api/page/#the-page-s-requests)）。',
    "A download the page starts, such as an `<a download>` link, asks where to save: in a save panel on macOS, in the system's export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder, and on Windows WebView2 shows its own downloads. The host's `page-downloads` saves them ([Downloads](/reference/extension-api/page/#downloads)).":
        '頁面發起的下載（例如 `<a download>` 連結）會詢問要儲存到哪裡：在 macOS 上是儲存面板，在 iOS 上是系統的匯出表單，在 Android 上是系統的儲存選擇器。在 Linux 上，下載會存到使用者的「下載」資料夾；在 Windows 上，WebView2 會顯示自己的下載介面。宿主的 `page-downloads` 負責儲存它們（[下載](/reference/extension-api/page/#downloads)）。',
    "On Android, while the keyboard shows, Back takes it down first. Otherwise Back goes to the newest listener of the page's `back.take()` while one holds it ([The app's functions](/reference/js/app/#the-app-s-functions)); with none, it goes back in the page's history first, and leaves the app when there is none. Once an origin an extension served has ended, the app's page that shows holds none of that origin's history, behind or ahead of it, so Back on it leaves the app ([Origins](/reference/extension-api/routes/#origins)).":
        '在 Android 上，鍵盤顯示時，返回鍵會先收起鍵盤。否則，只要頁面的 `back.take()` 有監聽者，返回鍵就會交給最新的監聽者（[應用程式的函式](/reference/js/app/#the-app-s-functions)）；沒有監聽者時，會先在頁面的瀏覽記錄中返回，沒有瀏覽記錄時則離開應用程式。擴充功能所提供的來源結束後，顯示出來的應用程式頁面不再保留該來源的任何瀏覽記錄（無論在它之前還是之後），因此在這個頁面上按返回鍵會離開應用程式（[來源](/reference/extension-api/routes/#origins)）。',
    'An app that cannot start, for want of the WebView2 Runtime or of a file it carries, writes why to its output; a desktop app its user opened says so in a message box as well.':
        '因缺少 WebView2 Runtime 或它附帶的某個檔案而無法啟動的應用程式，會把原因寫到它的輸出中；由使用者開啟的桌面應用程式還會用訊息方塊說明。',
    'More windows': '更多視窗',
    "A desktop page opens more windows of the app's own pages with `crossbind/app`'s `windows`, as an iPad page does where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)), as [More windows](/guide/windows/#more) shows.":
        '桌面頁面可以用 `crossbind/app` 的 `windows` 為應用程式自己的頁面開啟更多視窗，在 `app({ ios: { multipleWindows } })` 允許的情況下，iPad 頁面也可以（[iOS](/reference/app/ios-and-android/#ios)），請見[更多視窗](/guide/windows/#more)。',
    "A window opens in front with the page at its `path`, `/` by default, which may carry a query and a hash, and with these options beside it, its own, as `app({ window })`'s are the first window's:":
        '視窗會在最前面開啟，顯示位於其 `path`（預設為 `/`，可以帶有查詢字串和雜湊）的頁面，並帶有下列屬於它自己的選項，就像 `app({ window })` 的選項屬於第一個視窗一樣：',
    '`title`, `app({ name })` by default.': '`title`，預設為 `app({ name })`。',
    "`width` and `height`, 1024 × 768 by default, `minWidth`, `minHeight`, `maxWidth` and `maxHeight`, the page's, in whole pixels, with `resizable` and `fullscreen`, as `app({ window })` takes them; and `backgroundColor`, `app({ window })`'s by default.":
        '`width` 和 `height`（預設為 1024 × 768）、`minWidth`、`minHeight`、`maxWidth` 和 `maxHeight`，都是頁面的尺寸，以整數像素為單位，以及 `resizable` 和 `fullscreen`，與 `app({ window })` 的寫法相同；還有 `backgroundColor`，預設為 `app({ window })` 的值。',
    "`x` and `y` together, the place of the window's frame from the top left of the main screen, without which it opens in the middle of the screen.":
        '`x` 和 `y` 要一起使用，表示視窗邊框相對於主螢幕左上角的位置；沒有它們時，視窗會在螢幕中央開啟。',
    "`alwaysOnTop`, which keeps it above the other apps' windows.": '`alwaysOnTop`，讓視窗保持在其他應用程式的視窗之上。',
    '`frame: false`, which takes its title bar and its buttons away.': '`frame: false`，移除標題列和按鈕。',
    "`titleBar: 'hidden'`, as `app({ window })` takes it: a macOS page under the title bar, whose buttons stay. Windows and Linux keep their title bar and list it in `ignored`, and a window without a frame, which has none, refuses it.":
        "`titleBar: 'hidden'`，與 `app({ window })` 的寫法相同：macOS 頁面鋪到標題列下面，標題列的按鈕會保留。Windows 和 Linux 會保留它們的標題列，並把這個選項列入 `ignored`；無邊框視窗本來就沒有標題列，會拒絕這個選項。",
    "`parent`, the id of a window it stays above, and minimizes and closes with; and `modal`, which with a parent makes it a sheet of the parent's on macOS, and on Windows and Linux a window its parent takes no input under until it closes.":
        '`parent`：一個視窗的 id，新視窗會保持在該視窗之上，並隨它一起最小化和關閉；`modal`：與 parent 一起使用時，在 macOS 上會讓新視窗成為父視窗的表單（sheet），在 Windows 和 Linux 上則讓父視窗在新視窗關閉之前不接受任何輸入。',
    "`name`, of the app's own: a name already open brings that window to the front, and opens no other.":
        '`name`：由應用程式自己命名；如果同名的視窗已經開啟，就把那個視窗帶到最前面，不再開啟新的視窗。',
    "`open()` resolves with the window's `id` and the options its platform went without, `ignored`, as the window opens without them all the same: a Wayland compositor places a window and keeps it among the others itself, so `x`, `y` and `alwaysOnTop` go there; a macOS sheet stays where its parent shows it; and an iPad window takes its path, its title and its name alone. A path of another origin, an option it does not know, limits `app({ window })` would refuse and a modal window without a parent reject.":
        '`open()` 會解析為視窗的 `id`，以及其平台未能採用的選項 `ignored`，因為即使沒有這些選項，視窗照樣會開啟：Wayland 合成器會自行放置視窗，並安排它與其他視窗的堆疊順序，因此 `x`、`y` 和 `alwaysOnTop` 在那裡會被忽略；macOS 的表單會停留在父視窗顯示它的位置；iPad 視窗只採用路徑、標題和名稱。其他來源的路徑、它不認得的選項、`app({ window })` 會拒絕的大小限制，以及沒有父視窗的強制回應視窗，都會讓呼叫被拒絕。',
    "`windows.set()` changes the page's own window, or the window of an id given first, and resolves with what it went without, as `open()` does, a Wayland window's `center` among them. It takes `title`, the sizes and limits, `x` and `y` or `center`, which moves the window to the middle of its screen, `resizable`, `alwaysOnTop` and `fullscreen`. The others take the id of a window, or none for the page's own:":
        '`windows.set()` 會變更頁面自己的視窗，或第一個引數給出的 id 所對應的視窗，並像 `open()` 一樣解析為未能採用的選項，其中包括 Wayland 視窗的 `center`。它接受 `title`、尺寸和大小限制、`x` 和 `y` 或 `center`（把視窗移到所在螢幕的中央）、`resizable`、`alwaysOnTop` 和 `fullscreen`。其他函式接受視窗的 id，不傳時作用於頁面自己的視窗：',
    '`close()` closes a window as its user does, which an extension may keep open;':
        '`close()` 會像使用者那樣關閉視窗，擴充功能可以讓視窗保持開啟；',
    '`focus()` brings one to the front, restored if it was minimized; a Wayland compositor without the xdg-activation protocol, as Weston, does this for no window;':
        '`focus()` 會把視窗帶到最前面，如果已最小化則先還原；沒有 xdg-activation 協定的 Wayland 合成器（例如 Weston）不會為任何視窗這樣做；',
    '`minimize()` and `toggleMaximize()` do what they say.': '`minimize()` 和 `toggleMaximize()` 的作用就如其名稱所示。',
    '`windows.list()` gives the open windows, the oldest first, and `windows.current()` the page\'s own, each as `{ id, name, title, x, y, width, height, isMaximized, isMinimized, isFullscreen, isFocused }`. Every page hears of each window that opens and closes, as the events `window-opened` and `window-closed` of `{ id, name }`. The app\'s native code reaches each function by name with an extension\'s `invoke`, as `invoke("windows.open", ...)`, and names a window by its id, as its own call comes from no page\'s window.':
        '`windows.list()` 會回傳所有開啟的視窗（最早開啟的在前），`windows.current()` 回傳頁面自己的視窗，每個視窗的形式都是 `{ id, name, title, x, y, width, height, isMaximized, isMinimized, isFullscreen, isFocused }`。每個頁面都會透過 `window-opened` 和 `window-closed` 事件（`{ id, name }`）得知每個視窗的開啟和關閉。應用程式的原生程式碼可以用擴充功能的 `invoke` 依名稱呼叫每個函式，例如 `invoke("windows.open", ...)`，並依 id 指定視窗，因為它自己的呼叫不是來自任何頁面的視窗。',
    'A window without a frame moves as its page lets it: its user drags it by an element of `data-crossbind-drag`, and a double click there maximizes or restores it, as on a title bar, but for a press on what takes one, as a button, a link or a field, or within an element of `data-crossbind-drag="false"`. `windows.startDrag()` moves it from the page\'s own mousedown of the primary button, while that is down. [A window without a frame](/guide/windows/#frameless) draws one.':
        '無邊框視窗會依照頁面允許的方式移動：使用者透過帶有 `data-crossbind-drag` 的元素拖曳視窗，在那裡按兩下會將視窗最大化或還原，與標題列的行為一致；但按在本身會回應按壓的元素上（例如按鈕、連結或欄位），或按在帶有 `data-crossbind-drag="false"` 的元素內時除外。`windows.startDrag()` 會在頁面自己的主要按鈕 mousedown 事件中，於按鈕按住期間移動視窗。[無邊框視窗](/guide/windows/#frameless)示範了如何自行繪製標題列。',
    'Every window\'s page reaches the app\'s one module and its C++ state, but holds its objects alone: another page\'s handle reaches none of them, and a page that goes, as its window closes or it reloads, frees what it held. The pages talk to each other as pages of one origin do, through `BroadcastChannel` and the `storage` event of `localStorage`. `window.open()` and a link of `target="_blank"` open no window of the app\'s: one of the app\'s own pages opens nowhere, but on Android, whose WebView loads it in the page\'s place, and one of another origin goes to `page-navigation`, as [Security](/reference/app/security/) tells.':
        '每個視窗的頁面都能存取應用程式唯一的模組及其 C++ 狀態，但各自持有自己的物件：其他頁面的 handle 存取不到它們；頁面離開時（例如視窗關閉或重新載入），會釋放它所持有的內容。頁面之間會像同一來源的頁面一樣，透過 `BroadcastChannel` 和 `localStorage` 的 `storage` 事件溝通。`window.open()` 和 `target="_blank"` 的連結不會開啟應用程式的視窗：指向應用程式自己頁面的連結不會在任何地方開啟，但在 Android 上，WebView 會用它取代目前的頁面；指向其他來源的連結則交給 `page-navigation`，請見[安全性](/reference/app/security/)。',
    "The app quits as its last window closes, on every desktop. iOS sizes, places and closes an app's windows itself: an iPhone shows one window of an app, so `windows.open()` rejects there; `set()` takes the title alone; `close()` of the last window rejects, asking no extension, one of a window in the background brings it to the front as it closes, as iOS lets a window in front alone go, and the app's window used last takes the front from one that closes, where iOS would show the Home Screen; and `minimize()`, `toggleMaximize()` and `startDrag()` reject. From iOS 17 the page of a window in the background runs on while the app does, as a desktop window's hidden page does. An Android app shows its activity's one, and rejects every function of `windows`.":
        '在每個桌面平台上，最後一個視窗關閉時應用程式就會結束。iOS 會自行決定應用程式視窗的大小、位置和關閉：iPhone 只顯示應用程式的一個視窗，因此 `windows.open()` 在那裡會被拒絕；`set()` 只接受標題；對最後一個視窗呼叫 `close()` 會被拒絕，而且不詢問任何擴充功能；對背景中的視窗呼叫時，會先把它帶到最前面再關閉，因為 iOS 只允許關閉最前面的視窗；關閉視窗後，由應用程式最近使用的視窗來到最前面，否則 iOS 會顯示主畫面；`minimize()`、`toggleMaximize()` 和 `startDrag()` 會被拒絕。從 iOS 17 開始，只要應用程式在執行，背景中視窗的頁面就會繼續執行，就像桌面視窗被隱藏的頁面那樣。Android 應用程式只顯示其 activity 的那一個視窗，並拒絕 `windows` 的所有函式。',
    'The icon': '圖示',
    "`app({ icon })` names a square PNG, at best 1024 × 1024, and the build makes each platform's icon from it:":
        '`app({ icon })` 指定一張正方形 PNG，最好是 1024 × 1024，建置會用它產生各平台的圖示：',
    'macOS: `icon.icns` in the bundle, 16 to 1024 pixels, which the Dock and Finder show as the PNG is: a Mac icon keeps a transparent margin of its own.':
        'macOS：bundle 中的 `icon.icns`，16 到 1024 像素，Dock 和 Finder 會照 PNG 的原樣顯示它：Mac 圖示本身會保留透明的邊距。',
    "Windows: the executable's icon, 16 to 256 pixels, which Explorer, the taskbar and the window show.":
        'Windows：執行檔的圖示，16 到 256 像素，顯示在檔案總管、工作列和視窗中。',
    "Linux: the window's icon, 512 pixels, and the menu's, which the Debian package installs. GNOME on Wayland shows the menu's for the window too.":
        'Linux：視窗的圖示（512 像素），以及由 Debian 套件安裝的選單圖示。Wayland 上的 GNOME 也會用選單圖示作為視窗圖示。',
    'iOS: one 1024 × 1024 image, its transparent parts white, from which Xcode makes every size and whose corners iOS rounds: the App Store takes no transparent icon.':
        'iOS：一張 1024 × 1024 的圖片，透明部分會變成白色，Xcode 會用它產生所有尺寸，iOS 會為它加上圓角：App Store 不接受透明的圖示。',
    'Android: an adaptive icon, the whole PNG, its margin too, in the middle two thirds of a white square, which the launcher shapes.':
        'Android：一個自適應圖示，整張 PNG（包括其邊距）放在白色正方形中間三分之二的區域內，由啟動器決定其形狀。',
    "Without `app({ icon })` an app has the system's default icon. A path that names no square PNG stops the build. Each size is resampled from the PNG, so a small one blurs when enlarged.":
        '沒有 `app({ icon })` 時，應用程式會使用系統的預設圖示。路徑指向的不是正方形 PNG 時，建置會停止。每個尺寸都從該 PNG 重新取樣，因此較小的 PNG 放大後會變模糊。',
    'What the app holds': '應用程式附帶的內容',
    "A Linux app links Hermes into its executable and runs on the system's WebKitGTK; a Windows app links it in too and runs on the system's WebView2. An Android release APK carries the libraries of both ABIs, of which Google Play delivers one, and a Java side that R8, off by default, would shrink. What a sample app weighs on each platform is on [Performance and size](/guide/performance/#size).":
        'Linux 應用程式會把 Hermes 連結進它的執行檔，並在系統的 WebKitGTK 上執行；Windows 應用程式同樣把它連結進來，並在系統的 WebView2 上執行。Android 發行版 APK 附帶兩種 ABI 的函式庫，Google Play 只會提供其中一種；它還有一個 Java 端，R8 可以縮減它，但預設關閉。範例應用程式在各平台上的大小請見[效能與大小](/guide/performance/#size)。',
    Windows: 'Windows',
};
