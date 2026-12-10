// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Chinese (China), keyed by its English.
export default {
    'Remote builds': '远程构建',
    'Run the toolchain steps on crossbind cloud or on a runner of your own instead of the local Docker.':
        '在 crossbind cloud 或你自己的运行器上运行工具链步骤，而不是在本地 Docker 中运行。',
    'Each toolchain step of a build (compile, link, bindings, cargo, Conan) normally runs in a pinned Docker image on your machine. With `RUNNER=REMOTE` those steps run on a runner instead, crossbind cloud or one of your own, and your machine needs no Docker.':
        '构建的每个工具链步骤（编译、链接、绑定、cargo、Conan）通常在你机器上的固定版本 Docker 镜像中运行。使用 `RUNNER=REMOTE` 时，这些步骤改为在运行器上运行（crossbind cloud 或你自己的运行器），你的机器无需 Docker。',
    'When it helps': '适用场景',
    '**A machine without Docker.** The build runs as usual; only its toolchain steps run elsewhere.':
        '**没有 Docker 的机器。**构建照常运行；只有工具链步骤在别处运行。',
    '**One build machine for several people.** `crossbind runner start --host 0.0.0.0` serves the other machines on a network you trust.':
        '**多人共用一台构建机器。**`crossbind runner start --host 0.0.0.0` 可以为你信任的网络中的其他机器提供服务。',
    '**CI.** Environment variables choose the runner per job, with nothing written to `~/.crossbind/config.json`.':
        '**CI。**由环境变量为每个作业选择运行器，不会向 `~/.crossbind/config.json` 写入任何内容。',
    'iOS and macOS builds still compile with Xcode on the Mac under every runner; only their bridge steps go to the web runner. Your JavaScript never leaves the machine.':
        '无论使用哪种运行器，iOS 和 macOS 构建仍然在 Mac 上用 Xcode 编译；只有它们的桥接步骤会交给 web 运行器。你的 JavaScript 永远不会离开本机。',
    'Apps for Android, Linux and Windows are the exception: `crossbind app` builds them only in the local Docker, under `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`.':
        'Android、Linux 和 Windows 应用是例外：`crossbind app` 只会在本地 Docker 中构建它们，使用 `RUNNER=DOCKER_RUN` 或 `DOCKER_EXEC`。',
    'crossbind cloud': 'crossbind cloud',
    'Sign in with Apple, Google or GitHub, and every toolchain image (web, android, linux and windows) builds on crossbind cloud:':
        '用 Apple、Google 或 GitHub 登录后，每个工具链镜像（web、android、linux 和 windows）都会在 crossbind cloud 上构建：',
    "`crossbind login` shows a code to enter on crossbind cloud's device page, [crossbind.dev/device](https://crossbind.dev/device/), where you sign in with Apple, Google or GitHub. Once you approve the code, the page shows a number to type at the terminal, which gets one try, so `crossbind login` needs a terminal. None of them is asked for a permission, and a GitHub account younger than 30 days signs in as a new account, with no build minutes until it is 30 days old. The token is kept in `~/.crossbind/credentials.json`, readable only by you, and stops working after 90 days unused. The cloud is used only while no runner address is set: setting one, for any image, keeps every image off the cloud.":
        '`crossbind login` 会显示一个验证码，供你在 crossbind cloud 的设备页面 [crossbind.dev/device](https://crossbind.dev/device/) 上输入，你需要在那里用 Apple、Google 或 GitHub 登录。批准验证码后，页面会显示一个需要在终端中输入的数字，只有一次输入机会，因此 `crossbind login` 需要在终端中运行。不会向其中任何一方请求任何权限；注册不满 30 天的 GitHub 账号会以新账号的身份登录，在满 30 天之前没有构建时长。令牌保存在只有你能读取的 `~/.crossbind/credentials.json` 中，90 天未使用即会失效。只有在没有设置任何运行器地址时才会使用云端：只要为任何一个镜像设置了地址，所有镜像都不会再使用云端。',
    "**Time.** 60 build minutes a month per account, counted from a build's first step until a minute after its last. They reset on the 1st (UTC); `crossbind usage` shows them by image. An account made by signing in with Apple or Google gets them 30 days after it was made, or as soon as it links a GitHub account on its page.":
        '**时长。**每个账号每月有 60 分钟构建时长，从构建的第一个步骤开始计算，直到最后一个步骤结束一分钟后为止。时长在每月 1 日（UTC）重置；`crossbind usage` 会按镜像显示用量。通过 Apple 或 Google 登录创建的账号，在创建 30 天后，或在其账号页面上关联 GitHub 账号后，即可获得这些时长。',
    "**Shared caps.** Everyone's build time together is capped per day and per month. When your minutes or a cap run out, steps stop with a message; `CROSSBIND_RUNNER=DOCKER_RUN` builds in the local Docker instead.":
        '**共享上限。**所有人的构建时长合计有每日和每月的上限。当你的时长或上限用完时，步骤会停止并给出提示；这时可以用 `CROSSBIND_RUNNER=DOCKER_RUN` 改在本地 Docker 中构建。',
    '**Isolation.** Each account gets a microVM of its own per image, stopped and wiped a minute after its last step.':
        '**隔离。**每个账号在每个镜像上都有自己的微型虚拟机，在最后一个步骤结束一分钟后停止并清空。',
    '**Network.** A cloud runner downloads from crates.io, ConanCenter and GitHub and reaches nothing else, so a Conan recipe whose sources live on another host, or a step that uploads, fails there.':
        '**网络。**云端运行器只能从 crates.io、ConanCenter 和 GitHub 下载，无法访问其他任何地方，因此源码托管在其他主机上的 Conan 配方，或需要上传的步骤，在那里都会失败。',
    '**Versions.** The cloud runs the toolchain images of the current crossbind release; a crossbind that pins other images stops with `toolchain mismatch` until you upgrade.':
        '**版本。**云端运行的是当前 crossbind 版本的工具链镜像；固定了其他镜像的 crossbind 会以 `toolchain mismatch` 停止，直到你升级为止。',
    "The cloud keeps your GitHub id and name, or Apple's or Google's id for you, when you signed in, your tokens' hashes and how long your runners were up: no email, and none of your sources once a runner stops. `crossbind logout` revokes this machine's token (`--all` every machine's), and `crossbind account delete --yes` deletes the account; see [Privacy](/privacy/). The account's page, [crossbind.dev/login](https://crossbind.dev/login/), signs in with Apple, Google or GitHub, links the others and unlinks any but the last, lists the machines signed in and signs one or all of them out. `CLOUD_URL` in `~/.crossbind/config.json`, or `CROSSBIND_CLOUD_URL`, names another cloud.":
        '云端会保存你的 GitHub id 和用户名，或 Apple 或 Google 为你提供的 id、你的登录时间、你的令牌的哈希，以及你的运行器运行了多长时间：不保存电子邮件；运行器停止后，也不保留你的任何源码。`crossbind logout` 会吊销本机的令牌（`--all` 吊销所有机器的令牌），`crossbind account delete --yes` 会删除账号；参见[隐私](/privacy/)。账号页面 [crossbind.dev/login](https://crossbind.dev/login/) 可以用 Apple、Google 或 GitHub 登录，关联其他登录方式，并解除除最后一个以外的任意关联，还会列出已登录的机器，让其中一台或全部退出登录。`~/.crossbind/config.json` 中的 `CLOUD_URL` 或 `CROSSBIND_CLOUD_URL` 可以指定另一个云端。',
    'A runner of your own': '你自己的运行器',
    'A runner is the toolchain image your crossbind pins, plus a small server that ships inside the CLI. Start one in the local Docker to try it, or to build for other machines:':
        '运行器就是你的 crossbind 所固定的工具链镜像，再加上一个随 CLI 一起发布的小型服务器。可以在本地 Docker 中启动一个来试用，或为其他机器提供构建：',
    "`runner start` prints the next three commands, with its token. It listens on `127.0.0.1`; `--host 0.0.0.0` opens it to other machines over plain HTTP, so keep it on a network you trust or put TLS in front of it. `--role android`, `linux` or `windows` starts the other images, on ports 8788 to 8790; `runner delete` removes a runner. A runner holds every tool image its builds pin, such as Rust's, unless `--without <tool>` leaves one out (`runner start --without rust`); `/v1/health` lists them as `tools`. A step whose tool the runner lacks stops with `this runner has no rust tool`.":
        '`runner start` 会输出接下来的三条命令及其令牌。它监听 `127.0.0.1`；`--host 0.0.0.0` 会通过明文 HTTP 向其他机器开放它，因此请只在你信任的网络中使用，或在它前面加上 TLS。`--role android`、`linux` 或 `windows` 会在 8788 到 8790 端口上启动其他镜像；`runner delete` 会删除运行器。运行器包含其构建所固定的每个工具镜像（例如 Rust 的），除非用 `--without <tool>` 略去某一个（`runner start --without rust`）；`/v1/health` 会在 `tools` 中列出它们。所需工具不在运行器上的步骤会以 `this runner has no rust tool` 停止。',
    'To run one elsewhere, `crossbind runner init <platform>` writes a deploy folder and prints its steps with a new token:':
        '要在别处运行，`crossbind runner init <platform>` 会生成一个部署文件夹，并输出部署步骤和一个新令牌：',
    'Writes `Dockerfile` and `fly.toml`. One `performance-4x` machine with 16 GB, stopped when idle.':
        '生成 `Dockerfile` 和 `fly.toml`。一台 16 GB 的 `performance-4x` 机器，空闲时停止。',
    'Writes `Dockerfile`, `wrangler.jsonc` and `src/worker.js`. A `standard-4` container, or 1 to 4 vCPUs with `--vcpu`; it sleeps a minute after the last step.':
        '生成 `Dockerfile`、`wrangler.jsonc` 和 `src/worker.js`。一个 `standard-4` 容器，或用 `--vcpu` 指定 1 到 4 个 vCPU；在最后一个步骤结束一分钟后休眠。',
    'Writes `env.yaml`. 4 vCPU and 8 GiB, one instance, scaled to zero when idle.':
        '生成 `env.yaml`。4 个 vCPU 和 8 GiB 内存，一个实例，空闲时缩减到零。',
    'Writes `containerapp.yaml`. 4 vCPU and 8 GiB, one replica, scaled to zero about five minutes after the last request; it wakes slower than the others.':
        '生成 `containerapp.yaml`。4 个 vCPU 和 8 GiB 内存，一个副本，在最后一个请求约五分钟后缩减到零；它的唤醒速度比其他几种慢。',
    'Only the Cloudflare deploy needs the local Docker: `wrangler deploy` builds the image there. Fly, Cloud Run and Azure start a machine for any request, even one without the token, so keep the address private; the Cloudflare Worker refuses such a request before the container wakes.':
        '只有 Cloudflare 部署需要本地 Docker：`wrangler deploy` 会在那里构建镜像。Fly、Cloud Run 和 Azure 会为任何请求启动机器，即使请求不带令牌，因此请对地址保密；Cloudflare Worker 则会在容器唤醒之前拒绝这样的请求。',
    "**Fly.io.** App names are global, so the generated one carries a random part, which also keeps the address hard to guess. The first `fly deploy` takes minutes while Fly's builder pulls the toolchain image.":
        '**Fly.io。**应用名称是全局唯一的，因此生成的名称带有随机部分，这也让地址难以被猜到。第一次 `fly deploy` 需要几分钟，因为 Fly 的构建器要拉取工具链镜像。',
    '**Cloudflare.** Some networks refuse `workers.dev` names. A custom domain on a zone of the same account reaches the runner: add `"routes": [{ "pattern": "runner.example.com", "custom_domain": true }]` to `wrangler.jsonc`, and `"workers_dev": true` to keep the `workers.dev` address. `--vcpu` gives each vCPU the least memory Cloudflare allows, 3 GiB, and the most disk.':
        '**Cloudflare。**有些网络会拒绝 `workers.dev` 域名。同一账号下某个区域（zone）上的自定义域名可以访问运行器：在 `wrangler.jsonc` 中添加 `"routes": [{ "pattern": "runner.example.com", "custom_domain": true }]`，并添加 `"workers_dev": true` 以保留 `workers.dev` 地址。`--vcpu` 会为每个 vCPU 分配 Cloudflare 允许的最少内存（3 GiB）和最多磁盘。',
    "**Google Cloud Run.** The runner gets a service account of its own that may read only its token secret, since a build step can ask the metadata server for the instance account's token, and the default compute account often holds broad roles. `--max 1` is the instance limit the regional CPU quota is checked against: a new project's 20 vCPU refuse an 8-vCPU service, which builds no faster than 4 anyway.":
        '**Google Cloud Run。**运行器会获得自己的服务账号，该账号只能读取它的令牌 secret，因为构建步骤可以向元数据服务器索取实例账号的令牌，而默认的计算账号通常拥有广泛的角色。`--max 1` 是用来检查区域 CPU 配额的实例上限：新项目的 20 个 vCPU 配额会拒绝 8 vCPU 的服务，而它的构建速度反正也不会比 4 vCPU 更快。',
    '**Azure Container Apps.** Creating the first environment can take a quarter of an hour, and a region may take no new customers. The consumption plan caps an app at 4 vCPU and 8 GiB. Long steps finish despite its 240-second request timeout: the runner answers at once and heartbeats every 15 seconds.':
        '**Azure Container Apps。**创建第一个环境可能需要一刻钟，而且某些区域可能不接受新客户。消耗计划（consumption plan）把每个应用限制为 4 vCPU 和 8 GiB。尽管请求超时为 240 秒，长时间的步骤仍能完成：运行器会立即响应，并每 15 秒发送一次心跳。',
    'How a build picks its runner': '构建如何选择运行器',
    '`RUNNER` in `~/.crossbind/config.json` decides where every toolchain step runs, and the `CROSSBIND_RUNNER` environment variable overrides it for one shell or CI job. `crossbind.config.js` has no runner setting; a project that should always build remotely sets the variables in the script that runs the build.':
        '`~/.crossbind/config.json` 中的 `RUNNER` 决定每个工具链步骤在哪里运行，`CROSSBIND_RUNNER` 环境变量可以在某个 shell 或 CI 作业中覆盖它。`crossbind.config.js` 中没有运行器设置；需要始终远程构建的项目，请在运行构建的脚本中设置这些变量。',
    'The default: a fresh container of the pinned image for each step.': '默认方式：每个步骤都使用固定版本镜像的一个新容器。',
    'In the long-lived container `crossbind docker create` made.': '在 `crossbind docker create` 创建的长期运行容器中。',
    'With the toolchain installed on the machine.': '使用本机上安装的工具链。',
    "On a runner: the image's own address, else the shared one; with no address set at all, crossbind cloud.":
        '在运行器上：使用该镜像自己的地址，否则使用共享地址；完全没有设置地址时，使用 crossbind cloud。',
    "Under `REMOTE` each toolchain image has its own address: a key of `~/.crossbind/config.json`, overridden by the environment variable of the same name with a `CROSSBIND_` prefix (`CROSSBIND_REMOTE_URL_WEB`). Tokens are secrets and never live in the file: each comes only from the variable paired with its address, so one image's token never reaches another image's runner.":
        '在 `REMOTE` 下，每个工具链镜像都有自己的地址：它是 `~/.crossbind/config.json` 中的一个键，可以被带 `CROSSBIND_` 前缀的同名环境变量覆盖（`CROSSBIND_REMOTE_URL_WEB`）。令牌属于机密，从不保存在该文件中：每个令牌只来自与其地址配对的变量，因此一个镜像的令牌永远不会发送到另一个镜像的运行器。',
    Address: '地址',
    Token: '令牌',
    'Steps it takes': '承担的步骤',
    'wasm and wasi builds, and the bridge steps of every platform but android':
        'wasm 和 wasi 构建，以及除 android 之外所有平台的桥接步骤',
    'android builds and their bridge steps': 'android 构建及其桥接步骤',
    'linux and linuxmusl builds': 'linux 和 linuxmusl 构建',
    'win32 builds': 'win32 构建',
    'every image without an address of its own': '所有没有自己地址的镜像',
    'A step whose image has no address stops before anything is sent; it never falls back to the local Docker or to the cloud.':
        '如果某个步骤的镜像没有地址，该步骤会在发送任何内容之前停止；它永远不会回退到本地 Docker 或云端。',
    'A desktop build takes its bridges from the web image, so `-p linux` needs a web runner and a linux runner.':
        '桌面构建的桥接层来自 web 镜像，因此 `-p linux` 需要一个 web 运行器和一个 linux 运行器。',
    'Once per image, the build prints which runner its steps go to and which settings chose it.':
        '对于每个镜像，构建都会输出一次它的步骤交给了哪个运行器，以及是哪些设置选择了它。',
    'For a single build, the environment does the same without touching `~/.crossbind/config.json`:':
        '对于单次构建，环境变量可以达到同样的效果，而无需改动 `~/.crossbind/config.json`：',
    'What travels': '传输的内容',
    'Each step is its own request, made only when the build runs that step; a step skipped because nothing changed sends nothing.':
        '每个步骤都是一个独立的请求，只有在构建运行该步骤时才会发出；因为没有变化而被跳过的步骤不会发送任何内容。',
    "**Up:** the folders the step reads under `paths.base`: native sources and headers, the `.crossbind` cache, the output folder, the dependencies' prebuilt and header folders, crossbind's assets, and any file the command line names. JavaScript and TypeScript files, `.env` and `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` and `.git` never leave.":
        '**上传：**该步骤在 `paths.base` 下读取的文件夹：原生源码和头文件、`.crossbind` 缓存、输出文件夹、依赖的预编译文件夹和头文件文件夹、crossbind 的资源，以及命令行中指定的任何文件。JavaScript 和 TypeScript 文件、`.env` 和 `.env.*`、`.npmrc`、`.yarnrc`、`.yarnrc.yml`、`.netrc`、`node_modules` 和 `.git` 永远不会离开本机。',
    '**Once:** the runner keeps files by their hash and asks only for what it lacks, so an unchanged file never travels twice, and a cut-off upload resumes.':
        '**只传一次：**运行器按哈希保存文件，只请求它缺少的内容，因此未改动的文件永远不会传输两次，中断的上传也可以继续。',
    '**Down:** what the step created or changed in the cache and output folders, checked by hash; files it deleted are deleted locally too. Nothing else is written: not outside the output folders the step declared, not into a cargo or Conan store the machine already holds, and not through a link that leads out of the project. Cargo `target` folders stay on the runner; only the release static libraries come back.':
        '**下载：**该步骤在缓存和输出文件夹中创建或修改的内容，按哈希校验；它删除的文件在本地也会被删除。除此之外不会写入任何内容：不会写到该步骤声明的输出文件夹之外，不会写入机器上已有的 cargo 或 Conan 存储，也不会通过指向项目之外的链接写入。Cargo 的 `target` 文件夹留在运行器上；只有发布版本的静态库会传回来。',
    'Versions, security and limits': '版本、安全与限制',
    'A runner serves the toolchain of the crossbind that started or generated it. After upgrading crossbind, run `runner delete` and `runner start` again, or rerun `runner init` and redeploy; until then builds stop with `toolchain mismatch`.':
        '运行器提供的是启动或生成它的那个 crossbind 的工具链。升级 crossbind 后，请重新运行 `runner delete` 和 `runner start`，或重新运行 `runner init` 并重新部署；在此之前，构建会以 `toolchain mismatch` 停止。',
    "A runner runs any command a token holder sends, with internet access, and keeps what earlier builds left: treat the token like a deploy key. Build steps run as the runner's own unprivileged user: they cannot change the toolchain, but a malicious build script can change the caches the runner keeps for later builds and read its token. Restart the runner after building something you do not trust; `RUNNER=DOCKER_RUN` starts every local step in a fresh container.":
        '运行器会执行令牌持有者发送的任何命令，可以访问互联网，并保留之前构建留下的内容：请像对待部署密钥一样对待令牌。构建步骤以运行器自己的非特权用户身份运行：它们无法修改工具链，但恶意的构建脚本可以修改运行器为后续构建保留的缓存，并读取它的令牌。构建了你不信任的内容之后，请重启运行器；`RUNNER=DOCKER_RUN` 会在全新的容器中启动每个本地步骤。',
    'A runner refuses to start without a token of at least 16 characters, checks it in constant time on every request but `GET /v1/health`, and syncs files only inside its mount folders. The client follows no redirect and warns when an address is plain http to another machine.':
        '没有至少 16 个字符的令牌时，运行器会拒绝启动；除 `GET /v1/health` 外，它会在每个请求上以恒定时间校验令牌，并且只在其挂载文件夹内同步文件。客户端不会跟随任何重定向，并会在地址是指向另一台机器的明文 http 时发出警告。',
    'A runner runs one step at a time, so concurrent builds queue. Its disk is a cache: a container started fresh takes its inputs again.':
        '运行器一次只运行一个步骤，因此并发的构建会排队。它的磁盘是一个缓存：重新启动的容器会再次接收输入。',
    "C and C++ outputs match a local build byte for byte. Rust archives built on an amd64 runner differ from ones built on arm64: a crate's metadata hash includes the machine that compiled it.":
        'C 和 C++ 的输出与本地构建逐字节相同。在 amd64 运行器上构建的 Rust 归档与在 arm64 上构建的不同：crate 的元数据哈希中包含了编译它的机器。',
    'Full reference, with the protocol: [crossbind runner](/reference/cli/runner/).':
        '完整参考（包括协议）：[crossbind runner](/reference/cli/runner/)。',
};
