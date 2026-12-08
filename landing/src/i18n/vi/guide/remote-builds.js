// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Vietnamese, keyed by its English.
export default {
    'Remote builds': 'Build từ xa',
    'Run the toolchain steps on crossbind cloud or on a runner of your own instead of the local Docker.':
        'Chạy các bước toolchain trên crossbind cloud hoặc trên một runner của riêng bạn thay vì Docker cục bộ.',
    'Each toolchain step of a build (compile, link, bindings, cargo, Conan) normally runs in a pinned Docker image on your machine. With `RUNNER=REMOTE` those steps run on a runner instead, crossbind cloud or one of your own, and your machine needs no Docker.':
        'Mỗi bước toolchain của một bản build (biên dịch, link, binding, cargo, Conan) thường chạy trong một image Docker được ghim trên máy của bạn. Với `RUNNER=REMOTE`, các bước đó chạy trên một runner, crossbind cloud hoặc runner của riêng bạn, và máy của bạn không cần Docker.',
    'When it helps': 'Khi nào nó hữu ích',
    '**A machine without Docker.** The build runs as usual; only its toolchain steps run elsewhere.':
        '**Một máy không có Docker.** Bản build chạy như bình thường; chỉ các bước toolchain của nó chạy ở nơi khác.',
    '**One build machine for several people.** `crossbind runner start --host 0.0.0.0` serves the other machines on a network you trust.':
        '**Một máy build cho nhiều người.** `crossbind runner start --host 0.0.0.0` phục vụ các máy khác trên một mạng mà bạn tin tưởng.',
    '**CI.** Environment variables choose the runner per job, with nothing written to `~/.crossbind/config.json`.':
        '**CI.** Biến môi trường chọn runner cho mỗi job, không ghi gì vào `~/.crossbind/config.json`.',
    'iOS and macOS builds still compile with Xcode on the Mac under every runner; only their bridge steps go to the web runner. Your JavaScript never leaves the machine.':
        'Bản build iOS và macOS vẫn biên dịch bằng Xcode trên máy Mac dưới mọi runner; chỉ các bước cầu nối của chúng chuyển tới runner web. Code JavaScript của bạn không bao giờ rời khỏi máy.',
    'Apps for Android, Linux and Windows are the exception: `crossbind app` builds them only in the local Docker, under `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`.':
        'Ứng dụng cho Android, Linux và Windows là ngoại lệ: `crossbind app` chỉ build chúng trong Docker cục bộ, dưới `RUNNER=DOCKER_RUN` hoặc `DOCKER_EXEC`.',
    'crossbind cloud': 'crossbind cloud',
    'Sign in with Apple, Google or GitHub, and every toolchain image (web, android, linux and windows) builds on crossbind cloud:':
        'Đăng nhập bằng Apple, Google hoặc GitHub, và mọi image toolchain (web, android, linux và windows) đều build trên crossbind cloud:',
    "`crossbind login` shows a code to enter on crossbind cloud's device page, [crossbind.dev/device](https://crossbind.dev/device/), where you sign in with Apple, Google or GitHub. Once you approve the code, the page shows a number to type at the terminal, which gets one try, so `crossbind login` needs a terminal. None of them is asked for a permission, and a GitHub account younger than 30 days signs in as a new account, with no build minutes until it is 30 days old. The token is kept in `~/.crossbind/credentials.json`, readable only by you, and stops working after 90 days unused. The cloud is used only while no runner address is set: setting one, for any image, keeps every image off the cloud.":
        '`crossbind login` hiển thị một mã để nhập trên trang thiết bị của crossbind cloud, [crossbind.dev/device](https://crossbind.dev/device/), nơi bạn đăng nhập bằng Apple, Google hoặc GitHub. Khi bạn chấp thuận mã, trang hiển thị một số để gõ vào terminal, chỉ được thử một lần, nên `crossbind login` cần một terminal. Không bên nào trong số đó bị yêu cầu cấp quyền, và một tài khoản GitHub chưa đủ 30 ngày tuổi sẽ đăng nhập như một tài khoản mới, không có phút build cho đến khi đủ 30 ngày tuổi. Token được giữ trong `~/.crossbind/credentials.json`, chỉ bạn đọc được, và ngừng hoạt động sau 90 ngày không dùng. Cloud chỉ được dùng khi chưa đặt địa chỉ runner nào: đặt một địa chỉ, cho bất kỳ image nào, sẽ khiến mọi image không dùng cloud.',
    "**Time.** 60 build minutes a month per account, counted from a build's first step until a minute after its last. They reset on the 1st (UTC); `crossbind usage` shows them by image. An account made by signing in with Apple or Google gets them 30 days after it was made, or as soon as it links a GitHub account on its page.":
        '**Thời gian.** 60 phút build mỗi tháng cho mỗi tài khoản, tính từ bước đầu tiên của một bản build cho đến một phút sau bước cuối cùng. Chúng được đặt lại vào ngày 1 (UTC); `crossbind usage` hiển thị chúng theo image. Một tài khoản được tạo bằng cách đăng nhập với Apple hoặc Google nhận chúng sau 30 ngày kể từ khi tạo, hoặc ngay khi nó liên kết một tài khoản GitHub trên trang của nó.',
    "**Shared caps.** Everyone's build time together is capped per day and per month. When your minutes or a cap run out, steps stop with a message; `CROSSBIND_RUNNER=DOCKER_RUN` builds in the local Docker instead.":
        '**Hạn mức chung.** Tổng thời gian build của mọi người bị giới hạn theo ngày và theo tháng. Khi số phút của bạn hoặc một hạn mức hết, các bước dừng lại kèm một thông báo; `CROSSBIND_RUNNER=DOCKER_RUN` build trong Docker cục bộ thay thế.',
    '**Isolation.** Each account gets a microVM of its own per image, stopped and wiped a minute after its last step.':
        '**Cách ly.** Mỗi tài khoản có một microVM riêng cho mỗi image, được dừng và xóa sạch một phút sau bước cuối cùng của nó.',
    '**Network.** A cloud runner downloads from crates.io, ConanCenter and GitHub and reaches nothing else, so a Conan recipe whose sources live on another host, or a step that uploads, fails there.':
        '**Mạng.** Một runner trên cloud tải từ crates.io, ConanCenter và GitHub và không truy cập nơi nào khác, nên một recipe Conan có mã nguồn nằm trên host khác, hoặc một bước có tải lên, sẽ thất bại ở đó.',
    '**Versions.** The cloud runs the toolchain images of the current crossbind release; a crossbind that pins other images stops with `toolchain mismatch` until you upgrade.':
        '**Phiên bản.** Cloud chạy các image toolchain của bản phát hành crossbind hiện tại; một crossbind ghim các image khác sẽ dừng với `toolchain mismatch` cho đến khi bạn nâng cấp.',
    "The cloud keeps your GitHub id and name, or Apple's or Google's id for you, when you signed in, your tokens' hashes and how long your runners were up: no email, and none of your sources once a runner stops. `crossbind logout` revokes this machine's token (`--all` every machine's), and `crossbind account delete --yes` deletes the account; see [Privacy](/privacy/).":
        'Cloud giữ id và tên GitHub hoặc id Apple hay Google của bạn, khi bạn đăng nhập, hash của các token của bạn và thời gian các runner của bạn hoạt động: không có email, và không có mã nguồn nào của bạn sau khi một runner dừng. `crossbind logout` thu hồi token của máy này (`--all` thu hồi của mọi máy), và `crossbind account delete --yes` xóa tài khoản; xem [Quyền riêng tư](/privacy/).',
    'A runner of your own': 'Runner của riêng bạn',
    'A runner is the toolchain image your crossbind pins, plus a small server that ships inside the CLI. Start one in the local Docker to try it, or to build for other machines:':
        'Một runner là image toolchain mà crossbind của bạn ghim, cộng với một máy chủ nhỏ đi kèm bên trong CLI. Hãy khởi động một runner trong Docker cục bộ để thử, hoặc để build cho các máy khác:',
    '`runner start` prints the next three commands, with its token. It listens on `127.0.0.1`; `--host 0.0.0.0` opens it to other machines over plain HTTP, so keep it on a network you trust or put TLS in front of it. `--role android`, `linux` or `windows` starts the other images, on ports 8788 to 8790; `runner delete` removes a runner.':
        '`runner start` in ra ba lệnh tiếp theo, cùng token của nó. Nó lắng nghe trên `127.0.0.1`; `--host 0.0.0.0` mở nó cho các máy khác qua HTTP thường, nên hãy giữ nó trên một mạng bạn tin tưởng hoặc đặt TLS phía trước. `--role android`, `linux` hoặc `windows` khởi động các image khác, trên cổng 8788 đến 8790; `runner delete` xóa một runner.',
    'To run one elsewhere, `crossbind runner init <platform>` writes a deploy folder and prints its steps with a new token:':
        'Để chạy một runner ở nơi khác, `crossbind runner init <platform>` ghi một thư mục triển khai và in các bước của nó cùng một token mới:',
    'Writes `Dockerfile` and `fly.toml`. One `performance-4x` machine with 16 GB, stopped when idle.':
        'Ghi `Dockerfile` và `fly.toml`. Một máy `performance-4x` với 16 GB, được dừng khi rảnh.',
    'Writes `Dockerfile`, `wrangler.jsonc` and `src/worker.js`. A `standard-4` container, or 1 to 4 vCPUs with `--vcpu`; it sleeps a minute after the last step.':
        'Ghi `Dockerfile`, `wrangler.jsonc` và `src/worker.js`. Một container `standard-4`, hoặc 1 đến 4 vCPU với `--vcpu`; nó ngủ một phút sau bước cuối cùng.',
    'Writes `env.yaml`. 4 vCPU and 8 GiB, one instance, scaled to zero when idle.':
        'Ghi `env.yaml`. 4 vCPU và 8 GiB, một instance, thu về không khi rảnh.',
    'Writes `containerapp.yaml`. 4 vCPU and 8 GiB, one replica, scaled to zero about five minutes after the last request; it wakes slower than the others.':
        'Ghi `containerapp.yaml`. 4 vCPU và 8 GiB, một replica, thu về không khoảng năm phút sau request cuối cùng; nó thức dậy chậm hơn các lựa chọn khác.',
    'Only the Cloudflare deploy needs the local Docker: `wrangler deploy` builds the image there. Fly, Cloud Run and Azure start a machine for any request, even one without the token, so keep the address private; the Cloudflare Worker refuses such a request before the container wakes.':
        'Chỉ bản triển khai Cloudflare cần Docker cục bộ: `wrangler deploy` build image ở đó. Fly, Cloud Run và Azure khởi động một máy cho bất kỳ request nào, kể cả request không có token, nên hãy giữ địa chỉ riêng tư; Cloudflare Worker từ chối một request như vậy trước khi container thức dậy.',
    'How a build picks its runner': 'Cách một bản build chọn runner',
    '`RUNNER` in `~/.crossbind/config.json` decides where every toolchain step runs, and the `CROSSBIND_RUNNER` environment variable overrides it for one shell or CI job. `crossbind.config.js` has no runner setting; a project that should always build remotely sets the variables in the script that runs the build.':
        '`RUNNER` trong `~/.crossbind/config.json` quyết định nơi mọi bước toolchain chạy, và biến môi trường `CROSSBIND_RUNNER` ghi đè nó cho một shell hoặc một job CI. `crossbind.config.js` không có thiết lập runner; một dự án luôn cần build từ xa sẽ đặt các biến trong script chạy bản build.',
    'The default: a fresh container of the pinned image for each step.':
        'Mặc định: một container mới của image được ghim cho mỗi bước.',
    'In the long-lived container `crossbind docker create` made.':
        'Trong container chạy lâu dài mà `crossbind docker create` đã tạo.',
    'With the toolchain installed on the machine.': 'Với toolchain được cài trên máy.',
    "On a runner: the image's own address, else the shared one; with no address set at all, crossbind cloud.":
        'Trên một runner: địa chỉ riêng của image, nếu không thì địa chỉ dùng chung; khi không đặt địa chỉ nào, crossbind cloud.',
    "Under `REMOTE` each toolchain image has its own address: a key of `~/.crossbind/config.json`, overridden by the environment variable of the same name with a `CROSSBIND_` prefix (`CROSSBIND_REMOTE_URL_WEB`). Tokens are secrets and never live in the file: each comes only from the variable paired with its address, so one image's token never reaches another image's runner.":
        'Dưới `REMOTE`, mỗi image toolchain có địa chỉ riêng: một key của `~/.crossbind/config.json`, bị ghi đè bởi biến môi trường cùng tên có tiền tố `CROSSBIND_` (`CROSSBIND_REMOTE_URL_WEB`). Token là bí mật và không bao giờ nằm trong file: mỗi token chỉ đến từ biến đi cặp với địa chỉ của nó, nên token của một image không bao giờ đến được runner của image khác.',
    Address: 'Địa chỉ',
    Token: 'Token',
    'Steps it takes': 'Các bước nó nhận',
    'wasm and wasi builds, and the bridge steps of every platform but android':
        'bản build wasm và wasi, và các bước cầu nối của mọi nền tảng trừ android',
    'android builds and their bridge steps': 'bản build android và các bước cầu nối của chúng',
    'linux and linuxmusl builds': 'bản build linux và linuxmusl',
    'win32 builds': 'bản build win32',
    'every image without an address of its own': 'mọi image không có địa chỉ riêng',
    'A step whose image has no address stops before anything is sent; it never falls back to the local Docker or to the cloud.':
        'Một bước mà image của nó không có địa chỉ sẽ dừng lại trước khi gửi bất cứ thứ gì; nó không bao giờ quay về Docker cục bộ hay cloud.',
    'A desktop build takes its bridges from the web image, so `-p linux` needs a web runner and a linux runner.':
        'Một bản build desktop lấy cầu nối từ image web, nên `-p linux` cần một runner web và một runner linux.',
    'Once per image, the build prints which runner its steps go to and which settings chose it.':
        'Mỗi image một lần, bản build in ra runner mà các bước của nó được gửi tới và các thiết lập đã chọn runner đó.',
    'For a single build, the environment does the same without touching `~/.crossbind/config.json`:':
        'Cho một bản build duy nhất, môi trường làm điều tương tự mà không động tới `~/.crossbind/config.json`:',
    'What travels': 'Những gì được truyền đi',
    'Each step is its own request, made only when the build runs that step; a step skipped because nothing changed sends nothing.':
        'Mỗi bước là một request riêng, chỉ được gửi khi bản build chạy bước đó; một bước bị bỏ qua vì không có gì thay đổi thì không gửi gì cả.',
    "**Up:** the folders the step reads under `paths.base`: native sources and headers, the `.crossbind` cache, the output folder, the dependencies' prebuilt and header folders, crossbind's assets, and any file the command line names. JavaScript and TypeScript files, `.env` and `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` and `.git` never leave.":
        '**Lên:** các thư mục mà bước đó đọc dưới `paths.base`: mã nguồn và file header native, cache `.crossbind`, thư mục đầu ra, các thư mục build sẵn và file header của dependency, asset của crossbind và mọi file mà dòng lệnh nêu. File JavaScript và TypeScript, `.env` và `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` và `.git` không bao giờ rời đi.',
    '**Once:** the runner keeps files by their hash and asks only for what it lacks, so an unchanged file never travels twice, and a cut-off upload resumes.':
        '**Một lần:** runner giữ file theo hash và chỉ yêu cầu những gì nó còn thiếu, nên một file không đổi không bao giờ được truyền hai lần, và một lần tải lên bị ngắt sẽ tiếp tục.',
    '**Down:** what the step created or changed in the cache and output folders, checked by hash; files it deleted are deleted locally too. Cargo `target` folders stay on the runner; only the release static libraries come back.':
        '**Xuống:** những gì bước đó đã tạo hoặc thay đổi trong thư mục cache và đầu ra, được kiểm tra theo hash; các file nó đã xóa cũng bị xóa ở máy cục bộ. Các thư mục `target` của Cargo ở lại trên runner; chỉ các thư viện tĩnh bản release được gửi về.',
    'Versions, security and limits': 'Phiên bản, bảo mật và giới hạn',
    'A runner serves the toolchain of the crossbind that started or generated it. After upgrading crossbind, run `runner delete` and `runner start` again, or rerun `runner init` and redeploy; until then builds stop with `toolchain mismatch`.':
        'Một runner phục vụ toolchain của crossbind đã khởi động hoặc tạo ra nó. Sau khi nâng cấp crossbind, hãy chạy lại `runner delete` và `runner start`, hoặc chạy lại `runner init` và triển khai lại; cho đến lúc đó các bản build dừng với `toolchain mismatch`.',
    'A runner runs any command a token holder sends, with internet access, and keeps what earlier builds left: treat the token like a deploy key, and restart the runner after building something you do not trust.':
        'Một runner chạy bất kỳ lệnh nào mà người giữ token gửi, có truy cập internet và giữ lại những gì các bản build trước để lại: hãy coi token như một deploy key, và khởi động lại runner sau khi build thứ gì đó bạn không tin tưởng.',
    'A runner token has at least 16 characters. The client follows no redirect and warns when an address is plain http to another machine.':
        'Một token runner có ít nhất 16 ký tự. Client không theo bất kỳ chuyển hướng nào và cảnh báo khi một địa chỉ là http thường tới một máy khác.',
    'A runner runs one step at a time, so concurrent builds queue. Its disk is a cache: a container started fresh takes its inputs again.':
        'Một runner chạy mỗi lúc một bước, nên các bản build đồng thời phải xếp hàng. Ổ đĩa của nó là một cache: một container mới khởi động sẽ nhận lại dữ liệu đầu vào.',
    "C and C++ outputs match a local build byte for byte. Rust archives built on an amd64 runner differ from ones built on arm64: a crate's metadata hash includes the machine that compiled it.":
        'Đầu ra C và C++ khớp từng byte với một bản build cục bộ. Các archive Rust build trên runner amd64 khác với archive build trên arm64: hash metadata của một crate bao gồm cả máy đã biên dịch nó.',
    'Full reference, with the protocol: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).':
        'Tài liệu tham khảo đầy đủ, kèm giao thức: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).',
};
