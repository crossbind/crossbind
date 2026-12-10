// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Korean, keyed by its English.
export default {
    'Remote builds': '원격 빌드',
    'Run the toolchain steps on crossbind cloud or on a runner of your own instead of the local Docker.':
        '로컬 Docker 대신 crossbind cloud나 직접 운영하는 러너에서 툴체인 단계를 실행하세요.',
    'Each toolchain step of a build (compile, link, bindings, cargo, Conan) normally runs in a pinned Docker image on your machine. With `RUNNER=REMOTE` those steps run on a runner instead, crossbind cloud or one of your own, and your machine needs no Docker.':
        '빌드의 각 툴체인 단계(컴파일, 링크, 바인딩, cargo, Conan)는 보통 내 컴퓨터의 고정된 Docker 이미지에서 실행됩니다. `RUNNER=REMOTE`를 쓰면 이 단계들이 대신 러너(crossbind cloud 또는 직접 운영하는 러너)에서 실행되며, 내 컴퓨터에는 Docker가 필요 없습니다.',
    'When it helps': '도움이 되는 경우',
    '**A machine without Docker.** The build runs as usual; only its toolchain steps run elsewhere.':
        '**Docker가 없는 컴퓨터.** 빌드는 평소처럼 실행되고, 툴체인 단계만 다른 곳에서 실행됩니다.',
    '**One build machine for several people.** `crossbind runner start --host 0.0.0.0` serves the other machines on a network you trust.':
        '**여러 사람이 함께 쓰는 빌드 컴퓨터 한 대.** `crossbind runner start --host 0.0.0.0`이 신뢰하는 네트워크의 다른 컴퓨터에 서비스를 제공합니다.',
    '**CI.** Environment variables choose the runner per job, with nothing written to `~/.crossbind/config.json`.':
        '**CI.** 환경 변수가 작업마다 러너를 고르며, `~/.crossbind/config.json`에는 아무것도 쓰지 않습니다.',
    'iOS and macOS builds still compile with Xcode on the Mac under every runner; only their bridge steps go to the web runner. Your JavaScript never leaves the machine.':
        'iOS와 macOS 빌드는 어떤 러너에서든 Mac에서 Xcode로 컴파일하며, 브리지 단계만 web 러너로 갑니다. JavaScript는 절대 컴퓨터를 떠나지 않습니다.',
    'Apps for Android, Linux and Windows are the exception: `crossbind app` builds them only in the local Docker, under `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`.':
        'Android, Linux, Windows용 앱은 예외입니다. `crossbind app`은 이 앱들을 `RUNNER=DOCKER_RUN` 또는 `DOCKER_EXEC`에서 로컬 Docker로만 빌드합니다.',
    'crossbind cloud': 'crossbind cloud',
    'Sign in with Apple, Google or GitHub, and every toolchain image (web, android, linux and windows) builds on crossbind cloud:':
        'Apple, Google 또는 GitHub로 로그인하면 모든 툴체인 이미지(web, android, linux, windows)가 crossbind cloud에서 빌드됩니다.',
    "`crossbind login` shows a code to enter on crossbind cloud's device page, [crossbind.dev/device](https://crossbind.dev/device/), where you sign in with Apple, Google or GitHub. Once you approve the code, the page shows a number to type at the terminal, which gets one try, so `crossbind login` needs a terminal. None of them is asked for a permission, and a GitHub account younger than 30 days signs in as a new account, with no build minutes until it is 30 days old. The token is kept in `~/.crossbind/credentials.json`, readable only by you, and stops working after 90 days unused. The cloud is used only while no runner address is set: setting one, for any image, keeps every image off the cloud.":
        '`crossbind login`은 crossbind cloud의 기기 페이지 [crossbind.dev/device](https://crossbind.dev/device/)에 입력할 코드를 보여 주며, 그 페이지에서 Apple, Google 또는 GitHub로 로그인합니다. 코드를 승인하면 페이지가 터미널에 입력할 숫자를 보여 주는데, 기회는 한 번뿐이므로 `crossbind login`에는 터미널이 필요합니다. 어느 쪽에도 권한을 요청하지 않으며, 만든 지 30일이 안 된 GitHub 계정은 새 계정으로 로그인하고 30일이 될 때까지 빌드 시간이 없습니다. 토큰은 나만 읽을 수 있는 `~/.crossbind/credentials.json`에 보관되며, 90일 동안 쓰지 않으면 더 이상 동작하지 않습니다. 클라우드는 러너 주소가 설정되지 않은 동안에만 쓰입니다. 어떤 이미지에든 주소를 하나 설정하면 모든 이미지가 클라우드를 쓰지 않습니다.',
    "**Time.** 60 build minutes a month per account, counted from a build's first step until a minute after its last. They reset on the 1st (UTC); `crossbind usage` shows them by image. An account made by signing in with Apple or Google gets them 30 days after it was made, or as soon as it links a GitHub account on its page.":
        '**시간.** 계정마다 한 달에 빌드 시간 60분이며, 빌드의 첫 단계부터 마지막 단계 1분 후까지 계산합니다. 매월 1일(UTC)에 초기화되며, `crossbind usage`가 이미지별로 보여 줍니다. Apple이나 Google로 로그인해 만든 계정은 만든 지 30일 후, 또는 계정 페이지에서 GitHub 계정을 연결하는 즉시 이 시간을 받습니다.',
    "**Shared caps.** Everyone's build time together is capped per day and per month. When your minutes or a cap run out, steps stop with a message; `CROSSBIND_RUNNER=DOCKER_RUN` builds in the local Docker instead.":
        '**공유 한도.** 모든 사람의 빌드 시간 합계에 일별, 월별 한도가 있습니다. 내 시간이나 한도가 소진되면 단계가 메시지와 함께 멈추며, `CROSSBIND_RUNNER=DOCKER_RUN`은 대신 로컬 Docker에서 빌드합니다.',
    '**Isolation.** Each account gets a microVM of its own per image, stopped and wiped a minute after its last step.':
        '**격리.** 각 계정은 이미지마다 자체 microVM을 받으며, microVM은 마지막 단계 1분 후에 중지되고 지워집니다.',
    '**Network.** A cloud runner downloads from crates.io, ConanCenter and GitHub and reaches nothing else, so a Conan recipe whose sources live on another host, or a step that uploads, fails there.':
        '**네트워크.** 클라우드 러너는 crates.io, ConanCenter, GitHub에서 다운로드하며 그 밖의 곳에는 닿지 않습니다. 그래서 소스가 다른 호스트에 있는 Conan 레시피나 업로드하는 단계는 그곳에서 실패합니다.',
    '**Versions.** The cloud runs the toolchain images of the current crossbind release; a crossbind that pins other images stops with `toolchain mismatch` until you upgrade.':
        '**버전.** 클라우드는 현재 crossbind 릴리스의 툴체인 이미지를 실행합니다. 다른 이미지를 고정한 crossbind는 업그레이드할 때까지 `toolchain mismatch`와 함께 멈춥니다.',
    "The cloud keeps your GitHub id and name, or Apple's or Google's id for you, when you signed in, your tokens' hashes and how long your runners were up: no email, and none of your sources once a runner stops. `crossbind logout` revokes this machine's token (`--all` every machine's), and `crossbind account delete --yes` deletes the account; see [Privacy](/privacy/). The account's page, [crossbind.dev/login](https://crossbind.dev/login/), signs in with Apple, Google or GitHub, links the others and unlinks any but the last, lists the machines signed in and signs one or all of them out. `CLOUD_URL` in `~/.crossbind/config.json`, or `CROSSBIND_CLOUD_URL`, names another cloud.":
        '클라우드는 GitHub ID와 이름 또는 Apple이나 Google이 발급한 사용자 식별자, 로그인한 시각, 토큰의 해시, 러너가 실행된 시간을 보관합니다. 이메일은 보관하지 않으며, 러너가 중지되면 소스도 남기지 않습니다. `crossbind logout`은 이 컴퓨터의 토큰을(`--all`은 모든 컴퓨터의 토큰을) 폐기하고, `crossbind account delete --yes`는 계정을 삭제합니다. [개인정보 처리방침](/privacy/)을 참고하세요. 계정 페이지 [crossbind.dev/login](https://crossbind.dev/login/)에서는 Apple, Google, GitHub로 로그인하고, 다른 로그인 방법을 연결하거나 마지막 하나를 제외하고 연결을 해제하며, 로그인한 컴퓨터를 나열하고 그중 하나 또는 전부를 로그아웃할 수 있습니다. `~/.crossbind/config.json`의 `CLOUD_URL` 또는 `CROSSBIND_CLOUD_URL`로 다른 클라우드를 지정합니다.',
    'A runner of your own': '직접 운영하는 러너',
    'A runner is the toolchain image your crossbind pins, plus a small server that ships inside the CLI. Start one in the local Docker to try it, or to build for other machines:':
        '러너는 crossbind가 고정한 툴체인 이미지에 CLI 안에 들어 있는 작은 서버를 더한 것입니다. 시험해 보거나 다른 컴퓨터를 위해 빌드하려면 로컬 Docker에서 러너를 시작하세요.',
    "`runner start` prints the next three commands, with its token. It listens on `127.0.0.1`; `--host 0.0.0.0` opens it to other machines over plain HTTP, so keep it on a network you trust or put TLS in front of it. `--role android`, `linux` or `windows` starts the other images, on ports 8788 to 8790; `runner delete` removes a runner. A runner holds every tool image its builds pin, such as Rust's, unless `--without <tool>` leaves one out (`runner start --without rust`); `/v1/health` lists them as `tools`. A step whose tool the runner lacks stops with `this runner has no rust tool`.":
        '`runner start`는 다음 세 명령을 토큰과 함께 출력합니다. 러너는 `127.0.0.1`에서 수신하며, `--host 0.0.0.0`은 암호화되지 않은 HTTP로 다른 컴퓨터에 러너를 엽니다. 그러니 신뢰하는 네트워크에 두거나 앞에 TLS를 두세요. `--role android`, `linux`, `windows`는 8788~8790 포트에서 다른 이미지를 시작하며, `runner delete`는 러너를 제거합니다. 러너는 Rust 이미지처럼 빌드가 고정하는 모든 도구 이미지를 가지며, `--without <tool>`로 하나를 뺄 수 있습니다(`runner start --without rust`). `/v1/health`는 이를 `tools`로 나열합니다. 러너에 도구가 없는 단계는 `this runner has no rust tool`과 함께 멈춥니다.',
    'To run one elsewhere, `crossbind runner init <platform>` writes a deploy folder and prints its steps with a new token:':
        '다른 곳에서 실행하려면 `crossbind runner init <platform>`이 배포 폴더를 작성하고 새 토큰과 함께 그 단계를 출력합니다.',
    'Writes `Dockerfile` and `fly.toml`. One `performance-4x` machine with 16 GB, stopped when idle.':
        '`Dockerfile`과 `fly.toml`을 작성합니다. 16 GB인 `performance-4x` 머신 한 대이며, 유휴 상태일 때 중지됩니다.',
    'Writes `Dockerfile`, `wrangler.jsonc` and `src/worker.js`. A `standard-4` container, or 1 to 4 vCPUs with `--vcpu`; it sleeps a minute after the last step.':
        '`Dockerfile`, `wrangler.jsonc`, `src/worker.js`를 작성합니다. `standard-4` 컨테이너이며, `--vcpu`로 vCPU 1~4개를 지정할 수 있습니다. 마지막 단계 1분 후에 절전 상태가 됩니다.',
    'Writes `env.yaml`. 4 vCPU and 8 GiB, one instance, scaled to zero when idle.':
        '`env.yaml`을 작성합니다. vCPU 4개와 8 GiB, 인스턴스 하나이며, 유휴 상태일 때 0으로 축소됩니다.',
    'Writes `containerapp.yaml`. 4 vCPU and 8 GiB, one replica, scaled to zero about five minutes after the last request; it wakes slower than the others.':
        '`containerapp.yaml`을 작성합니다. vCPU 4개와 8 GiB, 복제본 하나이며, 마지막 요청 약 5분 후에 0으로 축소됩니다. 다른 것보다 늦게 깨어납니다.',
    'Only the Cloudflare deploy needs the local Docker: `wrangler deploy` builds the image there. Fly, Cloud Run and Azure start a machine for any request, even one without the token, so keep the address private; the Cloudflare Worker refuses such a request before the container wakes.':
        '로컬 Docker가 필요한 것은 Cloudflare 배포뿐입니다. `wrangler deploy`가 그곳에서 이미지를 빌드합니다. Fly, Cloud Run, Azure는 토큰이 없는 요청이라도 모든 요청에 머신을 시작하므로 주소를 비공개로 유지하세요. Cloudflare Worker는 그런 요청을 컨테이너가 깨어나기 전에 거부합니다.',
    "**Fly.io.** App names are global, so the generated one carries a random part, which also keeps the address hard to guess. The first `fly deploy` takes minutes while Fly's builder pulls the toolchain image.":
        '**Fly.io.** 앱 이름은 전역이므로 생성된 이름에는 무작위 부분이 들어가며, 이 덕분에 주소도 추측하기 어렵습니다. 첫 `fly deploy`는 Fly의 빌더가 툴체인 이미지를 가져오는 동안 몇 분이 걸립니다.',
    '**Cloudflare.** Some networks refuse `workers.dev` names. A custom domain on a zone of the same account reaches the runner: add `"routes": [{ "pattern": "runner.example.com", "custom_domain": true }]` to `wrangler.jsonc`, and `"workers_dev": true` to keep the `workers.dev` address. `--vcpu` gives each vCPU the least memory Cloudflare allows, 3 GiB, and the most disk.':
        '**Cloudflare.** 일부 네트워크는 `workers.dev` 이름을 거부합니다. 같은 계정의 영역에 있는 사용자 지정 도메인으로 러너에 접근할 수 있습니다. `wrangler.jsonc`에 `"routes": [{ "pattern": "runner.example.com", "custom_domain": true }]` 항목을 추가하고, `workers.dev` 주소를 유지하려면 `"workers_dev": true`도 추가하세요. `--vcpu`는 각 vCPU에 Cloudflare가 허용하는 최소 메모리인 3 GiB와 최대 디스크를 줍니다.',
    "**Google Cloud Run.** The runner gets a service account of its own that may read only its token secret, since a build step can ask the metadata server for the instance account's token, and the default compute account often holds broad roles. `--max 1` is the instance limit the regional CPU quota is checked against: a new project's 20 vCPU refuse an 8-vCPU service, which builds no faster than 4 anyway.":
        '**Google Cloud Run.** 빌드 단계가 메타데이터 서버에 인스턴스 계정의 토큰을 요청할 수 있고 기본 컴퓨팅 계정은 넓은 역할을 갖는 경우가 많으므로, 러너는 자신의 토큰 시크릿만 읽을 수 있는 자체 서비스 계정을 받습니다. `--max 1`은 리전 CPU 할당량과 비교되는 인스턴스 한도입니다. 새 프로젝트의 20 vCPU로는 8 vCPU 서비스가 거부되며, 어차피 8 vCPU는 4 vCPU보다 빌드가 빠르지 않습니다.',
    '**Azure Container Apps.** Creating the first environment can take a quarter of an hour, and a region may take no new customers. The consumption plan caps an app at 4 vCPU and 8 GiB. Long steps finish despite its 240-second request timeout: the runner answers at once and heartbeats every 15 seconds.':
        '**Azure Container Apps.** 첫 환경을 만드는 데 15분 정도 걸릴 수 있고, 리전에 따라 신규 고객을 받지 않을 수도 있습니다. 사용량 플랜은 앱을 4 vCPU와 8 GiB로 제한합니다. 240초 요청 시간 제한이 있어도 긴 단계는 끝까지 실행됩니다. 러너가 즉시 응답하고 15초마다 하트비트를 보내기 때문입니다.',
    'How a build picks its runner': '빌드가 러너를 고르는 방법',
    '`RUNNER` in `~/.crossbind/config.json` decides where every toolchain step runs, and the `CROSSBIND_RUNNER` environment variable overrides it for one shell or CI job. `crossbind.config.js` has no runner setting; a project that should always build remotely sets the variables in the script that runs the build.':
        '`~/.crossbind/config.json`의 `RUNNER`가 모든 툴체인 단계가 실행될 곳을 정하며, `CROSSBIND_RUNNER` 환경 변수는 셸 하나나 CI 작업 하나에서 이를 재정의합니다. `crossbind.config.js`에는 러너 설정이 없습니다. 항상 원격으로 빌드해야 하는 프로젝트는 빌드를 실행하는 스크립트에서 변수를 설정합니다.',
    'The default: a fresh container of the pinned image for each step.': '기본값. 단계마다 고정된 이미지의 새 컨테이너에서 실행합니다.',
    'In the long-lived container `crossbind docker create` made.':
        '`crossbind docker create`가 만든, 오래 유지되는 컨테이너에서 실행합니다.',
    'With the toolchain installed on the machine.': '컴퓨터에 설치된 툴체인으로 실행합니다.',
    "On a runner: the image's own address, else the shared one; with no address set at all, crossbind cloud.":
        '러너에서 실행합니다. 이미지 자체의 주소를, 없으면 공유 주소를 쓰며, 주소가 전혀 설정되지 않았으면 crossbind cloud를 씁니다.',
    "Under `REMOTE` each toolchain image has its own address: a key of `~/.crossbind/config.json`, overridden by the environment variable of the same name with a `CROSSBIND_` prefix (`CROSSBIND_REMOTE_URL_WEB`). Tokens are secrets and never live in the file: each comes only from the variable paired with its address, so one image's token never reaches another image's runner.":
        '`REMOTE`에서는 툴체인 이미지마다 자체 주소가 있습니다. `~/.crossbind/config.json`의 키이며, `CROSSBIND_` 접두사가 붙은 같은 이름의 환경 변수(`CROSSBIND_REMOTE_URL_WEB`)가 이를 재정의합니다. 토큰은 비밀이므로 절대 파일에 두지 않습니다. 각 토큰은 주소와 짝을 이루는 변수에서만 오므로, 한 이미지의 토큰이 다른 이미지의 러너에 닿는 일은 없습니다.',
    Address: '주소',
    Token: '토큰',
    'Steps it takes': '맡는 단계',
    'wasm and wasi builds, and the bridge steps of every platform but android':
        'wasm과 wasi 빌드, 그리고 android를 제외한 모든 플랫폼의 브리지 단계',
    'android builds and their bridge steps': 'android 빌드와 그 브리지 단계',
    'linux and linuxmusl builds': 'linux와 linuxmusl 빌드',
    'win32 builds': 'win32 빌드',
    'every image without an address of its own': '자체 주소가 없는 모든 이미지',
    'A step whose image has no address stops before anything is sent; it never falls back to the local Docker or to the cloud.':
        '이미지에 주소가 없는 단계는 아무것도 보내기 전에 멈추며, 로컬 Docker나 클라우드로 대신 넘어가는 일은 없습니다.',
    'A desktop build takes its bridges from the web image, so `-p linux` needs a web runner and a linux runner.':
        '데스크톱 빌드는 web 이미지에서 브리지를 가져오므로, `-p linux`에는 web 러너와 linux 러너가 필요합니다.',
    'Once per image, the build prints which runner its steps go to and which settings chose it.':
        '빌드는 이미지마다 한 번, 단계가 어느 러너로 가는지와 어떤 설정이 그 러너를 골랐는지 출력합니다.',
    'For a single build, the environment does the same without touching `~/.crossbind/config.json`:':
        '빌드 한 번에는 환경 변수가 `~/.crossbind/config.json`을 건드리지 않고 같은 일을 합니다.',
    'What travels': '전송되는 것',
    'Each step is its own request, made only when the build runs that step; a step skipped because nothing changed sends nothing.':
        '각 단계는 별도의 요청이며, 빌드가 그 단계를 실행할 때만 보냅니다. 바뀐 것이 없어 건너뛴 단계는 아무것도 보내지 않습니다.',
    "**Up:** the folders the step reads under `paths.base`: native sources and headers, the `.crossbind` cache, the output folder, the dependencies' prebuilt and header folders, crossbind's assets, and any file the command line names. JavaScript and TypeScript files, `.env` and `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` and `.git` never leave.":
        '**올라가는 것:** 단계가 `paths.base` 아래에서 읽는 폴더. 네이티브 소스와 헤더 파일, `.crossbind` 캐시, 출력 폴더, 의존성의 미리 빌드된 폴더와 헤더 파일 폴더, crossbind의 에셋, 그리고 명령줄이 지정하는 모든 파일입니다. JavaScript와 TypeScript 파일, `.env`와 `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules`, `.git`은 절대 컴퓨터를 떠나지 않습니다.',
    '**Once:** the runner keeps files by their hash and asks only for what it lacks, so an unchanged file never travels twice, and a cut-off upload resumes.':
        '**한 번만:** 러너는 파일을 해시로 보관하고 없는 것만 요청하므로, 바뀌지 않은 파일은 두 번 전송되지 않으며 끊긴 업로드는 이어서 진행됩니다.',
    '**Down:** what the step created or changed in the cache and output folders, checked by hash; files it deleted are deleted locally too. Nothing else is written: not outside the output folders the step declared, not into a cargo or Conan store the machine already holds, and not through a link that leads out of the project. Cargo `target` folders stay on the runner; only the release static libraries come back.':
        '**내려오는 것:** 단계가 캐시 폴더와 출력 폴더에서 만들거나 바꾼 것이며, 해시로 확인합니다. 단계가 삭제한 파일은 로컬에서도 삭제됩니다. 그 밖에는 아무것도 쓰지 않습니다. 단계가 선언한 출력 폴더 바깥에도, 컴퓨터에 이미 있는 cargo나 Conan 스토어에도, 프로젝트 밖으로 이어지는 링크를 통해서도 쓰지 않습니다. Cargo `target` 폴더는 러너에 남고, 릴리스 정적 라이브러리만 돌아옵니다.',
    'Versions, security and limits': '버전, 보안, 제한',
    'A runner serves the toolchain of the crossbind that started or generated it. After upgrading crossbind, run `runner delete` and `runner start` again, or rerun `runner init` and redeploy; until then builds stop with `toolchain mismatch`.':
        '러너는 자신을 시작하거나 생성한 crossbind의 툴체인을 제공합니다. crossbind를 업그레이드한 후에는 `runner delete`와 `runner start`를 다시 실행하거나, `runner init`을 다시 실행하고 다시 배포하세요. 그때까지 빌드는 `toolchain mismatch`와 함께 멈춥니다.',
    "A runner runs any command a token holder sends, with internet access, and keeps what earlier builds left: treat the token like a deploy key. Build steps run as the runner's own unprivileged user: they cannot change the toolchain, but a malicious build script can change the caches the runner keeps for later builds and read its token. Restart the runner after building something you do not trust; `RUNNER=DOCKER_RUN` starts every local step in a fresh container.":
        '러너는 토큰을 가진 사람이 보내는 모든 명령을 인터넷에 접근할 수 있는 상태로 실행하며, 이전 빌드가 남긴 것을 보관합니다. 토큰을 배포 키처럼 다루세요. 빌드 단계는 러너 자체의 권한 없는 사용자로 실행되므로 툴체인을 바꿀 수 없지만, 악의적인 빌드 스크립트는 러너가 이후 빌드를 위해 보관하는 캐시를 바꾸고 러너의 토큰을 읽을 수 있습니다. 신뢰하지 않는 것을 빌드한 뒤에는 러너를 다시 시작하세요. `RUNNER=DOCKER_RUN`은 모든 로컬 단계를 새 컨테이너에서 시작합니다.',
    'A runner refuses to start without a token of at least 16 characters, checks it in constant time on every request but `GET /v1/health`, and syncs files only inside its mount folders. The client follows no redirect and warns when an address is plain http to another machine.':
        '러너는 16자 이상의 토큰이 없으면 시작을 거부하고, `GET /v1/health`를 제외한 모든 요청에서 토큰을 상수 시간에 확인하며, 마운트 폴더 안에서만 파일을 동기화합니다. 클라이언트는 리디렉션을 따르지 않으며, 주소가 다른 컴퓨터로 가는 암호화되지 않은 http이면 경고합니다.',
    'A runner runs one step at a time, so concurrent builds queue. Its disk is a cache: a container started fresh takes its inputs again.':
        '러너는 한 번에 한 단계만 실행하므로 동시에 실행한 빌드는 대기열에 들어갑니다. 러너의 디스크는 캐시입니다. 새로 시작한 컨테이너는 입력을 다시 받습니다.',
    "C and C++ outputs match a local build byte for byte. Rust archives built on an amd64 runner differ from ones built on arm64: a crate's metadata hash includes the machine that compiled it.":
        'C와 C++ 출력은 로컬 빌드와 바이트 단위로 같습니다. amd64 러너에서 빌드한 Rust 아카이브는 arm64에서 빌드한 것과 다릅니다. 크레이트의 메타데이터 해시에 컴파일한 컴퓨터가 포함되기 때문입니다.',
    'Full reference, with the protocol: [crossbind runner](/reference/cli/runner/).':
        '프로토콜을 포함한 전체 레퍼런스: [crossbind runner](/reference/cli/runner/).',
};
