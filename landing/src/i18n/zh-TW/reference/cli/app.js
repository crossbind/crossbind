// The reference's "crossbind app" page (src/reference/pages/cli/app.js) in Chinese (Taiwan), keyed by its English.
export default {
    'crossbind app': 'crossbind app',
    app: 'app',
    'Builds an app, opens it on the dev server, and signs, uploads and releases it.': '建置應用程式、在開發伺服器上開啟它，並簽署、上傳和發布它。',
    '`crossbind app` builds the project as an app, opens it on the dev server, and signs, uploads and releases it. Its commands come with `app()` in `crossbind.config.js`.':
        '`crossbind app` 會把專案建置成應用程式、在開發伺服器上開啟它，並簽署、上傳和發布它。它的指令隨 `crossbind.config.js` 中的 `app()` 提供。',
    Commands: '指令',
    "Builds the host and opens the app on the tool's dev server. An edit to the page reloads it; an edit to native code, or to what the page imports from it, rebuilds the host and opens the app again. The page's console shows in the terminal, and ending the app ends the session.":
        '建置宿主，並在工具的開發伺服器上開啟應用程式。編輯頁面會重新載入它；編輯原生程式碼，或編輯頁面從原生程式碼匯入的內容，會重新建置宿主並再次開啟應用程式。頁面的主控台輸出會顯示在終端機中，結束應用程式就會結束這次工作階段。',
    "Builds the page and the host and writes the app, with what installs it, into the tool's output folder, as `dist/`. What each platform's build writes is listed in [Apps](/guide/apps/#develop).":
        '建置頁面和宿主，並把應用程式連同安裝它所需的檔案寫入工具的輸出資料夾，例如 `dist/`。每個平台的建置會寫出哪些檔案，列在[應用程式](/guide/apps/#develop)中。',
    "Says which keys sign the app and where each is kept: this machine's upload key, and each key an extension adds, as the updater's pair. With a key's name it makes that key: `app key updater` prints a new key pair for a desktop app's updates, the public key for `updater({ publicKey })` and the private one for `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built.":
        '說明哪些金鑰會簽署應用程式，以及每把金鑰保存在哪裡：這台機器的上傳金鑰，以及擴充功能加入的每把金鑰（例如更新程式的金鑰組）。加上金鑰的名稱時，它會產生該金鑰：`app key updater` 會為桌面應用程式的更新印出一組新的金鑰組：公鑰填入 `updater({ publicKey })`，私鑰則填入建置應用程式之處的 `CROSSBIND_UPDATER_PRIVATE_KEY`。',
    "Makes this machine's upload key, which signs an Android app's bundle for Google Play, and keeps its password in the system keychain.":
        '產生這台機器的上傳金鑰，用來為 Google Play 簽署 Android 應用程式的 bundle，並把它的密碼保存在系統鑰匙圈中。',
    "Builds the app and uploads it to a store's testers, as `google-play`, `app-store`, `microsoft-store` or `github`, or a store an extension adds. Without a store, it uploads to each one `app({ stores })` names, in its order, for the platforms each one takes. A store takes options of its own after its name, which `crossbind app upload --help` lists ([Stores](/reference/app/stores/)).":
        '建置應用程式並上傳給某個商店的測試人員，商店可以是 `google-play`、`app-store`、`microsoft-store` 或 `github`，也可以是擴充功能加入的商店。不指定商店時，它會依序上傳到 `app({ stores })` 指定的每個商店，各自針對其接受的平台。商店在其名稱之後接受自己的選項，`crossbind app upload --help` 會列出這些選項（[應用程式商店](/reference/app/stores/)）。',
    "Puts out to everyone what a store's testers have, with no build, and the page `store/<store>` holds with it: Google Play's newest testing release on production, the newest TestFlight build to App Review, the Microsoft Store's submission to certification, the GitHub release out of its draft. Without a store, it goes to each one `app({ stores })` names ([Releasing to everyone](/reference/app/stores/#releasing-to-everyone)).":
        '在不需要建置的情況下，把商店測試人員手上的版本推出給所有人，並把 `store/<store>` 中的頁面一起送出：把 Google Play 測試群組中最新的版本推出到正式版、把最新的 TestFlight 建置送交 App Review、把 Microsoft Store 的送審內容送交認證、把 GitHub Release 從草稿正式發布。不指定商店時，它會作用於 `app({ stores })` 指定的每個商店（[向所有使用者發布](/reference/app/stores/#releasing-to-everyone)）。',
    "Says of each store, or the one it names, what an upload sends, what a release puts out, what `--send` sends from `store/`, what the store would refuse of it, the steps only the store's own site takes, with the values and files to enter there, and what the store has now where the credentials an upload takes are at hand. It builds nothing, and exits with 1 at a problem ([What each store takes](/reference/app/stores/#what-each-store-takes)).":
        '針對每個商店（或它指定的商店）說明：上傳會送出什麼、發布會推出什麼、`--send` 會從 `store/` 送出什麼、其中哪些會被商店拒絕、只能在商店自己的網站上完成的步驟（附有要填寫的值和檔案），以及在上傳所需的認證資訊就在手邊時，商店現在有什麼。它不建置任何內容，遇到問題時以 1 結束（[各商店需要的內容](/reference/app/stores/#what-each-store-takes)）。',
    "`app build -p android` signs with this machine's debug key, or with the upload key `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` and `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` name, and then also writes `dist/<name>-android.aab`, the bundle Google Play takes.":
        '`app build -p android` 會用這台機器的除錯金鑰簽署，或用 `CROSSBIND_ANDROID_KEYSTORE`、`CROSSBIND_ANDROID_KEY_ALIAS` 和 `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` 指定的上傳金鑰簽署，這時還會寫出 `dist/<name>-android.aab`，也就是 Google Play 接受的 bundle。',
    '`crossbind build -e app` builds the host alone, with no page in it and nothing that installs it: `-p host` writes `<paths.output>/<name>.darwin-<arch>.app` on macOS and `<paths.output>/<name>.linux-<arch>` on Linux, and `-p linux` or `-p win32` a Linux or a Windows app from a Mac as well. `-p ios` writes the Xcode project `<paths.output>/<name>-ios`, and `-p android` the Gradle project `<paths.output>/<name>-android`, each with `.debug` after it for a debug build; a release build of `-p android` packages it as `app build -p android` does.':
        '`crossbind build -e app` 只建置宿主，其中不含頁面，也不含安裝它所需的檔案：`-p host` 在 macOS 上寫出 `<paths.output>/<name>.darwin-<arch>.app`，在 Linux 上寫出 `<paths.output>/<name>.linux-<arch>`；在 Mac 上，`-p linux` 或 `-p win32` 也可以寫出 Linux 或 Windows 應用程式。`-p ios` 寫出 Xcode 專案 `<paths.output>/<name>-ios`，`-p android` 寫出 Gradle 專案 `<paths.output>/<name>-android`，除錯版本的建置會在其後加上 `.debug`；`-p android` 的發行版本建置會像 `app build -p android` 一樣封裝它。',
    "**What it touches:** Linux, Windows and Android apps build in the pinned Docker images, so they need `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`. Android's Gradle caches stay in `~/.crossbind/cache/android/` and its debug key in `~/.crossbind/android/`. An Android app opens through this machine's `adb`, which crossbind does not install. With `--device`, Xcode signs the app for its team with an account Xcode is signed in to, and registers the device with that team.":
        '**影響範圍：**Linux、Windows 和 Android 應用程式會在固定版本的 Docker 映像檔中建置，所以需要 `RUNNER=DOCKER_RUN` 或 `DOCKER_EXEC`。Android 的 Gradle 快取保存在 `~/.crossbind/cache/android/` 中，除錯金鑰保存在 `~/.crossbind/android/` 中。Android 應用程式會透過這台機器的 `adb` 開啟，crossbind 不會安裝它。使用 `--device` 時，Xcode 會用已登入 Xcode 的帳號為它的團隊簽署應用程式，並把裝置註冊到該團隊。',
    Options: '選項',
    "The app's platform: `macos`, `linux`, `windows`, `ios` or `android`. `dev` and `build` build it; `upload` without a store uploads to the store that goes first for it; `release` and `store` send its release or its page alone, as `app-store`'s `ios` or `macos`.":
        '應用程式的平台：`macos`、`linux`、`windows`、`ios` 或 `android`。`dev` 和 `build` 會建置該平台；不指定商店的 `upload` 會上傳到該平台排在第一位的商店；`release` 和 `store` 只送出該平台的版本或頁面，例如 `app-store` 的 `ios` 或 `macos`。',
    "`CROSSBIND_APP_PLATFORM`, else this machine's for `dev`, `build` and a store of desktop apps, else every platform the store takes":
        '`CROSSBIND_APP_PLATFORM`；未設定時，`dev`、`build` 和桌面應用程式的商店使用這台機器的平台，其他情況下為商店接受的所有平台',
    '`dev -p ios`: opens the app on the iPhone or iPad connected, or on the one named by its name or UDID, instead of the Simulator.':
        '`dev -p ios`：在已連接的 iPhone 或 iPad（或依名稱或 UDID 指定的裝置）上開啟應用程式，而不是在模擬器中開啟。',
    '`key upload`: makes a key you have the upload key instead, once it opens with its password.':
        '`key upload`：改用你已有的某把金鑰作為上傳金鑰，前提是能用它的密碼開啟。',
    '`key upload`: the alias of the key in the keystore `--use` names.': '`key upload`：`--use` 指定的金鑰庫中該金鑰的別名。',
    '`key upload`: keeps the password in no keychain, so builds ask for it.': '`key upload`：不把密碼保存在任何鑰匙圈中，因此建置時會詢問密碼。',
    '`key upload`: prints the password the keychain keeps, for another machine or CI.':
        '`key upload`：印出鑰匙圈中保存的密碼，供另一台機器或 CI 使用。',
    '`release`: starts with this share of the users, as `10` or `10%`, which Google Play and the Microsoft Store raise. App Store Connect releases in its own phases over 7 days, and a store that reaches every user at once, as `github`, takes none.':
        '`release`：先推出給這個比例的使用者，例如 `10` 或 `10%`，之後由 Google Play 和 Microsoft Store 提高比例。App Store Connect 會依自己的階段在 7 天內推出，而會立即推出給所有使用者的商店（例如 `github`）不接受這個選項。',
    "`store`: sends the app's page in `store/` to each store, with no build: its listing, screenshots and settings.":
        '`store`：在不需要建置的情況下，把 `store/` 中應用程式的頁面送給每個商店：商店資訊頁、螢幕截圖和設定。',
    "`dev`, `build` and `upload` pass the tool's own options, as `--port` or `--mode`, on to it.":
        '`dev`、`build` 和 `upload` 會把工具自己的選項（例如 `--port` 或 `--mode`）傳給它。',
    'The tool': '工具',
    "`crossbind app` runs the project's tool, which the tool's integration finds by its config file. A tool no integration finds, as an esbuild or Bun script, runs as `app({ build })` in `crossbind.config.js` names it, a program and its arguments, with the command line's other options after them; `app({ build })` comes before any tool's config.":
        '`crossbind app` 會執行專案的工具，工具的整合會透過其設定檔找到它。沒有任何整合能找到的工具（例如 esbuild 或 Bun 指令碼），會依 `crossbind.config.js` 中 `app({ build })` 所寫的程式及其引數執行，命令列的其他選項接在其後；`app({ build })` 優先於任何工具的設定。',
    Tool: '工具',
    '`app dev` runs': '`app dev` 執行',
    '`app build` runs': '`app build` 執行',
    'Vite, by `vite.config.js`': 'Vite，透過 `vite.config.js`',
    'Rsbuild, by `rsbuild.config.js`': 'Rsbuild，透過 `rsbuild.config.js`',
    'Rspack, by `rspack.config.js`': 'Rspack，透過 `rspack.config.js`',
    'webpack, by `webpack.config.js`': 'webpack，透過 `webpack.config.js`',
    'Next.js, by `next.config.js`': 'Next.js，透過 `next.config.js`',
    'Rolldown, by `rolldown.config.js`': 'Rolldown，透過 `rolldown.config.js`',
    "Rolldown's watch": 'Rolldown 的監看模式',
    'Rollup, by `rollup.config.js`': 'Rollup，透過 `rollup.config.js`',
    "Rollup's watch": 'Rollup 的監看模式',
    'esbuild or Bun': 'esbuild 或 Bun',
    '`app({ build })`, anew at each edit': '`app({ build })`，每次編輯後重新執行',
    "Each tool runs from its own packages beside `crossbind` and `@crossbind/extension-app`: `vite`; `@rsbuild/core`; `@rspack/cli`, `@rspack/core` and `@rspack/dev-server`; `webpack`, `webpack-cli` and `webpack-dev-server`; `next`, `react` and `react-dom`; `rolldown`; `rollup`; `esbuild`. Bun is a program of its own. Vite's integration runs the `vite` command of the package `vite` resolves to; where that package has none, as `@voidzero-dev/vite-plus-core`, which vite-plus maps `vite` to, it runs the `cli.js` beside the package's entry.":
        '每個工具都從 `crossbind` 和 `@crossbind/extension-app` 旁邊它自己的套件執行：`vite`；`@rsbuild/core`；`@rspack/cli`、`@rspack/core` 和 `@rspack/dev-server`；`webpack`、`webpack-cli` 和 `webpack-dev-server`；`next`、`react` 和 `react-dom`；`rolldown`；`rollup`；`esbuild`。Bun 是一個獨立的程式。Vite 的整合會執行 `vite` 所解析到之套件的 `vite` 指令；如果該套件沒有這個指令（例如 vite-plus 把 `vite` 對應到的 `@voidzero-dev/vite-plus-core`），它會執行該套件進入點旁邊的 `cli.js`。',
    "With Vite, `app dev` opens the app from Vite's own dev server. With Rsbuild, Rspack, webpack and Next, crossbind holds the session: it starts the dev server in development mode, unless `--mode` names another, on the port `--port` names or the first free one from 5173, opens the app at its root once it listens, and opens it anew as the native code or the page's sources change. Closing the app ends the dev server, and ending the dev server closes the app.":
        '使用 Vite 時，`app dev` 會從 Vite 自己的開發伺服器開啟應用程式。使用 Rsbuild、Rspack、webpack 和 Next 時，由 crossbind 掌管工作階段：它以開發模式啟動開發伺服器（除非 `--mode` 指定了其他模式），連接埠為 `--port` 指定的連接埠，或從 5173 開始的第一個空閒連接埠；開發伺服器開始監聽後，在其根路徑開啟應用程式，並在原生程式碼或頁面原始碼變更時重新開啟應用程式。關閉應用程式會結束開發伺服器，結束開發伺服器也會關閉應用程式。',
    "Rollup, Rolldown and the command of `app({ build })` have no dev server, so `app dev` serves the page itself, on the same port, and builds it anew as you edit: Rollup and Rolldown through their own watch, of the files the config and its plugins know, and `app({ build })` by running the whole command again at each edit of the native code or of the project's own folders but the page's. A script that writes into those folders sets itself off again, which crossbind notes. The watch takes its options from the config alone, which may export them, a list of them or a function that gives either, and `app dev` stops at a tool option on the command line, or at a config whose outputs go to more than one folder.":
        'Rollup、Rolldown 和 `app({ build })` 的指令沒有開發伺服器，因此 `app dev` 會自己在同一個連接埠上提供頁面，並在你編輯時重新建置：Rollup 和 Rolldown 透過它們自己的監看模式，監看設定及其外掛所知道的檔案；`app({ build })` 則在每次編輯原生程式碼或專案自己的資料夾（頁面的資料夾除外）時，重新執行整個指令。寫入這些資料夾的指令碼會再次觸發自己，crossbind 會提示這一點。監看模式只從設定中取得選項，設定可以匯出選項、選項清單，或回傳其中之一的函式；命令列上出現工具選項，或設定的輸出指向多個資料夾時，`app dev` 會停止。',
    'Each of these builds runs with `CROSSBIND_APP_DEV=1`, in which `crossbind()` builds the page alone and crossbind the debug host. A page whose host must change waits for it while the app goes on working, and then the app opens anew with both; any other page reloads in the same window. A page or a host that fails to build leaves the app as it is, and the next edit builds again.':
        '每次這樣的建置都帶有 `CROSSBIND_APP_DEV=1`，此時 `crossbind()` 只建置頁面，由 crossbind 建置除錯版宿主。如果頁面需要宿主隨之改變，頁面會等待宿主建置完成，期間應用程式照常運作，然後應用程式會帶著兩者重新開啟；其他頁面則在同一個視窗中重新載入。頁面或宿主建置失敗時，應用程式保持原樣，下一次編輯會再次建置。',
    "With Next, the app's page is its static export: `app build` sets `output: 'export'`, and stops where the Next config sets another `output`, or a `distDir`, which would move the export. `next build` exports into `out/` and empties it at every build, so crossbind puts the page into the apps once the build has ended, and the apps go in `dist/`. What `next build` cannot export, as a page rendered at each request, an app's page cannot have.":
        "使用 Next 時，應用程式的頁面就是它的靜態匯出：`app build` 會設定 `output: 'export'`，如果 Next 的設定指定了其他 `output`，或指定了會移動匯出位置的 `distDir`，建置就會停止。`next build` 會匯出到 `out/`，並在每次建置時清空它，因此 crossbind 會在建置結束後把頁面放進應用程式中，應用程式則放在 `dist/` 中。`next build` 無法匯出的內容（例如每次請求時渲染的頁面），應用程式的頁面也無法擁有。",
    "`crossbind app` sets `CROSSBIND_APP_PLATFORM` to the platform `-p` names; without `-p` it keeps the variable the environment sets, and without that builds this machine's desktop app. `--device` sets `CROSSBIND_APP_DEVICE` to the device it names, or to the UDID of the only one connected. The tool takes the variables as well.":
        '`crossbind app` 會把 `CROSSBIND_APP_PLATFORM` 設為 `-p` 指定的平台；沒有 `-p` 時，保留環境中設定的變數，環境也沒有設定時，則建置這台機器的桌面應用程式。`--device` 會把 `CROSSBIND_APP_DEVICE` 設為它指定的裝置，或唯一已連接裝置的 UDID。工具同樣會收到這些變數。',
    "A build keeps what the app's other platforms wrote in the tool's output folder, as `dist/`, so `app build`, `-p linux`, `-p windows`, `-p ios` and `-p android` leave their apps and what installs them side by side. With Vite and Rsbuild it empties the rest, as they would, and writes its own platform's anew; with webpack, Rspack, Rollup, Rolldown, esbuild, Bun and Next it empties nothing there, as for any build. The tool empties the whole folder, as for any build, with `build.emptyOutDir` in Vite's config or its `--emptyOutDir`, `output.cleanDistPath` in Rsbuild's, `output.clean` in webpack's or Rspack's, or `output.cleanDir` in Rolldown's.":
        '建置會保留應用程式其他平台寫入工具輸出資料夾（例如 `dist/`）的內容，因此 `app build`、`-p linux`、`-p windows`、`-p ios` 和 `-p android` 會把各自的應用程式及其安裝檔並排放在一起。使用 Vite 和 Rsbuild 時，它會像它們原本那樣清空其餘內容，並重新寫出自己平台的內容；使用 webpack、Rspack、Rollup、Rolldown、esbuild、Bun 和 Next 時，它不會清空那裡的任何內容，與任何建置相同。設定了 Vite 設定中的 `build.emptyOutDir` 或其 `--emptyOutDir`、Rsbuild 設定中的 `output.cleanDistPath`、webpack 或 Rspack 設定中的 `output.clean`，或 Rolldown 設定中的 `output.cleanDir` 時，工具會清空整個資料夾，與任何建置相同。',
};
