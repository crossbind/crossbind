// The guide's "Writing an extension" page (src/guide/pages/writing-an-extension.js) in Japanese, keyed by its English.
export default {
    'Writing an extension': '拡張機能の作成',
    'Give an app a native function its host lacks, as a package any crossbind app lists: its shape, its steps and its checks.':
        'ホストにないネイティブ関数を、どの crossbind アプリでも登録できるパッケージとしてアプリに与えます：その形、手順、確認。',
    "An extension adds functions to an app's host, which its page calls by name on every platform the extension takes. Write one when an app needs something of the device, as the clipboard, a sensor or a system dialog, that the web's own API cannot do in the system webview, or does worse.":
        '拡張機能はアプリのホストに関数を追加し、ページは拡張機能が対応するすべてのプラットフォームでそれを名前で呼び出します。クリップボード、センサー、システムダイアログのように、アプリがデバイスの機能を必要とし、システムの WebView では Web 自身の API ではそれができないか、うまくできない場合に拡張機能を書きます。',
    'What it is, and when': '拡張機能とは何か、いつ使うか',
    'An extension is a package that:': '拡張機能は、次の条件を満たすパッケージです：',
    "adds functions to an app's host, which its page calls by name, on every platform it takes;":
        'アプリのホストに関数を追加し、ページは対応するすべてのプラットフォームでそれを名前で呼び出す。',
    'builds from sources it carries, with no download;': 'ダウンロードなしで、同梱するソースからビルドする。',
    'checks every option the page gives, and rejects what it refuses with what mends it;':
        'ページが与えるすべてのオプションを確認し、受け付けないものは直し方を示して拒否する。',
    'has page-side checks that pass in an app on each of its platforms.': '対応する各プラットフォームのアプリで成功する、ページ側の確認を持つ。',
    "For C or C++ the page calls as a library, with no host of its own, publish the library instead ([Publishing a library](/guide/publishing-a-library/)). For code of one app alone, keep the extension in the app's repository and list it in its `crossbind.config.js` with `root` its folder, as a package would give. For the packages of another package manager, which a project declares and imports as it does Conan's, write a package source, which needs no app ([Package sources](/reference/extension-api/libraries/#package-sources)).":
        'ページがライブラリとして呼び出す、ホストを持たない C や C++ の場合は、代わりにライブラリを公開します（[パッケージの公開](/guide/publishing-a-library/)）。1 つのアプリだけのコードなら、拡張機能をアプリのリポジトリに置き、パッケージが与えるのと同じように `root` にそのフォルダーを指定して `crossbind.config.js` に登録します。プロジェクトが Conan のパッケージと同じように宣言してインポートする、別のパッケージマネージャーのパッケージには、アプリを必要としないパッケージソースを書きます（[パッケージソース](/reference/extension-api/libraries/#package-sources)）。',
    'The package': 'パッケージ',
    "`{create} -- <name> Extension` makes a start: `crossbind-extension-<name>`, with one function every platform compiles from `native/<name>.cpp`, the page's module and types, and a README, named after the project.":
        '`{create} -- <name> Extension` で作り始められます：プロジェクトにちなんだ名前の `crossbind-extension-<name>` に、すべてのプラットフォームが `native/<name>.cpp` からコンパイルする 1 つの関数、ページのモジュールと型、README が入ります。',
    "Compare it with crossbind's [clipboard extension](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard):":
        'crossbind の [clipboard 拡張機能](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard)と比べてみてください：',
    "Every platform compiles `app.sources`, so a source there that calls a platform's code needs that code on every platform. An extension that takes some platforms alone gives its sources per platform, the entry among them; on a platform it gives none, the page's call rejects as the host has no such function: say so in the README.":
        'すべてのプラットフォームが `app.sources` をコンパイルするので、そこにあるソースがプラットフォームのコードを呼び出す場合、そのコードがすべてのプラットフォームに必要です。一部のプラットフォームだけに対応する拡張機能は、エントリを含めてソースをプラットフォームごとに与えます。ソースを与えないプラットフォームでは、ホストにその関数がないものとしてページの呼び出しは拒否されます：README にそのことを書いてください。',
    Steps: '手順',
    'The [Extension API](/reference/extension-api/descriptor/) is the contract in full; the steps are the order of the work:':
        '契約の全体は[拡張機能 API](/reference/extension-api/descriptor/) です。手順は作業の順序を示します：',
    "**Name it.** Lowercase letters and digits, from a letter, dashes between. Look on npm for the keyword `crossbind-extension` first, so two extensions do not take one name, which stops an app that lists both: crossbind keeps `app`, `events`, `windows`, `crossbind` and those that start with `page-`, one named as a role of the host's stops the build, and one named as an extension of the host's takes its place. Give it `contract: 11`, the version of the contract it is written for, and `replaces` for each role of the host's it takes.":
        '**名前を付ける。** 英小文字と数字で、英字から始め、間はダッシュでつなぎます。2 つの拡張機能が同じ名前を使うと、両方を登録したアプリが停止するので、まず npm でキーワード `crossbind-extension` を検索してください：crossbind は `app`、`events`、`windows`、`crossbind` と、`page-` で始まる名前を予約しています。ホストの役割と同じ名前はビルドを停止させ、ホストの拡張機能と同じ名前はそれに置き換わります。対象とする契約のバージョンである `contract: 11` と、引き受けるホストの各役割について `replaces` を指定します。',
    "**Write the shared C++.** The entry registers each function as `<name>.<function>`, which the app checks as it starts, checks the options, and hands the call to the platform's code. A function that waits, as one that reads a file, goes `inBackground()`; one that calls the platform's UI goes `onMainThread()`, which runs it after what waits there, or through the Java on Android. What the extension starts as the app runs it starts in `onStart`, and what it keeps for a page it lets go of in `onPage`.":
        '**共有の C++ を書く。** エントリは、アプリが起動時に確認する `<name>.<function>` として各関数を登録し、オプションを確認して、呼び出しをプラットフォームのコードに渡します。ファイルを読む関数のように待つ関数は `inBackground()` で、プラットフォームの UI を呼び出す関数は `onMainThread()`（そこで待っている処理の後に実行されます）か、Android では Java を通じて実行します。アプリの実行中に拡張機能が開始するものは `onStart` で開始し、ページのために保持するものは `onPage` で手放します。',
    '**Write each platform.** Each answers the call once, from any thread. A failure rejects with `crossbind: ` and what happened; a function never does nothing.':
        '**各プラットフォームを書く。** 各プラットフォームは、どのスレッドからでも呼び出しに 1 回だけ応答します。失敗した場合は `crossbind: ` と起きたことを示して拒否します。何もしない関数があってはなりません。',
    "**Declare what each platform links and takes** in `crossbind.extension.js`, never by editing the app's generated projects: its folders of includes and macros, frameworks, libraries and entitlements, an Apple app's Info.plist keys, as a usage description with a reason the extension's options take from the app, an iOS app's privacy reasons, an Android app's permissions, manifest elements and resources, and in `app.licenses` the code of others it carries. An iOS app extension, as a widget, is a target the descriptor declares in `app.ios.targets`, whose own sources Xcode compiles apart from the host's.":
        '**各プラットフォームがリンクして受け取るものを宣言する。** アプリの生成されたプロジェクトを編集するのではなく、`crossbind.extension.js` で宣言します：インクルードとマクロのフォルダー、フレームワーク、ライブラリ、エンタイトルメント、Apple のアプリの Info.plist のキー（拡張機能のオプションがアプリから受け取る理由を付けた使用目的の説明など）、iOS アプリのプライバシーの理由、Android アプリの権限、マニフェストの要素とリソース、そして `app.licenses` には同梱する他者のコードを記載します。ウィジェットのような iOS の App Extension は、記述子が `app.ios.targets` で宣言するターゲットで、そのソースは Xcode がホストのものとは別にコンパイルします。',
    "**Write the page's module and types.** Each function checks its arguments before it calls `invoke`, so a wrong type fails at once, with the extension's name.":
        '**ページのモジュールと型を書く。** 各関数は `invoke` を呼び出す前に引数を確認するので、型が間違っていれば、拡張機能の名前とともにすぐに失敗します。',
    "**Try it in an app.** `npm pack` it, and `crossbind add` the tarball in an app, which installs it and lists it in the app's `crossbind.config.js`; then build each platform: `crossbind app build -p macos`, `linux`, `windows`, `ios` and `android`. Linux and Windows build in crossbind's Docker images. A build sees the project's `paths.base` alone, its folder unless set, so a package linked in from beside the app, as a workspace's, takes `paths: { base: '..' }` or above both; a packed tarball installed into the app takes nothing.":
        "**アプリで試す。** `npm pack` でパッケージにし、アプリで `crossbind add` を使って tarball を追加すると、インストールされてアプリの `crossbind.config.js` に登録されます。それから各プラットフォームをビルドします：`crossbind app build -p macos`、`linux`、`windows`、`ios`、`android`。Linux と Windows は crossbind の Docker イメージの中でビルドされます。ビルドが見るのはプロジェクトの `paths.base`（未設定ならプロジェクトのフォルダー）だけなので、ワークスペースのパッケージのようにアプリの横からリンクしたパッケージには、`paths: { base: '..' }` か、両方を含む上位のフォルダーを指定します。パックした tarball をアプリにインストールする場合は何も必要ありません。",
    "**Check it.** The app's page calls each function and checks its answer, on each platform: on the desktop with `crossbind app dev`, on iOS in the Simulator and on Android in the emulator. crossbind's own extensions have their checks in `e2e/desktop-app/src/main.js`, as `checkClipboard`. How crossbind checks its own: [Testing](/reference/extension-api/packaging/#testing).":
        '**確認する。** 各プラットフォームで、アプリのページが各関数を呼び出して応答を確認します：デスクトップでは `crossbind app dev` で、iOS ではシミュレーターで、Android ではエミュレーターで確認します。crossbind 自身の拡張機能の確認は、`checkClipboard` のように `e2e/desktop-app/src/main.js` にあります。crossbind が自身の拡張機能を確認する方法：[テスト](/reference/extension-api/packaging/#testing)。',
    "**Publish.** `npm publish` with the package's license as its SPDX expression, the keyword `crossbind-extension`, `crossbind` as a peer dependency of the versions it was checked with, and `crossbind.category` naming the heading crossbind.dev's Extensions page lists it under: `geo`, `image`, `database`, `crypto`, `network`, `text`, `compression`, `system`, `links`, `webview`, `publishing`, `installers`, `integrations`, `languages` or `sources`. Publish from CI with `npm publish --provenance`, or through a trusted publisher, for the page's Provenance mark.":
        '**公開する。** パッケージのライセンスを SPDX 式で、キーワード `crossbind-extension`、確認したバージョンの `crossbind` をピア依存関係として、そして crossbind.dev の拡張機能ページで掲載される見出しを `crossbind.category` で指定して `npm publish` します：`geo`、`image`、`database`、`crypto`、`network`、`text`、`compression`、`system`、`links`、`webview`、`publishing`、`installers`、`integrations`、`languages`、`sources` のいずれかです。ページに来歴のマークを表示するには、CI から `npm publish --provenance` で公開するか、信頼できる公開元（trusted publisher）を通じて公開します。',
    'Beyond functions': '関数以外のもの',
    'An extension takes more than calls, through the same registry, each with its section in the Extension API:':
        '拡張機能は、同じレジストリを通じて、呼び出し以外のものも扱えます。それぞれ拡張機能 API に項目があります：',
    'URLs the page loads, as `<img>` and `<video>` do: `registry.route()`, [Routes](/reference/extension-api/routes/#routes).':
        '`<img>` や `<video>` のようにページが読み込む URL：`registry.route()`、[ルート](/reference/extension-api/routes/#routes)。',
    "Progress before an answer, and the page's cancel: `call.send()`, `call.onCancel()`, [Messages, cancels and bytes](/reference/extension-api/messages/).":
        '応答の前の進捗と、ページからのキャンセル：`call.send()`、`call.onCancel()`、[メッセージ、キャンセル、バイト列](/reference/extension-api/messages/)。',
    "What it starts as the app runs, the app's windows, pages, state before its user, quit and reopening: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [The native side](/reference/extension-api/native/).":
        'アプリの実行中に開始するもの、アプリのウィンドウ、ページ、ユーザーから見た状態、終了と再度開く操作：`onStart`、`onWindow`、`onWindowClosed`、`onPage`、`onActive`、`onClose`、`onQuitRequest`、`onQuit`、`onReopen`、[ネイティブ側](/reference/extension-api/native/)。',
    'Events the page listens for: `registry.events()`, [The native side](/reference/extension-api/native/).':
        'ページが待ち受けるイベント：`registry.events()`、[ネイティブ側](/reference/extension-api/native/)。',
    'Launches, and the links, files, user activities and quick actions the system opens the app with: `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, with what the descriptor declares, [Launches and links](/reference/extension-api/links/#launches-and-links).':
        '起動と、システムがアプリを開くときに使うリンク、ファイル、ユーザーアクティビティ、クイックアクション：記述子が宣言するものとともに `onLaunch`、`onOpenUrl`、`onOpenFiles`、`onUserActivity`、`onShortcutItem`、[起動とリンク](/reference/extension-api/links/#launches-and-links)。',
    'Notifications and push on iOS and macOS: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [Notifications and push](/reference/extension-api/links/#notifications-and-push).':
        'iOS と macOS の通知とプッシュ：`onNotification`、`addNotificationCategories()`、`registerForPush()`、`onPushToken`、`onPushTokenFailure`、`onPushMessage`、[通知とプッシュ](/reference/extension-api/links/#notifications-and-push)。',
    "The page's navigations, downloads, drops, dialogs, permissions and file inputs: the hooks of the role of each, which an extension takes from the host's with `replaces`, [The page's requests](/reference/extension-api/page/#the-page-s-requests).":
        'ページのナビゲーション、ダウンロード、ドロップ、ダイアログ、権限、ファイル入力：それぞれの役割のフック。拡張機能は `replaces` でホストの役割を引き受けます。[ページのリクエスト](/reference/extension-api/page/#the-page-s-requests)。',
    "What one of the host's own does, as its tray: `replaces`, [The host's own extensions](/reference/extension-api/host/#the-host-s-own-extensions).":
        'トレイのような、ホスト自身の拡張機能が行うこと：`replaces`、[ホスト自身の拡張機能](/reference/extension-api/host/#the-host-s-own-extensions)。',
    'Files the app carries for it, as models: `app.files`, `registry.files()`, [What an extension is](/reference/extension-api/descriptor/#what-an-extension-is).':
        'モデルのように、アプリが拡張機能のために同梱するファイル：`app.files`、`registry.files()`、[拡張機能とは](/reference/extension-api/descriptor/#what-an-extension-is)。',
    'A store the app is published to, or what installs a desktop app: `publisher`, `installer`, [Publishers](/reference/extension-api/publishers/#publishers), [Installers](/reference/extension-api/publishers/#installers).':
        'アプリを公開するストアや、デスクトップアプリをインストールするもの：`publisher`、`installer`、[パブリッシャー](/reference/extension-api/publishers/#publishers)、[インストーラー](/reference/extension-api/publishers/#installers)。',
    'A command of `crossbind app`: `commands`, [Commands](/reference/extension-api/publishers/#commands).':
        '`crossbind app` のコマンド：`commands`、[コマンド](/reference/extension-api/publishers/#commands)。',
    'A widget, a share extension or a notification service of an iOS app, and the App Group it shares with the app: `app.ios.targets`, [iOS app extensions](/reference/extension-api/mobile/#ios-app-extensions).':
        'iOS アプリのウィジェット、共有拡張（Share Extension）、通知サービスと、それがアプリと共有する App Group：`app.ios.targets`、[iOS の App Extension](/reference/extension-api/mobile/#ios-app-extensions)。',
    "What the system hands an app at launch reaches the owner the descriptor names: a scheme, a file type, a site, a user activity's type or a quick action has one owner, the app or one extension, and an extension that declares one calls its hook. What the host keeps for itself, [What the host keeps](/reference/extension-api/limits/#what-the-host-keeps) lists.":
        '起動時にシステムがアプリに渡すものは、記述子が指定する所有者に届きます：スキーム、ファイルの種類、サイト、ユーザーアクティビティの種類、クイックアクションの所有者は、アプリか 1 つの拡張機能のどちらか 1 つで、それを宣言した拡張機能のフックが呼び出されます。ホストが自身のために保持するものは、[ホストが保持するもの](/reference/extension-api/limits/#what-the-host-keeps)にあります。',
    'Before you publish': '公開する前に',
    "Every option the page gives is checked in C++, and in the page's module.":
        'ページが与えるすべてのオプションが、C++ とページのモジュールで確認されている。',
    'Each call is answered once on every path, a failure as well.': 'すべての経路で、各呼び出しに 1 回だけ応答している。失敗の場合も同じ。',
    "Nothing holds up the module's thread.": 'モジュールのスレッドを止めるものがない。',
    "Nothing reaches beyond what the page could do itself without the app's opt-in in the extension's options.":
        '拡張機能のオプションでアプリが許可しない限り、ページ自身ができることを超えるものはない。',
    'Each platform the README names has passed its page-side checks.': 'README に記載した各プラットフォームで、ページ側の確認が成功している。',
    'The package carries every source it builds from, and no binary; `app.licenses` names the code of others in it.':
        'パッケージは、ビルドに使うすべてのソースを含み、バイナリは含まない。`app.licenses` に含まれる他者のコードを記載している。',
    "The extension gives the `contract` it is written for, and `replaces` for each role of the host's it takes.":
        '拡張機能が、対象とする `contract` と、引き受けるホストの各役割について `replaces` を指定している。',
    "Each hook does its work on the thread its section names, and hands what the page should hear of on through `registry.events()`, with `hold()` where it may come before the page listens, as a launch's does.":
        '各フックが、その項目で指定されたスレッドで処理を行い、ページに知らせるべきことを `registry.events()` を通じて渡している。起動時のイベントのように、ページが待ち受ける前に来る可能性がある場合は `hold()` を使っている。',
    'Each scheme, file type, site, user activity type and quick action the extension owns is in its descriptor, and the hook that gets them is called on each platform the system hands them over on.':
        '拡張機能が所有する各スキーム、ファイルの種類、サイト、ユーザーアクティビティの種類、クイックアクションが記述子にあり、システムがそれらを渡す各プラットフォームで、それを受け取るフックが呼び出される。',
    'The files it carries are its own, inside its folder, with no link.': '同梱するファイルは自身のもので、フォルダーの中にあり、リンクではない。',
};
