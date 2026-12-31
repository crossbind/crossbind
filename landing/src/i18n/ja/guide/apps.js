// The guide's "Apps" page (src/guide/pages/apps.js) in Japanese, keyed by its English.
export default {
    Overview: '概要',
    'Build a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code, and with no Node.js and no browser engine inside.':
        'ネイティブコードの有無にかかわらず、ページを、内部に Node.js もブラウザーエンジンも持たない macOS、Linux、Windows、iOS、Android のアプリにビルドします。',
    "crossbind builds a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code. The page runs in the system webview; any C++ or Rust it imports runs natively in the app's own process, with no Node.js and no browser engine of its own.":
        'crossbind は、ネイティブコードの有無にかかわらず、ページを macOS、Linux、Windows、iOS、Android のアプリにビルドします。ページはシステムの WebView で動き、ページがインポートする C++ や Rust はアプリ自身のプロセスでネイティブに動きます。Node.js も独自のブラウザーエンジンもありません。',
    Setup: 'セットアップ',
    'Start from the template:': 'テンプレートから始めます：',
    'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:':
        'または、既存のプロジェクトでアプリのホストをインストールし、`extensions` に `app()` として並べ、実行環境を `app` に設定します：',
    "Keep `crossbind()` in the tool’s config. A direct `vite build` builds the website. `crossbind build` first asks the tool for the page, then builds the app. Put a custom command in `page`, for example `page: ['node', 'build.mjs']`. Use separate page and app folders. Your script controls any cleanup before it starts the bundler.":
        "ツールの設定には `crossbind()` を残しておきます。`vite build` を直接実行すると Web サイトがビルドされます。`crossbind build` は、まずツールにページを要求し、次にアプリをビルドします。独自のコマンドは `page` に置きます（例：`page: ['node', 'build.mjs']`）。ページとアプリには別々のフォルダーを使ってください。バンドラーを起動する前の後片付けは、スクリプト自身が行います。",
    "Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threads/). An object lives in the app's process while the page holds its handle, and an error keeps its own fields, such as `code`.":
        'すべての呼び出し、`new`、プロパティの読み取りは、ブラウザーの[ワーカー](/guide/threads/)と同じように Promise を返します。オブジェクトは、ページがそのハンドルを保持している間アプリのプロセスに存在し、エラーは `code` のような独自のフィールドを保ちます。',
    'Develop and build': '開発とビルド',
    "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and a custom `page` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.":
        'このマシン向けのアプリを、ツールの開発サーバーで開きます。開発サーバーを持たない Rollup、Rolldown、独自の `page` コマンドでは、crossbind 自身のサーバーで開きます。ページを編集すると再読み込みし、ネイティブコードを編集するとアプリを再ビルドして開き直します。ページのコンソールはターミナルに表示されます。',
    'Writes the app and what installs it: `release/<name>.app` for both Apple silicon and Intel by default, signed ad hoc or with a [Developer ID](/reference/app/installers/#signing-a-macos-app), and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.':
        'アプリとそのインストーラーを書き出します：macOS では、デフォルトで Apple シリコンと Intel の両方に対応し、アドホック署名または [Developer ID](/reference/app/installers/#signing-a-macos-app) で署名した `release/<name>.app` とその `.dmg`、Linux ではフォルダーとその `.tar.gz` と `.deb`。',
    'The Linux app for x64 and arm64, from a Mac too.': 'x64 と arm64 向けの Linux のアプリ。Mac からも作れます。',
    'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.':
        'x64 と arm64 向けの Windows のアプリ。それぞれに `.zip` と `-setup.exe` が付きます。Mac や Linux からも作れます。',
    'Opens the app in the iOS Simulator on the dev server: the one booted, else an iPhone of the newest iOS.':
        '開発サーバーで、アプリを iOS シミュレーターで開きます：起動中のシミュレーター、なければ最新の iOS の iPhone です。',
    "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). With several connected, `--device <name>` picks one by its name or UDID. The phone reaches the dev server through its cable, or over the local network when it is paired that way.":
        '接続した iPhone や iPad でアプリを開きます。アプリのチームのために Xcode が署名します（無料の Personal Team でも使えます）。複数接続している場合は、`--device <name>` で名前か UDID によって 1 台を選びます。デバイスはケーブル経由で、またはそのようにペアリングしていればローカルネットワーク経由で開発サーバーに接続します。',
    "Writes the app's Xcode project, `release/<name>-ios/`.": 'アプリの Xcode プロジェクト `release/<name>-ios/` を書き出します。',
    'Installs the app on the attached Android device or emulator and opens it on the dev server. crossbind starts no emulator: start one, or connect a phone with USB debugging on; with several attached, set `ANDROID_SERIAL`. On an Apple silicon Mac its amd64 build image runs emulated, so the app takes a while to reopen after an edit to native code.':
        '接続した Android デバイスかエミュレーターにアプリをインストールし、開発サーバーで開きます。crossbind はエミュレーターを起動しません。エミュレーターを起動するか、USB デバッグを有効にしたスマートフォンを接続してください。複数接続している場合は `ANDROID_SERIAL` を設定します。Apple シリコンの Mac では amd64 のビルドイメージがエミュレーションで動くので、ネイティブコードを編集した後、アプリが再び開くまでしばらくかかります。',
    "Writes the app's Gradle project and its release `.apk`, for arm64-v8a and x86_64, and an `.aab` with an upload key.":
        'アプリの Gradle プロジェクトと、arm64-v8a と x86_64 向けのリリース用 `.apk` を書き出し、アップロード鍵があれば `.aab` も書き出します。',
    "Writes the app's package for Android TV, once `androidTV({ banner })` of [the Android TV extension](/reference/config/crossbind-config/#android-tv) is among the extensions.":
        '[Android TV 拡張機能](/reference/config/crossbind-config/#android-tv)の `androidTV({ banner })` を拡張機能に加えると、アプリの Android TV 向けパッケージを書き出します。',
    "Builds the project that `crossbind build -p ios` or `-p android` wrote and opens the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page's console shows in the terminal.":
        '`crossbind build -p ios` または `-p android` が書き出したプロジェクトをビルドし、アプリを iOS シミュレーター、iPhone や iPad（`-a device` を指定）、または接続した Android デバイスで、開発サーバーなしにアプリ自身のページで開きます。ページのコンソールはターミナルに表示されます。',
    "The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode's command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind's Docker images on this machine, under the default runner or `RUNNER=docker-exec`; a [remote](/guide/remote-builds/) or local runner cannot build them.":
        'テンプレートには、それぞれの npm スクリプトがあります：`npm run dev`、`npm run build:windows`、`npm run dev:android` など。macOS のアプリは Xcode のコマンドラインツールで、iOS のアプリは Xcode でビルドします。Linux、Windows、Android のアプリは、既定のランナーか `RUNNER=docker-exec` のもとで、このマシン上の crossbind の Docker イメージでビルドします。[リモート](/guide/remote-builds/)やローカルのランナーではビルドできません。',
    "An Android app reaches the device through this machine's `adb`, which crossbind does not install: `brew install --cask android-platform-tools` on macOS, `sudo apt install adb` on Debian and Ubuntu, or Android Studio's. An app the device already has under another key, such as the one Google Play installed, cannot be updated: crossbind names the `adb uninstall` that removes it, with its data, and leaves running it to you.":
        'Android アプリは、このマシンの `adb` を通じてデバイスに届きます。crossbind はこれをインストールしません：macOS では `brew install --cask android-platform-tools`、Debian と Ubuntu では `sudo apt install adb`、または Android Studio に付属のものを使ってください。Google Play がインストールしたもののように、デバイスに別の鍵で入っているアプリは更新できません。crossbind はそのアプリをデータごと削除する `adb uninstall` を示しますが、実行はしません。',
    'To ship a website too, use the same entry point with the bundler. Use `vite` to serve the website, `vite build` to build it, and `crossbind app dev` for the native app. Pass tool arguments after `--`, as in `crossbind build -- --mode staging`.':
        'Web サイトも公開するには、同じエントリポイントをバンドラーで使います。Web サイトの配信には `vite`、ビルドには `vite build`、ネイティブアプリには `crossbind app dev` を使います。ツールの引数は、`crossbind build -- --mode staging` のように `--` の後に渡します。',
    'What the app does for the page': 'アプリがページのためにすること',
    "The page imports the app's own functions from `@crossbind/extension-app/page`, and the app's C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:":
        'ページはアプリ自身の関数を `@crossbind/extension-app/page` からインポートし、アプリの C++ は `<crossbind/extension.h>` の `invoke()` で名前を指定してそれに到達します：',
    "**Files:** open and message dialogs everywhere, save dialogs on the desktop, the paths of the files dropped on a desktop window, as the event `drop`, and the app's own data, cache and log folders.":
        '**ファイル：** どこでも使える開くダイアログとメッセージダイアログ、デスクトップの保存ダイアログ、デスクトップのウィンドウにドロップされたファイルのパス（`drop` イベント）、アプリ自身のデータ、キャッシュ、ログのフォルダー。',
    "**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet, a TV or a desktop (`device.formFactor`), and the system's version, as the page starts.":
        '**動作環境：** `device` は、ページの起動時に、プラットフォーム、アーキテクチャ、デバイスがスマートフォン、タブレット、テレビ、デスクトップのどれか（`device.formFactor`）、システムのバージョンをページに伝えます。',
    '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.':
        '**シェル：** 既定のブラウザーでリンクを開く、`shell({ openPath })` が許す場所でファイルを既定のアプリで開く、ファイルをフォルダーで表示する、ファイルをゴミ箱に移す。',
    "**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app's C++ emits.":
        '**メニュー、トレイアイコン、通知**（デスクトップ）。それらのクリックはイベントとしてページに届き、アプリの C++ が発行するイベントも同様です。',
    '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.':
        '**リンクと単一インスタンス：** `app({ urlSchemes })` はアプリ独自のリンクからアプリを開き、`instance({ single: true })` は 2 回目の起動を実行中のアプリに引き渡します。',
    "**Devices:** the camera, the microphone and the location reach the page through the web's own APIs, once `app({ permissions })` gives the reason for each.":
        '**デバイス：** カメラ、マイク、位置情報は、`app({ permissions })` でそれぞれの理由を示せば、Web 自身の API を通してページに届きます。',
    'The [reference](/reference/js/app/#the-app-s-functions) lists which platform has which.':
        'どのプラットフォームに何があるかは[リファレンス](/reference/js/app/#the-app-s-functions)にあります。',
    "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.":
        '拡張機能は、アプリの関数をページにさらに提供するパッケージです。`crossbind add <package>` で拡張機能をインストールして `crossbind.config.js` に登録すると、アプリのホストがそのネイティブコードを組み込んでビルドします。',
    "Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/using-extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.":
        'どの拡張機能にも npm のキーワード [crossbind-extension]({search}) が付いています。crossbind 自身のものも同様で、ほかの人が公開するものを crossbind はレビューしていません。`{create} -- my-extension Extension` で独自の拡張機能を始められます。使い方と書き方は[拡張機能](/guide/using-extensions/)に、crossbind 自身の拡張機能は[カタログ]({catalog})にあります。',
    Configuration: '設定',
    'The options of `app()` in `crossbind.config.js` describe the app. Every one is optional:':
        '`crossbind.config.js` の `app()` のオプションがアプリを記述します。どのオプションも省略できます：',
    "The name the app shows: its window's title, its menus, the label under its icon.":
        'アプリが表示する名前：ウィンドウのタイトル、メニュー、アイコンの下のラベル。',
    'The bundle id on Apple platforms, the application id on Android.':
        'Apple のプラットフォームでは Bundle ID、Android ではアプリケーション ID。',
    "A square PNG, best at 1024 × 1024, made into each platform's icon.":
        '正方形の PNG（1024 × 1024 が最適）。各プラットフォームのアイコンになります。',
    "The first desktop window's size and limits, `resizable`, `fullscreen` and `titleBar` (which lays a macOS page under the title bar's buttons), and every window's `backgroundColor`.":
        '最初のデスクトップウィンドウのサイズと制限、`resizable`、`fullscreen`、`titleBar`（macOS でページをタイトルバーのボタンの下に敷きます）、そしてすべてのウィンドウの `backgroundColor`。',
    'The category macOS and Linux menus list the app under, and the line its About panel shows.':
        'macOS と Linux のメニューでアプリが分類されるカテゴリと、About パネルに表示される 1 行。',
    'The schemes whose links open the app.': 'リンクでアプリを開くスキーム。',
    'The reason the app gives for the camera, the microphone and the location.': 'カメラ、マイク、位置情報についてアプリが示す理由。',
    'The Apple team that signs an iOS app.': 'iOS アプリに署名する Apple のチーム。',
    "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.":
        "拡張機能のオプションは `extensions` 内の呼び出しに書きます。`instance({ single: true })` はデスクトップアプリを 1 つのインスタンスに保ち、`shell({ openPath: ['data', 'picked'] })` はページの `shell.openPath` がファイルを開ける場所を、`updater({ url, publicKey })` はデスクトップアプリがアップデートを見つける場所を指定します。",
    Distribute: '配布',
    "`crossbind build` writes what installs a desktop app beside it, and `crossbind upload <store>` builds the app and sends it to a store's testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app's installers and update to a draft GitHub release; `crossbind release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:":
        '`crossbind build` はデスクトップアプリをインストールするものをその横に書き出し、`crossbind upload <store>` はアプリをビルドしてストアのテスターに送ります。`app-store` は App Store Connect と TestFlight へ、`google-play` は Google Play のテストトラックへ、`github` はデスクトップアプリのインストーラーとアップデートを GitHub Release の下書きへ送ります。その後 `crossbind release <store>` で全員に公開します。`crossbind add @crossbind/extension-<store>` でアプリにストアを追加します。それぞれにページがあります：',
    '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.':
        '[インストーラーと署名](/guide/installers/)：ディスクイメージ、Debian パッケージ、セットアッププログラム、そして macOS や Windows のアプリに署名する鍵。',
    '[Updates](/guide/updates/): a desktop app that updates itself and a store app that updates its page, with updates only your key signs.':
        '[アップデート](/guide/updates/)：自身を更新するデスクトップアプリと、ページを更新するストアのアプリ。アップデートに署名できるのは自分の鍵だけです。',
    '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.':
        '[App Store](/guide/app-store/)、[Google Play](/guide/google-play/)、[GitHub Releases](/guide/github-releases/)：それぞれ 1 つのコマンドで、手元のマシンからでも CI からでも。',
    '[Snap Store](/guide/snap-store/): a Linux app, to its testers and then to everyone.':
        '[Snap Store](/guide/snap-store/)：Linux アプリを、まずテスターに、その後すべての人に公開します。',
    "[Meta Horizon Store](/guide/meta-horizon-store/): a Quest app, to a private testing channel and then to Meta's review.":
        '[Meta Horizon Store](/guide/meta-horizon-store/)：Quest アプリを、非公開のテスト用チャンネルへ、続いて Meta の審査へ。',
    '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.':
        '[winget と Microsoft Store](/guide/winget-microsoft-store/)：どちらも GitHub Release から Windows のセットアップを取得します。',
    "Each store is a publisher that an [extension](/guide/using-extensions/) adds; an extension of yours with the same name replaces crossbind's.":
        '各ストアは[拡張機能](/guide/using-extensions/)が追加するパブリッシャーです。同じ名前の独自の拡張機能は crossbind のものを置き換えます。',
    Size: 'サイズ',
    "No browser engine ships inside, so an app stays small: see [the sample app's sizes](/guide/performance/#size).":
        'ブラウザーエンジンを同梱しないので、アプリは小さいままです。[サンプルアプリのサイズ](/guide/performance/#size)を参照してください。',
    Limits: '制限',
    "**A page from a build tool:** Vite, Rsbuild, Rspack, webpack, Next.js's static export, Rollup, Rolldown, esbuild or Bun. The app carries its page and runs no server, so a page rendered at each request, as Next.js's dynamic routes, cannot be it: make it client-rendered, with its data from an API. To show a deployed site as it is, add `@crossbind/extension-page-navigation`, list the site's origin in `pageNavigation({ load })` and open it with `location.href`; it reaches none of the app's functions, and a store may turn down an app that only shows a website ([Security](/reference/app/security/)).":
        '**ビルドツールで作ったページ：** Vite、Rsbuild、Rspack、webpack、Next.js の静的エクスポート、Rollup、Rolldown、esbuild、Bun。アプリはページを同梱し、サーバーを動かさないので、Next.js の動的ルートのようにリクエストごとにレンダリングするページは使えません。データを API から取得する、クライアントでレンダリングするページにしてください。デプロイ済みのサイトをそのまま表示するには、`@crossbind/extension-page-navigation` を追加し、`pageNavigation({ load })` にサイトのオリジンを登録して、`location.href` で開きます。そのサイトはアプリの機能に一切アクセスできず、Web サイトを表示するだけのアプリはストアに却下されることがあります（[セキュリティ](/reference/app/security/)）。',
    '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later. An Android TV app runs from Android 12 on, on 32-bit armeabi-v7a too.':
        '**macOS 11、iOS 15.1、Android 13** 以降：iOS は arm64 のみ、Android は arm64-v8a と x86_64 で、Android System WebView 116 以降が必要です。Android TV アプリは Android 12 以降で動作し、32 ビットの armeabi-v7a にも対応します。',
    '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.':
        '**Linux** には、WebKitGTK 4.1（リリース 2.40 以降）がある glibc のシステムが必要です。**Windows** には WebView2 Runtime が必要で、Windows 11 には含まれています。',
    '**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](/reference/app/limits/) lists what is still unchecked on each platform.':
        '**まだすべてがどこでも確認されているわけではありません：** 実際の Developer ID による署名と公証、クラウドの鍵サービスによる Windows の署名、Windows マシンでのビルド、Linux と Windows でのいくつかのデスクトップ機能。各プラットフォームでまだ確認されていないものは[リファレンス](/reference/app/limits/)にあります。',
    '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [Identity and window](/reference/app/window/) and the pages after it.':
        '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) がテンプレートです：ページ、C++、ビルド済みライブラリと、すべてのプラットフォーム向けのスクリプト。完全なリファレンス：[識別情報とウィンドウ](/reference/app/window/)とそれに続くページ。',
    Apps: 'アプリ',
    Extensions: '拡張機能',
    '[{name}](https://www.npmjs.com/package/{name}): {summary}':
        '[{name}](https://www.npmjs.com/package/{name})：{summary}',
};
