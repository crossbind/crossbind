// The guide's "CLI" page (src/guide/pages/cli.js) in Japanese, keyed by its English.
export default {
    CLI: 'CLI',
    'Every crossbind command and its options.': 'crossbind のすべてのコマンドとそのオプション。',
    'The `crossbind` command builds native code, builds and opens apps, and manages extensions, licenses, build containers and settings. Bundler plugins and React Native run `crossbind build` for you.':
        '`crossbind` コマンドは、ネイティブコードをビルドし、アプリをビルドして開き、拡張機能、ライセンス、ビルドコンテナー、設定を管理します。バンドラープラグインと React Native は、`crossbind build` を自動で実行します。',
    'Commands at a glance': 'コマンドの概要',
    Command: 'コマンド',
    Does: '内容',
    'compiles the project': 'プロジェクトをコンパイルする',
    'builds an app, opens it on the dev server, or makes the key pair for its updates':
        'アプリをビルドする、開発サーバーで開く、またはアップデート用の鍵ペアを作る',
    'installs an extension and adds it to `crossbind.config.js`': '拡張機能をインストールし、`crossbind.config.js` に追加する',
    'lists the licenses of the native dependencies': 'ネイティブの依存関係のライセンスを一覧表示する',
    'deletes the dependencies built from source': 'ソースからビルドした依存関係を削除する',
    'manages the toolchain containers': 'ツールチェーンのコンテナーを管理する',
    'starts, removes or scaffolds build runners': 'ビルドのランナーを起動、削除、または生成する',
    'checks this machine and the project for what a build needs': 'ビルドに必要なものがこのマシンとプロジェクトにそろっているかをチェックする',
    'your crossbind cloud account': 'crossbind cloud のアカウント',
    'the machine settings in `~/.crossbind/config.json`': '`~/.crossbind/config.json` のマシンの設定',
    'Run it from a package script or with `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` and `--version` (`-V`) work anywhere; the other commands need a project in the current folder. `--help` after a command lists its options. Set `DEBUG=1` to see the whole error of a failure.':
        'パッケージのスクリプトから、または `npx crossbind` で実行します。`doctor`、`login`、`logout`、`usage`、`account`、`config`、`--version`（`-V`）はどこでも動きますが、ほかのコマンドには現在のフォルダーにプロジェクトが必要です。コマンドの後に `--help` を付けると、そのオプションが一覧表示されます。失敗したときのエラーの全体を見るには、`DEBUG=1` を設定します。',
    build: 'build',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`、`wasi`、`android`、`ios`、`darwin`、`linux`、`linuxmusl`、`win32`、またはこのマシンのデスクトップのプラットフォームを表す `host`。',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`、`wasi`、`android`、`ios`。デスクトップのプラットフォームは指定した場合にだけビルド',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`、`wasm64`、`arm64-v8a`、`x86_64`、`iphoneos`、`iphonesimulator`、`arm64`、`x64` のいずれか。',
    'every arch but `wasm64`': '`wasm64` 以外のすべてのアーキテクチャ',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st`（シングルスレッド）か `mt`（マルチスレッド）。',
    both: '両方',
    '`release` or `debug`.': '`release` か `debug`。',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        '作るバイナリ：`browser`、`edge`、`node`、`native`、`wasi`、`http`、`app`。下記を参照してください。',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`crossbind.config.js` の `target.runtimeEnv`。なければアーカイブのみ',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        '`all` の依存関係、または指定したもの（コンマ区切り）を、ソースから `.crossbind/deps/` にビルドします。`CROSSBIND_REBUILD_DEPS` も同じことをします。',
    'the prebuilt dependencies': 'ビルド済みの依存関係',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        'アプリの JavaScript がインポートするものを `browser` モジュールに JavaScript にバインドし、`browser/imports.json` を書き出します。playground のように、インポートを自分で解決するページ向けです。バンドラーを使う場合はプラグインがこれを行います。',
    'a `browser` module binds only the headers in `paths.native`': '`browser` モジュールは `paths.native` のヘッダーファイルだけをバインド',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        'リストを取るオプションは、コンマ区切りでも繰り返しでも指定できます：`-p darwin,linux` または `-p darwin -p linux`。すべての組み合わせがあるわけではありません：`android`、`ios`、デスクトップのプラットフォームは `mt` でしかビルドせず、`wasi` と `edge` はシングルスレッドで、`ios` と `darwin` は Mac でしかビルドしません（ほかの場所ではスキップされます）。',
    'What `-e` makes on each platform:': '各プラットフォームで `-e` が作るもの：',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        '`wasm` では：`browser`、`edge`、`node` が、それぞれモジュールとそのローダーを作ります。',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        'デスクトップのプラットフォームでは：`node` は Node-API のアドオンを、`native` は実行可能ファイルを作ります。',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        '`wasi` では：`wasi` はコマンドを、`http` は wasi:http のコンポーネントを作ります。',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        'どのアプリのプラットフォームでも：`app` はページのないアプリを作り、ページは `app build` が追加します。`darwin`、`linux`、`win32` ではアプリそのもの、`ios` と `android` では Xcode や Gradle のプロジェクトです。',
    'Android and iOS take no other value: React Native links their archives.':
        'Android と iOS はほかの値を取りません：React Native がそのアーカイブをリンクします。',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        '詳しくは[ブラウザー](/guide/browser/)、[Node.js](/guide/node/)、[実行可能ファイル](/guide/executables/)を参照してください。',
    '**What it touches:**': '**影響する範囲：**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        '各手順は、固定したツールチェーンのイメージのコンテナーの中か、[リモートビルド](/guide/remote-builds/)が送る先で実行されます。`ios` と `darwin` は Mac の Xcode でコンパイルします。',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        '`.crossbind/` のキャッシュ、出力フォルダー（`paths.output`、既定では `.crossbind/build`）、`~/.crossbind/cache/` の共有キャッシュに書き込みます。共有キャッシュは、ビルドが実行されていなければいつでも削除でき、その後 `DOCKER_EXEC` のコンテナーは作り直されます。',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        'Conan のパッケージやクレートを使うプロジェクトでは、設定の隣に `conan.lock` と `crossbind.cargo.lock` ができます。',
    'It downloads the crates, Conan packages and sources a build needs.': 'ビルドに必要なクレート、Conan のパッケージ、ソースをダウンロードします。',
    app: 'app',
    'Opens the app on the dev server. Editing the page reloads it; editing native code rebuilds the host and opens the app again.':
        '開発サーバーでアプリを開きます。ページを編集すると再読み込みし、ネイティブコードを編集するとホストを再ビルドしてアプリを開き直します。',
    'Opens an iOS app on the connected iPhone or iPad, or the one named, instead of the Simulator.':
        'iOS アプリを、Simulator の代わりに、接続した iPhone や iPad、または指定したデバイスで開きます。',
    'Builds the page and the host and writes the app to `dist/`.': 'ページとホストをビルドし、アプリを `dist/` に書き出します。',
    "Says which keys sign the app and where each is kept. `app key upload` makes this machine's upload key for Google Play; `app key updater` prints a new key pair for a desktop app's updates: the public key for `updater({ publicKey })`, the private key for `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built.":
        'どの鍵がアプリに署名し、それぞれがどこに保存されているかを示します。`app key upload` はこのマシンの Google Play 用のアップロード鍵を作り、`app key updater` はデスクトップアプリのアップデート用の新しい鍵ペアを表示します：公開鍵は `updater({ publicKey })` 用、秘密鍵はアプリをビルドする場所の `CROSSBIND_UPDATER_PRIVATE_KEY` 用です。',
    "`app` runs the project's tool, with `crossbind()` in its config: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup or Rolldown, or the command `app({ build })` names in `crossbind.config.js`, as an esbuild or Bun script. `-p` is `macos`, `linux`, `windows`, `ios` or `android`; without it, crossbind takes `CROSSBIND_APP_PLATFORM`, else this machine's desktop platform. The tool's own options, such as `--port` or `--mode`, pass through to it.":
        '`app` は、設定に `crossbind()` があるプロジェクトのツールを実行します：Vite、Rsbuild、Rspack、webpack、Next.js、Rollup、Rolldown、または esbuild や Bun のスクリプトのように `crossbind.config.js` の `app({ build })` が指定するコマンド。`-p` は `macos`、`linux`、`windows`、`ios`、`android` のいずれかで、指定しなければ crossbind は `CROSSBIND_APP_PLATFORM` を、それもなければこのマシンのデスクトップのプラットフォームを使います。`--port` や `--mode` のようなツール自身のオプションは、そのままツールに渡されます。',
    "What each platform's build writes is listed in [Apps](/guide/apps/#develop). `app build -p android` signs with this machine's debug key, or with the upload key `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` and `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` name, and then also writes `dist/<name>-android.aab`, the bundle Google Play takes.":
        '各プラットフォームのビルドが書き出すものは[アプリ](/guide/apps/#develop)にあります。`app build -p android` は、このマシンのデバッグ鍵か、`CROSSBIND_ANDROID_KEYSTORE`、`CROSSBIND_ANDROID_KEY_ALIAS`、`CROSSBIND_ANDROID_KEYSTORE_PASSWORD` が指定するアップロード鍵で署名し、後者の場合は Google Play が受け付けるバンドル `dist/<name>-android.aab` も書き出します。',
    "**What it touches:** Linux, Windows and Android apps build in the pinned Docker images, so they need `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`. Android's Gradle caches stay in `~/.crossbind/cache/android/` and its debug key in `~/.crossbind/android/`. An Android app opens through this machine's `adb`, which crossbind does not install. With `--device`, Xcode signs the app for its team with an account Xcode is signed in to, and registers the device with that team.":
        '**影響する範囲：** Linux、Windows、Android のアプリは固定した Docker イメージの中でビルドされるので、`RUNNER=DOCKER_RUN` か `DOCKER_EXEC` が必要です。Android の Gradle のキャッシュは `~/.crossbind/cache/android/` に、デバッグ鍵は `~/.crossbind/android/` に残ります。Android アプリはこのマシンの `adb` を通して開かれますが、crossbind はこれをインストールしません。`--device` を付けると、Xcode はサインインしているアカウントでチーム向けにアプリに署名し、デバイスをそのチームに登録します。',
    add: 'add',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        '拡張機能のパッケージ（名前、`name@version`、またはパス）をプロジェクトのパッケージマネージャーでインストールし、`crossbind.config.js` の `extensions` に追加します。ライブラリは、プロジェクトがビルドするプラットフォーム、または `-p` で指定したプラットフォーム向けのパッケージとともに入ります。同じパッケージで再実行しても何も変わりません。Windows では、名前やパスにスペース、引用符、その他シェルが解釈する文字を含められません。',
    licenses: 'licenses',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        '同梱される各ネイティブの依存関係を、SPDX のライセンス、ネイティブのバージョン、ソースの URL とともに表示し、コピーレフトのものには `!` を付けます。ファイルを書き出すのは、オプションで求めた場合だけです。',
    'Writes a third-party notices file in Markdown.': 'サードパーティのライセンス表示のファイルを Markdown で書き出します。',
    'Writes a CycloneDX SBOM.': 'CycloneDX の SBOM を書き出します。',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`、またはパッケージの `crossbind.provenance.sbom` のパス',
    'Writes the list with each license text.': '各ライセンスの本文を含む一覧を書き出します。',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'ライセンスのフィールドがない場合や有効な SPDX でない場合は、0 以外で終了します。`-e` を付けると、同梱されるランタイムのライセンスが求める表示がバイナリにない場合も同様です。',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'そのプラットフォームのバイナリが、パッケージのグラフ以外に静的にリンクするものを追加します：同梱されたコピーとツールチェーンのランタイム。',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        '`--platform` 向けのアドオンが組み込む crossbind のランタイムを追加します。`--platform` がなければ、ローダーが同梱するものを追加します。',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        '`--platform` が指定するアプリについて、アプリがパッケージ以外に持つものを追加します：crossbind のランタイム、Hermes、JSI の `jsi.cpp`、webview/webview。',
    "Adds musl's libc, which a static musl executable links.": '静的な musl の実行可能ファイルがリンクする musl の libc を追加します。',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        '`-e node` と一緒に：Node-API のパッケージの `LICENSE`、`sbom.cdx.json`、`package.json` の license フィールドを書き出します。',
    'clean-deps': 'clean-deps',
    '`crossbind clean-deps [names...]` deletes the dependencies `--rebuild-deps` built from source (`.crossbind/deps/`), or only the ones named. The next build uses their prebuilt archives again.':
        '`crossbind clean-deps [names...]` は、`--rebuild-deps` がソースからビルドした依存関係（`.crossbind/deps/`）を、または指定したものだけを削除します。次のビルドでは、再びビルド済みのアーカイブが使われます。',
    docker: 'docker',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'ツールチェーンのイメージとプロジェクトごとに 1 つのコンテナー。`[image]` は `web`（既定）、`android`、`android-app`、`linux`、`windows` のいずれかです。',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        '`RUNNER=DOCKER_EXEC` が手順を実行する、長期間動くコンテナーを作成する',
    'starts it': '起動する',
    'stops it': '停止する',
    'removes it': '削除する',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'ビルドの手順と同じように、web のイメージの中でプログラムを 1 つ `.crossbind/build` で実行する',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        '既定の `RUNNER=DOCKER_RUN` では、どれも必要ありません：手順ごとに、固定したイメージの新しいコンテナーを起動します。',
    runner: 'runner',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        'ローカルの Docker で `crossbind-local-runner-<role>` を起動し、ビルドをそこに向けるコマンドを表示します。',
    'Stops and removes that container.': 'そのコンテナーを停止して削除します。',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        '`fly`、`cloudflare`、`cloudrun`、`azure` のいずれか向けのデプロイ用フォルダーを書き出し、新しいトークンとともにその手順を表示します。何も起動しません。',
    'Their options:': 'オプション：',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        'ランナーが持つツールチェーン：`web`、`android`、`linux`、`windows` のいずれか。すべてのランナーのコマンドが受け付けます。',
    '`start`: the port it listens on.': '`start`：待ち受けるポート。',
    '8787 to 8790, by role': '役割に応じて 8787～8790',
    '`start`: the address it listens on.': '`start`：待ち受けるアドレス。',
    '`start`: the token builds send to it.': '`start`：ビルドが送るトークン。',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`、なければ新しいトークン',
    '`init`: the folder to write.': '`init`：書き出すフォルダー。',
    '`init` for `cloudflare` only: 1 to 4 vCPUs.': '`cloudflare` 向けの `init` のみ：1～4 vCPU。',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        'ビルドがランナーを使う方法：[リモートビルド](/guide/remote-builds/#own-runner)。',
    doctor: 'doctor',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'crossbind のビルドに必要なものが、このマシンと現在のフォルダーのプロジェクトにそろっているかをチェックします。対象は Node、Docker（または `RUNNER=REMOTE` のランナー）、Mac では Xcode、CMake、`@crossbind/bridge-tools`、プロジェクトの設定と拡張機能が読み込めるか、アプリではそのツール、`adb`、各インストーラーに必要なものです。拡張機能は独自のチェックを加えられます。たとえば `@crossbind/extension-conan` は `PATH` 上の `conan` をチェックします。',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'チェックごとに 1 行を表示します。成功すれば `✓`、一部のビルドを止める警告なら `!`、ビルドを止める問題なら `✗` で、警告と問題には対処法が添えられます。問題があれば終了コード 1 で終了します。何も尋ねず何も変更しないので、CI でも実行できます。プロジェクトの外ではマシンだけをチェックします。ストアとアプリに署名する鍵については、`crossbind app store` と `crossbind app key` を実行してください。',
    'login, logout, usage, account': 'login, logout, usage, account',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'crossbind cloud にサインインします：表示されたコードを、Apple、Google、GitHub のいずれかでサインインした crossbind.dev/device で入力し、ページに表示される番号をターミナルで入力するので、ターミナルが必要です。トークンは `~/.crossbind/credentials.json` に保存されます。',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'このマシンのトークンを削除し、無効にします。`--all` は、アカウントにサインインしているすべてのマシンのトークンを無効にします。',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        '今月のイメージごとのクラウドビルドの利用時間と残り、そして今日のプレイグラウンドのコンパイルの残り回数。',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'アカウントを削除し、すべてのマシンをサインアウトします。`--yes` がなければ何も削除しません。',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'これらは `CLOUD_URL` と通信します：`~/.crossbind/config.json` や `CROSSBIND_CLOUD_URL` が別のものを指定しない限り `https://api.crossbind.dev` です。上限と、クラウドが保存するもの：[リモートビルド](/guide/remote-builds/#cloud)。',
    config: 'config',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        '`<key>` と、名前にそれを含むすべてのキーについて、値と既定値を表示します。',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        '`~/.crossbind/config.json` のキーを設定します。不明なキーは拒否されます。',
    'Removes a key, so its default applies again.': 'キーを削除し、既定値が再び適用されるようにします。',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'マシンの設定を表示します（`system`、既定）。`all` はプロジェクトの解決済みの設定も加え、`project` はそれだけを表示するので、どちらにもプロジェクトが必要です。',
    'Lists every key with its description and default.': 'すべてのキーを、説明と既定値とともに一覧表示します。',
    'The keys:': 'キー：',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'ツールチェーンの手順を実行する場所：`DOCKER_RUN`、`DOCKER_EXEC`、`LOCAL`、`REMOTE` のいずれか。環境変数：`CROSSBIND_RUNNER`。',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        '`RUNNER=REMOTE` のランナーのアドレス。環境変数：`CROSSBIND_` を前に付けた同じ名前。',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'アカウントのコマンドとクラウドビルドが使う crossbind cloud。環境変数：`CROSSBIND_CLOUD_URL`。',
    'The Xcode development team iOS builds sign with.': 'iOS のビルドが署名に使う Xcode の開発チーム。',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        '`RUNNER=LOCAL` での WASI のビルドに使う、ローカルの wasi-sdk（34 以降）。環境変数：`CROSSBIND_WASI_SDK_PATH`。',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        '固定したイメージを取得するレジストリのプレフィックス。リリースのダイジェストはそのままです。環境変数：`CROSSBIND_REGISTRY_MIRROR`。',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        '固定したイメージの代わりに使うイメージ。リリースのダイジェストがないと、ビルドは再現できなくなります。環境変数：`CROSSBIND_IMAGE_WEB` など。',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'ランナーのトークンはキーではありません：`CROSSBIND_TOKEN` と `CROSSBIND_TOKEN_<IMAGE>` は環境変数からだけ取得されます。',
    'npm create crossbind': 'npm create crossbind',
    'A separate package, `create-crossbind`, scaffolds a project from a template. It asks for a name, a folder and a template, and arguments answer in order: `<dir> <group> <framework|variant> [<variant>]`. The groups are Web, Mobile, Desktop, Backend, Cloud, Native, Library and Extension; `-- --help` lists every template. It writes the folder and prints the next steps; it installs nothing.':
        '別のパッケージ `create-crossbind` が、テンプレートからプロジェクトを生成します。名前、フォルダー、テンプレートを尋ね、引数が順にそれに答えます：`<dir> <group> <framework|variant> [<variant>]`。グループは Web、Mobile、Desktop、Backend、Cloud、Native、Library、Extension で、`-- --help` がすべてのテンプレートを一覧表示します。フォルダーを書き出して次の手順を表示しますが、何もインストールしません。',
};
