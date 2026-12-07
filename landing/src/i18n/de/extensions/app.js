// The app extension's page, its README (extensions/app/README.md), in German, keyed by its English.
export default {
    app: 'app',
    "The app host: a project's page in the system webview and its bindings native in Hermes, as an app for macOS, Linux, Windows, iOS and Android.":
        'Der App-Host: die Seite eines Projekts in der Webview des Systems und seine Bindungen nativ in Hermes, als App für macOS, Linux, Windows, iOS und Android.',
    npm: 'npm',
    Source: 'Quelle',
    "That installs it with the app's package manager and lists `app()` in the app's `crossbind.config.js`, whose options are the app's settings; `target: { runtimeEnv: 'app' }` makes the project an app:":
        "Das installiert ihn mit dem Paketmanager der App und listet `app()` in der `crossbind.config.js` der App, dessen Optionen die Einstellungen der App sind; `target: { runtimeEnv: 'app' }` macht das Projekt zur App:",
    Use: 'Verwendung',
    "`crossbind app dev` opens the app on the tool's dev server, and `crossbind app build` makes it for this machine or the platform `-p` names: a macOS, Linux or Windows app, an Xcode project for iOS, or an Android APK. The page imports `crossbind/app` for the app's own functions and events.":
        '`crossbind app dev` öffnet die App auf dem Dev-Server des Tools, und `crossbind app build` baut sie für diesen Rechner oder die Plattform, die `-p` nennt: eine macOS-, Linux- oder Windows-App, ein Xcode-Projekt für iOS oder eine Android-APK. Die Seite importiert `crossbind/app` für die eigenen Funktionen und Ereignisse der App.',
    Options: 'Optionen',
    "`app({ … })` takes the app's settings, each optional: its name, id, icon and window, the links and files that open it, the reasons it gives for devices, its installers and its stores. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) has each.":
        '`app({ … })` nimmt die Einstellungen der App, jede optional: ihren Namen, ihre ID, ihr Symbol und ihr Fenster, die Links und Dateien, die sie öffnen, die Gründe, die sie für Geräte angibt, ihre Installer und ihre Stores. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) beschreibt jede.',
    Platforms: 'Plattformen',
    'macOS, Linux, Windows, iOS and Android. Its own extensions, as `links` and `files`, come with it.':
        'macOS, Linux, Windows, iOS und Android. Seine eigenen Erweiterungen, wie `links` und `files`, kommen mit ihm.',
    "It carries webview/webview (MIT), JSI's `jsi.cpp` (MIT) and the WebView2 SDK's license (BSD-3-Clause) in `third_party/`; an app links Hermes (MIT), the release React Native publishes, built from its pinned source on Linux and Windows.":
        'Er enthält webview/webview (MIT), `jsi.cpp` von JSI (MIT) und die Lizenz des WebView2 SDK (BSD-3-Clause) in `third_party/`; eine App bindet Hermes (MIT) ein, das Release, das React Native veröffentlicht, auf Linux und Windows aus seinem festgelegten Quellcode gebaut.',
};
