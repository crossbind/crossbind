// The /privacy/ page (src/pages/privacy.js) in Chinese (Taiwan), keyed by its English. The English text is the binding one.
export default {
    Privacy: '隱私權',
    'What crossbind.dev, the playground and crossbind cloud keep about you, for how long, how to delete it, and where a Google sign-in for publishing stays.':
        'crossbind.dev、Playground 和 crossbind cloud 會保存你的哪些資料、保存多久、如何刪除，以及用於發布的 Google 登入資訊保存在哪裡。',
    "crossbind.dev has no analytics and sets no tracking cookies. The playground and crossbind cloud keep what they need to run and to stop abuse: your email address, your GitHub id and name, or Apple's or Google's id for you, once you sign in, how much you used, the apps you make with an assistant, and a project's web build that you upload as a snapshot. No GitHub or Google token, nothing to pay with. Apple's token is kept encrypted, only to end your Sign in with Apple. The CLI's Google sign-in for publishing to Google Play stays on your machine; an upload from a chat uses its own once, and crossbind cloud does not keep it. Last changed 29 December 2026.":
        'crossbind.dev 不做任何流量分析，也不設定追蹤 Cookie。Playground 和 crossbind cloud 只保存運作和防止濫用所需的資料：登入後你的電子郵件地址，你的 GitHub id 和名稱，或 Apple 或 Google 為你提供的 id；你的用量；你用助理建立的應用程式；以及你以快照形式上傳的專案 Web 建置產物。不保存 GitHub 或 Google 權杖，也不保存任何付款資訊。Apple 權杖會加密保存，僅用於終止你的「使用 Apple 登入」。CLI 用於發布到 Google Play 的 Google 登入資訊會留在你自己的電腦上；從聊天中上傳時會另外登入，只使用一次，crossbind cloud 不會保存。最後修改於 2026年12月29日。',
    'This site': '本網站',
    'The pages are static files served by Cloudflare. Your browser keeps your theme and your edits to the samples in the playground and the tutorial in its local storage; none of it leaves your browser.':
        '這些頁面是由 Cloudflare 提供的靜態檔案。你的瀏覽器會在本機儲存空間中保存你的主題，以及你在 Playground 和教學中對範例所做的修改；這些資料都不會離開你的瀏覽器。',
    'The playground': 'Playground',
    'An unedited sample runs a module built along with this site and sends nothing. Once its native files, packages or imports change, Run sends the project to the playground compiler: `main.js`, the files under `native/` and the names of its packages. It builds them in a sandbox without network access, reads `main.js` only for its imports, and deletes them afterwards. The result, the module with its build log, is cached under a hash of the project for up to a week, or ten minutes when the build failed, so the same code compiles once.':
        '未經修改的範例執行的是和本網站一起建置的模組，不會傳送任何內容。一旦它的原生檔案、套件或匯入有變更，「執行」就會把專案傳送給 Playground 編譯器：`main.js`、`native/` 下的檔案，以及所用套件的名稱。編譯器會在沒有網路存取的沙箱中建置它們，只讀取 `main.js` 中的匯入，之後就會刪除這些檔案。建置結果（模組及其建置日誌）會以專案的雜湊值為鍵快取最多一週，建置失敗時則快取十分鐘，所以相同的程式碼只會編譯一次。',
    'Compiles count per network (your IP address, or the /64 an IPv6 address belongs to) or per account, for the day. Without an account, Cloudflare Turnstile checks your browser before a compile.':
        '編譯次數會依網路（你的 IP 位址，或 IPv6 位址所屬的 /64）或依帳號逐日計算。沒有帳號時，Cloudflare Turnstile 會在編譯前檢查你的瀏覽器。',
    "Signing in, with Apple, Google or GitHub, asks for your email address alone. It records that address, your GitHub id and name, and when GitHub made a GitHub account younger than 30 days, or Apple's or Google's id for you, and sets a cookie that keeps you signed in for 30 days or until you sign out.":
        '用 Apple、Google 或 GitHub 登入時，只會要求你的電子郵件地址。登入會記錄該地址、你的 GitHub id 和名稱（對於註冊未滿 30 天的 GitHub 帳號，還會記錄它的建立時間），或 Apple 或 Google 為你提供的 id，並設定一個 Cookie，讓你保持登入 30 天或直到你登出。',
    'An account with no GitHub account linked, one made by signing in with Apple, Google or an email code, compiles 20 a day of its own, with no browser check, and has no cloud build minutes for its first 30 days, or until it links a GitHub account at least 30 days old. An account that a GitHub account younger than 30 days made, or was linked to, has the same until that GitHub account is 30 days old.':
        '沒有連結 GitHub 帳號的帳號（也就是用 Apple、Google 或電子郵件驗證碼登入建立的帳號）每天可以單獨編譯 20 次，不需要瀏覽器檢查；在建立後的前 30 天內，或在連結一個註冊至少 30 天的 GitHub 帳號之前，它沒有雲端建置時間。由註冊未滿 30 天的 GitHub 帳號建立或連結的帳號也是如此，直到該 GitHub 帳號滿 30 天為止。',
    '`main.js` runs only in your browser, in a sandboxed frame.': '`main.js` 只會在你的瀏覽器中、在沙箱框架裡執行。',
    'crossbind cloud': 'crossbind cloud',
    "`crossbind login` signs in as a device does, below: with a code you approve on crossbind cloud's device page, signed in there with Apple, Google or GitHub. crossbind cloud gives your machine a token of its own, which it keeps only as a hash and your machine keeps in `~/.crossbind/credentials.json`.":
        '`crossbind login` 的登入方式和下文的裝置登入相同：在 crossbind cloud 的裝置頁面上用 Apple、Google 或 GitHub 登入後，核准一組代碼。crossbind cloud 會給你的電腦一個專屬的權杖，它只以雜湊值的形式保存這個權杖，你的電腦則把它保存在 `~/.crossbind/credentials.json` 中。',
    'A cloud build sends your native sources and build files to a runner of your own, a virtual machine that only your builds use. It reaches crates.io, ConanCenter and GitHub, and only to download. It is stopped and wiped a minute after your last step; the files a step produces come back to your machine.':
        '雲端建置會把你的原生原始碼和建置檔案傳送到你專屬的執行器，這是一台只供你的建置使用的虛擬機器。它只會連到 crates.io、ConanCenter 和 GitHub，而且只用於下載。在你的最後一個步驟結束一分鐘後，它會停止並清除；各步驟產生的檔案會傳回你的電腦。',
    'crossbind cloud records how long your runners were up, per month and toolchain image, against your monthly minutes; `crossbind usage` shows it.':
        'crossbind cloud 會依月份和工具鏈映像檔記錄你的執行器運作了多久，並從你每月的時間中扣除；`crossbind usage` 可以查看這些記錄。',
    "While `crossbind app preview` runs, crossbind cloud keeps its session on your account's list, for your own devices: the project's name, an id made from its name and folder, the dev server's address on your network, and the key that pairs a device with it. Only the crossbind app signed in to your account reads them. Stopping the preview deletes its session; one that ends without stopping, as when its machine sleeps, leaves your devices' list within ten minutes, and is deleted within a day.":
        '`crossbind app preview` 執行期間，crossbind cloud 會把它的工作階段保存在你帳號的清單中，供你自己的裝置使用：專案名稱、由名稱和資料夾產生的 id、開發伺服器在你網路上的位址，以及讓裝置與它配對的金鑰。只有登入你帳號的 crossbind 應用程式能讀取這些資料。停止預覽會刪除它的工作階段；沒有停止就結束的工作階段（例如電腦進入睡眠時）會在十分鐘內從你的裝置清單中移除，並在一天內刪除。',
    "`crossbind app preview --cloud` uploads your project's web build to crossbind cloud as a snapshot, which the crossbind app signed in to your account opens from anywhere: its files, kept at Cloudflare (R2), with the project's name, an id made from its name and folder, and the key that pairs a device with it. Only the crossbind app signed in to your account reads them. A snapshot is kept for 30 days after its last upload; a new upload replaces it, and removing it, in the crossbind app or with `crossbind app preview --cloud --remove`, or deleting your account, deletes it at once. Its files are looked at only to answer a report of abuse.":
        '`crossbind app preview --cloud` 會把你專案的 Web 建置產物以快照的形式上傳到 crossbind cloud，登入你帳號的 crossbind 應用程式可以在任何地方開啟它：快照的檔案保存在 Cloudflare（R2），同時保存專案名稱、由名稱和資料夾產生的 id，以及讓裝置與它配對的金鑰。只有登入你帳號的 crossbind 應用程式能讀取這些資料。快照會在最後一次上傳後保留 30 天；新的上傳會取代它，而在 crossbind 應用程式中或用 `crossbind app preview --cloud --remove` 移除它，或刪除你的帳號，都會立即刪除它。只有在處理濫用檢舉時，才會查看快照的檔案。',
    "Each time it starts, the crossbind app asks crossbind's server at Cloudflare whether there is an update of its page. The question names the platform and the app's build, not you or your account; as with any request, Cloudflare sees your IP address.":
        'crossbind 應用程式每次啟動時，都會向 crossbind 位於 Cloudflare 的伺服器詢問其頁面是否有更新。詢問只說明平台和應用程式的建置版本，不涉及你或你的帳號；和任何請求一樣，Cloudflare 會看到你的 IP 位址。',
    "An app that you make with an assistant connected to crossbind cloud, or on crossbind cloud's own pages, is kept there: the source of every version you save, its name, its store texts and a note of what changed, with who saved each version and when. It is kept until the app, or the account that owns its workspace, is deleted. The members of that workspace can read it, and so can an assistant you let read it.":
        '你用連線到 crossbind cloud 的助理，或直接在 crossbind cloud 的頁面上建立的應用程式，會保存在 crossbind cloud 中：每個已儲存版本的原始碼、應用程式名稱、商店文案和變更說明，以及每個版本由誰在何時儲存。這些內容會一直保留，直到該應用程式或其工作區所屬的帳號被刪除。該工作區的成員可以讀取這些內容，你允許讀取的助理也可以。',
    "A connected assistant reads or changes only what you allow. crossbind cloud keeps which assistant it is, what you allowed and its tokens, as hashes, until you disconnect it or the connection ends, 30 days after you made it. What the assistant reads from your apps, their source included, also reaches the company that runs it, under that company's own privacy policy.":
        '已連線的助理只能讀取或變更你允許的內容。crossbind cloud 會保存它是哪個助理、你允許了什麼，以及它的權杖（以雜湊值保存），直到你中斷連線，或連線在建立 30 天後結束。助理從你的應用程式中讀取的內容，包括原始碼，也會傳到營運該助理的公司，並適用該公司自己的隱私權政策。',
    'No link opens the app to someone who is signed out. A version you open in the crossbind app is kept as a snapshot is, for your account alone, and deleting the app deletes it too.':
        '未登入的人無法透過任何連結開啟應用程式。你在 crossbind 應用程式中開啟的版本會像快照一樣保存，僅供你的帳號使用；刪除你建立的應用程式時，它也會一併刪除。',
    "Your account's sign-ins": '你帳號的登入方式',
    "Your account is crossbind's own. You sign in to it, on its page at [api.crossbind.dev/login](https://api.crossbind.dev/login), with an Apple ID, a Google account, a GitHub account or more than one of them: one of each can be linked to it, and one unlinked as long as another is left. A passkey you add, or a code sent to your email address, signs in too.":
        '你的帳號是 crossbind 自己的帳號。你可以在它的頁面 [api.crossbind.dev/login](https://api.crossbind.dev/login) 上用 Apple 帳號、Google 帳號、GitHub 帳號或其中多個登入：每種各可以連結一個，只要還留下另一個，就可以取消其中一個的連結。你新增的通行密鑰（passkey），或寄到你電子郵件地址的驗證碼，也可以登入。',
    'A first sign-in with an Apple ID, a Google account or a GitHub account that crossbind does not know makes no account until you say so on that page. What the sign-in confirmed waits in your browser alone, for ten minutes.':
        '第一次用 crossbind 不認得的 Apple 帳號、Google 帳號或 GitHub 帳號登入時，在你於該頁面上確認之前，不會建立帳號。登入確認的資料只會在你的瀏覽器中等待十分鐘。',
    "Sign in with Apple asks Apple for your email address, and for no name. Hide My Email gives crossbind an address of Apple's that forwards to yours. crossbind keeps Apple's id for you, which Apple makes for crossbind alone, and the token of your last sign-in, encrypted, only to end crossbind's access at Apple. To end it, unlink the Apple ID on your account's page or delete the account: crossbind then revokes the token, and Apple may email you about it.":
        '「使用 Apple 登入」會向 Apple 要求你的電子郵件地址，但不索取姓名。使用「隱藏我的電子郵件」時，crossbind 取得的是 Apple 提供的地址，它會把郵件轉寄到你的地址。crossbind 會保存 Apple 為你提供的 id（這是 Apple 專為 crossbind 產生的），以及你最近一次登入的權杖；該權杖會加密保存，僅用於終止 crossbind 在 Apple 的存取權。若要終止，請在帳號頁面上取消 Apple 帳號的連結，或刪除帳號：屆時 crossbind 會撤銷該權杖，Apple 可能會寄電子郵件通知你。',
    "Sign in with Google asks Google for your email address, and for no name. crossbind keeps Google's id for you and no Google token: the one a sign-in gives goes unused and expires within the hour. To end it, unlink the Google account on your account's page or delete the account; to also remove crossbind from your Google Account, remove it under Your connections to third-party apps & services, on its Security page.":
        '「使用 Google 帳戶登入」會向 Google 要求你的電子郵件地址，但不索取姓名。crossbind 會保存 Google 為你提供的 id，不保存任何 Google 權杖：登入時取得的權杖不會被使用，並會在一小時內失效。若要終止，請在帳號頁面上取消 Google 帳號的連結，或刪除帳號；如果還要從你的 Google 帳戶中移除 crossbind，請在該帳戶的「Security」頁面中，於「Your connections to third-party apps & services」下移除 crossbind。',
    'A sign-in unlinked from an account that has used cloud build minutes this month stays with that account until the month ends, so that it cannot start a fresh month of minutes elsewhere: until then it signs in to nothing, and can be linked back. Unlinked from an account without them, it is deleted at once.':
        '如果某個登入方式從本月已使用雲端建置時間的帳號上取消連結，它會一直留在該帳號下直到月底，以免它在別處重新開始一個月的時間：在那之前，它無法登入任何帳號，但可以重新連結。如果是從沒有使用時間的帳號上取消連結，它會立即刪除。',
    "A device that runs `crossbind login` signs in with a code. You enter the code on [api.crossbind.dev/device](https://api.crossbind.dev/device), signed in there, and approve it. The page shows what asked (the CLI and its version) and the country it asked from, as Cloudflare reads it from the device's address, and once you approve, a number that you type on the device. The code works for ten minutes, and what it recorded, what asked and its country among it, is deleted within a day.":
        '執行 `crossbind login` 的裝置會用代碼登入。你要在 [api.crossbind.dev/device](https://api.crossbind.dev/device) 登入後輸入代碼並核准。該頁面會顯示提出要求的一方（CLI 和它的版本），以及 Cloudflare 根據裝置位址判斷出的要求來源國家；你核准後，頁面還會顯示一個要在裝置上輸入的數字。代碼的有效期為十分鐘，它記錄的資料（包括提出要求的一方及其國家）會在一天內刪除。',
    "The crossbind app signs in through your system's browser: you sign in on crossbind cloud's page there, or continue as the account that browser is signed in to, and the browser hands the app a code that the app trades for a token of its own. What the app asked waits in your browser alone, for half an hour; the code works once and for two minutes, is kept only as a hash, and is deleted within a day.":
        'crossbind 應用程式透過你系統的瀏覽器登入：你在該瀏覽器中登入 crossbind cloud 的頁面，或以該瀏覽器已登入的帳號繼續，接著瀏覽器會把一組代碼交給應用程式，應用程式再用它換取自己的權杖。應用程式要求的資料只會在你的瀏覽器中保留半小時；代碼只能使用一次，有效期兩分鐘，只以雜湊值形式保存，並會在一天內刪除。',
    'On a TV, which has no browser to sign in with, the crossbind app shows a code and its QR code. You approve it on your phone, in the crossbind app or on the page above, which show what asked and its country in the same way. Of the network the TV asked from, crossbind keeps only a keyed hash, never the address, so that a phone on the same network needs no number. It is deleted with the code, within a day.':
        '電視上沒有可用來登入的瀏覽器，因此 crossbind 應用程式會顯示一組代碼和它的 QR 碼。你要在手機上的 crossbind 應用程式或上述頁面中核准，兩處都會以同樣的方式顯示提出要求的一方及其國家。對於電視提出要求時所在的網路，crossbind 只保存帶金鑰的雜湊值，絕不保存位址，這樣同一網路中的手機就不需要數字。該雜湊值會隨代碼一起在一天內刪除。',
    "Your account's page lists the devices signed in to it, each machine of `crossbind login` and each crossbind app, by what asked and when each signed in and was last used: Sign out ends one, and Sign out everywhere ends them all, every browser included.":
        '你的帳號頁面會列出登入該帳號的裝置——每台使用 `crossbind login` 的電腦，以及每個 crossbind 應用程式——並顯示提出要求的一方、登入時間和最後使用時間：「Sign out」會結束其中一個，「Sign out everywhere」會結束全部，包括所有瀏覽器。',
    'Publishing to the app stores': '上架應用程式商店',
    '`crossbind upload` and `crossbind release` send your app from your machine, or from your CI, straight to Google Play, App Store Connect, the Microsoft Store, the Meta Horizon Store, the Snap Store or GitHub Releases, with your own accounts. None of it passes through crossbind.dev or crossbind cloud, and crossbind runs no server for it.':
        '`crossbind upload` 和 `crossbind release` 會用你自己的帳號，把你的應用程式從你的電腦或 CI 直接送到 Google Play、App Store Connect、Microsoft Store、Meta Horizon Store、Snap Store 或 GitHub Releases。整個過程都不經過 crossbind.dev 或 crossbind cloud，crossbind 也沒有為此執行任何伺服器。',
    "To publish to Google Play, the CLI can sign in with your Google account, in your browser, on Google's own page. It asks for one permission alone, to view and manage your Google Play Developer account (`androidpublisher`): not your email, your profile or anything else. Google sends your browser back to your own machine, and the CLI takes its tokens from Google directly.":
        '為了發布到 Google Play，CLI 可以在你的瀏覽器中、在 Google 自己的頁面上，用你的 Google 帳戶登入。它只要求一項權限：查看和管理你的 Google Play 開發人員帳戶（`androidpublisher`），不會要求你的電子郵件、個人資料或其他任何資料。Google 會把你的瀏覽器導回你自己的電腦，CLI 再直接從 Google 取得權杖。',
    'Your machine keeps that sign-in in its own keychain: the macOS Keychain, a file only your Windows account can decrypt, or the Secret Service on Linux. An upload keeps the short-lived token it makes from it in memory alone.':
        '你的電腦會把這個登入資訊保存在它自己的鑰匙圈中：macOS 的「鑰匙圈」、只有你的 Windows 帳戶才能解密的檔案，或 Linux 上的 Secret Service。上傳時由它產生的短期權杖只會保存在記憶體中。',
    "The CLI uses the sign-in only for an upload you run: to read the version codes your app's tracks hold, upload the bundle and its native debug symbols, put the release on the track you name, and update your app's store listing from the files your project holds for it. It shares it with no one and uses it for nothing else.":
        'CLI 只會在你執行上傳時使用這個登入資訊：讀取應用程式各測試群組中的版本代碼、上傳 bundle 及其原生除錯符號、把版本推出到你指定的測試群組，並根據專案中為此保存的檔案更新應用程式的商店資訊頁。它不會和任何人共用這個登入資訊，也不會用於其他用途。',
    'To end it, remove crossbind under Your connections to third-party apps & services, on the Security page of your Google Account, or run `crossbind config delete GOOGLE_PLAY_SIGN_IN` in a project that uses Google Play to remove the stored sign-in from this machine. Earlier versions used the keychain entries `crossbind google-play` and `crossbind google play`. Delete those entries too if you have them.':
        '若要終止，請在 Google 帳戶的「Security」頁面中，於「Your connections to third-party apps & services」下移除 crossbind；或在使用 Google Play 的專案中執行 `crossbind config delete GOOGLE_PLAY_SIGN_IN`，從這台機器上刪除已儲存的登入資訊。早期版本使用鑰匙圈項目 `crossbind google-play` 和 `crossbind google play`，如果有這些項目，請一併刪除。',
    'To publish to App Store Connect, the CLI uses the account Xcode is signed in to, or an App Store Connect API key you give it, which stays on your machine.':
        '為了發布到 App Store Connect，CLI 會使用 Xcode 已登入的帳號，或你提供的 App Store Connect API 金鑰，這個金鑰會留在你的電腦上。',
    "To publish to the Microsoft Store, the CLI uses the Microsoft Entra ID application you give it. The application's key stays in your machine's keychain, and its tenant and client ids in crossbind's settings on your machine: `crossbind config delete MICROSOFT_STORE_CLIENT_SECRET` in a project that uses the Microsoft Store removes the key. With the key the CLI takes a short-lived token from Microsoft, which it keeps in memory alone.":
        '為了發布到 Microsoft Store，CLI 會使用你提供的 Microsoft Entra ID 應用程式。這個應用程式的金鑰保存在你電腦的鑰匙圈中，租用戶 ID 和用戶端 ID 保存在你電腦上的 crossbind 設定中：在使用 Microsoft Store 的專案中執行 `crossbind config delete MICROSOFT_STORE_CLIENT_SECRET` 即可移除金鑰。CLI 用這個金鑰向 Microsoft 取得短期權杖，只保留在記憶體中。',
    "To publish to the Meta Horizon Store, the CLI uses the token you make in Meta's dashboard, and keeps it in your machine's keychain: `crossbind config delete META_HORIZON_STORE_TOKEN` in a project that uses the Meta Horizon Store removes it. It gives the token to Meta's own upload program on its command line, where other users of your machine can see it while the program runs.":
        '為了發布到 Meta Horizon Store，CLI 會使用你在 Meta 主控台中建立的權杖，並保存在你電腦的鑰匙圈中：在使用 Meta Horizon Store 的專案中執行 `crossbind config delete META_HORIZON_STORE_TOKEN` 即可將它移除。CLI 會透過命令列把權杖交給 Meta 自己的上傳程式，程式執行期間，你電腦上的其他使用者可以看到它。',
    "To publish to the Snap Store, the CLI signs in with your Ubuntu One account, in your browser, on Ubuntu One's own page, and never sees your password. The sign-in it gets carries your account's name and e-mail address, lasts a year and stays in your machine's keychain, as Google's does: `crossbind config delete SNAP_STORE_CREDENTIALS` in a project that uses the Snap Store removes it.":
        '要發布到 Snap Store 時，CLI 會在你的瀏覽器中透過 Ubuntu One 自己的頁面登入你的 Ubuntu One 帳戶，永遠不會看到你的密碼。取得的登入資訊包含你帳戶的名稱和電子郵件地址，有效期為一年，和 Google 的一樣保存在你電腦的鑰匙圈中：在使用 Snap Store 的專案中執行 `crossbind config delete SNAP_STORE_CREDENTIALS` 即可將它移除。',
    "To publish to GitHub Releases, the CLI uses the token you give it in `GH_TOKEN` or `GITHUB_TOKEN`, or the sign-in of the GitHub CLI, only for a release you publish: to find or make the release of your app's version, upload its files and put it out. It keeps no token of its own and passes none to your app's build.":
        '為了發布到 GitHub Releases，CLI 會使用你在 `GH_TOKEN` 或 `GITHUB_TOKEN` 中提供的權杖，或 GitHub CLI 的登入資訊，而且只用於你發布的版本：找到或建立應用程式該版本的 release、上傳它的檔案並推出。它不保存自己的權杖，也不會把權杖傳給應用程式的建置。',
    "You can also send an app that you made with an assistant connected to crossbind cloud to Google Play from the chat, through crossbind cloud. You sign in with your Google account on Google's own page, which asks for the same one permission. crossbind cloud uses the token it gets for that upload alone, to put the bundle on your app's internal testing track. It never stores the token and asks for no lasting access; the token expires within the hour.":
        '你也可以在聊天中，透過 crossbind cloud，把用已連線到 crossbind cloud 的助理製作的應用程式傳送到 Google Play。你在 Google 自己的頁面上用你的 Google 帳戶登入，該頁面只要求同樣的那一項權限。crossbind cloud 只將取得的權杖用於這一次上傳，把 bundle 放到你的應用程式的內部測試群組。它從不保存權杖，也不要求長期存取權；權杖會在一小時內失效。',
    "crossbind cloud makes such an app's upload key and signs with it. It keeps the key encrypted, to sign the next versions you send. You can download the key or remove it on the app's Publish page, and deleting the app or your account deletes it.":
        'crossbind cloud 會為這類應用程式產生上傳金鑰，並用它簽署。金鑰會加密保存，用來簽署你之後傳送的版本。你可以在應用程式的 Publish 頁面下載或移除金鑰；刪除應用程式或你的帳號時，金鑰也會一併刪除。',
    'How long it stays': '保存多久',
    What: '內容',
    Kept: '保存期限',
    'Playground sources': 'Playground 原始碼',
    'Until the compile ends': '直到編譯結束',
    'Compile results and build logs': '編譯結果和建置日誌',
    'Up to a week, under a hash of the sources': '最多一週，以原始碼的雜湊值為鍵',
    'Compile counts per network and per account': '依網路和帳號計算的編譯次數',
    'A day or two': '一到兩天',
    'Your GitHub id, name and sign-in times, and when GitHub made a GitHub account younger than 30 days':
        '你的 GitHub id、名稱和登入時間，以及註冊未滿 30 天之 GitHub 帳號的建立時間',
    'Until you delete your account': '直到你刪除帳號',
    "Apple's id for you": 'Apple 為你提供的 id',
    'Until you unlink it or delete your account': '直到你取消連結或刪除帳號',
    "Google's id for you": 'Google 為你提供的 id',
    'A sign-in unlinked from an account with build minutes this month': '從本月有建置時間的帳號上取消連結的登入方式',
    'Until the month ends': '直到月底',
    'A first sign-in waiting for your answer': '等待你確認的首次登入',
    'Ten minutes, in your browser alone': '十分鐘，只在你的瀏覽器中',
    "Apple's token of your last sign-in, encrypted": '你最近一次登入的 Apple 權杖（加密）',
    "Google's tokens": 'Google 的權杖',
    'None: each expires within the hour': '不保存：每個權杖都會在一小時內失效',
    "A device's sign-in code, with what asked and its country": '裝置的登入代碼，以及提出要求的一方和它的國家',
    'It works ten minutes, and is deleted within a day': '有效期十分鐘，一天內刪除',
    'What the crossbind app asked, while you sign it in': '登入期間 crossbind 應用程式要求的資料',
    'Half an hour, in your browser alone': '半小時，只在你的瀏覽器中',
    "The crossbind app's sign-in code, as a hash": 'crossbind 應用程式的登入代碼，以雜湊值形式',
    'It works two minutes and once, and is deleted within a day': '有效期兩分鐘，只能使用一次，一天內刪除',
    'Tokens of the CLI and the crossbind app, as hashes': 'CLI 和 crossbind 應用程式的權杖（以雜湊值保存）',
    'Until you sign out, or 90 days unused': '直到你登出，或連續 90 天未使用',
    "A preview's session: the project's name and id, the dev server's address, the key that pairs a device":
        '預覽的工作階段：專案名稱和 id、開發伺服器的位址、讓裝置配對的金鑰',
    'Until the preview stops; within ten minutes if it ends without stopping, and deleted within a day':
        '直到預覽停止；沒有停止就結束時，會在十分鐘內移除，並在一天內刪除',
    "A snapshot: your project's web build, its name and id, the key that pairs a device":
        '快照：專案的 Web 建置產物、名稱和 id、讓裝置配對的金鑰',
    'An app you make with an assistant: the source of each version, its name, store texts and notes': '你用助理建立的應用程式：每個版本的原始碼、名稱、商店文案和說明',
    'Until the app, or the account that owns its workspace, is deleted': '直到該應用程式或其工作區所屬的帳號被刪除',
    'An assistant you connect: which one, what you allowed, and its tokens as hashes': '你連線的助理：是哪個助理、你允許的內容，以及它的權杖（以雜湊值保存）',
    'Until you disconnect it, or 30 days': '直到你中斷連線，或 30 天',
    "A workspace's activity: who did what, and when": '工作區的活動記錄：誰在何時做了什麼',
    '90 days': '90 天',
    '30 days after its last upload, or until a new upload replaces it or you remove it': '最後一次上傳後 30 天，或直到新的上傳取代它或你移除它',
    "The CLI's Google sign-in for Google Play": 'CLI 用於 Google Play 的 Google 登入資訊',
    "In your machine's keychain alone, until you end it": '只保存在你電腦的鑰匙圈中，直到你終止它',
    'The upload key of an app you send to Google Play from a chat, encrypted': '從聊天中傳送到 Google Play 的應用程式的上傳金鑰（加密）',
    'Until you remove it, or delete the app or your account': '直到你移除它，或刪除應用程式或帳號',
    "What you sent to Google Play from a chat: the app's ID and version, when, and how it ended":
        '從聊天中傳送到 Google Play 的紀錄：應用程式的 ID 和版本、時間與結果',
    'Until you delete the app or your account': '直到你刪除應用程式或帳號',
    'Cloud build minutes per month and image': '依月份和映像檔計算的雲端建置時間',
    'The current month and the three before it': '本月及前三個月',
    'Files on your cloud runner': '雲端執行器上的檔案',
    'Until it stops, a minute after your last step': '直到它停止，也就是最後一個步驟結束一分鐘後',
    'Service logs: what happened, with your account id or network': '服務日誌：發生了什麼，以及你的帳號 id 或網路',
    'Seven days, at Cloudflare': '七天，保存在 Cloudflare',
    'Totals for everyone together, which name no one, are kept to cap what a day and a month may cost.':
        '不指名任何人的全體合計資料會被保留，用來限制每天和每月的費用上限。',
    'Delete your account': '刪除帳號',
    "Sign in on [your account's page](https://api.crossbind.dev/login) and choose Delete account. In the crossbind app, open Settings, press Delete account… and type `delete`. From a machine signed in with `crossbind login`, run:":
        '在[你的帳號頁面](https://api.crossbind.dev/login)登入後選擇「Delete account」。在 crossbind 應用程式中，打開「Settings」，按下「Delete account…」，然後輸入 `delete`。在已用 `crossbind login` 登入的電腦上，執行：',
    "Each of these deletes your account, with the sessions of its previews and its snapshots, and signs out every machine at once. Two things stay after it, under your account's id with its email address and the Apple ID, Google account or GitHub account it signed in with: this month's build minutes, until the month ends, so that signing in again does not bring a fresh month; and, for an account blocked for abuse, the block. To also remove crossbind from your GitHub account, revoke it under Settings, Applications, Authorized OAuth Apps.":
        '這些方式都會刪除你的帳號及其預覽的工作階段和快照，並立即讓所有電腦登出。刪除後，有兩項資料會以你的帳號 id、其電子郵件地址以及登入所用的 Apple 帳號、Google 帳號或 GitHub 帳號為鍵保留下來：本月的建置時間，保留到月底，以免重新登入就能取得新一個月的時間；以及因濫用而被封鎖之帳號的封鎖記錄。如果還要從你的 GitHub 帳號中移除 crossbind，請在「Settings」›「Applications」›「Authorized OAuth Apps」中撤銷授權。',
    'Who runs it': '營運者',
    'crossbind and crossbind cloud are run by the crossbind open-source project, on Cloudflare (hosting, the compiler and the runners, email, Turnstile, logs) with Apple, Google and GitHub for signing in; each handles what passes through it under its own privacy policy. For anything about your data, write to [privacy@crossbind.dev](mailto:privacy@crossbind.dev). General questions go to [GitHub Discussions](https://github.com/crossbind/crossbind/discussions), without personal details there.':
        'crossbind 和 crossbind cloud 由 crossbind 開放原始碼專案營運，執行在 Cloudflare 上（託管、編譯器和執行器、電子郵件、Turnstile、日誌），並使用 Apple、Google 和 GitHub 提供登入；各方會依照各自的隱私權政策處理經過其服務的資料。凡是與你的資料有關的事宜，請寄信到 [privacy@crossbind.dev](mailto:privacy@crossbind.dev)。一般問題請到 [GitHub Discussions](https://github.com/crossbind/crossbind/discussions) 提出，但請不要在那裡留下個人資料。',
    "Every account has one email address, which has to be verified: the one Apple, Google or GitHub gives when you sign in, or one you verify with a code. An account made without one takes it at its next sign-in with one of them. crossbind uses it to sign you in with a code and to write to you about your account, so whoever reads its mail can sign in to the account. You can change it on your account's page, not remove it; the one it replaces is handled as an unlinked sign-in is, below.":
        '每個帳號都有一個經過驗證的電子郵件地址：你登入時由 Apple、Google 或 GitHub 提供的地址，或你用驗證碼驗證的地址。建立時沒有地址的帳號，會在下次用其中一種方式登入時取得地址。crossbind 用它讓你透過驗證碼登入，並就你的帳號與你聯絡，因此能讀取該地址郵件的人就能登入此帳號。你可以在帳號頁面上變更地址，但不能移除；被取代的地址會依下文所述的已取消連結的登入方式處理。',
    "No sign-in asks for a name; you can give your account one on its page. The members of an organization you join see your email address, and that name once you give it, and so does a person you invite. Anyone else, such as a person you share a preview with, sees that name, or without one your GitHub name or the last four digits of your account's id, and never your email address.":
        '任何登入方式都不索取姓名；你可以在帳號頁面上為帳號設定名稱。你加入的組織的成員會看到你的電子郵件地址，以及你設定的名稱（如有）；你邀請的人也一樣。其他人，例如你與之分享預覽的人，會看到該名稱；如果沒有設定，則會看到你的 GitHub 名稱或帳號 id 的後四碼，絕不會看到你的電子郵件地址。',
    "Sign in with GitHub asks GitHub for permission to read your email addresses. crossbind keeps the primary one alone, beside your GitHub id and name, and no GitHub token: the one a sign-in gives is used for that sign-in alone. To end it, unlink the GitHub account on your account's page or delete the account.":
        '使用 GitHub 登入時，會向 GitHub 要求讀取你的電子郵件地址的權限。crossbind 除了你的 GitHub id 和名稱以外，只保存其中的主要地址，不保存任何 GitHub 權杖：登入時取得的權杖只用於該次登入。若要終止，請在帳號頁面上取消 GitHub 帳號的連結，或刪除帳號。',
    'A passkey you add to your account is a key pair that stays on your device or in your password manager. crossbind keeps its public key, its name and when you added and last used it, and nothing that could sign in as you.':
        '你新增到帳號的通行密鑰（passkey）是一對金鑰，保留在你的裝置或密碼管理工具中。crossbind 會保存它的公開金鑰、名稱以及你新增和最後一次使用它的時間，不保存任何可以代替你登入的資訊。',
    'Your email address': '你的電子郵件地址',
    'The name you give your account': '你為帳號設定的名稱',
    'A code sent to your email address, as a hash, with the address': '寄到你電子郵件地址的驗證碼（以雜湊值形式，連同該地址）',
    'How many emails an address got and a network asked for, under a hash': '某個地址收到的郵件數和某個網路要求的郵件數（以雜湊值記錄）',
    'Up to 31 days': '最多 31 天',
    "A passkey's public key, name and times": '通行密鑰的公開金鑰、名稱和時間',
    'Until you change it or delete your account': '直到你變更它或刪除帳號',
    'Until you remove it or delete your account': '直到你移除它或刪除帳號',
    'An email address that a team invites': '團隊邀請的電子郵件地址',
    'Up to two days; if the invitation is accepted, until a day after the member leaves the team':
        '最多兩天；如果邀請被接受，則保留到該成員離開團隊後一天',
};
