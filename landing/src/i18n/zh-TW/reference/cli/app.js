// The reference's "crossbind app" page (src/reference/pages/cli/app.js) in Chinese (Taiwan), keyed by its English.
export default {
    "VR previews in crossbind Lab":
        "在 crossbind Lab 中預覽 VR",
    "In hybrid builds, **Open in window** blocks `openxr.*` calls. **Open with VR** allows only the verified project to make those calls while its preview is open. After `session.end()` the project can start another session. After pressing Back in VR, reopen the project from Lab to grant access again.":
        "在混合版本中，**在視窗中開啟**會封鎖 `openxr.*` 呼叫。**啟用 VR 開啟**僅允許已驗證的專案在預覽開啟期間發出這些呼叫。呼叫 `session.end()` 後，專案可以啟動新的工作階段。在 VR 中按下系統返回鍵後，請從 Lab 重新開啟專案以再次授權。",
    "Override Lab detection with `window`, `vr` or `hybrid`.":
        "用 `window`、`vr` 或 `hybrid` 覆寫 Lab 的自動偵測。",
    'Add this option to `app preview --web --snapshot <id>` to print a private browser link. The recipient needs their own project key with `snapshots:read` permission. The browser displays the offline web build in a sandbox. For the local simulator, omit `--link`.':
        '在 `app preview --web --snapshot <id>` 後加上這個選項即可輸出私人連結。收件者需要使用自己具備 `snapshots:read` 權限的專案金鑰。瀏覽器會在沙箱中顯示離線網頁版。若要使用本機模擬器，請省略 `--link`。',
    'Use `crossbind app preview --web` or `crossbind app dev --web` to simulate native controls in a browser without signing in. It uses the web build on 127.0.0.1 and excludes `--cloud` and `--remove`. Check appearance and system features with `app dev`.':
        '使用 `crossbind app preview --web` 或 `crossbind app dev --web` 即可在瀏覽器中模擬原生控制項，無須登入。此指令在 127.0.0.1 上提供網頁版，不能與 `--cloud` 或 `--remove` 同時使用。請用 `app dev` 檢查外觀和系統功能。',
    'With `app preview --web`, open a trusted build from `crossbind cloud previews`. You need `snapshots:read` access. The build must work offline with `index.html` at the root. The CLI serves it from memory on a fresh local port. Omit `--host` and `--port`.':
        '使用 `app preview --web` 開啟 `crossbind cloud previews` 清單中可信任的建置版本。你需要 `snapshots:read` 權限。建置版本必須能離線執行，且根目錄下須有 `index.html`。CLI 透過新的本機連接埠提供記憶體中的建置版本。請省略 `--host` 和 `--port`。',
    'For `--snapshot`, supply both IDs or set `CROSSBIND_WORKSPACE` and `CROSSBIND_PROJECT`.':
        '使用 `--snapshot` 時，請提供兩個 ID，或設定 `CROSSBIND_WORKSPACE` 和 `CROSSBIND_PROJECT`。',
    'Upload the directory saved by `--stage-package` without rebuilding. Specify one store and platform.':
        '上傳以 `--stage-package` 儲存的目錄，無須重新建置。指定一個商店和一個平台。',
    'Stop `release` if the latest tested build has a different number. Send Google Play listing changes separately with `store --send`.':
        '若最近測試的建置版本號碼不同，`release` 會停止。請使用 `store --send` 另行提交 Google Play 商店資訊變更。',
    'Use `store` to check this build in Google Play production or App Store review.':
        '使用 `store` 查看此建置版本在 Google Play 正式版管道的狀態或 App Store 審查狀態。',
    'crossbind app': 'crossbind app',
    app: 'app',
    'Run an app during development or share a preview.': '在開發期間執行應用程式，或分享預覽。',
    "Run an app during development or share a preview. Install [the app extension](/guide/apps/) and select `output: 'app'`. Linux, Windows and Android builds use Docker by default. Build a distributable app with [crossbind build](/reference/cli/build/).":
        "在開發期間執行應用程式，或分享預覽。安裝[應用程式擴充功能](/guide/apps/)並選擇 `output: 'app'`。Linux、Windows 和 Android 建置預設使用 Docker。可散布的應用程式用 [crossbind build](/reference/cli/build/) 建置。",
    Commands: '指令',
    'Serve the page, open the app and watch for changes. A failed rebuild keeps the last working version open.':
        '提供頁面、開啟應用程式並監看變更。重新建置失敗時，上一個可用的版本會保持開啟。',
    'Build the project that `crossbind build -p ios` or `-p android` wrote and open the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page console appears in the terminal, and the command ends when the app ends.':
        '建置 `crossbind build -p ios` 或 `-p android` 產生的專案，然後在 iOS 模擬器、iPhone 或 iPad（使用 `-a device`）或已連接的 Android 裝置上開啟應用程式，使用應用程式自帶的頁面，不啟動開發伺服器。頁面的主控台輸出會顯示在終端機中，應用程式結束時指令也隨之結束。',
    'Run `crossbind app preview` to open a preview in the crossbind app. Use `--cloud` for a cloud preview.':
        '執行 `crossbind app preview` 在 crossbind 應用程式中開啟預覽。使用 `--cloud` 取得雲端預覽。',
    'List the key types. Use `crossbind key create <name>` to generate a key.':
        '列出金鑰類型。使用 `crossbind key create <name>` 產生金鑰。',
    'Build, package and send files to the selected stores. List store names separated by commas. A store receives each group of files in one call with a single version.':
        '建置、封裝並把檔案傳送到所選的商店。商店名稱以逗號分隔。商店在一次呼叫中接收每組檔案，每組只有一個版本。',
    'Release the pending version in the selected stores. A store must provide a release action. `crossbind release app-store` sends the newest TestFlight build to App Review. `crossbind release microsoft-store` sends the submission to certification.':
        '在所選的商店中發布待發布的版本。商店必須提供發布動作。`crossbind release app-store` 會把最新的 TestFlight 建置版本送交 App Review。`crossbind release microsoft-store` 會把送審內容送去認證。',
    "Build and sign an update of the app's page for one platform. Installed apps get it from the `pageUrl` of `updater()`.":
        '為一個平台建置應用程式頁面的更新並簽署。已安裝的應用程式會從 `updater()` 的 `pageUrl` 取得它。',
    'Upload the updates that `updater build` made to the bucket that `uploadTo` of `updater()` names.':
        '把 `updater build` 產生的更新上傳到 `updater()` 的 `uploadTo` 指定的儲存貯體。',
    'Prepare a store page. Use `--send` to submit it.': '準備商店資訊頁。使用 `--send` 送出它。',
    Options: '選項',
    'Choose platforms, separated by commas. `host` selects this machine.': '選擇平台，以逗號分隔。`host` 表示這台機器。',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        '選擇一個或多個輸出。當另一個輸出產生相同的形式時，用 `-o app` 選擇應用程式。',
    'Choose architectures, such as `arm64` or `x64`.': '選擇架構，例如 `arm64` 或 `x64`。',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        '在輸出同時支援兩者時，選擇 `st` 產生單執行緒程式碼，或選擇 `mt` 產生多執行緒程式碼。',
    'Choose a connected iPhone or iPad by name when several are connected. Use `-a device` for a physical iOS device.':
        '連接了多台裝置時，依名稱選擇一台已連接的 iPhone 或 iPad。實體 iOS 裝置請使用 `-a device`。',
    'Choose the host for the development or preview server.': '選擇開發伺服器或預覽伺服器的主機。',
    'Choose its port.': '選擇它的連接埠。',
    'Remove a preview.': '移除預覽。',
    'Use crossbind cloud for a preview.': '使用 crossbind cloud 進行預覽。',
    'Select the Google Play track on upload, for example `internal`.': '上傳時選擇 Google Play 測試群組，例如 `internal`。',
    'Select the testing channel on upload: `edge`, `beta` or `candidate` in the Snap Store, `alpha`, `beta`, `rc` or one of your own in the Meta Horizon Store.':
        '上傳時選擇測試頻道：Snap Store 可選 `edge`、`beta` 或 `candidate`，Meta Horizon Store 可選 `alpha`、`beta`、`rc` 或你自己的頻道。',
    'Limit the release where the store supports a staged rollout. For example, `--rollout 10%` requests ten percent.':
        '在商店支援分階段推出時限制推出範圍。例如，`--rollout 10%` 要求百分之十。',
    'Send the store page.': '送出商店資訊頁。',
    'Open an app that `app open` built earlier instead of building it again.':
        '開啟 `app open` 先前建置的應用程式，不重新建置。',
    'Require this app id. If the app has another, nothing is installed or removed.':
        '要求應用程式使用這個 ID。如果應用程式的 ID 不同，就不會安裝或移除任何內容。',
    'Remove the app and its data before installing it.':
        '安裝前先移除應用程式及其資料。',
    "Write the app's id, the device and the app's path to this file once the app is open.":
        '應用程式開啟後，把應用程式的 ID、裝置和應用程式的路徑寫入這個檔案。',
    'Page tool': '頁面工具',
    "crossbind chooses the page tool from the config files in the project root. If it finds more than one, set `page` to the tool name, for example `page: 'webpack'`. To select Rspack or Rolldown, include its config file.":
        "crossbind 根據專案根目錄中的設定檔選擇頁面工具。如果找到不只一個，請把 `page` 設為工具名稱，例如 `page: 'webpack'`。要選擇 Rspack 或 Rolldown，請加入它的設定檔。",
    Tool: '工具',
    Rolldown: 'Rolldown',
    "For a custom script, set `page` to the command and its arguments, for example `page: ['node', 'build.mjs']` for esbuild or `page: ['bun', 'build.ts']` for Bun. For scripts, Rollup and Rolldown, crossbind serves the page itself and reruns the command on edits.":
        "對於自訂指令碼，把 `page` 設為指令及其參數，例如 esbuild 用 `page: ['node', 'build.mjs']`，Bun 用 `page: ['bun', 'build.ts']`。對於指令碼、Rollup 和 Rolldown，crossbind 會自己提供頁面，並在編輯後重新執行該指令。",
    "Pass page arguments after `--`. If the page and app folders overlap, set `outDir: 'release'` in crossbind.config.js and keep the page in `dist`.":
        "頁面參數放在 `--` 之後。如果頁面資料夾和應用程式資料夾重疊，請在 crossbind.config.js 中設定 `outDir: 'release'`，並把頁面保留在 `dist` 中。",
};
