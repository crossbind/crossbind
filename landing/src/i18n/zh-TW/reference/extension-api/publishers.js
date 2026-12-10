// The reference's "Publishers, installers, commands and keys" page (src/reference/pages/extension-api/publishers.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Publishers, installers, commands and keys': '發布器、安裝程式、指令與金鑰',
    'How an extension adds a store, an installer, commands of crossbind app and keys.':
        '擴充功能如何加入商店、安裝程式、crossbind app 的指令以及金鑰。',
    'What an extension adds to shipping an app: a store it publishes to, an installer, commands of `crossbind app` and the keys they use.':
        '擴充功能能為應用程式的發布加入的內容：它上架的商店、安裝程式、`crossbind app` 的指令，以及這些指令使用的金鑰。',
    Publishers: '發布器',
    "An extension's `publisher` sends the app to a store: `crossbind app upload <name>` runs it, with the extension's name, to the store's testers, and `crossbind app release <name>` puts out to everyone what they have. crossbind's own `google-play`, `app-store`, `microsoft-store` and `github` are publishers of this kind, which use the same [`api`](/reference/extension-api/api/#the-api) alone, and an extension `extensions` lists under one of their names, with a publisher, replaces it; one with an `app` alone leaves it as it is.":
        '擴充功能的 `publisher` 會把應用程式送到商店：`crossbind app upload <name>` 以擴充功能的名稱執行它，把應用程式交給商店的測試人員；`crossbind app release <name>` 則把測試人員手上的版本發布給所有人。crossbind 自己的 `google-play`、`app-store`、`microsoft-store` 和 `github` 都是這類發布器，它們只使用同一個 [`api`](/reference/extension-api/api/#the-api)；`extensions` 以其中某個名稱列出、且帶有發布器的擴充功能會取代它，只帶有 `app` 的擴充功能則讓它保持原樣。',
    'The platform of the apps it takes: `android`, `ios`, `macos`, `linux`, `windows`, or `desktop` for the last three; or a list of them.':
        '它接收的應用程式平台：`android`、`ios`、`macos`、`linux`、`windows`，或代表後三者的 `desktop`；也可以是它們的清單。',
    "True for the store an upload of its platforms goes to where it names none, or the list of those of them it does: the last that says so, an app's after crossbind's, whose `google-play` does for Android and `app-store`, `['ios']`, for iOS alone of its two.":
        "為 true 時，表示在上傳未指名商店時，其平台的上傳會送往這個商店；也可以是它適用的那些平台的清單：以最後一個這樣宣告的為準，應用程式的擴充功能排在 crossbind 的之後，crossbind 的 `google-play` 為 Android 這樣宣告，`app-store` 則以 `['ios']` 只為其兩個平台中的 iOS 這樣宣告。",
    "The name the store goes by in crossbind's messages; the extension's name without it.":
        '商店在 crossbind 訊息中使用的名稱；沒有時為擴充功能的名稱。',
    "The options it takes after its name, by camelCase names the command line writes in `--kebab-case`: `{ help }` for a flag, which is true or false, and `{ help, value, default }` for one that takes a value, which `value` names as `'<channel>'`. `platform`, `help` and `version` are the command's own, and those of the Vite build the upload runs, as `mode` and `debug`, are Vite's, so no publisher takes their names; two publishers of one upload take an option of one name alike.":
        "它在名稱之後接受的選項，以 camelCase 名稱給出，命令列中寫成 `--kebab-case`：旗標（值為 true 或 false）用 `{ help }`，接受值的選項用 `{ help, value, default }`，由 `value` 指名值，例如 `'<channel>'`。`platform`、`help` 和 `version` 屬於指令本身，上傳所執行之 Vite 建置的選項（例如 `mode` 和 `debug`）屬於 Vite，因此任何發布器都不能使用這些名稱；同一次上傳的兩個發布器會以相同方式接受同名的選項。",
    'The publisher it comes after: the upload runs that one first, from the same build. A publisher after another takes no `build`, `buildNumber` or `buildEnv`, and asks for no other build.':
        '它排在其後的發布器：上傳會以同一個建置先執行那個發布器。排在另一個之後的發布器不接受 `build`、`buildNumber` 或 `buildEnv`，也不會要求其他建置。',
    'True where its `release` reaches a share of the users at first, as `--rollout` asks. A release with `--rollout` below 100 stops before any store releases where one of its stores has none.':
        '當它的 `release` 能依 `--rollout` 的要求先觸及部分使用者時為 true。如果其中某個商店沒有這項能力，`--rollout` 低於 100 的發布會在任何商店發布之前停止。',
    "The changes the upload's build makes to `crossbind.config.js`, the app's other builds keeping it as it is: a JSON merge patch of its export, in which objects merge, `null` removes a key and any other value takes the place of the one there. `{ app: { updater: null } }` builds the app without its updater, as a store that updates apps itself takes it, and signs no update whatever `CROSSBIND_UPDATER_PRIVATE_KEY` holds.":
        '上傳的建置對 `crossbind.config.js` 所做的變更，應用程式的其他建置則保持原樣：對其匯出內容的 JSON merge patch，其中物件會合併，`null` 會移除一個鍵，其他任何值則會取代原有的值。`{ app: { updater: null } }` 會建置不含更新程式的應用程式，這正是會自行更新應用程式的商店所接受的形式，而且無論 `CROSSBIND_UPDATER_PRIVATE_KEY` 中有什麼，都不會簽署任何更新。',
    'All the store needs, before the build: `{ missing }` lists what is not there, and `{ session }` is what the steps after it get. On a terminal, `api.isGuided`, it may ask for what is missing and set it up.':
        '在建置之前檢查商店所需的一切：`{ missing }` 列出缺少的內容，`{ session }` 則是之後的步驟會取得的內容。在終端機上（`api.isGuided`），它可以詢問缺少的內容並完成設定。',
    "The build number, a whole number from 1 to 2100000000, as both stores take, which the build gets as `CROSSBIND_APP_BUILD_NUMBER`, or null for the app's own.":
        '建置編號，一個 1 到 2100000000 之間的整數（兩個商店都接受這個範圍），建置會以 `CROSSBIND_APP_BUILD_NUMBER` 取得它；為 null 時使用應用程式自己的建置編號。',
    "Variables the build runs with beside crossbind's; one set to `undefined` is left out.":
        '建置在 crossbind 的變數之外使用的變數；設為 `undefined` 的變數會被省略。',
    "Sends what the build made to the store's testers, changing nothing its users see. It returns `{ isRebuildAsked: true }` for another build, after which it runs again, four builds in all at most, or `{ published }`: what it put out, which a publisher after it gets as `published`.":
        '把建置產生的內容送給商店的測試人員，不改變使用者看到的任何內容。它回傳 `{ isRebuildAsked: true }` 以要求再建置一次，之後會再次執行，總共最多四次建置；或回傳 `{ published }`：它發布的內容，排在它之後的發布器會以 `published` 取得。',
    "Puts out to everyone what the store's testers have, with no build, and the page `store/` holds with it, as `crossbind app release` runs it for each platform the publisher takes, or the one `-p` names. `api.options.rollout` is the share of the users it reaches at first, a percent below 100, or null for all of them. It returns `{ missing }` as `send` does.":
        '在不建置的情況下，把商店測試人員手上的版本連同 `store/` 中的商店頁面一起發布給所有人，`crossbind app release` 會為發布器支援的每個平台（或 `-p` 指名的平台）執行它。`api.options.rollout` 是最先觸及的使用者比例，一個低於 100 的百分比，為 null 時表示所有使用者。它像 `send` 那樣回傳 `{ missing }`。',
    "Sends the store's page, the listing, screenshots and settings the project's `store/` folder holds, with no build, as `crossbind app store --send` runs it for each platform the publisher takes, or the one `-p` names. It returns `{ missing }` for what is not there, which the command names with every other store's at once, and asks for it and sets it up on a terminal, `api.isGuided`, as `check` does.":
        '在不建置的情況下，傳送商店頁面，也就是專案 `store/` 資料夾中的商店資訊頁、螢幕截圖和設定，`crossbind app store --send` 會為發布器支援的每個平台（或 `-p` 指名的平台）執行它。它回傳 `{ missing }` 列出缺少的內容，指令會把它與其他所有商店缺少的內容一次列出；在終端機上（`api.isGuided`），它會像 `check` 那樣詢問這些內容並完成設定。',
    'What the store has of the app now, as lines `crossbind app store` writes under its guide: it asks for nothing, and tells with the credentials an upload takes where they are at hand, or how to see it where they are not. A failure is written as a line of its own.':
        '商店目前擁有的該應用程式內容，以 `crossbind app store` 寫在其指引下方的幾行給出：它不詢問任何事，在手邊有上傳所需的認證資訊時用它們查詢並告知，沒有時則說明如何查看。失敗會單獨寫成一行。',
    "What `crossbind app store` says of the store, with no build and no credentials: `{ uploads, sends, releases, problems, where, steps }`, the lines of what an upload sends, of what `--send` sends and of what a release puts out, every problem the store would refuse of the project's files, where the steps are done, and the steps only the store's own site takes, once for the app, each `{ text, url, details }`, its details a list of lines. A store whose publisher has none is left out of `crossbind app store`.":
        '`crossbind app store` 在不建置、也不使用認證資訊的情況下對該商店的說明：`{ uploads, sends, releases, problems, where, steps }`，即上傳傳送的內容、`--send` 傳送的內容以及發布推出的內容各自的幾行，商店會因專案檔案而拒絕的每個問題，這些步驟在哪裡完成，以及只能在商店自己的網站上完成、每個應用程式只需做一次的步驟，每一步都是 `{ text, url, details }`，其中 details 是由幾行組成的清單。發布器沒有提供這一項的商店，不會出現在 `crossbind app store` 中。',
    "All but `platform` and `upload` are optional. A step that fails with a message not crossbind's own stops the upload with one that names the publisher and the step, as `demo-store's check failed: …`.":
        "除了 `platform` 和 `upload` 之外都是選用的。某個步驟以非 crossbind 自己的訊息失敗時，上傳會停止，並給出指名該發布器和該步驟的訊息，例如 `demo-store's check failed: …`。",
    'An upload': '一次上傳',
    '`crossbind app upload demo-store --channel stable --mode staging`:':
        '`crossbind app upload demo-store --channel stable --mode staging`：',
    "finds the publisher, after those it comes after, and says so of one an extension lists in the place of crossbind's own;":
        '找到該發布器及排在它之前的發布器，如果某個擴充功能列出了取代 crossbind 自己發布器的發布器，會對此加以說明；',
    "builds for the platform `-p` names, else the publisher's only one, else `CROSSBIND_APP_PLATFORM`'s, else this machine's desktop one for a store of desktop apps alone, else each one it takes, one after the other, as `app-store`'s iOS, then macOS;":
        '為 `-p` 指名的平台建置；否則為發布器唯一的平台；否則為 `CROSSBIND_APP_PLATFORM` 的平台；對於只接收桌面應用程式的商店，否則為這台機器的桌面平台；否則依序為它支援的每個平台建置，例如 `app-store` 先建置 iOS，再建置 macOS；',
    "takes each publisher's options from the command line, after the store's name: one of another store's is refused, naming whose it is, and any other goes on to Vite, as `--mode` does;":
        '從命令列中商店名稱之後的部分取得每個發布器的選項：屬於其他商店的選項會被拒絕，並指出它屬於哪個商店，其他任何選項都會傳給 Vite，例如 `--mode`；',
    "runs the first publisher's `build`, then every `check`, for each platform before the first build: without a terminal, as in CI, every missing piece is named at once;":
        '在第一次建置之前，為每個平台執行第一個發布器的 `build`，接著執行每個 `check`：沒有終端機時（例如在 CI 中），會一次列出缺少的每一項；',
    "builds each platform's app once, with the first publisher's changes, build number and environment;":
        '以第一個發布器的變更、建置編號和環境，為每個平台建置一次應用程式；',
    "hands the build's output to each `upload` in turn. Where a platform fails after another went to the store, the error says which went and the `-p` that publishes the rest.":
        '依序把建置的輸出交給每個 `upload`。如果某個平台在另一個平台已送往商店後才失敗，錯誤會說明哪個平台已經送出，以及上架其餘平台要用的 `-p`。',
    "Without a name, `-p android` publishes to `google-play` and `-p ios` to `app-store`. `crossbind app upload --help` lists the app's stores, crossbind's own and its extensions', with their options. Without a name, an upload goes to each store `app({ stores })` names, as a release does.":
        '不指名時，`-p android` 會上架到 `google-play`，`-p ios` 則上架到 `app-store`。`crossbind app upload --help` 會列出應用程式的商店（crossbind 自己的商店和其擴充功能的商店）及其選項。不指名時，上傳會像發布那樣送往 `app({ stores })` 指名的每個商店。',
    'What the build made': '建置產生的內容',
    '`{ project, apk, bundle, symbols }`: the Gradle project, and beside it the APK, the bundle and the zip of the native debug symbols, each null where the build made none, as the bundle without an upload key.':
        '`{ project, apk, bundle, symbols }`：Gradle 專案，以及它旁邊的 APK、bundle 和原生除錯符號的 zip，建置沒有產生某一項時它為 null，例如沒有上傳金鑰時的 bundle。',
    '`{ project }`: the Xcode project, which a store archives.': '`{ project }`：Xcode 專案，由商店將其封存。',
    "`{ apps }`, one `{ app, arch, installers }` for each arch: the app, and what each installer that made any made, as `[{ name: 'dmg', files: ['…/demo.dmg'] }]`, in the order they ran. Where `updater()` and its key made an update, `updater`'s files are its file and its manifest, the file one that an installer before it made on Linux and Windows.":
        "`{ apps }`，每個架構一個 `{ app, arch, installers }`：應用程式，以及每個有產生內容的安裝程式所產生的內容，例如 `[{ name: 'dmg', files: ['…/demo.dmg'] }]`，依它們執行的順序排列。如果 `updater()` 及其金鑰產生了更新，`updater` 的檔案就是更新檔案及其資訊清單；在 Linux 和 Windows 上，該更新檔案是排在它之前的某個安裝程式所產生的檔案。",
    Installers: '安裝程式',
    "An extension's `installer` makes what installs a desktop app, beside it, in each build of the app. crossbind's own `dmg` on macOS, `deb` and `tar-gz` on Linux, and `nsis`, `zip` and `msix` on Windows are installers of this kind, which use the same [`api`](/reference/extension-api/api/#the-api) alone, and an extension `extensions` lists under one of their names, with an installer, replaces it. So is `updater`, which makes a desktop app's update after them, and whose place an extension takes with `replaces`.":
        '擴充功能的 `installer` 會在應用程式的每次建置中，於桌面應用程式旁邊產生安裝它的檔案。crossbind 自己的 `dmg`（macOS）、`deb` 和 `tar-gz`（Linux），以及 `nsis`、`zip` 和 `msix`（Windows）都是這類安裝程式，它們只使用同一個 [`api`](/reference/extension-api/api/#the-api)；`extensions` 以其中某個名稱列出、且帶有安裝程式的擴充功能會取代它。`updater` 也是如此，它在這些安裝程式之後產生桌面應用程式的更新，擴充功能可以用 `replaces` 取代它。',
    'The platform of the apps it makes what installs: `macos`, `linux`, `windows`, or `desktop` for the three; or a list of them.':
        '它為其產生安裝檔案的應用程式平台：`macos`、`linux`、`windows`，或代表這三者的 `desktop`；也可以是它們的清單。',
    'True for one that runs after every other, whatever `app({ installers })` names, as `updater` does.':
        '為 true 時，無論 `app({ installers })` 指名了什麼，它都在其他所有安裝程式之後執行，`updater` 就是如此。',
    "The code of others what it makes carries, as `app.licenses` lists it, which the app's license report lists where it runs.":
        '它所產生的內容中附帶的他人程式碼，格式與 `app.licenses` 相同，在它執行的地方，應用程式的授權報告會列出這些程式碼。',
    'What it takes, checked before anything compiles: what it throws stops the build. `installers` names those that run.':
        '它接受的內容，會在任何編譯開始之前檢查：它拋出的錯誤會讓建置停止。`installers` 指名要執行的安裝程式。',
    "Makes what installs the app, once every app of the build has its page: `app` is the app's bundle on macOS and its folder on Linux and Windows, beside which it writes, and `arch` is `x64` or `arm64`. A Linux or Windows app's folder holds its executable, named as `general.name`, with `.exe` on Windows, and its resources in `resources/`, a Linux app's icon as `resources/icon.png`. `made` is what those before it made, as `[{ name, files }]`. It returns the paths of the files it made, a relative one beside the app, or none.":
        '在建置的每個應用程式都有了頁面之後，產生安裝該應用程式的檔案：`app` 在 macOS 上是應用程式的 bundle，在 Linux 和 Windows 上是應用程式的資料夾，它會把檔案寫在其旁邊；`arch` 為 `x64` 或 `arm64`。Linux 或 Windows 應用程式的資料夾包含其執行檔（以 `general.name` 命名，在 Windows 上帶有 `.exe`），以及位於 `resources/` 中的資源，Linux 應用程式的圖示為 `resources/icon.png`。`made` 是排在它之前的安裝程式所產生的內容，形式為 `[{ name, files }]`。它回傳所產生檔案的路徑（相對路徑以應用程式旁邊為準），或什麼都不回傳。',
    "`make` alone is required. A step that fails with a message not crossbind's own stops the build with one that names the installer and the step, as a publisher's does.":
        '只有 `make` 是必要的。某個步驟以非 crossbind 自己的訊息失敗時，建置會停止，並像發布器那樣給出指名該安裝程式和該步驟的訊息。',
    "A desktop build runs every installer of its platform: crossbind's, then those of the extensions `extensions` lists, in its order, and says so of one listed in the place of crossbind's own. `app({ installers })` names those alone that run, as `installers: ['deb']` builds a Linux app without its tar.gz, and a publisher's `build` may narrow them for its own build, as `{ app: { installers: ['pkg'] } }` would for a store that takes a package. Those with `isLast` run after the others, whatever it names. A name that is no installer stops the build. The build's output gives each one's files to the publishers, in the order they ran.":
        "桌面建置會執行其平台的每個安裝程式：先是 crossbind 的，然後是 `extensions` 中列出之擴充功能的，依列表的順序；如果某個安裝程式取代了 crossbind 自己的安裝程式，會對此加以說明。`app({ installers })` 只指名要執行的安裝程式，例如 `installers: ['deb']` 建置的 Linux 應用程式不含 tar.gz；發布器的 `build` 可以為它自己的建置進一步縮小範圍，例如對於接收安裝套件的商店，可以使用 `{ app: { installers: ['pkg'] } }`。無論它指名了什麼，帶有 `isLast` 的安裝程式都會在其他安裝程式之後執行。不是安裝程式的名稱會讓建置停止。建置的輸出會依執行順序，把每個安裝程式的檔案交給發布器。",
    "A Linux or Windows app that lists `updater()` updates itself from an installer's first file: a Linux app from `tar-gz`'s, which it unpacks with tar, and a Windows app from `nsis`'s, a setup program it runs with `/S /UPDATE /D=<its folder>`. Its build takes that installer: one where `app({ installers })` leaves it out stops, naming it; an extension's installer in its place makes a file of the same kind. A macOS app's update is a zip of its own. `updater` makes the update last, with the key `CROSSBIND_UPDATER_PRIVATE_KEY` gives, beside the app: its file, and `<name>-<platform>-<arch>.update.json`, the manifest that signs it. Without the key it makes none.":
        '列出 `updater()` 的 Linux 或 Windows 應用程式，會以某個安裝程式的第一個檔案更新自己：Linux 應用程式使用 `tar-gz` 的檔案，以 tar 解壓縮；Windows 應用程式使用 `nsis` 的檔案，這是一個以 `/S /UPDATE /D=<its folder>` 執行的安裝程式。它的建置需要該安裝程式：`app({ installers })` 省略它的建置會停止，並指出它；取代它的擴充功能安裝程式會產生同類的檔案。macOS 應用程式的更新是它自己的 zip。`updater` 最後產生更新，使用 `CROSSBIND_UPDATER_PRIVATE_KEY` 給出的金鑰，放在應用程式旁邊：更新檔案，以及簽署它的資訊清單 `<name>-<platform>-<arch>.update.json`。沒有金鑰時，它不會產生任何更新。',
    Commands: '指令',
    "An extension's `commands` add commands under `crossbind app`, which run in crossbind's process with the [`api`](/reference/extension-api/api/#the-api).":
        '擴充功能的 `commands` 會在 `crossbind app` 下加入指令，這些指令在 crossbind 的行程中執行，並使用 [`api`](/reference/extension-api/api/#the-api)。',
    'Its line in `crossbind app --help`.': '它在 `crossbind app --help` 中的那一行說明。',
    "The options it takes, as a publisher's are: by camelCase names the command line writes in `--kebab-case`, `{ help }` for a flag and `{ help, value, default }` for one that takes a value.":
        '它接受的選項，與發布器的選項相同：以 camelCase 名稱給出，命令列中寫成 `--kebab-case`，旗標用 `{ help }`，接受值的選項用 `{ help, value, default }`。',
    "Does its work, with the options in `api.options`. A failure with a message not crossbind's own stops the command with one that names the extension and the command.":
        '執行它的工作，選項位於 `api.options` 中。以非 crossbind 自己的訊息失敗時，指令會停止，並給出指名該擴充功能和該指令的訊息。',
    "A command has no platform, so its `api.platform` is null and `api.run`, an installer's, refuses it. It is there only in a project whose `target.runtimeEnv` names no environment but `app`. A name that `crossbind app` has already, of crossbind's or of another extension's, stops `crossbind app` in the project, naming both; an extension that takes the place of one of crossbind's own, by its name or with `replaces`, takes the place of that one's commands too.":
        '指令沒有平台，因此它的 `api.platform` 為 null，安裝程式的 `api.run` 也會拒絕它。只有在 `target.runtimeEnv` 除了 `app` 之外不指名任何環境的專案中，才會有這些指令。如果名稱與 `crossbind app` 已有的指令（crossbind 的或其他擴充功能的）相同，`crossbind app` 在該專案中會停止，並指出兩者；以名稱或 `replaces` 取代 crossbind 自己某個擴充功能的擴充功能，也會取代那個擴充功能的指令。',
    Keys: '金鑰',
    "An extension's `keys` add the keys it signs with under `crossbind app key`, which makes one by its name and, with no name, says where each is kept, beside this machine's upload key. crossbind's own `updater` gives `crossbind app key updater` this way.":
        '擴充功能的 `keys` 會在 `crossbind app key` 下加入它簽署所用的金鑰，該指令會依名稱產生一個金鑰，不帶名稱時則說明每個金鑰（以及這台機器的上傳金鑰）存放在哪裡。crossbind 自己的 `updater` 就是這樣提供 `crossbind app key updater` 的。',
    "`help`, `options` and `run(api)`: As a command's, its line in `crossbind app key --help` and the step that makes the key.":
        '`help`、`options` 和 `run(api)`：與指令的相同，即它在 `crossbind app key --help` 中的那一行說明，以及產生金鑰的步驟。',
    '`state(api)`: Optional: lines of where the key is kept, which `crossbind app key` writes after its name, with no question; without it, the line says that `crossbind app key <name>` makes it.':
        '`state(api)`：選用：說明金鑰存放在哪裡的幾行，`crossbind app key` 會把它們寫在金鑰名稱之後，不詢問任何事；沒有它時，那一行會說明 `crossbind app key <name>` 可以產生該金鑰。',
    "A name `crossbind app key` has already, `upload` or another extension's, stops `crossbind app` in the project, naming both, and an extension that takes the place of one of crossbind's own takes the place of its keys too.":
        '如果名稱與 `crossbind app key` 已有的金鑰（`upload` 或其他擴充功能的金鑰）相同，`crossbind app` 在該專案中會停止，並指出兩者；取代 crossbind 自己某個擴充功能的擴充功能，也會取代它的金鑰。',
};
