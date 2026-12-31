// The guide's "Apps" page (src/guide/pages/apps.js) in Chinese (Taiwan), keyed by its English.
export default {
    Overview: '總覽',
    'Build a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code, and with no Node.js and no browser engine inside.':
        '把頁面建置成適用於 macOS、Linux、Windows、iOS 和 Android 的應用程式，無論是否包含原生程式碼，裡面都不含 Node.js，也不含瀏覽器引擎。',
    "crossbind builds a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code. The page runs in the system webview; any C++ or Rust it imports runs natively in the app's own process, with no Node.js and no browser engine of its own.":
        'crossbind 會把頁面建置成適用於 macOS、Linux、Windows、iOS 和 Android 的應用程式，無論是否包含原生程式碼。頁面在系統的 WebView 中執行；頁面匯入的 C++ 或 Rust 則在應用程式自己的行程中以原生方式執行，不含 Node.js，也不自帶瀏覽器引擎。',
    Setup: '設定',
    'Start from the template:': '從範本開始：',
    'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:':
        '或者，在現有的專案中安裝應用程式宿主，在 `extensions` 中以 `app()` 列出它，並把執行環境設定為 `app`：',
    "Keep `crossbind()` in the tool’s config. A direct `vite build` builds the website. `crossbind build` first asks the tool for the page, then builds the app. Put a custom command in `page`, for example `page: ['node', 'build.mjs']`. Use separate page and app folders. Your script controls any cleanup before it starts the bundler.":
        "在工具的設定中保留 `crossbind()`。直接執行 `vite build` 會建置網站。`crossbind build` 會先向工具要求頁面，再建置應用程式。把自訂指令放在 `page` 中，例如 `page: ['node', 'build.mjs']`。頁面和應用程式請使用不同的資料夾。啟動打包工具之前的任何清理都由你的指令碼控制。",
    "Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threads/). An object lives in the app's process while the page holds its handle, and an error keeps its own fields, such as `code`.":
        '和瀏覽器中的 [worker](/guide/threads/) 一樣，每次呼叫、`new` 和屬性讀取都會回傳 Promise。只要頁面還持有物件的 handle，該物件就會一直存在於應用程式的行程中；錯誤也會保留它自己的欄位，例如 `code`。',
    'Develop and build': '開發與建置',
    "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and a custom `page` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.":
        '在工具的開發伺服器上開啟這台機器的應用程式；Rollup、Rolldown 和自訂的 `page` 指令沒有開發伺服器，則使用 crossbind 自己的。編輯頁面會重新載入頁面；編輯原生程式碼會重新建置應用程式並再次開啟它。頁面的主控台輸出會顯示在終端機中。',
    'Writes the app and what installs it: `release/<name>.app` for both Apple silicon and Intel by default, signed ad hoc or with a [Developer ID](/reference/app/installers/#signing-a-macos-app), and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.':
        '產生應用程式及其安裝檔：在 macOS 上是 `release/<name>.app`（預設同時支援 Apple 晶片和 Intel，以臨時方式或用 [Developer ID](/reference/app/installers/#signing-a-macos-app) 簽署）及其 `.dmg`；在 Linux 上是一個資料夾及其 `.tar.gz` 和 `.deb`。',
    'The Linux app for x64 and arm64, from a Mac too.': '適用於 x64 和 arm64 的 Linux 應用程式，在 Mac 上也能建置。',
    'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.':
        '適用於 x64 和 arm64 的 Windows 應用程式，各附有 `.zip` 和 `-setup.exe`，在 Mac 或 Linux 上也能建置。',
    'Opens the app in the iOS Simulator on the dev server: the one booted, else an iPhone of the newest iOS.':
        '在 iOS 模擬器中開啟應用程式並連線到開發伺服器：使用已啟動的模擬器，否則使用最新 iOS 版本的 iPhone。',
    "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). With several connected, `--device <name>` picks one by its name or UDID. The phone reaches the dev server through its cable, or over the local network when it is paired that way.":
        '在已連接的 iPhone 或 iPad 上開啟應用程式，由 Xcode 以應用程式所屬團隊的身分簽署（免費的 Personal Team 也可以）。連接了多台裝置時，`--device <name>` 會依名稱或 UDID 選擇其中一台。手機透過傳輸線連線到開發伺服器；如果是透過區域網路配對的，則透過區域網路連線。',
    "Writes the app's Xcode project, `release/<name>-ios/`.": '寫出應用程式的 Xcode 專案 `release/<name>-ios/`。',
    'Installs the app on the attached Android device or emulator and opens it on the dev server. crossbind starts no emulator: start one, or connect a phone with USB debugging on; with several attached, set `ANDROID_SERIAL`. On an Apple silicon Mac its amd64 build image runs emulated, so the app takes a while to reopen after an edit to native code.':
        '把應用程式安裝到已連接的 Android 裝置或模擬器上，並連線到開發伺服器開啟它。crossbind 不會啟動模擬器：請自行啟動一個，或連接一支開啟了 USB 偵錯的手機；連接了多台裝置時，請設定 `ANDROID_SERIAL`。在搭載 Apple 晶片的 Mac 上，它的 amd64 建置映像檔以模擬方式執行，因此修改原生程式碼後，應用程式需要一段時間才能重新開啟。',
    "Writes the app's Gradle project and its release `.apk`, for arm64-v8a and x86_64, and an `.aab` with an upload key.":
        '產生應用程式的 Gradle 專案及其適用於 arm64-v8a 和 x86_64 的發行版 `.apk`；有上傳金鑰時還會產生 `.aab`。',
    "Writes the app's package for Android TV, once `androidTV({ banner })` of [the Android TV extension](/reference/config/crossbind-config/#android-tv) is among the extensions.":
        '當擴充套件中包含 [Android TV 擴充套件](/reference/config/crossbind-config/#android-tv)的 `androidTV({ banner })` 時，產生應用程式的 Android TV 安裝套件。',
    "Builds the project that `crossbind build -p ios` or `-p android` wrote and opens the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page's console shows in the terminal.":
        '建置 `crossbind build -p ios` 或 `-p android` 產生的專案，然後在 iOS 模擬器、iPhone 或 iPad（使用 `-a device`）或已連接的 Android 裝置上開啟應用程式，使用應用程式自帶的頁面，不啟動開發伺服器。頁面的主控台輸出會顯示在終端機中。',
    "The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode's command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind's Docker images on this machine, under the default runner or `RUNNER=docker-exec`; a [remote](/guide/remote-builds/) or local runner cannot build them.":
        '範本為每一項都準備了 npm 腳本：`npm run dev`、`npm run build:windows`、`npm run dev:android` 等。macOS 應用程式用 Xcode 命令列工具建置，iOS 應用程式用 Xcode 建置。Linux、Windows 和 Android 應用程式會在這台機器上的 crossbind Docker 映像檔中建置，使用預設執行器或 `RUNNER=docker-exec`；[遠端](/guide/remote-builds/)執行器或本機執行器無法建置它們。',
    "An Android app reaches the device through this machine's `adb`, which crossbind does not install: `brew install --cask android-platform-tools` on macOS, `sudo apt install adb` on Debian and Ubuntu, or Android Studio's. An app the device already has under another key, such as the one Google Play installed, cannot be updated: crossbind names the `adb uninstall` that removes it, with its data, and leaves running it to you.":
        'Android 應用程式透過這台機器上的 `adb` 連線到裝置，crossbind 不會安裝它：在 macOS 上用 `brew install --cask android-platform-tools`，在 Debian 和 Ubuntu 上用 `sudo apt install adb`，或使用 Android Studio 附帶的版本。裝置上已經以另一把金鑰安裝的應用程式（例如從 Google Play 安裝的）無法更新：crossbind 會提供移除它（連同其資料）的 `adb uninstall` 指令，是否執行由你決定。',
    'To ship a website too, use the same entry point with the bundler. Use `vite` to serve the website, `vite build` to build it, and `crossbind app dev` for the native app. Pass tool arguments after `--`, as in `crossbind build -- --mode staging`.':
        '如果也要發布網站，請讓打包工具使用同一個進入點。用 `vite` 提供網站，用 `vite build` 建置它，用 `crossbind app dev` 執行原生應用程式。工具參數放在 `--` 之後，例如 `crossbind build -- --mode staging`。',
    'What the app does for the page': '應用程式為頁面提供什麼',
    "The page imports the app's own functions from `@crossbind/extension-app/page`, and the app's C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:":
        '頁面從 `@crossbind/extension-app/page` 匯入應用程式本身的函式，應用程式的 C++ 則透過 `<crossbind/extension.h>` 中的 `invoke()` 依名稱呼叫它們：',
    "**Files:** open and message dialogs everywhere, save dialogs on the desktop, the paths of the files dropped on a desktop window, as the event `drop`, and the app's own data, cache and log folders.":
        '**檔案：**所有平台上的開啟對話框和訊息對話框、桌面上的儲存對話框、拖放到桌面視窗上的檔案路徑（透過 `drop` 事件），以及應用程式自己的資料、快取和日誌資料夾。',
    "**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet, a TV or a desktop (`device.formFactor`), and the system's version, as the page starts.":
        '**執行環境：**頁面啟動時，`device` 會告訴頁面它的平台、架構、裝置是手機、平板、電視還是桌上型電腦（`device.formFactor`），以及系統版本。',
    '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.':
        '**系統 shell：**在預設瀏覽器中開啟連結、在 `shell({ openPath })` 允許的位置用預設應用程式開啟檔案、在資料夾中顯示檔案、把檔案移到垃圾桶。',
    "**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app's C++ emits.":
        '桌面上的**選單、系統匣圖示和通知**。對它們的點按會以事件的形式傳給頁面，應用程式的 C++ 發出的事件也是如此。',
    '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.':
        '**連結與單一實例：**`app({ urlSchemes })` 讓應用程式可以透過自己的連結開啟，`instance({ single: true })` 會把第二次啟動交給正在執行的應用程式。',
    "**Devices:** the camera, the microphone and the location reach the page through the web's own APIs, once `app({ permissions })` gives the reason for each.":
        '**裝置：**只要 `app({ permissions })` 為每一項說明理由，頁面就能透過 Web 本身的 API 使用相機、麥克風和位置資訊。',
    'The [reference](/reference/js/app/#the-app-s-functions) lists which platform has which.':
        '[參考](/reference/js/app/#the-app-s-functions)列出了各平台分別支援哪些功能。',
    "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.":
        '擴充功能是一個為頁面提供更多應用程式功能的套件。`crossbind add <package>` 會安裝擴充功能並在 `crossbind.config.js` 中列出它；應用程式宿主會把它的原生程式碼建置進去。',
    "Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/using-extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.":
        '每個擴充功能（包括 crossbind 自己的）都帶有 npm 關鍵字 [crossbind-extension]({search})，而他人發布的擴充功能未經 crossbind 審查。`{create} -- my-extension Extension` 可以建立你自己的擴充功能。[擴充功能](/guide/using-extensions/)說明了如何使用和撰寫擴充功能，[目錄]({catalog})列出了 crossbind 自己的擴充功能。',
    Configuration: '設定',
    'The options of `app()` in `crossbind.config.js` describe the app. Every one is optional:':
        '`crossbind.config.js` 中 `app()` 的選項描述應用程式。每個選項都是選用的：',
    "The name the app shows: its window's title, its menus, the label under its icon.": '應用程式顯示的名稱：視窗標題、選單，以及圖示下方的標籤。',
    'The bundle id on Apple platforms, the application id on Android.':
        '在 Apple 平台上是 bundle id，在 Android 上是 application id。',
    "A square PNG, best at 1024 × 1024, made into each platform's icon.": '一張正方形 PNG，最好是 1024 × 1024，用來產生各平台的圖示。',
    "The first desktop window's size and limits, `resizable`, `fullscreen` and `titleBar` (which lays a macOS page under the title bar's buttons), and every window's `backgroundColor`.":
        '第一個桌面視窗的尺寸及其限制、`resizable`、`fullscreen` 和 `titleBar`（它讓 macOS 上的頁面延伸到標題列按鈕下方），以及每個視窗的 `backgroundColor`。',
    'The category macOS and Linux menus list the app under, and the line its About panel shows.':
        'macOS 和 Linux 選單中列出這個應用程式時所用的類別，以及其「關於」面板顯示的那一行文字。',
    'The schemes whose links open the app.': '其連結可以開啟這個應用程式的 URL scheme。',
    'The reason the app gives for the camera, the microphone and the location.': '應用程式為使用相機、麥克風和位置資訊所提出的理由。',
    'The Apple team that signs an iOS app.': '簽署 iOS 應用程式的 Apple 團隊。',
    "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.":
        "擴充功能的選項寫在 `extensions` 中它的呼叫裡：`instance({ single: true })` 讓桌面應用程式只保持一個執行個體，`shell({ openPath: ['data', 'picked'] })` 指定頁面的 `shell.openPath` 可以在哪裡開啟檔案，`updater({ url, publicKey })` 指定桌面應用程式在哪裡尋找更新。",
    Distribute: '發布',
    "`crossbind build` writes what installs a desktop app beside it, and `crossbind upload <store>` builds the app and sends it to a store's testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app's installers and update to a draft GitHub release; `crossbind release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:":
        '`crossbind build` 會在桌面應用程式旁寫出用來安裝它的檔案，`crossbind upload <store>` 會建置應用程式並傳送給商店的測試人員：`app-store` 傳送到 App Store Connect 和 TestFlight，`google-play` 傳送到 Google Play 的測試群組，`github` 則把桌面應用程式的安裝程式和更新傳送到 GitHub Release 草稿；之後 `crossbind release <store>` 會將它發布給所有人。`crossbind add @crossbind/extension-<store>` 會為應用程式加入一個商店。每個商店都有自己的頁面：',
    '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.':
        '[安裝程式與簽署](/guide/installers/)：磁碟映像、Debian 套件和安裝程式，以及簽署 macOS 或 Windows 應用程式的金鑰。',
    '[Updates](/guide/updates/): a desktop app that updates itself and a store app that updates its page, with updates only your key signs.':
        '[更新](/guide/updates/)：能自行更新的桌面應用程式，以及能更新自身頁面的商店應用程式，而且更新只由你的金鑰簽署。',
    '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.':
        '[App Store](/guide/app-store/)、[Google Play](/guide/google-play/) 和 [GitHub Releases](/guide/github-releases/)：各只需要一個指令，可在你的電腦上或 CI 中執行。',
    '[Snap Store](/guide/snap-store/): a Linux app, to its testers and then to everyone.':
        '[Snap Store](/guide/snap-store/)：Linux 應用程式，先提供給測試人員，再提供給所有人。',
    "[Meta Horizon Store](/guide/meta-horizon-store/): a Quest app, to a private testing channel and then to Meta's review.":
        '[Meta Horizon Store](/guide/meta-horizon-store/)：把 Quest 應用程式先送到非公開測試頻道，再交給 Meta 審查。',
    '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.':
        '[winget 和 Microsoft Store](/guide/winget-microsoft-store/)：兩者都從 GitHub release 取得 Windows 安裝程式。',
    "Each store is a publisher that an [extension](/guide/using-extensions/) adds; an extension of yours with the same name replaces crossbind's.":
        '每個商店都是由某個[擴充功能](/guide/using-extensions/)加入的發布器；你自己的同名擴充功能會取代 crossbind 的。',
    Size: '大小',
    "No browser engine ships inside, so an app stays small: see [the sample app's sizes](/guide/performance/#size).":
        '應用程式中不附帶瀏覽器引擎，所以體積很小：請參閱[範例應用程式的大小](/guide/performance/#size)。',
    Limits: '限制',
    "**A page from a build tool:** Vite, Rsbuild, Rspack, webpack, Next.js's static export, Rollup, Rolldown, esbuild or Bun. The app carries its page and runs no server, so a page rendered at each request, as Next.js's dynamic routes, cannot be it: make it client-rendered, with its data from an API. To show a deployed site as it is, add `@crossbind/extension-page-navigation`, list the site's origin in `pageNavigation({ load })` and open it with `location.href`; it reaches none of the app's functions, and a store may turn down an app that only shows a website ([Security](/reference/app/security/)).":
        '**來自建置工具的頁面：**Vite、Rsbuild、Rspack、webpack、Next.js 的靜態匯出、Rollup、Rolldown、esbuild 或 Bun。應用程式附帶自己的頁面，且不執行伺服器，因此每次請求時渲染的頁面（例如 Next.js 的動態路由）不能作為應用程式的頁面：請改為用戶端渲染，從 API 取得資料。若要原樣顯示一個已部署的網站，請加入 `@crossbind/extension-page-navigation`，在 `pageNavigation({ load })` 中列出該網站的來源（origin），並用 `location.href` 開啟它；它無法存取應用程式的任何函式，而且應用程式商店可能會拒絕只顯示網站的應用程式（[安全性](/reference/app/security/)）。',
    '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later. An Android TV app runs from Android 12 on, on 32-bit armeabi-v7a too.':
        '**macOS 11、iOS 15.1 和 Android 13** 或更新版本：iOS 僅支援 arm64，Android 支援 arm64-v8a 和 x86_64，且需要 Android System WebView 116 或更新版本。Android TV 應用程式可在 Android 12 以上版本執行，也支援 32 位元的 armeabi-v7a。',
    '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.':
        '**Linux** 需要搭載 WebKitGTK 4.1（2.40 或更新版本）的 glibc 系統。**Windows** 需要 WebView2 Runtime，Windows 11 已內建。',
    '**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](/reference/app/limits/) lists what is still unchecked on each platform.':
        '**還沒有在所有平台上驗證所有功能：**使用真正的 Developer ID 簽署和公證、使用雲端金鑰服務進行 Windows 簽署、在 Windows 電腦上建置，以及 Linux 和 Windows 上的若干桌面功能。[參考](/reference/app/limits/)列出了各平台上仍未驗證的內容。',
    '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [Identity and window](/reference/app/window/) and the pages after it.':
        '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) 就是這個範本：一個頁面、C++ 程式碼和一個預編譯函式庫，並為每個平台提供了腳本。完整參考：[識別與視窗](/reference/app/window/)及其後的頁面。',
    Apps: '應用程式',
    Extensions: '擴充功能',
    '[{name}](https://www.npmjs.com/package/{name}): {summary}':
        '[{name}](https://www.npmjs.com/package/{name})：{summary}',
};
