// The reference's "Publishers, installers, commands and keys" page (src/reference/pages/extension-api/publishers.js) in Japanese, keyed by its English.
export default {
    'Publishers, installers, commands and keys': 'パブリッシャー、インストーラー、コマンド、鍵',
    'How an extension adds a store, an installer, commands of crossbind app and keys.':
        '拡張機能がストア、インストーラー、crossbind app のコマンド、鍵を追加する方法。',
    'What an extension adds to shipping an app: a store it publishes to, an installer, commands of `crossbind app` and the keys they use.':
        '拡張機能がアプリの配布に追加するもの：公開先のストア、インストーラー、`crossbind app` のコマンド、そしてそれらが使う鍵。',
    Publishers: 'パブリッシャー',
    "An extension's `publisher` sends the app to a store: `crossbind app upload <name>` runs it, with the extension's name, to the store's testers, and `crossbind app release <name>` puts out to everyone what they have. crossbind's own `google-play`, `app-store`, `microsoft-store` and `github` are publishers of this kind, which use the same [`api`](/reference/extension-api/api/#the-api) alone, and an extension `extensions` lists under one of their names, with a publisher, replaces it; one with an `app` alone leaves it as it is.":
        '拡張機能の `publisher` はアプリをストアに送ります：`crossbind app upload <name>` は拡張機能の名前でそれを実行してストアのテスターに送り、`crossbind app release <name>` はテスターが持つものを全員に公開します。crossbind 自身の `google-play`、`app-store`、`microsoft-store`、`github` はこの種類のパブリッシャーで、同じ [`api`](/reference/extension-api/api/#the-api) だけを使います。`extensions` がそれらのいずれかの名前で並べる拡張機能は、パブリッシャーを持つ場合はそれを置き換え、`app` だけを持つ場合はそのまま残します。',
    'The platform of the apps it takes: `android`, `ios`, `macos`, `linux`, `windows`, or `desktop` for the last three; or a list of them.':
        '受け付けるアプリのプラットフォーム：`android`、`ios`、`macos`、`linux`、`windows`、または最後の 3 つを表す `desktop`。あるいはそれらのリスト。',
    "True for the store an upload of its platforms goes to where it names none, or the list of those of them it does: the last that says so, an app's after crossbind's, whose `google-play` does for Android and `app-store`, `['ios']`, for iOS alone of its two.":
        "名前を指定しないアップロードがそのプラットフォームで送られる先のストアでは true、またはそうなるプラットフォームのリスト：最後にそう指定したものが優先され、アプリのものは crossbind のものの後になります。crossbind の `google-play` は Android でそう指定し、`app-store` は 2 つのプラットフォームのうち iOS だけについて `['ios']` と指定します。",
    "The name the store goes by in crossbind's messages; the extension's name without it.":
        'crossbind のメッセージでのストアの呼び名。指定しなければ拡張機能の名前です。',
    "The options it takes after its name, by camelCase names the command line writes in `--kebab-case`: `{ help }` for a flag, which is true or false, and `{ help, value, default }` for one that takes a value, which `value` names as `'<channel>'`. `platform`, `help` and `version` are the command's own, and those of the Vite build the upload runs, as `mode` and `debug`, are Vite's, so no publisher takes their names; two publishers of one upload take an option of one name alike.":
        "名前の後に受け付けるオプション。キャメルケースの名前で、コマンドラインでは `--kebab-case` で書きます：true か false のフラグには `{ help }`、値を取るオプションには `{ help, value, default }` で、`value` は `'<channel>'` のように値を示します。`platform`、`help`、`version` はコマンド自身のもので、`mode` や `debug` のような、アップロードが実行する Vite のビルドのものは Vite のものなので、どのパブリッシャーもそれらの名前を使いません。1 回のアップロードの 2 つのパブリッシャーは、同じ名前のオプションを同じように受け取ります。",
    'The publisher it comes after: the upload runs that one first, from the same build. A publisher after another takes no `build`, `buildNumber` or `buildEnv`, and asks for no other build.':
        'その後に続く先のパブリッシャー：アップロードは同じビルドから、そちらを先に実行します。別のパブリッシャーの後に続くパブリッシャーは、`build`、`buildNumber`、`buildEnv` を持たず、別のビルドを求めません。',
    'True where its `release` reaches a share of the users at first, as `--rollout` asks. A release with `--rollout` below 100 stops before any store releases where one of its stores has none.':
        '`--rollout` が求めるように、その `release` が最初にユーザーの一部に届く場合は true。`--rollout` が 100 未満のリリースは、ストアの 1 つが段階的公開を持たない場合、どのストアも公開する前に停止します。',
    "The changes the upload's build makes to `crossbind.config.js`, the app's other builds keeping it as it is: a JSON merge patch of its export, in which objects merge, `null` removes a key and any other value takes the place of the one there. `{ app: { updater: null } }` builds the app without its updater, as a store that updates apps itself takes it, and signs no update whatever `CROSSBIND_UPDATER_PRIVATE_KEY` holds.":
        'アップロードのビルドが `crossbind.config.js` に加える変更で、アプリのほかのビルドはそれをそのまま保ちます：そのエクスポートの JSON Merge Patch で、オブジェクトはマージされ、`null` はキーを削除し、それ以外の値はそこにある値を置き換えます。`{ app: { updater: null } }` は、アプリを自ら更新するストアが受け付けるように、アップデーターなしでアプリをビルドし、`CROSSBIND_UPDATER_PRIVATE_KEY` が何を持っていてもアップデートに署名しません。',
    'All the store needs, before the build: `{ missing }` lists what is not there, and `{ session }` is what the steps after it get. On a terminal, `api.isGuided`, it may ask for what is missing and set it up.':
        'ビルドの前に、ストアが必要とするものすべて：`{ missing }` は足りないものを挙げ、`{ session }` は後のステップが受け取るものです。ターミナルでは（`api.isGuided`）、足りないものを尋ねてセットアップすることがあります。',
    "The build number, a whole number from 1 to 2100000000, as both stores take, which the build gets as `CROSSBIND_APP_BUILD_NUMBER`, or null for the app's own.":
        'ビルド番号。両方のストアが受け付ける 1 から 2100000000 までの整数で、ビルドはそれを `CROSSBIND_APP_BUILD_NUMBER` として受け取ります。アプリ自身のものを使う場合は null です。',
    "Variables the build runs with beside crossbind's; one set to `undefined` is left out.":
        'crossbind のものに加えてビルドが使う変数。`undefined` にしたものは除かれます。',
    "Sends what the build made to the store's testers, changing nothing its users see. It returns `{ isRebuildAsked: true }` for another build, after which it runs again, four builds in all at most, or `{ published }`: what it put out, which a publisher after it gets as `published`.":
        'ビルドが作ったものをストアのテスターに送り、ユーザーに見えるものは何も変えません。別のビルドを求める場合は `{ isRebuildAsked: true }` を返し、その後もう一度実行されます（全部で最大 4 回のビルド）。そうでなければ `{ published }` を返します：公開したもので、後に続くパブリッシャーは `published` としてそれを受け取ります。',
    "Puts out to everyone what the store's testers have, with no build, and the page `store/` holds with it, as `crossbind app release` runs it for each platform the publisher takes, or the one `-p` names. `api.options.rollout` is the share of the users it reaches at first, a percent below 100, or null for all of them. It returns `{ missing }` as `send` does.":
        'ビルドを行わずに、ストアのテスターが持つものを、`store/` にあるページとともに全員に公開します。`crossbind app release` は、パブリッシャーが受け付ける各プラットフォーム、または `-p` が指定するプラットフォームについてこれを実行します。`api.options.rollout` は最初に届くユーザーの割合で、100 未満のパーセント、または全員なら null です。`send` と同じく `{ missing }` を返します。',
    "Sends the store's page, the listing, screenshots and settings the project's `store/` folder holds, with no build, as `crossbind app store --send` runs it for each platform the publisher takes, or the one `-p` names. It returns `{ missing }` for what is not there, which the command names with every other store's at once, and asks for it and sets it up on a terminal, `api.isGuided`, as `check` does.":
        'ビルドを行わずに、ストアのページ（プロジェクトの `store/` フォルダーにある掲載情報、スクリーンショット、設定）を送ります。`crossbind app store --send` は、パブリッシャーが受け付ける各プラットフォーム、または `-p` が指定するプラットフォームについてこれを実行します。足りないものには `{ missing }` を返し、コマンドはほかのすべてのストアのものと一緒にそれをまとめて示します。`check` と同じく、ターミナルでは（`api.isGuided`）それを尋ねてセットアップします。',
    'What the store has of the app now, as lines `crossbind app store` writes under its guide: it asks for nothing, and tells with the credentials an upload takes where they are at hand, or how to see it where they are not. A failure is written as a line of its own.':
        'ストアが現在持っているアプリの情報。`crossbind app store` がガイドの下に書き出す行です：何も尋ねず、アップロードが使う認証情報が手元にあればそれを使って示し、なければ確認方法を示します。失敗は独立した 1 行として書き出されます。',
    "What `crossbind app store` says of the store, with no build and no credentials: `{ uploads, sends, releases, problems, where, steps }`, the lines of what an upload sends, of what `--send` sends and of what a release puts out, every problem the store would refuse of the project's files, where the steps are done, and the steps only the store's own site takes, once for the app, each `{ text, url, details }`, its details a list of lines. A store whose publisher has none is left out of `crossbind app store`.":
        'ビルドも認証情報もなしに、`crossbind app store` がストアについて示すもの：`{ uploads, sends, releases, problems, where, steps }` で、アップロードが送るもの、`--send` が送るもの、リリースが公開するものの行、プロジェクトのファイルのうちストアが拒否するであろうすべての問題、ステップを行う場所、そしてストア自身のサイトでしか行えない、アプリにつき一度のステップです。各ステップは `{ text, url, details }` で、details は行のリストです。パブリッシャーがこれを持たないストアは `crossbind app store` から除かれます。',
    "All but `platform` and `upload` are optional. A step that fails with a message not crossbind's own stops the upload with one that names the publisher and the step, as `demo-store's check failed: …`.":
        "`platform` と `upload` 以外はすべて省略できます。crossbind 自身のものではないメッセージで失敗したステップは、`demo-store's check failed: …` のように、パブリッシャーとステップを示すメッセージでアップロードを停止させます。",
    'An upload': 'アップロード',
    '`crossbind app upload demo-store --channel stable --mode staging`:':
        '`crossbind app upload demo-store --channel stable --mode staging` は：',
    "finds the publisher, after those it comes after, and says so of one an extension lists in the place of crossbind's own;":
        'パブリッシャーを、その前に実行するものに続けて見つけ、crossbind 自身のものの代わりに拡張機能が並べたパブリッシャーについては、その旨を示します',
    "builds for the platform `-p` names, else the publisher's only one, else `CROSSBIND_APP_PLATFORM`'s, else this machine's desktop one for a store of desktop apps alone, else each one it takes, one after the other, as `app-store`'s iOS, then macOS;":
        '`-p` が指定するプラットフォーム、なければパブリッシャーの唯一のプラットフォーム、なければ `CROSSBIND_APP_PLATFORM` のもの、なければデスクトップアプリだけのストアではこのマシンのデスクトップのもの、それもなければ受け付ける各プラットフォームを順に（`app-store` なら iOS、次に macOS）ビルドします',
    "takes each publisher's options from the command line, after the store's name: one of another store's is refused, naming whose it is, and any other goes on to Vite, as `--mode` does;":
        'ストアの名前の後のコマンドラインから、各パブリッシャーのオプションを受け取ります：別のストアのオプションは、どのストアのものかを示して拒否され、それ以外は `--mode` と同じく Vite に渡されます',
    "runs the first publisher's `build`, then every `check`, for each platform before the first build: without a terminal, as in CI, every missing piece is named at once;":
        '最初のビルドの前に、各プラットフォームについて、最初のパブリッシャーの `build`、次にすべての `check` を実行します：CI のようにターミナルがなければ、足りないものはすべてまとめて示されます',
    "builds each platform's app once, with the first publisher's changes, build number and environment;":
        '最初のパブリッシャーの変更、ビルド番号、環境で、各プラットフォームのアプリを一度ビルドします',
    "hands the build's output to each `upload` in turn. Where a platform fails after another went to the store, the error says which went and the `-p` that publishes the rest.":
        'ビルドの出力を各 `upload` に順に渡します。別のプラットフォームがストアに送られた後で、あるプラットフォームが失敗した場合、エラーはどれが送られたかと、残りを公開する `-p` を示します。',
    "Without a name, `-p android` publishes to `google-play` and `-p ios` to `app-store`. `crossbind app upload --help` lists the app's stores, crossbind's own and its extensions', with their options. Without a name, an upload goes to each store `app({ stores })` names, as a release does.":
        '名前がなければ、`-p android` は `google-play` に、`-p ios` は `app-store` に公開します。`crossbind app upload --help` は、アプリのストア（crossbind 自身のものと拡張機能のもの）をそのオプションとともに一覧にします。名前がなければ、アップロードはリリースと同じく、`app({ stores })` が指定する各ストアに送られます。',
    'What the build made': 'ビルドが作ったもの',
    '`{ project, apk, bundle, symbols }`: the Gradle project, and beside it the APK, the bundle and the zip of the native debug symbols, each null where the build made none, as the bundle without an upload key.':
        '`{ project, apk, bundle, symbols }`：Gradle プロジェクトと、その隣の APK、バンドル、ネイティブのデバッグシンボルの zip。アップロード鍵がない場合のバンドルのように、ビルドが作らなかったものは null です。',
    '`{ project }`: the Xcode project, which a store archives.': '`{ project }`：ストアがアーカイブする Xcode プロジェクト。',
    "`{ apps }`, one `{ app, arch, installers }` for each arch: the app, and what each installer that made any made, as `[{ name: 'dmg', files: ['…/demo.dmg'] }]`, in the order they ran. Where `updater()` and its key made an update, `updater`'s files are its file and its manifest, the file one that an installer before it made on Linux and Windows.":
        "`{ apps }`：アーキテクチャごとに 1 つの `{ app, arch, installers }` で、アプリと、何かを作った各インストーラーが作ったもの（`[{ name: 'dmg', files: ['…/demo.dmg'] }]` など）を実行順に持ちます。`updater()` とその鍵がアップデートを作った場合、`updater` のファイルはアップデートのファイルとそのマニフェストで、Linux と Windows では、そのファイルはそれより前のインストーラーが作ったものです。",
    Installers: 'インストーラー',
    "An extension's `installer` makes what installs a desktop app, beside it, in each build of the app. crossbind's own `dmg` on macOS, `deb` and `tar-gz` on Linux, and `nsis`, `zip` and `msix` on Windows are installers of this kind, which use the same [`api`](/reference/extension-api/api/#the-api) alone, and an extension `extensions` lists under one of their names, with an installer, replaces it. So is `updater`, which makes a desktop app's update after them, and whose place an extension takes with `replaces`.":
        '拡張機能の `installer` は、アプリの各ビルドで、デスクトップアプリをインストールするものをアプリの隣に作ります。crossbind 自身の macOS の `dmg`、Linux の `deb` と `tar-gz`、Windows の `nsis`、`zip`、`msix` はこの種類のインストーラーで、同じ [`api`](/reference/extension-api/api/#the-api) だけを使います。`extensions` がそれらのいずれかの名前で並べる拡張機能は、インストーラーを持つ場合はそれを置き換えます。`updater` も同様で、これはそれらの後でデスクトップアプリのアップデートを作り、拡張機能は `replaces` でその代わりになります。',
    'The platform of the apps it makes what installs: `macos`, `linux`, `windows`, or `desktop` for the three; or a list of them.':
        'インストールするものを作る対象のアプリのプラットフォーム：`macos`、`linux`、`windows`、または 3 つすべてを表す `desktop`。あるいはそれらのリスト。',
    'True for one that runs after every other, whatever `app({ installers })` names, as `updater` does.':
        '`updater` のように、`app({ installers })` が何を指定しても、ほかのすべての後に実行されるものでは true。',
    "The code of others what it makes carries, as `app.licenses` lists it, which the app's license report lists where it runs.":
        '作るものに含まれる他者のコード。`app.licenses` と同じ形で挙げ、実行される場合はアプリのライセンスレポートに載ります。',
    'What it takes, checked before anything compiles: what it throws stops the build. `installers` names those that run.':
        '必要なもの。何かをコンパイルする前にチェックされます：ここで投げた例外はビルドを停止させます。`installers` は実行されるものを示します。',
    "Makes what installs the app, once every app of the build has its page: `app` is the app's bundle on macOS and its folder on Linux and Windows, beside which it writes, and `arch` is `x64` or `arm64`. A Linux or Windows app's folder holds its executable, named as `general.name`, with `.exe` on Windows, and its resources in `resources/`, a Linux app's icon as `resources/icon.png`. `made` is what those before it made, as `[{ name, files }]`. It returns the paths of the files it made, a relative one beside the app, or none.":
        'ビルドのすべてのアプリがページを持った時点で、アプリをインストールするものを作ります：`app` は macOS ではアプリのバンドル、Linux と Windows ではアプリのフォルダーで、その隣に書き出します。`arch` は `x64` か `arm64` です。Linux や Windows のアプリのフォルダーには、`general.name` の名前（Windows では `.exe` 付き）の実行可能ファイルと、`resources/` の中のリソースがあり、Linux アプリのアイコンは `resources/icon.png` です。`made` は、それより前のものが作ったもので、`[{ name, files }]` の形です。作ったファイルのパス（相対パスはアプリの隣）を返すか、何も返しません。',
    "`make` alone is required. A step that fails with a message not crossbind's own stops the build with one that names the installer and the step, as a publisher's does.":
        '必須なのは `make` だけです。crossbind 自身のものではないメッセージで失敗したステップは、パブリッシャーのものと同じく、インストーラーとステップを示すメッセージでビルドを停止させます。',
    "A desktop build runs every installer of its platform: crossbind's, then those of the extensions `extensions` lists, in its order, and says so of one listed in the place of crossbind's own. `app({ installers })` names those alone that run, as `installers: ['deb']` builds a Linux app without its tar.gz, and a publisher's `build` may narrow them for its own build, as `{ app: { installers: ['pkg'] } }` would for a store that takes a package. Those with `isLast` run after the others, whatever it names. A name that is no installer stops the build. The build's output gives each one's files to the publishers, in the order they ran.":
        "デスクトップのビルドは、そのプラットフォームのすべてのインストーラーを実行します：crossbind のもの、次に `extensions` が並べる拡張機能のものをその順に実行し、crossbind 自身のものの代わりに並べられたものについてはその旨を示します。`app({ installers })` は実行するものだけを指定し、たとえば `installers: ['deb']` は tar.gz なしで Linux アプリをビルドします。パブリッシャーの `build` は、パッケージを受け付けるストアのための `{ app: { installers: ['pkg'] } }` のように、自身のビルドのためにそれらを絞り込めます。`isLast` を持つものは、何が指定されていてもほかのものの後に実行されます。インストーラーではない名前はビルドを停止させます。ビルドの出力は、各インストーラーのファイルを実行順にパブリッシャーに渡します。",
    "A Linux or Windows app that lists `updater()` updates itself from an installer's first file: a Linux app from `tar-gz`'s, which it unpacks with tar, and a Windows app from `nsis`'s, a setup program it runs with `/S /UPDATE /D=<its folder>`. Its build takes that installer: one where `app({ installers })` leaves it out stops, naming it; an extension's installer in its place makes a file of the same kind. A macOS app's update is a zip of its own. `updater` makes the update last, with the key `CROSSBIND_UPDATER_PRIVATE_KEY` gives, beside the app: its file, and `<name>-<platform>-<arch>.update.json`, the manifest that signs it. Without the key it makes none.":
        '`updater()` を挙げる Linux や Windows のアプリは、インストーラーの最初のファイルから自身を更新します：Linux アプリは `tar-gz` のファイルを tar で展開し、Windows アプリは `nsis` のファイルであるセットアッププログラムを `/S /UPDATE /D=<its folder>` で実行します。そのビルドにはそのインストーラーが必要です：`app({ installers })` がそれを除いたビルドは、その名前を示して停止します。その代わりになる拡張機能のインストーラーは、同じ種類のファイルを作ります。macOS アプリのアップデートは独自の zip です。`updater` は、`CROSSBIND_UPDATER_PRIVATE_KEY` が渡す鍵で、最後にアップデートをアプリの隣に作ります：アップデートのファイルと、それに署名するマニフェストである `<name>-<platform>-<arch>.update.json` です。鍵がなければ何も作りません。',
    Commands: 'コマンド',
    "An extension's `commands` add commands under `crossbind app`, which run in crossbind's process with the [`api`](/reference/extension-api/api/#the-api).":
        '拡張機能の `commands` は `crossbind app` の下にコマンドを追加し、それらは [`api`](/reference/extension-api/api/#the-api) とともに crossbind のプロセスで実行されます。',
    'Its line in `crossbind app --help`.': '`crossbind app --help` での説明の行。',
    "The options it takes, as a publisher's are: by camelCase names the command line writes in `--kebab-case`, `{ help }` for a flag and `{ help, value, default }` for one that takes a value.":
        'パブリッシャーのものと同じく、受け付けるオプション：キャメルケースの名前で、コマンドラインでは `--kebab-case` で書き、フラグには `{ help }`、値を取るオプションには `{ help, value, default }` を使います。',
    "Does its work, with the options in `api.options`. A failure with a message not crossbind's own stops the command with one that names the extension and the command.":
        '`api.options` のオプションで処理を行います。crossbind 自身のものではないメッセージでの失敗は、拡張機能とコマンドを示すメッセージでコマンドを停止させます。',
    "A command has no platform, so its `api.platform` is null and `api.run`, an installer's, refuses it. It is there only in a project whose `target.runtimeEnv` names no environment but `app`. A name that `crossbind app` has already, of crossbind's or of another extension's, stops `crossbind app` in the project, naming both; an extension that takes the place of one of crossbind's own, by its name or with `replaces`, takes the place of that one's commands too.":
        'コマンドにはプラットフォームがないので、その `api.platform` は null で、インストーラーの `api.run` はコマンドを拒否します。コマンドは、`target.runtimeEnv` が `app` 以外の環境を指定しないプロジェクトにだけ存在します。crossbind のものか別の拡張機能のものかを問わず、`crossbind app` がすでに持つ名前は、両方を示してそのプロジェクトの `crossbind app` を停止させます。名前で、または `replaces` で crossbind 自身の拡張機能の代わりになる拡張機能は、そのコマンドの代わりにもなります。',
    Keys: '鍵',
    "An extension's `keys` add the keys it signs with under `crossbind app key`, which makes one by its name and, with no name, says where each is kept, beside this machine's upload key. crossbind's own `updater` gives `crossbind app key updater` this way.":
        '拡張機能の `keys` は、署名に使う鍵を `crossbind app key` の下に追加します。このコマンドは、名前を指定すればその鍵を作り、名前がなければ、このマシンのアップロード鍵と並べて、各鍵がどこに保存されているかを示します。crossbind 自身の `updater` は、この方法で `crossbind app key updater` を提供します。',
    "`help`, `options` and `run(api)`: As a command's, its line in `crossbind app key --help` and the step that makes the key.":
        '`help`、`options`、`run(api)`：コマンドのものと同じく、`crossbind app key --help` での説明の行と、鍵を作るステップ。',
    '`state(api)`: Optional: lines of where the key is kept, which `crossbind app key` writes after its name, with no question; without it, the line says that `crossbind app key <name>` makes it.':
        '`state(api)`：省略可能：鍵がどこに保存されているかを示す行で、`crossbind app key` は何も尋ねずにそれを鍵の名前の後に書き出します。これがなければ、その行は `crossbind app key <name>` が鍵を作ることを示します。',
    "A name `crossbind app key` has already, `upload` or another extension's, stops `crossbind app` in the project, naming both, and an extension that takes the place of one of crossbind's own takes the place of its keys too.":
        '`upload` や別の拡張機能のもののように、`crossbind app key` がすでに持つ名前は、両方を示してそのプロジェクトの `crossbind app` を停止させます。crossbind 自身の拡張機能の代わりになる拡張機能は、その鍵の代わりにもなります。',
};
