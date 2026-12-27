// The guide's "Snap Store" page (src/guide/pages/snap-store.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Snap Store': 'Snap Store',
    'Release a Linux app in the Snap Store with one command, to its testers first and then to everyone, with its page kept in files.':
        '用一個命令在 Snap Store 發布 Linux 應用程式，先提供給測試人員，再提供給所有人，並把它的頁面保存在檔案中。',
    "`crossbind upload snap-store -p linux` builds the Linux app's snaps, x64 and arm64, and puts them out to the testers of a Snap Store channel, `edge` unless you name another; `crossbind release snap-store -p linux` then puts them out to everyone.":
        '`crossbind upload snap-store -p linux` 會建置 Linux 應用程式的 x64 和 arm64 snap，並推出給 Snap Store 某個頻道的測試人員（除非你指定其他頻道，否則為 `edge`）；之後 `crossbind release snap-store -p linux` 會把它們推出給所有人。',
    'What it needs': '需要的條件',
    'Both extensions: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` installs and lists them.':
        '兩個擴充功能：`crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` 會安裝並列出它們。',
    "The snap's name, registered to your account on [the Store's page](https://dashboard.snapcraft.io/register-snap/). It is the `name` in `crossbind.config.js`, in lower case with a hyphen for each underscore and dot.":
        'snap 的名稱，在[商店的頁面](https://dashboard.snapcraft.io/register-snap/)上註冊到你的帳戶。它就是 `crossbind.config.js` 中的 `name`，使用小寫字母，並把每個底線和句點換成連字號。',
    'A [sign-in](#sign-in) to that account.': '[登入](#sign-in)該帳戶。',
    'The upload checks all of it before the build, and `crossbind store snap-store` lists it at any time, with what each channel has now.':
        '上傳會在建置之前檢查以上所有項目；`crossbind store snap-store` 可以隨時列出它們，以及每個頻道目前的內容。',
    'Signing in': '登入',
    "The Snap Store takes uploads from an Ubuntu One account. The first upload in a terminal signs you in to it in your browser, on Ubuntu One's own page, so crossbind never sees your password. The browser has to run on the same machine. The system keychain keeps the sign-in, which lasts a year; `crossbind config delete SNAP_STORE_CREDENTIALS` removes it.":
        'Snap Store 接受來自 Ubuntu One 帳戶的上傳。在終端機中第一次上傳時，會在瀏覽器中透過 Ubuntu One 自己的頁面讓你登入，因此 crossbind 永遠不會看到你的密碼。瀏覽器必須在同一台機器上執行。登入的有效期為一年，由系統鑰匙圈保存；`crossbind config delete SNAP_STORE_CREDENTIALS` 會將它移除。',
    'Channels and rollouts': '頻道與分階段推出',
    'The testing channel an upload puts the snaps on: `edge`, `beta` or `candidate`. A prerelease version, such as `1.2.3-beta.1`, goes to `edge` and `beta` alone.':
        '上傳時放置 snap 的測試頻道：`edge`、`beta` 或 `candidate`。`1.2.3-beta.1` 這類預先發行版本只能進入 `edge` 和 `beta`。',
    'Testers get the app with `sudo snap install <name> --edge`. The Store checks each snap, and a person may look at the first one and at one with a new permission: the upload says so, and the snap goes out to its channel once it is let through.':
        '測試人員用 `sudo snap install <name> --edge` 取得應用程式。商店會檢查每個 snap，第一個 snap 以及需要新權限的 snap 還可能由人工查看：上傳會說明這一點，通過後 snap 就會出現在它的頻道中。',
    '`crossbind release snap-store` puts the newest snaps the testing channels have on `stable`, with no build, after the [page](#page). `--rollout 10` gives them to that percent of the devices first, and a release with a higher `--rollout`, or none, raises it.':
        '`crossbind release snap-store` 會先送出[頁面](#page)，再把測試頻道中最新的 snap 放到 `stable`，不需要建置。`--rollout 10` 會先提供給這個百分比的裝置；之後用更高的 `--rollout` 發布，或不使用它發布，就會提高比例。',
    "The app's page": '應用程式的頁面',
    "The first snap brings its title, summary and description to the page. A release or `crossbind store snap-store --send` adds the app's icon where the page has none. `store/snap-store` holds the rest, in one language, as the Snap Store shows a page in one:":
        '第一個 snap 會把它的標題、摘要和說明帶到頁面上。如果頁面還沒有圖示，發布或 `crossbind store snap-store --send` 會加入應用程式的圖示。其餘內容放在 `store/snap-store` 中，只用一種語言，因為 Snap Store 只以一種語言顯示頁面：',
    '`crossbind store snap-store --send` sends what differs from the page the Store has, and a release sends it too. What the folder leaves out stays as the Store has it. Images are PNG or JPEG, and one the Store would refuse stops the command before anything goes.':
        '`crossbind store snap-store --send` 會送出與商店現有頁面不同的內容，發布時也會送出。資料夾中沒有的內容會保持商店中的原樣。圖片為 PNG 或 JPEG；如果有商店會拒絕的圖片，命令會在送出任何內容之前停止。',
    Permissions: '權限',
    "The user turns on the camera and the microphone of a snap, as [`snap()`](/extensions/snap/#permissions) says. The Store's reviewers can turn one on from the start for an app that needs it: ask in [the Store's forum](https://forum.snapcraft.io/c/store-requests/19).":
        'snap 的相機和麥克風由使用者開啟，請參閱 [`snap()`](/extensions/snap/#permissions)。對於確實需要的應用程式，商店的審查人員可以讓其中一項從一開始就開啟：請在[商店的論壇](https://forum.snapcraft.io/c/store-requests/19)提出申請。',
    'From CI': '在 CI 中',
    "CI asks nothing, so it takes the sign-in from `CROSSBIND_SNAP_STORE_CREDENTIALS`, a secret that holds what this command of Canonical's snapcraft prints:":
        'CI 不會詢問任何問題，因此它從 `CROSSBIND_SNAP_STORE_CREDENTIALS` 取得登入資訊。這個 secret 的內容是 Canonical 的 snapcraft 用以下命令輸出的內容：',
    "The snaps build in crossbind's linux image, so any Linux runner with Docker uploads them. A release builds nothing and runs anywhere.":
        'snap 在 crossbind 的 linux 映像檔中建置，因此任何帶有 Docker 的 Linux 執行器都能上傳它們。發布不會建置任何內容，可以在任何地方執行。',
    'The [snap-store](/extensions/snap-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        '這個發布器就是 [snap-store](/extensions/snap-store/) 擴充功能；你自己的同名擴充功能會取代它（[擴充功能](/guide/using-extensions/#replace)）。完整參考：[應用程式商店](/reference/app/stores/)。',
};
