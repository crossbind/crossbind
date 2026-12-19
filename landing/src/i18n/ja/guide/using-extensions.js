// The guide's "Extensions" page (src/guide/pages/using-extensions.js) in Japanese, keyed by its English.
export default {
    'What an extension of a crossbind app is, how to add, replace, leave out or write one, what it reaches and what the contract promises.':
        'crossbind のアプリの拡張機能とは何か、その追加、置き換え、除外、作成の方法、拡張機能が到達できるもの、契約が約束すること。',
    "Almost everything a crossbind app does beyond running your page and native code comes from npm packages: the dialogs, the menus, the updater, the installers, the store uploads. Yours use the same contract, so you can add to an app, replace a part or take one out. [The catalog](/extensions/) lists crossbind's own.":
        'crossbind のアプリが、ページとネイティブコードの実行以外に行うことのほとんどは、npm パッケージから来ています：ダイアログ、メニュー、アップデーター、インストーラー、ストアへのアップロード。独自の拡張機能も同じ契約を使うので、アプリに機能を加えたり、一部を置き換えたり、取り除いたりできます。crossbind 自身の拡張機能は[カタログ](/extensions/)にあります。',
    'What an extension is': '拡張機能とは',
    "A package with three parts: a descriptor the build reads, native code the app's host compiles in, and functions your page imports. Below is a whole one, from `examples/app-extension`.":
        '3 つの部分を持つパッケージです：ビルドが読む記述子、アプリのホストが組み込んでコンパイルするネイティブコード、ページがインポートする関数。以下は `examples/app-extension` にある完全な拡張機能です。',
    'The build reads the descriptor with your config and compiles the sources into the app. A call from the page goes by name, `starter.greet`, to the function the extension registered, with JSON values and bytes either way.':
        'ビルドは設定とともに記述子を読み、ソースをアプリに組み込んでコンパイルします。ページからの呼び出しは、`starter.greet` という名前で、拡張機能が登録した関数に届き、JSON の値とバイト列をやり取りします。',
    'Code that is the same everywhere goes in `app:part.sources`. What one platform needs goes under `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` or `app:part.android`, in Objective-C, Swift, Java or Kotlin where that is what the platform speaks.':
        'どこでも同じコードは `app:part.sources` に置きます。1 つのプラットフォームが必要とするものは、`app:part.macos`、`app:part.ios`、`app:part.linux`、`app:part.windows`、`app:part.android` の下に、そのプラットフォームの言語である Objective-C、Swift、Java、Kotlin で書きます。',
    Descriptor: '記述子',
    'Native code': 'ネイティブコード',
    'Page functions': 'ページの関数',
    'Your config': 'アプリの設定',
    'Your page': 'アプリのページ',
    'Add one': '追加する',
    '`crossbind add` installs the package with your package manager and lists it in your config. The next build compiles it in.':
        '`crossbind add` は、パッケージマネージャーでパッケージをインストールし、設定に登録します。次のビルドでそれが組み込まれます。',
    "Only the extensions `extensions` lists are built in, with those they bring and the host's own; nothing loads at run time. An extension's options are its call's, as `shell({ openPath: ['logs'] })` gives the host's `shell` one.":
        "組み込まれるのは、`extensions` に登録した拡張機能と、それが持ち込む拡張機能、そしてホスト自身の拡張機能だけです。実行時に読み込まれるものはありません。拡張機能のオプションは、`shell({ openPath: ['logs'] })` がホストの `shell` にオプションを 1 つ与えるように、その呼び出しの引数です。",
    "A build checks each extension as the config loads, before anything compiles, and what they give together, as their Info.plist keys and Android manifests, as it writes each platform's project. In Docker it sees the project's workspace root, and a package linked in from outside it, as a sibling folder's, read-only.":
        'ビルドは、設定の読み込み時（何かをコンパイルする前）に各拡張機能を確認し、各プラットフォームのプロジェクトを書き出すときに、Info.plist のキーや Android のマニフェストのように拡張機能がまとめて与えるものを確認します。Docker では、プロジェクトのワークスペースのルートと、その外（たとえば隣のフォルダー）からリンクしたパッケージを、読み取り専用で参照します。',
    'Replace one': '置き換える',
    "Each default holds roles. Take a role with `roles` and the default gives up that role alone: here `menu` keeps the menus and notifications while this extension answers `tray.set` and `tray.remove`, and the page's code stays as it is. The `page-*` extensions are roles too: a browser-like app takes `page-navigation` to decide where its pages go.":
        '各既定の拡張機能は役割を持ちます。`roles` で役割を引き受けると、既定の拡張機能はその役割だけを手放します。ここでは `menu` がメニューと通知を担い続け、この拡張機能が `tray.set` と `tray.remove` に応え、ページのコードはそのままです。`page-*` の拡張機能も役割です。ブラウザーのようなアプリは、ページの行き先を決めるために `page-navigation` を引き受けます。',
    "Or give an extension the name of a default other than a `page-*` one: it takes that default's whole place, with a warning. This is how to replace a store or an installer, with an extension named `google-play`, `dmg` and so on.":
        'あるいは、`page-*` 以外の既定の拡張機能の名前を拡張機能に付けると、警告とともにその既定の拡張機能の場所全体を引き継ぎます。ストアやインストーラーを置き換えるには、この方法で `google-play`、`dmg` などの名前の拡張機能を使います。',
    'Leave one out': '除外する',
    "Its native code, commands, stores and installers go with it. A setting that nothing would honor stops the build: `without: ['links']` beside `app({ urlSchemes })` is an error. Name unwanted packagers in `without` as well.":
        "そのネイティブコード、コマンド、ストア、インストーラーも一緒に除外されます。何も対応しなくなる設定はビルドを止めます：`app({ urlSchemes })` と並ぶ `without: ['links']` はエラーです。不要なパッケージャーも `without` に挙げてください。",
    'Write one': '作成する',
    'The template is the extension above, ready to rename; [Writing an extension](/guide/writing-an-extension/) takes it from a name to a publish. Publish it with the npm keyword `crossbind-extension` so others can [find it](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).':
        'テンプレートは上の拡張機能で、名前を変えればすぐ使えます。[拡張機能の作成](/guide/writing-an-extension/)は、名前を付けるところから公開までを案内します。ほかの人が[見つけられる](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension)ように、npm のキーワード `crossbind-extension` を付けて公開してください。',
    'On the Extensions page': '拡張機能ページへの掲載',
    'The [Extensions page](/extensions/) lists every package npm finds by the keyword `crossbind-extension` whose latest version takes `crossbind` as a peer dependency, as npm serves it when the site is built: its name, its description and its repository, none of its README and none of its code. Deprecating it on npm takes it off the page.':
        '[拡張機能ページ](/extensions/)には、npm がキーワード `crossbind-extension` で見つけたパッケージのうち、最新バージョンが `crossbind` をピア依存関係とするものがすべて、サイトのビルド時に npm が返す内容のまま並びます：名前、説明、リポジトリだけで、README もコードも一切含みません。npm で非推奨（deprecate）にすると、ページから外れます。',
    'Name the heading it goes under in its `package.json`, as `crossbind.category`: `geo`, `image`, `database`, `crypto`, `network`, `text` or `compression` for a library, `system`, `links` or `webview` for what an app does, `publishing` or `installers` for how it ships, `integrations`, `languages` or `sources` for a tool. Any other goes under Other.':
        'パッケージを並べる見出しを、`package.json` の `crossbind.category` に指定します：ライブラリなら `geo`、`image`、`database`、`crypto`、`network`、`text`、`compression`、アプリの機能なら `system`、`links`、`webview`、アプリの配布なら `publishing`、`installers`、ツールなら `integrations`、`languages`、`sources` です。それ以外の値はその他に入ります。',
    '**Community** marks every package crossbind did not publish, which crossbind does not review.':
        '**コミュニティ**は、crossbind が公開していないすべてのパッケージに付きます。crossbind はそれらをレビューしません。',
    '**Provenance** marks one npm holds a provenance attestation for: a CI workflow built it from its public repository. Publishing from CI with `npm publish --provenance`, or through a trusted publisher, gives it one.':
        '**来歴**は、npm が来歴の証明を持つパッケージに付きます：CI ワークフローが公開リポジトリからビルドしたものです。CI から `npm publish --provenance` で公開するか、信頼できる公開元（trusted publisher）を通して公開すると付きます。',
    "**Outdated** marks one whose `crossbind` range takes neither the site's version nor the stable release it leads to.":
        '**旧版向け**は、`crossbind` の範囲がサイトのバージョンもその先の安定版も含まないパッケージに付きます。',
    'What it reaches': '到達できるもの',
    'An extension reaches what the defaults do, through the same calls. The [Extension API](/reference/extension-api/descriptor/) describes each in full.':
        '拡張機能は、既定の拡張機能と同じ呼び出しを通して、同じものに到達します。それぞれの詳細は[拡張機能 API](/reference/extension-api/descriptor/) にあります。',
    '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, each with what it declares, as `app:part.urlSchemes`':
        '`onOpenUrl`、`onOpenFiles`、`onUserActivity`、`onShortcutItem`。それぞれ `app:part.urlSchemes` のように宣言したものとともに',
    '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, each with `roles` under `app:part`':
        '`onNavigation`、`onHttpAuthentication`、`onDownload`、`onDrop`、`onPageDialog`、`onPagePermission`、`onFileInput`。それぞれ `app:part` の `roles` とともに',
    "`packager`, `publisher`, `commands`, each with an `api` in place of crossbind's own modules":
        '`packager`、`publisher`、`commands`。それぞれ crossbind 自身のモジュールの代わりに `api` とともに',
    'The contract': '契約',
    "An extension names the contract version it is written for, `contract: 13`, and a build stops on one it does not take: [Versions](/reference/extension-api/descriptor/#versions) lists what each one added. The contract is the [Extension API](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` and Android's `dev.crossbind.app.Extension` and `ExtensionHost`; nothing else of crossbind's is part of it.":
        '拡張機能は、対象とする契約のバージョンを `contract: 13` のように示し、ビルドは対応しないバージョンでは停止します：各バージョンで追加されたものは[バージョン](/reference/extension-api/descriptor/#versions)にあります。契約とは、[拡張機能 API](/reference/extension-api/descriptor/)、`<crossbind/extension.h>`、`<crossbind/app.h>`、Android の `dev.crossbind.app.Extension` と `ExtensionHost` のことで、crossbind のほかの部分は含まれません。',
    'Additions raise the newest version, and extensions written for older ones keep building. A breaking change raises the oldest version too: until crossbind 2.0.0 it may come in any release, marked as breaking in the notes; from 2.0.0 only in a major version.':
        '追加は最新のバージョンを上げ、古いバージョン向けに書かれた拡張機能は引き続きビルドできます。破壊的変更は最も古いバージョンも上げます。crossbind 2.0.0 までは、リリースノートで破壊的変更と明記したうえで、どのリリースでも入る可能性があります。2.0.0 以降はメジャーバージョンでのみ入ります。',
    'Good to know': '知っておくと便利なこと',
    '**Some enter only where asked.** Those that open the app, as `links` and `files`, stay out of a build unless the config asks for them, and the updater, the stores, quick actions and Handoff only once you add them.':
        '**一部は求められたときだけ入ります。** `links` や `files` のようにアプリを開くものは設定が求めない限りビルドに入らず、アップデーター、ストア、クイックアクション、Handoff は追加したときにだけ入ります。',
    "**What stays in the host.** The windows, the app's folders, quitting, events, calls by name and handing links and files to their owners: a page imports these from `@crossbind/extension-app/page`. Extensions can use the underlying functions from `@crossbind/core-app-page`.":
        '**ホストに残るもの。** ウィンドウ、アプリのフォルダー、終了、イベント、名前による呼び出し、リンクとファイルの持ち主への受け渡し：ページはこれらを `@crossbind/extension-app/page` からインポートします。拡張機能は、基になる関数を `@crossbind/core-app-page` から使えます。',
    '**Compiled in, not loaded.** Adding or removing one takes a rebuild, and nothing loads at run time, so what an app ships is what its config listed.':
        '**読み込むのではなく、組み込んでコンパイルする。** 追加や削除には再ビルドが必要で、実行時に読み込まれるものはないので、アプリがリリースするものは設定に挙げたものと同じです。',
    "**Yours to vet.** An extension's native code runs in your app's process with your app's rights. crossbind has not reviewed the ones others publish under [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): read one as you would any native dependency.":
        '**審査は自分で。** 拡張機能のネイティブコードは、アプリのプロセスでアプリの権限で動きます。ほかの人が [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension) で公開するものを crossbind はレビューしていません。ほかのネイティブの依存関係と同じように読んで確かめてください。',
    '**Leave one out for what an app exposes, not for size:** the defaults add little ([measured](/guide/performance/#size)).':
        '**除外はアプリが公開するものを減らすためで、サイズのためではない：** 既定の拡張機能が加えるサイズはわずかです（[計測結果](/guide/performance/#size)）。',
    '**A TypeScript page** reads the defaults\' types with `/// <reference types="@crossbind/extension-app/app" />`, as it reads `vite/client`\'s, because a bundler plugin puts `@crossbind/extension-app/page` together.':
        '**TypeScript のページ**は、`vite/client` の型と同じように、`/// <reference types="@crossbind/extension-app/app" />` で既定の拡張機能の型を読みます。バンドラープラグインが `@crossbind/extension-app/page` を組み立てるからです。',
    Extensions: '拡張機能',
};
