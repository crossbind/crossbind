// The guide's "Google Play" page (src/guide/pages/google-play.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Google Play': 'Google Play',
    'Release an Android app on a Google Play track with one command, signed in with your Google account or a service account, with its listing kept in files.':
        '用一個指令把 Android 應用程式發布到 Google Play，以你的 Google 帳戶或服務帳戶登入，並把商店資訊頁保存在檔案中。',
    "`crossbind app upload google-play` (or `crossbind app upload -p android`) builds the Android app and puts it out to the testers of a Google Play testing track, the internal one unless you name another, with the release's notes; `crossbind app release google-play` then puts it out on production. It signs in with your Google account on your machine, or with a service account in CI.":
        '`crossbind app upload google-play`（或 `crossbind app upload -p android`）會建置 Android 應用程式，並連同版本資訊一起推出給 Google Play 某個測試群組的測試人員（除非你指定其他測試群組，否則為內部測試群組）；之後 `crossbind app release google-play` 會把它推出到正式版。在你的電腦上，它會以你的 Google 帳戶登入；在 CI 中，則以服務帳戶登入。',
    'What it needs': '需要的條件',
    'Before the build, which takes minutes, the upload checks that it has:': '建置需要幾分鐘，在那之前，上傳會檢查是否具備以下條件：',
    "the store's extension, which `crossbind add @crossbind/extension-google-play` installs and lists;":
        '商店的擴充功能，由 `crossbind add @crossbind/extension-google-play` 安裝並列出；',
    '`app({ id })`, the package name, which Play keeps for good;': '`app({ id })`，也就是套件名稱，Play 會永久保留它；',
    'an [upload key](#upload-key);': '一個[上傳金鑰](#upload-key)；',
    'credentials Play takes uploads with, from a [sign-in](#sign-in);': '透過[登入](#sign-in)取得的登入資訊，Play 會用它接受上傳；',
    'and the highest versionCode Play has seen.': '以及 Play 看過的最高 versionCode。',
    "The build's versionCode is one above that, or the version's own when higher, so one `package.json` version can upload as often as needed; `CROSSBIND_APP_BUILD_NUMBER` overrides both. The bundle carries the native debug symbols of its libraries, so a crash in Play Console shows function names, except in Hermes and fbjni, which ship stripped.":
        '建置的 versionCode 會比它大一，若版本本身的數字更大則取後者，所以同一個 `package.json` 版本可以視需要多次上傳；`CROSSBIND_APP_BUILD_NUMBER` 會覆寫這兩者。bundle 中附有其中各函式庫的原生除錯符號，所以 Play Console 中的當機會顯示函式名稱，但 Hermes 和 fbjni 除外，它們發布時已移除符號。',
    'The upload key': '上傳金鑰',
    '`crossbind app key upload` makes one, with no JDK needed: an RSA 2048 key valid for 10,000 days, in `~/.crossbind/keys/android-upload.p12`. Its password is 24 random characters, shown once, or one you type of 15 characters or more. The system keychain keeps the password, so builds sign without asking; `--show-password` prints it again, for another machine or CI.':
        '`crossbind app key upload` 會產生一個上傳金鑰，不需要 JDK：一個有效期 10,000 天的 RSA 2048 金鑰，保存在 `~/.crossbind/keys/android-upload.p12` 中。它的密碼是 24 個隨機字元（只顯示一次），也可以是你輸入的 15 個以上字元。系統鑰匙圈會保存這個密碼，所以建置在簽署時不會詢問；`--show-password` 會再次印出它，供另一台機器或 CI 使用。',
    "Keep a copy of the keystore and its password somewhere safe, such as a password manager. Google Play keeps only the upload key's certificate: a lost key needs an upload key reset in Play Console, which takes effect 72 hours later. The app's own signing key stays with Google, so its users see no change.":
        '請把金鑰庫及其密碼的副本保存在安全的地方，例如密碼管理工具中。Google Play 只會保存上傳金鑰的憑證：金鑰遺失時，需要在 Play Console 中重設上傳金鑰，重設會在 72 小時後生效。應用程式本身的簽署金鑰由 Google 保管，所以使用者不會察覺任何變化。',
    "A key you already have, from Android Studio or `keytool`, works too: `crossbind app key upload --use <keystore> [--alias <alias>]` checks it and keeps it the same way. Or name it in the environment, which wins over the machine's, as in CI:":
        '你已經有的金鑰（來自 Android Studio 或 `keytool`）也可以使用：`crossbind app key upload --use <keystore> [--alias <alias>]` 會檢查它並以同樣的方式保存。也可以像在 CI 中那樣，在環境中指定它，環境中的設定優先於這台機器保存的設定：',
    'The keystore that holds the upload key, or its base64 text, as a CI secret holds it.':
        '保存上傳金鑰的金鑰庫，或它的 base64 文字（也就是 CI secret 中保存的形式）。',
    "The key's alias in it.": '金鑰在其中的別名。',
    "The keystore's password.": '金鑰庫的密碼。',
    "The key's password, when it is not the keystore's.": '金鑰的密碼（當它和金鑰庫的密碼不同時）。',
    'Signing in': '登入',
    'Google Play takes uploads from your Google account or from a service account. With no service account set, an upload in a terminal signs you in to Google in your browser, and the system keychain keeps the sign-in for later uploads. The browser has to run on the same machine.':
        'Google Play 接受來自你的 Google 帳戶或服務帳戶的上傳。沒有設定服務帳戶時，在終端機中上傳會在瀏覽器中讓你登入 Google，系統鑰匙圈會保存登入狀態，供之後的上傳使用。瀏覽器必須在同一台機器上執行。',
    'Your account\'s rights in Play Console apply: it needs "Release apps to testing tracks" for the app, as its owner has, and for the production track and the listing the rights in [step 3](#setup). To sign out, remove crossbind in your Google account, under Security › Your connections to third-party apps & services.':
        '適用的是你的帳戶在 Play Console 中的權限：它需要該應用程式的「Release apps to testing tracks」權限（應用程式擁有者具備這項權限）；正式版和商店資訊頁則需要[步驟 3](#setup) 中的權限。要登出，請在 Google 帳戶的「Security」›「Your connections to third-party apps & services」下移除 crossbind。',
    'A service account is for CI, where no one signs in, and wins over the sign-in when set: in the environment, or in `~/.crossbind/config.json` under the same name without `CROSSBIND_` (`crossbind config set GOOGLE_PLAY_SERVICE_ACCOUNT …`). Set only one of these:':
        '服務帳戶用於沒有人登入的 CI；設定之後，它會優先於登入：可以設定在環境中，或以去掉 `CROSSBIND_` 的同名鍵設定在 `~/.crossbind/config.json` 中（`crossbind config set GOOGLE_PLAY_SERVICE_ACCOUNT …`）。以下各項只需設定一個：',
    "The service account's e-mail. Your own gcloud login gets an hour-long token for it at each upload, so no key of it exists anywhere.":
        '服務帳戶的電子郵件地址。每次上傳時，你自己的 gcloud 登入會為它取得一個有效期一小時的權杖，所以任何地方都不存在它的金鑰。',
    "The service account's JSON key, where there is no gcloud, as in CI: its file, or its text from the environment.":
        '服務帳戶的 JSON 金鑰，用於沒有 gcloud 的環境（例如 CI）：可以是它的檔案，或來自環境的文字。',
    'An access token of the service account with the androidpublisher scope, from the environment only, as CI makes one with no key ([From CI](#ci)). It lasts an hour.':
        '服務帳戶具有 androidpublisher 範圍的存取權杖，只能來自環境，例如 CI 在沒有金鑰的情況下產生的權杖（[在 CI 中](#ci)）。它的有效期為一小時。',
    'Once for each app': '每個應用程式做一次',
    "In Play Console, create the app with `app({ id })` as its package name; Play's API cannot.":
        '在 Play Console 中建立應用程式，並以 `app({ id })` 作為套件名稱；Play 的 API 無法完成這一步。',
    'For a service account, enable the Google Play Android Developer API in a Google Cloud project and create the account there. For `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`, also enable the IAM Service Account Credentials API and give your gcloud account the Service Account Token Creator role on the service account: `gcloud iam service-accounts add-iam-policy-binding <e-mail> --member="user:$(gcloud config get-value account)" --role=roles/iam.serviceAccountTokenCreator`. For `CROSSBIND_GOOGLE_PLAY_KEY`, make a JSON key of it; an organization may refuse keys (`iam.disableServiceAccountKeyCreation`), so use the first way there, or a project with no organization.':
        '若使用服務帳戶，請在某個 Google Cloud 專案中啟用 Google Play Android Developer API，並在那裡建立服務帳戶。若使用 `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`，還要啟用 IAM Service Account Credentials API，並在該服務帳戶上為你的 gcloud 帳戶授予 Service Account Token Creator 角色：`gcloud iam service-accounts add-iam-policy-binding <e-mail> --member="user:$(gcloud config get-value account)" --role=roles/iam.serviceAccountTokenCreator`。若使用 `CROSSBIND_GOOGLE_PLAY_KEY`，請為它建立一個 JSON 金鑰；機構可能會禁止建立金鑰（`iam.disableServiceAccountKeyCreation`），這時請改用第一種方式，或使用不屬於任何機構的專案。',
    'For a service account, invite its e-mail in Play Console, under Users and permissions, with "Release apps to testing tracks" for the app; for releases also "Release to production, exclude devices, and use Play App Signing", and for the listing "Manage store presence".':
        '若使用服務帳戶，請在 Play Console 的「Users and permissions」下邀請它的電子郵件地址，並授予該應用程式的「Release apps to testing tracks」權限；若要發布正式版，還需要「Release to production, exclude devices, and use Play App Signing」；若要管理商店資訊頁，還需要「Manage store presence」。',
    "Until an app's first release is out, Play takes only drafts, so the first upload leaves a draft. Roll it out once in Play Console, under Test and release; later uploads go out to their testers by themselves.":
        '在應用程式的第一個版本推出之前，Play 只接受草稿，所以第一次上傳會留下一個草稿。請在 Play Console 的「Test and release」下手動推出一次；之後的上傳會自動推出給測試人員。',
    'In a terminal, the upload asks for whatever is missing (the package name, the upload key, the Google sign-in) and sets it up before the build. When a step needs Play Console, such as creating the app or inviting a service account, the upload opens Play Console and checks again when you press Enter. In CI it asks nothing and lists everything missing.':
        '在終端機中，上傳會詢問缺少的項目（套件名稱、上傳金鑰、Google 登入），並在建置之前設定好。當某個步驟需要 Play Console 時（例如建立應用程式或邀請服務帳戶），上傳會開啟 Play Console，並在你按下 Enter 後再次檢查。在 CI 中它什麼都不會問，只會列出所有缺少的項目。',
    'Tracks and rollouts': '測試群組與推出',
    'The testing track an upload puts the bundle on, out to its testers at once: `alpha`, `beta` or one of your own. `production` is refused, as a release puts out on production what the testers have had.':
        '上傳時放置 bundle 的測試群組，bundle 會立即推出給該群組的測試人員：`alpha`、`beta` 或你自己建立的測試群組。`production` 會被拒絕，因為發布會把測試人員已經拿到的版本推出到正式版。',
    "`crossbind app release google-play` puts the newest release the testing tracks have out to testers on the production track, with no build, with its name and release notes, after the [listing](#listing). `--rollout 10` (or `10%`) makes it a staged rollout, which gives it to that share of the users first; raise it later in Play Console, under Test and release. `100` releases to every user, as no `--rollout` does. Play stages only updates, so an app's first release reaches all of its users.":
        '`crossbind app release google-play` 會在送出[商店資訊頁](#listing)之後，把測試群組中最新的版本連同其名稱和版本資訊推出到正式版，不需要建置。`--rollout 10`（或 `10%`）會讓它成為分階段推出，先提供給這個比例的使用者；之後可以在 Play Console 的「Test and release」下提高比例。`100` 會推出給所有使用者，和不使用 `--rollout` 相同。Play 只會分階段推出更新，所以應用程式的第一個版本會提供給所有使用者。',
    'The listing': '商店資訊頁',
    "A project's `store/google-play` folder holds its Google Play listing: a folder per language, named as Play names it (`en-US`, `tr-TR`), with these files:":
        '專案的 `store/google-play` 資料夾保存它的 Google Play 商店資訊頁：每種語言一個資料夾，依 Play 的命名方式命名（`en-US`、`tr-TR`），其中包含以下檔案：',
    "`crossbind app store google-play --send` sends what differs from Play's listing, its texts and images, with no build. The listing is the app's, not the track's, so it goes alone or with a release, and an upload sends only the release's notes from `changelogs/`. What the folder leaves out stays as Play has it. A language Play has no listing in yet needs `title` and `shortDescription` in `listing.json` and a `full_description.txt` file.":
        '`crossbind app store google-play --send` 會送出與 Play 商店資訊頁不同的內容（文字和圖片），不需要建置。商店資訊頁屬於應用程式而不屬於測試群組，所以它會單獨送出或隨發布一起送出，而上傳只會送出 `changelogs/` 中的版本資訊。資料夾中沒有的內容會保持 Play 中的原樣。Play 中還沒有商店資訊頁的語言，需要在 `listing.json` 中提供 `title` 和 `shortDescription`，並提供一個 `full_description.txt` 檔案。',
    "Before anything goes, `--send` stops at anything Play would refuse: an empty or too long text (an empty `video` string removes the video), two files of one image, a file Play takes none of, an icon other than 512 × 512, a feature graphic other than 1024 × 500, a screenshot whose long side is more than twice its short one (as a 20:9 phone's is), and transparency in any image but the icon.":
        '在送出任何內容之前，`--send` 遇到 Play 會拒絕的任何內容都會停止：空白或過長的文字（空的 `video` 字串會移除影片）、同一張圖片對應兩個檔案、Play 不接受的檔案、尺寸不是 512 × 512 的圖示、尺寸不是 1024 × 500 的主題圖片、長邊超過短邊兩倍的螢幕截圖（例如 20:9 手機的螢幕截圖），以及圖示以外任何帶有透明度的圖片。',
    'Set `contactEmail`, `contactWebsite` and `contactPhone` in `store/google-play/store.json`. The `--send` command sends them along with the Data safety declaration in `data_safety.csv`. The guide displays `privacyUrl` and `category` from the same JSON file for entry in Play Console.':
        '在 `store/google-play/store.json` 中設定 `contactEmail`、`contactWebsite` 和 `contactPhone`。`--send` 指令會把它們連同 `data_safety.csv` 中的資料安全性聲明一起送出。指南會顯示同一個 JSON 檔案中的 `privacyUrl` 和 `category`，讓你在 Play Console 中填寫。',
    'From CI': '在 CI 中',
    "CI asks nothing, so upload once on your own machine first: it writes the app's settings into `crossbind.config.js`, which you commit. CI then needs the upload key as a base64 secret (`base64 < <keystore>`), its alias and its password (`crossbind app key upload --show-password`), and a service account invited in Play Console, through Workload Identity Federation with no key, or its JSON key:":
        'CI 不會詢問任何問題，所以請先在你自己的電腦上上傳一次：它會把應用程式的設定寫入 `crossbind.config.js`，再由你提交。之後 CI 需要：以 base64 secret 形式提供的上傳金鑰（`base64 < <keystore>`）、它的別名和密碼（`crossbind app key upload --show-password`），以及一個已在 Play Console 中邀請的服務帳戶，可以透過不需要金鑰的 Workload Identity Federation 使用，也可以使用它的 JSON 金鑰：',
    "Workload Identity Federation lets the repository's jobs act as the service account, with no key anywhere; [google-github-actions/auth](https://github.com/google-github-actions/auth) shows how to set it up, with `roles/iam.workloadIdentityUser` on the service account for the pool. The pool's provider trusts the tokens GitHub gives every repository's jobs, so give it an attribute condition that admits only yours, such as `assertion.repository_id == '<id>'` with the id `gh api repos/<owner>/<repo> --jq .id` prints.":
        "Workload Identity Federation 讓儲存庫的作業以服務帳戶的身分執行，任何地方都不需要金鑰；[google-github-actions/auth](https://github.com/google-github-actions/auth) 說明了如何設定，需要在服務帳戶上為該集區授予 `roles/iam.workloadIdentityUser`。集區的提供者會信任 GitHub 發給所有儲存庫作業的權杖，所以請為它設定只允許你的儲存庫的屬性條件，例如 `assertion.repository_id == '<id>'`，其中的 id 由 `gh api repos/<owner>/<repo> --jq .id` 印出。",
    "The token lasts an hour, so the upload's own job makes it, with the androidpublisher scope: the action's default, cloud-platform, does not cover Google Play. With a JSON key instead, pass its text from a secret in `CROSSBIND_GOOGLE_PLAY_KEY`. Keys go in as secret text, the upload key's as base64, so no step writes them to a file; where a tool takes a file, crossbind writes one only the job's user can read and removes it when the upload ends.":
        '權杖的有效期為一小時，所以由執行上傳的作業自己產生，並帶上 androidpublisher 範圍：這個 action 的預設範圍 cloud-platform 不涵蓋 Google Play。若改用 JSON 金鑰，請從 secret 把它的文字傳入 `CROSSBIND_GOOGLE_PLAY_KEY`。金鑰以 secret 文字的形式傳入（上傳金鑰以 base64 形式），所以沒有任何步驟會把它們寫入檔案；如果某個工具只接受檔案，crossbind 會寫出一個只有該作業的使用者才能讀取的檔案，並在上傳結束時刪除它。',
    'The [google-play](/extensions/google-play/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/extensions/#replace)). Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play).':
        '這個發布器就是 [google-play](/extensions/google-play/) 擴充功能；你自己的同名擴充功能會取代它（[擴充功能](/guide/extensions/#replace)）。完整參考：[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play)。',
};
