// The app extension's page, its README (extensions/app/README.md), in Polish, keyed by its English.
export default {
    app: 'app',
    "The app host: a project's page in the system webview and its bindings native in Hermes, as an app for macOS, Linux, Windows, iOS and Android.":
        'Host aplikacji: strona projektu w systemowym webview i jego powiązania natywnie w Hermes, jako aplikacja na macOS, Linux, Windows, iOS i Android.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    "That installs it with the app's package manager and lists `app()` in the app's `crossbind.config.js`, whose options are the app's settings; `target: { runtimeEnv: 'app' }` makes the project an app:":
        "To instaluje go menedżerem pakietów aplikacji i wymienia `app()` w `crossbind.config.js` aplikacji, którego opcje są ustawieniami aplikacji; `target: { runtimeEnv: 'app' }` czyni projekt aplikacją:",
    Use: 'Użycie',
    "`crossbind app dev` opens the app on the tool's dev server, and `crossbind app build` makes it for this machine or the platform `-p` names: a macOS, Linux or Windows app, an Xcode project for iOS, or an Android APK. The page imports `crossbind/app` for the app's own functions and events.":
        '`crossbind app dev` otwiera aplikację na serwerze deweloperskim narzędzia, a `crossbind app build` buduje ją na tę maszynę albo na platformę, którą wskazuje `-p`: aplikację na macOS, Linux lub Windows, projekt Xcode na iOS albo plik APK na Androida. Strona importuje `crossbind/app` dla własnych funkcji i zdarzeń aplikacji.',
    Options: 'Opcje',
    "`app({ … })` takes the app's settings, each optional: its name, id, icon and window, the links and files that open it, the reasons it gives for devices, its installers and its stores. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) has each.":
        '`app({ … })` przyjmuje ustawienia aplikacji, każde opcjonalne: jej nazwę, identyfikator, ikonę i okno, linki i pliki, które ją otwierają, powody, które podaje przy dostępie do urządzeń, jej instalatory i sklepy. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) opisuje każde z nich.',
    Platforms: 'Platformy',
    'macOS, Linux, Windows, iOS and Android. Its own extensions, as `links` and `files`, come with it.':
        'macOS, Linux, Windows, iOS i Android. Jego własne rozszerzenia, jak `links` i `files`, przychodzą razem z nim.',
    "It carries webview/webview (MIT), JSI's `jsi.cpp` (MIT) and the WebView2 SDK's license (BSD-3-Clause) in `third_party/`; an app links Hermes (MIT), the release React Native publishes, built from its pinned source on Linux and Windows.":
        'Zawiera webview/webview (MIT), `jsi.cpp` z JSI (MIT) i licencję WebView2 SDK (BSD-3-Clause) w `third_party/`; aplikacja linkuje Hermes (MIT), wydanie publikowane przez React Native, na Linuksie i Windows zbudowane z przypiętego źródła.',
};
