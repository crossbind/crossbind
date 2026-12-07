// The app extension's page, its README (extensions/app/README.md), in Japanese, keyed by its English.
export default {
    app: 'app',
    "The app host: a project's page in the system webview and its bindings native in Hermes, as an app for macOS, Linux, Windows, iOS and Android.":
        'アプリのホスト：プロジェクトのページをシステムのWebビューで、そのバインディングをHermesでネイティブに動かし、macOS、Linux、Windows、iOS、Android向けのアプリにします。',
    npm: 'npm',
    Source: 'ソース',
    "That installs it with the app's package manager and lists `app()` in the app's `crossbind.config.js`, whose options are the app's settings; `target: { runtimeEnv: 'app' }` makes the project an app:":
        "これはアプリのパッケージマネージャーでインストールし、アプリの `crossbind.config.js` に `app()` を並べます。そのオプションがアプリの設定です。`target: { runtimeEnv: 'app' }` でプロジェクトがアプリになります：",
    Use: '使い方',
    "`crossbind app dev` opens the app on the tool's dev server, and `crossbind app build` makes it for this machine or the platform `-p` names: a macOS, Linux or Windows app, an Xcode project for iOS, or an Android APK. The page imports `crossbind/app` for the app's own functions and events.":
        '`crossbind app dev` はツールの開発サーバーでアプリを開き、`crossbind app build` はこのマシン向け、または `-p` が指定するプラットフォーム向けにビルドします：macOS、Linux、Windows のアプリ、iOS 向けの Xcode プロジェクト、Android の APK です。ページはアプリ独自の関数とイベントのために `crossbind/app` をインポートします。',
    Options: 'オプション',
    "`app({ … })` takes the app's settings, each optional: its name, id, icon and window, the links and files that open it, the reasons it gives for devices, its installers and its stores. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) has each.":
        '`app({ … })` はアプリの設定を受け取り、どれも省略できます：名前、ID、アイコン、ウィンドウ、アプリを開くリンクとファイル、デバイスについて示す理由、インストーラー、ストアです。それぞれは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) にあります。',
    Platforms: 'プラットフォーム',
    'macOS, Linux, Windows, iOS and Android. Its own extensions, as `links` and `files`, come with it.':
        'macOS、Linux、Windows、iOS、Android。`links` や `files` など、独自の拡張機能も一緒に入ります。',
    "It carries webview/webview (MIT), JSI's `jsi.cpp` (MIT) and the WebView2 SDK's license (BSD-3-Clause) in `third_party/`; an app links Hermes (MIT), the release React Native publishes, built from its pinned source on Linux and Windows.":
        'webview/webview（MIT）、JSI の `jsi.cpp`（MIT）、WebView2 SDK のライセンス（BSD-3-Clause）を `third_party/` に含みます。アプリは Hermes（MIT）をリンクします。React Native が公開するリリースで、Linux と Windows では固定したソースからビルドします。',
};
