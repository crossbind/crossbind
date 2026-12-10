// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Japanese, keyed by its English.
export default {
    'Remote builds': 'リモートビルド',
    'Run the toolchain steps on crossbind cloud or on a runner of your own instead of the local Docker.':
        'ツールチェーンの手順を、ローカルの Docker の代わりに crossbind cloud や独自のランナーで実行します。',
    'Each toolchain step of a build (compile, link, bindings, cargo, Conan) normally runs in a pinned Docker image on your machine. With `RUNNER=REMOTE` those steps run on a runner instead, crossbind cloud or one of your own, and your machine needs no Docker.':
        'ビルドの各ツールチェーンの手順（コンパイル、リンク、バインディング、cargo、Conan）は、通常は手元のマシンで、固定した Docker イメージの中で実行されます。`RUNNER=REMOTE` では、それらの手順は代わりにランナー（crossbind cloud か独自のランナー）で実行され、マシンに Docker は必要ありません。',
    'When it helps': '役に立つ場面',
    '**A machine without Docker.** The build runs as usual; only its toolchain steps run elsewhere.':
        '**Docker のないマシン。** ビルドは通常どおり実行され、ツールチェーンの手順だけが別の場所で実行されます。',
    '**One build machine for several people.** `crossbind runner start --host 0.0.0.0` serves the other machines on a network you trust.':
        '**複数の人で 1 台のビルドマシンを使う。** `crossbind runner start --host 0.0.0.0` が、信頼できるネットワーク上のほかのマシンにサービスを提供します。',
    '**CI.** Environment variables choose the runner per job, with nothing written to `~/.crossbind/config.json`.':
        '**CI。** 環境変数がジョブごとにランナーを選び、`~/.crossbind/config.json` には何も書き込まれません。',
    'iOS and macOS builds still compile with Xcode on the Mac under every runner; only their bridge steps go to the web runner. Your JavaScript never leaves the machine.':
        'iOS と macOS のビルドは、どのランナーでも引き続き Mac の Xcode でコンパイルされ、ブリッジの手順だけが web のランナーに送られます。JavaScript がマシンの外に出ることはありません。',
    'Apps for Android, Linux and Windows are the exception: `crossbind app` builds them only in the local Docker, under `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`.':
        'Android、Linux、Windows 向けのアプリは例外です：`crossbind app` はそれらを、`RUNNER=DOCKER_RUN` か `DOCKER_EXEC` のもとで、ローカルの Docker でしかビルドしません。',
    'crossbind cloud': 'crossbind cloud',
    'Sign in with Apple, Google or GitHub, and every toolchain image (web, android, linux and windows) builds on crossbind cloud:':
        'Apple、Google、GitHub のいずれかでサインインすると、すべてのツールチェーンのイメージ（web、android、linux、windows）が crossbind cloud でビルドします：',
    "`crossbind login` shows a code to enter on crossbind cloud's device page, [crossbind.dev/device](https://crossbind.dev/device/), where you sign in with Apple, Google or GitHub. Once you approve the code, the page shows a number to type at the terminal, which gets one try, so `crossbind login` needs a terminal. None of them is asked for a permission, and a GitHub account younger than 30 days signs in as a new account, with no build minutes until it is 30 days old. The token is kept in `~/.crossbind/credentials.json`, readable only by you, and stops working after 90 days unused. The cloud is used only while no runner address is set: setting one, for any image, keeps every image off the cloud.":
        '`crossbind login` は、crossbind cloud のデバイスページ [crossbind.dev/device](https://crossbind.dev/device/) で入力するコードを表示します。そのページでは Apple、Google、GitHub のいずれかでサインインします。コードを承認すると、ページにはターミナルで入力する番号が表示されます。入力は 1 回しか試せないので、`crossbind login` にはターミナルが必要です。いずれのサービスにも権限は求めません。作成から 30 日未満の GitHub アカウントは新しいアカウントとしてサインインし、作成から 30 日経つまでビルドの利用時間はありません。トークンは自分だけが読める `~/.crossbind/credentials.json` に保存され、90 日間使わないと無効になります。クラウドが使われるのは、ランナーのアドレスが設定されていない間だけです：どれか 1 つのイメージにでもアドレスを設定すると、すべてのイメージがクラウドを使わなくなります。',
    "**Time.** 60 build minutes a month per account, counted from a build's first step until a minute after its last. They reset on the 1st (UTC); `crossbind usage` shows them by image. An account made by signing in with Apple or Google gets them 30 days after it was made, or as soon as it links a GitHub account on its page.":
        '**時間。** アカウントごとに月 60 分のビルドの利用時間があり、ビルドの最初の手順から最後の手順の 1 分後までが数えられます。毎月 1 日（UTC）にリセットされ、`crossbind usage` がイメージごとに表示します。Apple か Google でサインインして作成したアカウントは、作成から 30 日後、またはアカウントのページで GitHub アカウントをリンクした時点で、利用時間を得ます。',
    "**Shared caps.** Everyone's build time together is capped per day and per month. When your minutes or a cap run out, steps stop with a message; `CROSSBIND_RUNNER=DOCKER_RUN` builds in the local Docker instead.":
        '**共有の上限。** 全員のビルド時間の合計には、1 日と 1 か月ごとの上限があります。自分の利用時間か上限を使い切ると、手順はメッセージを出して止まります。代わりに `CROSSBIND_RUNNER=DOCKER_RUN` でローカルの Docker でビルドできます。',
    '**Isolation.** Each account gets a microVM of its own per image, stopped and wiped a minute after its last step.':
        '**分離。** 各アカウントは、イメージごとに専用の microVM を使います。microVM は最後の手順の 1 分後に停止され、消去されます。',
    '**Network.** A cloud runner downloads from crates.io, ConanCenter and GitHub and reaches nothing else, so a Conan recipe whose sources live on another host, or a step that uploads, fails there.':
        '**ネットワーク。** クラウドのランナーは crates.io、ConanCenter、GitHub からダウンロードし、それ以外には接続しません。そのため、ソースが別のホストにある Conan のレシピや、アップロードする手順は、そこでは失敗します。',
    '**Versions.** The cloud runs the toolchain images of the current crossbind release; a crossbind that pins other images stops with `toolchain mismatch` until you upgrade.':
        '**バージョン。** クラウドは現在の crossbind のリリースのツールチェーンのイメージを実行します。ほかのイメージを固定している crossbind は、アップグレードするまで `toolchain mismatch` で止まります。',
    "The cloud keeps your GitHub id and name, or Apple's or Google's id for you, when you signed in, your tokens' hashes and how long your runners were up: no email, and none of your sources once a runner stops. `crossbind logout` revokes this machine's token (`--all` every machine's), and `crossbind account delete --yes` deletes the account; see [Privacy](/privacy/). The account's page, [crossbind.dev/login](https://crossbind.dev/login/), signs in with Apple, Google or GitHub, links the others and unlinks any but the last, lists the machines signed in and signs one or all of them out. `CLOUD_URL` in `~/.crossbind/config.json`, or `CROSSBIND_CLOUD_URL`, names another cloud.":
        'クラウドが保存するのは、GitHub の ID と名前、または Apple か Google が発行した ID、サインインした日時、トークンのハッシュ、ランナーが動いていた時間です：メールアドレスは保存せず、ランナーが止まればソースも残りません。`crossbind logout` はこのマシンのトークンを（`--all` ではすべてのマシンのトークンを）無効にし、`crossbind account delete --yes` はアカウントを削除します。[プライバシー](/privacy/)を参照してください。アカウントのページ [crossbind.dev/login](https://crossbind.dev/login/) では、Apple、Google、GitHub でサインインし、ほかの方法をリンクしたり、最後の 1 つ以外のリンクを解除したりでき、サインインしているマシンを一覧表示して、その 1 台またはすべてをサインアウトできます。`~/.crossbind/config.json` の `CLOUD_URL` か `CROSSBIND_CLOUD_URL` で、別のクラウドを指定できます。',
    'A runner of your own': '独自のランナー',
    'A runner is the toolchain image your crossbind pins, plus a small server that ships inside the CLI. Start one in the local Docker to try it, or to build for other machines:':
        'ランナーは、crossbind が固定しているツールチェーンのイメージと、CLI に同梱されている小さなサーバーでできています。試すため、またはほかのマシンのためにビルドするには、ローカルの Docker でランナーを起動します：',
    "`runner start` prints the next three commands, with its token. It listens on `127.0.0.1`; `--host 0.0.0.0` opens it to other machines over plain HTTP, so keep it on a network you trust or put TLS in front of it. `--role android`, `linux` or `windows` starts the other images, on ports 8788 to 8790; `runner delete` removes a runner. A runner holds every tool image its builds pin, such as Rust's, unless `--without <tool>` leaves one out (`runner start --without rust`); `/v1/health` lists them as `tools`. A step whose tool the runner lacks stops with `this runner has no rust tool`.":
        '`runner start` は、トークンとともに続く 3 つのコマンドを表示します。ランナーは `127.0.0.1` で待ち受けます。`--host 0.0.0.0` はほかのマシンに暗号化されていない HTTP で公開するので、信頼できるネットワークに置くか、前段に TLS を置いてください。`--role android`、`linux`、`windows` はほかのイメージをポート 8788～8790 で起動し、`runner delete` はランナーを削除します。ランナーは、`--without <tool>` で除外しない限り（`runner start --without rust`）、Rust のものなど、ビルドが固定するすべてのツールイメージを持ちます。`/v1/health` はそれらを `tools` として一覧表示します。ランナーにないツールを使う手順は `this runner has no rust tool` で停止します。',
    'To run one elsewhere, `crossbind runner init <platform>` writes a deploy folder and prints its steps with a new token:':
        '別の場所で実行するには、`crossbind runner init <platform>` がデプロイ用のフォルダーを書き出し、新しいトークンとともにその手順を表示します：',
    'Writes `Dockerfile` and `fly.toml`. One `performance-4x` machine with 16 GB, stopped when idle.':
        '`Dockerfile` と `fly.toml` を書き出します。16 GB の `performance-4x` マシン 1 台で、アイドル時には停止します。',
    'Writes `Dockerfile`, `wrangler.jsonc` and `src/worker.js`. A `standard-4` container, or 1 to 4 vCPUs with `--vcpu`; it sleeps a minute after the last step.':
        '`Dockerfile`、`wrangler.jsonc`、`src/worker.js` を書き出します。`standard-4` のコンテナー、または `--vcpu` で 1～4 vCPU。最後の手順の 1 分後にスリープします。',
    'Writes `env.yaml`. 4 vCPU and 8 GiB, one instance, scaled to zero when idle.':
        '`env.yaml` を書き出します。4 vCPU、8 GiB、インスタンス 1 つで、アイドル時にはゼロにスケールします。',
    'Writes `containerapp.yaml`. 4 vCPU and 8 GiB, one replica, scaled to zero about five minutes after the last request; it wakes slower than the others.':
        '`containerapp.yaml` を書き出します。4 vCPU、8 GiB、レプリカ 1 つで、最後のリクエストから約 5 分後にゼロにスケールします。ほかよりも起動が遅くなります。',
    'Only the Cloudflare deploy needs the local Docker: `wrangler deploy` builds the image there. Fly, Cloud Run and Azure start a machine for any request, even one without the token, so keep the address private; the Cloudflare Worker refuses such a request before the container wakes.':
        'ローカルの Docker が必要なのは Cloudflare へのデプロイだけです：`wrangler deploy` がそこでイメージをビルドします。Fly、Cloud Run、Azure は、トークンのないリクエストでもマシンを起動するので、アドレスは公開しないでください。Cloudflare Worker は、そのようなリクエストをコンテナーが起動する前に拒否します。',
    "**Fly.io.** App names are global, so the generated one carries a random part, which also keeps the address hard to guess. The first `fly deploy` takes minutes while Fly's builder pulls the toolchain image.":
        '**Fly.io。** アプリ名はグローバルなので、生成される名前にはランダムな部分が含まれ、これによってアドレスも推測しにくくなります。最初の `fly deploy` は、Fly のビルダーがツールチェーンイメージを取得する間、数分かかります。',
    '**Cloudflare.** Some networks refuse `workers.dev` names. A custom domain on a zone of the same account reaches the runner: add `"routes": [{ "pattern": "runner.example.com", "custom_domain": true }]` to `wrangler.jsonc`, and `"workers_dev": true` to keep the `workers.dev` address. `--vcpu` gives each vCPU the least memory Cloudflare allows, 3 GiB, and the most disk.':
        '**Cloudflare。** `workers.dev` の名前を拒否するネットワークもあります。同じアカウントのゾーンにあるカスタムドメインでもランナーに届きます：`wrangler.jsonc` に `"routes": [{ "pattern": "runner.example.com", "custom_domain": true }]` を追加し、`workers.dev` のアドレスも残すには `"workers_dev": true` を追加します。`--vcpu` は各 vCPU に、Cloudflare が許す最小のメモリ（3 GiB）と最大のディスクを割り当てます。',
    "**Google Cloud Run.** The runner gets a service account of its own that may read only its token secret, since a build step can ask the metadata server for the instance account's token, and the default compute account often holds broad roles. `--max 1` is the instance limit the regional CPU quota is checked against: a new project's 20 vCPU refuse an 8-vCPU service, which builds no faster than 4 anyway.":
        '**Google Cloud Run。** ビルドの手順はメタデータサーバーにインスタンスのアカウントのトークンを要求でき、既定の Compute Engine のアカウントは広いロールを持つことが多いので、ランナーには自身のトークンのシークレットしか読めない専用のサービスアカウントが割り当てられます。`--max 1` は、リージョンの CPU 割り当てと照合されるインスタンスの上限です：新しいプロジェクトの 20 vCPU では 8 vCPU のサービスは拒否されますが、いずれにせよ 4 vCPU より速くビルドできるわけではありません。',
    '**Azure Container Apps.** Creating the first environment can take a quarter of an hour, and a region may take no new customers. The consumption plan caps an app at 4 vCPU and 8 GiB. Long steps finish despite its 240-second request timeout: the runner answers at once and heartbeats every 15 seconds.':
        '**Azure Container Apps。** 最初の環境の作成には 15 分ほどかかることがあり、新しい顧客を受け付けないリージョンもあります。従量課金プランでは、アプリは 4 vCPU と 8 GiB までです。240 秒のリクエストタイムアウトがあっても、長い手順は完了します：ランナーはすぐに応答し、15 秒ごとにハートビートを送ります。',
    'How a build picks its runner': 'ビルドがランナーを選ぶ仕組み',
    '`RUNNER` in `~/.crossbind/config.json` decides where every toolchain step runs, and the `CROSSBIND_RUNNER` environment variable overrides it for one shell or CI job. `crossbind.config.js` has no runner setting; a project that should always build remotely sets the variables in the script that runs the build.':
        '`~/.crossbind/config.json` の `RUNNER` が、すべてのツールチェーンの手順を実行する場所を決め、環境変数 `CROSSBIND_RUNNER` が 1 つのシェルや CI のジョブについてそれを上書きします。`crossbind.config.js` にはランナーの設定はありません。常にリモートでビルドすべきプロジェクトは、ビルドを実行するスクリプトで変数を設定します。',
    'The default: a fresh container of the pinned image for each step.': '既定：手順ごとに、固定したイメージの新しいコンテナーを使います。',
    'In the long-lived container `crossbind docker create` made.': '`crossbind docker create` が作った、長期間動くコンテナーの中で。',
    'With the toolchain installed on the machine.': 'マシンにインストールされたツールチェーンで。',
    "On a runner: the image's own address, else the shared one; with no address set at all, crossbind cloud.":
        'ランナーで：イメージ自身のアドレス、なければ共有のアドレス。アドレスがまったく設定されていなければ crossbind cloud。',
    "Under `REMOTE` each toolchain image has its own address: a key of `~/.crossbind/config.json`, overridden by the environment variable of the same name with a `CROSSBIND_` prefix (`CROSSBIND_REMOTE_URL_WEB`). Tokens are secrets and never live in the file: each comes only from the variable paired with its address, so one image's token never reaches another image's runner.":
        '`REMOTE` では、各ツールチェーンのイメージが独自のアドレスを持ちます：`~/.crossbind/config.json` のキーで、`CROSSBIND_` を前に付けた同じ名前の環境変数（`CROSSBIND_REMOTE_URL_WEB`）で上書きされます。トークンはシークレットなので、ファイルには決して置きません：それぞれ、アドレスと対になる変数からだけ取得されるので、あるイメージのトークンが別のイメージのランナーに届くことはありません。',
    Address: 'アドレス',
    Token: 'トークン',
    'Steps it takes': '受け持つ手順',
    'wasm and wasi builds, and the bridge steps of every platform but android':
        'wasm と wasi のビルド、そして android 以外のすべてのプラットフォームのブリッジの手順',
    'android builds and their bridge steps': 'android のビルドとそのブリッジの手順',
    'linux and linuxmusl builds': 'linux と linuxmusl のビルド',
    'win32 builds': 'win32 のビルド',
    'every image without an address of its own': '独自のアドレスを持たないすべてのイメージ',
    'A step whose image has no address stops before anything is sent; it never falls back to the local Docker or to the cloud.':
        'イメージにアドレスのない手順は、何かを送る前に止まります。ローカルの Docker やクラウドにフォールバックすることはありません。',
    'A desktop build takes its bridges from the web image, so `-p linux` needs a web runner and a linux runner.':
        'デスクトップのビルドはブリッジを web のイメージから取得するので、`-p linux` には web のランナーと linux のランナーが必要です。',
    'Once per image, the build prints which runner its steps go to and which settings chose it.':
        'ビルドは、イメージごとに一度、手順がどのランナーに送られるかと、どの設定がそれを選んだかを表示します。',
    'For a single build, the environment does the same without touching `~/.crossbind/config.json`:':
        '1 回のビルドだけなら、環境変数で `~/.crossbind/config.json` に触れずに同じことができます：',
    'What travels': '送受信されるもの',
    'Each step is its own request, made only when the build runs that step; a step skipped because nothing changed sends nothing.':
        '各手順は個別のリクエストで、ビルドがその手順を実行するときにだけ送られます。何も変わっていないためにスキップされた手順は、何も送りません。',
    "**Up:** the folders the step reads under `paths.base`: native sources and headers, the `.crossbind` cache, the output folder, the dependencies' prebuilt and header folders, crossbind's assets, and any file the command line names. JavaScript and TypeScript files, `.env` and `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` and `.git` never leave.":
        '**アップロード：** 手順が読み込む `paths.base` の下のフォルダー：ネイティブのソースとヘッダーファイル、`.crossbind` のキャッシュ、出力フォルダー、依存関係のビルド済みフォルダーとヘッダーファイルのフォルダー、crossbind のアセット、そしてコマンドラインが指定するファイル。JavaScript と TypeScript のファイル、`.env` と `.env.*`、`.npmrc`、`.yarnrc`、`.yarnrc.yml`、`.netrc`、`node_modules`、`.git` が外に出ることはありません。',
    '**Once:** the runner keeps files by their hash and asks only for what it lacks, so an unchanged file never travels twice, and a cut-off upload resumes.':
        '**一度だけ：** ランナーはファイルをハッシュで保持し、足りないものだけを要求するので、変わっていないファイルが 2 回送られることはなく、途切れたアップロードは再開されます。',
    '**Down:** what the step created or changed in the cache and output folders, checked by hash; files it deleted are deleted locally too. Nothing else is written: not outside the output folders the step declared, not into a cargo or Conan store the machine already holds, and not through a link that leads out of the project. Cargo `target` folders stay on the runner; only the release static libraries come back.':
        '**ダウンロード：** 手順がキャッシュと出力のフォルダーで作成または変更したもので、ハッシュで確認されます。手順が削除したファイルはローカルでも削除されます。それ以外は何も書き込まれません：手順が宣言した出力フォルダーの外にも、マシンがすでに持つ cargo や Conan のストアにも、プロジェクトの外に通じるリンクを通じても書き込みません。Cargo の `target` フォルダーはランナーに残り、リリースの静的ライブラリだけが戻ってきます。',
    'Versions, security and limits': 'バージョン、セキュリティ、制限',
    'A runner serves the toolchain of the crossbind that started or generated it. After upgrading crossbind, run `runner delete` and `runner start` again, or rerun `runner init` and redeploy; until then builds stop with `toolchain mismatch`.':
        'ランナーは、それを起動または生成した crossbind のツールチェーンを提供します。crossbind をアップグレードした後は、`runner delete` と `runner start` をもう一度実行するか、`runner init` をやり直して再デプロイしてください。それまでは、ビルドは `toolchain mismatch` で止まります。',
    "A runner runs any command a token holder sends, with internet access, and keeps what earlier builds left: treat the token like a deploy key. Build steps run as the runner's own unprivileged user: they cannot change the toolchain, but a malicious build script can change the caches the runner keeps for later builds and read its token. Restart the runner after building something you do not trust; `RUNNER=DOCKER_RUN` starts every local step in a fresh container.":
        'ランナーは、トークンを持つ人が送るどんなコマンドもインターネットにアクセスできる状態で実行し、以前のビルドが残したものを保持します：トークンはデプロイキーのように扱ってください。ビルドの手順はランナー専用の権限のないユーザーとして実行されます：ツールチェーンは変更できませんが、悪意のあるビルドスクリプトは、ランナーが後のビルドのために保持するキャッシュを変更したり、トークンを読んだりできます。信頼できないものをビルドした後はランナーを再起動してください。`RUNNER=DOCKER_RUN` は、ローカルの各手順を新しいコンテナーで開始します。',
    'A runner refuses to start without a token of at least 16 characters, checks it in constant time on every request but `GET /v1/health`, and syncs files only inside its mount folders. The client follows no redirect and warns when an address is plain http to another machine.':
        'ランナーは 16 文字以上のトークンがないと起動を拒否し、`GET /v1/health` 以外のすべてのリクエストで一定時間でトークンを確認し、マウントしたフォルダーの中でだけファイルを同期します。クライアントはリダイレクトに従わず、アドレスが別のマシンへの暗号化されていない http の場合は警告します。',
    'A runner runs one step at a time, so concurrent builds queue. Its disk is a cache: a container started fresh takes its inputs again.':
        'ランナーは一度に 1 つの手順しか実行しないので、同時のビルドは順番待ちになります。ランナーのディスクはキャッシュです：新しく起動したコンテナーは入力をもう一度受け取ります。',
    "C and C++ outputs match a local build byte for byte. Rust archives built on an amd64 runner differ from ones built on arm64: a crate's metadata hash includes the machine that compiled it.":
        'C と C++ の出力は、ローカルのビルドとバイト単位で一致します。amd64 のランナーでビルドした Rust のアーカイブは、arm64 でビルドしたものとは異なります：クレートのメタデータのハッシュには、コンパイルしたマシンが含まれるからです。',
    'Full reference, with the protocol: [crossbind runner](/reference/cli/runner/).':
        'プロトコルを含む完全なリファレンス：[crossbind runner](/reference/cli/runner/)。',
};
