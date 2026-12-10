// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Remote builds': '遠端建置',
    'Run the toolchain steps on crossbind cloud or on a runner of your own instead of the local Docker.':
        '在 crossbind cloud 或你自己的執行器上執行工具鏈步驟，而不是在本機的 Docker 中執行。',
    'Each toolchain step of a build (compile, link, bindings, cargo, Conan) normally runs in a pinned Docker image on your machine. With `RUNNER=REMOTE` those steps run on a runner instead, crossbind cloud or one of your own, and your machine needs no Docker.':
        '建置的每個工具鏈步驟（編譯、連結、綁定、cargo、Conan）通常會在你電腦上一個固定版本的 Docker 映像檔中執行。使用 `RUNNER=REMOTE` 時，這些步驟會改在執行器上執行（crossbind cloud 或你自己的執行器），你的電腦就不需要 Docker。',
    'When it helps': '適用的情況',
    '**A machine without Docker.** The build runs as usual; only its toolchain steps run elsewhere.':
        '**沒有 Docker 的機器。**建置照常執行；只有工具鏈步驟在別處執行。',
    '**One build machine for several people.** `crossbind runner start --host 0.0.0.0` serves the other machines on a network you trust.':
        '**多人共用一台建置機器。**`crossbind runner start --host 0.0.0.0` 可以為你信任的網路上的其他機器提供服務。',
    '**CI.** Environment variables choose the runner per job, with nothing written to `~/.crossbind/config.json`.':
        '**CI。**由環境變數為每個作業選擇執行器，不會在 `~/.crossbind/config.json` 中寫入任何內容。',
    'iOS and macOS builds still compile with Xcode on the Mac under every runner; only their bridge steps go to the web runner. Your JavaScript never leaves the machine.':
        '不論使用哪種執行器，iOS 和 macOS 建置仍然會在 Mac 上用 Xcode 編譯；只有它們的橋接步驟會交給 web 執行器。你的 JavaScript 永遠不會離開這台機器。',
    'Apps for Android, Linux and Windows are the exception: `crossbind app` builds them only in the local Docker, under `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`.':
        'Android、Linux 和 Windows 應用程式是例外：`crossbind app` 只會在本機的 Docker 中建置它們，使用 `RUNNER=DOCKER_RUN` 或 `DOCKER_EXEC`。',
    'crossbind cloud': 'crossbind cloud',
    'Sign in with Apple, Google or GitHub, and every toolchain image (web, android, linux and windows) builds on crossbind cloud:':
        '用 Apple、Google 或 GitHub 登入後，每個工具鏈映像檔（web、android、linux 和 windows）都會在 crossbind cloud 上建置：',
    "`crossbind login` shows a code to enter on crossbind cloud's device page, [crossbind.dev/device](https://crossbind.dev/device/), where you sign in with Apple, Google or GitHub. Once you approve the code, the page shows a number to type at the terminal, which gets one try, so `crossbind login` needs a terminal. None of them is asked for a permission, and a GitHub account younger than 30 days signs in as a new account, with no build minutes until it is 30 days old. The token is kept in `~/.crossbind/credentials.json`, readable only by you, and stops working after 90 days unused. The cloud is used only while no runner address is set: setting one, for any image, keeps every image off the cloud.":
        '`crossbind login` 會顯示一組代碼，讓你在 crossbind cloud 的裝置頁面 [crossbind.dev/device](https://crossbind.dev/device/) 輸入，你要在那裡用 Apple、Google 或 GitHub 登入。核准代碼後，頁面會顯示一個要在終端機中輸入的數字，而且只有一次機會，所以 `crossbind login` 需要在終端機中執行。crossbind 不會向其中任何一方要求任何權限；註冊未滿 30 天的 GitHub 帳號會以新帳號的身分登入，在滿 30 天之前沒有建置時間。權杖保存在只有你能讀取的 `~/.crossbind/credentials.json` 中，連續 90 天未使用就會失效。只有在沒有設定任何執行器位址時才會使用雲端：只要為任何一個映像檔設定了位址，所有映像檔就都不會使用雲端。',
    "**Time.** 60 build minutes a month per account, counted from a build's first step until a minute after its last. They reset on the 1st (UTC); `crossbind usage` shows them by image. An account made by signing in with Apple or Google gets them 30 days after it was made, or as soon as it links a GitHub account on its page.":
        '**時間。**每個帳號每月有 60 分鐘的建置時間，從建置的第一個步驟開始計算，直到最後一個步驟結束一分鐘後為止。時間會在每月 1 日（UTC）重設；`crossbind usage` 會依映像檔顯示用量。以 Apple 或 Google 登入建立的帳號，會在建立 30 天後，或在它的帳號頁面上連結 GitHub 帳號後，立即取得這些時間。',
    "**Shared caps.** Everyone's build time together is capped per day and per month. When your minutes or a cap run out, steps stop with a message; `CROSSBIND_RUNNER=DOCKER_RUN` builds in the local Docker instead.":
        '**共用上限。**所有人的建置時間合計有每日和每月的上限。當你的時間或上限用完時，步驟會停止並顯示訊息；這時可以用 `CROSSBIND_RUNNER=DOCKER_RUN` 改在本機的 Docker 中建置。',
    '**Isolation.** Each account gets a microVM of its own per image, stopped and wiped a minute after its last step.':
        '**隔離。**每個帳號在每個映像檔上都有自己的微型虛擬機器，會在最後一個步驟結束一分鐘後停止並清除。',
    '**Network.** A cloud runner downloads from crates.io, ConanCenter and GitHub and reaches nothing else, so a Conan recipe whose sources live on another host, or a step that uploads, fails there.':
        '**網路。**雲端執行器只能從 crates.io、ConanCenter 和 GitHub 下載，無法連到其他任何地方，所以原始碼放在其他主機上的 Conan 配方，或需要上傳的步驟，在那裡都會失敗。',
    '**Versions.** The cloud runs the toolchain images of the current crossbind release; a crossbind that pins other images stops with `toolchain mismatch` until you upgrade.':
        '**版本。**雲端執行的是目前 crossbind 版本的工具鏈映像檔；固定了其他映像檔的 crossbind 會以 `toolchain mismatch` 停止，直到你升級為止。',
    "The cloud keeps your GitHub id and name, or Apple's or Google's id for you, when you signed in, your tokens' hashes and how long your runners were up: no email, and none of your sources once a runner stops. `crossbind logout` revokes this machine's token (`--all` every machine's), and `crossbind account delete --yes` deletes the account; see [Privacy](/privacy/). The account's page, [crossbind.dev/login](https://crossbind.dev/login/), signs in with Apple, Google or GitHub, links the others and unlinks any but the last, lists the machines signed in and signs one or all of them out. `CLOUD_URL` in `~/.crossbind/config.json`, or `CROSSBIND_CLOUD_URL`, names another cloud.":
        '雲端會保存你的 GitHub id 和名稱，或 Apple 或 Google 為你提供的 id、你的登入時間、你的權杖的雜湊值，以及你的執行器運作了多久：不保存電子郵件；執行器停止後，也不會保留你的任何原始碼。`crossbind logout` 會撤銷這台機器的權杖（`--all` 會撤銷所有機器的權杖），`crossbind account delete --yes` 會刪除帳號；請參閱[隱私權](/privacy/)。帳號頁面 [crossbind.dev/login](https://crossbind.dev/login/) 可以用 Apple、Google 或 GitHub 登入，連結其他登入方式，並取消連結除最後一個以外的任何一個，還會列出已登入的機器，讓其中一台或全部登出。`~/.crossbind/config.json` 中的 `CLOUD_URL` 或 `CROSSBIND_CLOUD_URL` 可以指定另一個雲端。',
    'A runner of your own': '你自己的執行器',
    'A runner is the toolchain image your crossbind pins, plus a small server that ships inside the CLI. Start one in the local Docker to try it, or to build for other machines:':
        '執行器就是你的 crossbind 所固定的工具鏈映像檔，再加上一個隨 CLI 一起發布的小型伺服器。可以在本機的 Docker 中啟動一個來試用，或為其他機器建置：',
    "`runner start` prints the next three commands, with its token. It listens on `127.0.0.1`; `--host 0.0.0.0` opens it to other machines over plain HTTP, so keep it on a network you trust or put TLS in front of it. `--role android`, `linux` or `windows` starts the other images, on ports 8788 to 8790; `runner delete` removes a runner. A runner holds every tool image its builds pin, such as Rust's, unless `--without <tool>` leaves one out (`runner start --without rust`); `/v1/health` lists them as `tools`. A step whose tool the runner lacks stops with `this runner has no rust tool`.":
        '`runner start` 會印出接下來的三個指令及其權杖。它會監聽 `127.0.0.1`；`--host 0.0.0.0` 會透過未加密的 HTTP 向其他機器開放它，所以請只在你信任的網路上使用，或在它前面加上 TLS。`--role android`、`linux` 或 `windows` 會在 8788 到 8790 連接埠上啟動其他映像檔；`runner delete` 會移除執行器。執行器包含其建置所固定的每個工具映像檔（例如 Rust 的），除非用 `--without <tool>` 略去其中一個（`runner start --without rust`）；`/v1/health` 會在 `tools` 中列出它們。所需工具不在執行器上的步驟會以 `this runner has no rust tool` 停止。',
    'To run one elsewhere, `crossbind runner init <platform>` writes a deploy folder and prints its steps with a new token:':
        '要在其他地方執行，`crossbind runner init <platform>` 會寫出一個部署資料夾，並印出部署步驟和一個新的權杖：',
    'Writes `Dockerfile` and `fly.toml`. One `performance-4x` machine with 16 GB, stopped when idle.':
        '寫出 `Dockerfile` 和 `fly.toml`。一台 16 GB 的 `performance-4x` 機器，閒置時停止。',
    'Writes `Dockerfile`, `wrangler.jsonc` and `src/worker.js`. A `standard-4` container, or 1 to 4 vCPUs with `--vcpu`; it sleeps a minute after the last step.':
        '寫出 `Dockerfile`、`wrangler.jsonc` 和 `src/worker.js`。一個 `standard-4` 容器，或用 `--vcpu` 指定 1 到 4 個 vCPU；在最後一個步驟結束一分鐘後休眠。',
    'Writes `env.yaml`. 4 vCPU and 8 GiB, one instance, scaled to zero when idle.':
        '寫出 `env.yaml`。4 個 vCPU 和 8 GiB 記憶體，一個執行個體，閒置時縮減到零。',
    'Writes `containerapp.yaml`. 4 vCPU and 8 GiB, one replica, scaled to zero about five minutes after the last request; it wakes slower than the others.':
        '寫出 `containerapp.yaml`。4 個 vCPU 和 8 GiB 記憶體，一個複本，在最後一個請求約五分鐘後縮減到零；它的喚醒速度比其他幾種慢。',
    'Only the Cloudflare deploy needs the local Docker: `wrangler deploy` builds the image there. Fly, Cloud Run and Azure start a machine for any request, even one without the token, so keep the address private; the Cloudflare Worker refuses such a request before the container wakes.':
        '只有 Cloudflare 部署需要本機的 Docker：`wrangler deploy` 會在那裡建置映像檔。Fly、Cloud Run 和 Azure 會為任何請求啟動機器，即使請求沒有帶權杖也一樣，所以請不要公開位址；Cloudflare Worker 則會在容器喚醒之前就拒絕這種請求。',
    "**Fly.io.** App names are global, so the generated one carries a random part, which also keeps the address hard to guess. The first `fly deploy` takes minutes while Fly's builder pulls the toolchain image.":
        '**Fly.io。**應用程式名稱是全域唯一的，因此產生的名稱帶有隨機部分，這也讓位址難以被猜到。第一次 `fly deploy` 需要幾分鐘，因為 Fly 的建置器要拉取工具鏈映像檔。',
    '**Cloudflare.** Some networks refuse `workers.dev` names. A custom domain on a zone of the same account reaches the runner: add `"routes": [{ "pattern": "runner.example.com", "custom_domain": true }]` to `wrangler.jsonc`, and `"workers_dev": true` to keep the `workers.dev` address. `--vcpu` gives each vCPU the least memory Cloudflare allows, 3 GiB, and the most disk.':
        '**Cloudflare。**有些網路會拒絕 `workers.dev` 網域名稱。同一帳號下某個區域（zone）上的自訂網域可以連到執行器：在 `wrangler.jsonc` 中加入 `"routes": [{ "pattern": "runner.example.com", "custom_domain": true }]`，並加入 `"workers_dev": true` 以保留 `workers.dev` 位址。`--vcpu` 會為每個 vCPU 配置 Cloudflare 允許的最少記憶體（3 GiB）和最多磁碟空間。',
    "**Google Cloud Run.** The runner gets a service account of its own that may read only its token secret, since a build step can ask the metadata server for the instance account's token, and the default compute account often holds broad roles. `--max 1` is the instance limit the regional CPU quota is checked against: a new project's 20 vCPU refuse an 8-vCPU service, which builds no faster than 4 anyway.":
        '**Google Cloud Run。**執行器會取得自己的服務帳戶，該帳戶只能讀取它的權杖 secret，因為建置步驟可以向中繼資料伺服器索取執行個體帳戶的權杖，而預設的運算帳戶通常擁有廣泛的角色。`--max 1` 是用來對照區域 CPU 配額檢查的執行個體上限：新專案的 20 個 vCPU 配額會拒絕 8 vCPU 的服務，而它的建置速度反正也不會比 4 vCPU 快。',
    '**Azure Container Apps.** Creating the first environment can take a quarter of an hour, and a region may take no new customers. The consumption plan caps an app at 4 vCPU and 8 GiB. Long steps finish despite its 240-second request timeout: the runner answers at once and heartbeats every 15 seconds.':
        '**Azure Container Apps。**建立第一個環境可能需要 15 分鐘，而且某些區域可能不接受新客戶。取用方案（consumption plan）把每個應用程式限制在 4 vCPU 和 8 GiB。儘管請求逾時為 240 秒，長時間的步驟仍能完成：執行器會立即回應，並每 15 秒傳送一次心跳訊號。',
    'How a build picks its runner': '建置如何選擇執行器',
    '`RUNNER` in `~/.crossbind/config.json` decides where every toolchain step runs, and the `CROSSBIND_RUNNER` environment variable overrides it for one shell or CI job. `crossbind.config.js` has no runner setting; a project that should always build remotely sets the variables in the script that runs the build.':
        '`~/.crossbind/config.json` 中的 `RUNNER` 決定每個工具鏈步驟在哪裡執行，`CROSSBIND_RUNNER` 環境變數則可以在某個 shell 或 CI 作業中覆寫它。`crossbind.config.js` 中沒有執行器設定；應該一律在遠端建置的專案，請在執行建置的腳本中設定這些變數。',
    'The default: a fresh container of the pinned image for each step.': '預設方式：每個步驟都使用固定版本映像檔的一個新容器。',
    'In the long-lived container `crossbind docker create` made.': '在 `crossbind docker create` 建立的長期執行容器中。',
    'With the toolchain installed on the machine.': '使用這台機器上安裝的工具鏈。',
    "On a runner: the image's own address, else the shared one; with no address set at all, crossbind cloud.":
        '在執行器上：使用該映像檔自己的位址，否則使用共用位址；完全沒有設定位址時，使用 crossbind cloud。',
    "Under `REMOTE` each toolchain image has its own address: a key of `~/.crossbind/config.json`, overridden by the environment variable of the same name with a `CROSSBIND_` prefix (`CROSSBIND_REMOTE_URL_WEB`). Tokens are secrets and never live in the file: each comes only from the variable paired with its address, so one image's token never reaches another image's runner.":
        '在 `REMOTE` 下，每個工具鏈映像檔都有自己的位址：它是 `~/.crossbind/config.json` 中的一個鍵，可以被加上 `CROSSBIND_` 前綴的同名環境變數覆寫（`CROSSBIND_REMOTE_URL_WEB`）。權杖是機密資訊，從不保存在這個檔案中：每個權杖只來自與其位址配對的變數，所以一個映像檔的權杖永遠不會送到另一個映像檔的執行器。',
    Address: '位址',
    Token: '權杖',
    'Steps it takes': '負責的步驟',
    'wasm and wasi builds, and the bridge steps of every platform but android': 'wasm 和 wasi 建置，以及 android 以外所有平台的橋接步驟',
    'android builds and their bridge steps': 'android 建置及其橋接步驟',
    'linux and linuxmusl builds': 'linux 和 linuxmusl 建置',
    'win32 builds': 'win32 建置',
    'every image without an address of its own': '所有沒有自己位址的映像檔',
    'A step whose image has no address stops before anything is sent; it never falls back to the local Docker or to the cloud.':
        '如果某個步驟的映像檔沒有位址，該步驟會在傳送任何內容之前停止；它永遠不會改用本機的 Docker 或雲端。',
    'A desktop build takes its bridges from the web image, so `-p linux` needs a web runner and a linux runner.':
        '桌面建置的橋接層來自 web 映像檔，所以 `-p linux` 需要一個 web 執行器和一個 linux 執行器。',
    'Once per image, the build prints which runner its steps go to and which settings chose it.':
        '對每個映像檔，建置都會印出一次它的步驟交給哪個執行器，以及是哪些設定選擇了它。',
    'For a single build, the environment does the same without touching `~/.crossbind/config.json`:':
        '對單次建置，環境變數也能達到同樣的效果，而不必更動 `~/.crossbind/config.json`：',
    'What travels': '傳輸的內容',
    'Each step is its own request, made only when the build runs that step; a step skipped because nothing changed sends nothing.':
        '每個步驟都是一個獨立的請求，只有在建置執行該步驟時才會發出；因為沒有變更而略過的步驟不會傳送任何內容。',
    "**Up:** the folders the step reads under `paths.base`: native sources and headers, the `.crossbind` cache, the output folder, the dependencies' prebuilt and header folders, crossbind's assets, and any file the command line names. JavaScript and TypeScript files, `.env` and `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` and `.git` never leave.":
        '**上傳：**該步驟在 `paths.base` 下讀取的資料夾：原生原始碼和標頭檔、`.crossbind` 快取、輸出資料夾、依賴套件的預編譯資料夾和標頭檔資料夾、crossbind 的資源，以及命令列指定的任何檔案。JavaScript 和 TypeScript 檔案、`.env` 和 `.env.*`、`.npmrc`、`.yarnrc`、`.yarnrc.yml`、`.netrc`、`node_modules` 和 `.git` 永遠不會離開這台機器。',
    '**Once:** the runner keeps files by their hash and asks only for what it lacks, so an unchanged file never travels twice, and a cut-off upload resumes.':
        '**只傳一次：**執行器會依雜湊值保存檔案，只要求它缺少的內容，所以沒有變更的檔案永遠不會傳輸兩次，中斷的上傳也能接續進行。',
    '**Down:** what the step created or changed in the cache and output folders, checked by hash; files it deleted are deleted locally too. Nothing else is written: not outside the output folders the step declared, not into a cargo or Conan store the machine already holds, and not through a link that leads out of the project. Cargo `target` folders stay on the runner; only the release static libraries come back.':
        '**下載：**該步驟在快取和輸出資料夾中建立或變更的內容，並以雜湊值檢查；它刪除的檔案在本機也會被刪除。除此之外不會寫入任何內容：不會寫到該步驟宣告的輸出資料夾之外，不會寫入機器上已有的 cargo 或 Conan 存放區，也不會透過指向專案外部的連結寫入。Cargo 的 `target` 資料夾會留在執行器上；只有發行版本的靜態函式庫會傳回來。',
    'Versions, security and limits': '版本、安全性與限制',
    'A runner serves the toolchain of the crossbind that started or generated it. After upgrading crossbind, run `runner delete` and `runner start` again, or rerun `runner init` and redeploy; until then builds stop with `toolchain mismatch`.':
        '執行器提供的是啟動或產生它的那個 crossbind 的工具鏈。升級 crossbind 後，請再次執行 `runner delete` 和 `runner start`，或重新執行 `runner init` 並重新部署；在那之前，建置會以 `toolchain mismatch` 停止。',
    "A runner runs any command a token holder sends, with internet access, and keeps what earlier builds left: treat the token like a deploy key. Build steps run as the runner's own unprivileged user: they cannot change the toolchain, but a malicious build script can change the caches the runner keeps for later builds and read its token. Restart the runner after building something you do not trust; `RUNNER=DOCKER_RUN` starts every local step in a fresh container.":
        '執行器會執行權杖持有者傳送的任何指令，可以存取網際網路，並保留先前建置留下的內容：請像對待部署金鑰一樣對待權杖。建置步驟以執行器自己的非特權使用者身分執行：它們無法變更工具鏈，但惡意的建置腳本可以變更執行器為後續建置保留的快取，並讀取它的權杖。建置了你不信任的內容之後，請重新啟動執行器；`RUNNER=DOCKER_RUN` 會在全新的容器中啟動每個本機步驟。',
    'A runner refuses to start without a token of at least 16 characters, checks it in constant time on every request but `GET /v1/health`, and syncs files only inside its mount folders. The client follows no redirect and warns when an address is plain http to another machine.':
        '沒有至少 16 個字元的權杖時，執行器會拒絕啟動；除了 `GET /v1/health` 之外，它會在每個請求上以固定時間比對權杖，並且只在其掛載資料夾內同步檔案。用戶端不會跟隨任何重新導向，並會在位址是連到另一台機器的未加密 http 時發出警告。',
    'A runner runs one step at a time, so concurrent builds queue. Its disk is a cache: a container started fresh takes its inputs again.':
        '執行器一次只執行一個步驟，所以同時進行的建置會排隊。它的磁碟是一個快取：全新啟動的容器會再次接收輸入。',
    "C and C++ outputs match a local build byte for byte. Rust archives built on an amd64 runner differ from ones built on arm64: a crate's metadata hash includes the machine that compiled it.":
        'C 和 C++ 的產物與本機建置逐位元組相同。在 amd64 執行器上建置的 Rust 封存檔，和在 arm64 上建置的不同：crate 的中繼資料雜湊值包含了編譯它的機器。',
    'Full reference, with the protocol: [crossbind runner](/reference/cli/runner/).':
        '完整參考（包括通訊協定）：[crossbind runner](/reference/cli/runner/)。',
};
