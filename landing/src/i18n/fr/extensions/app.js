// The app extension's page, its README (extensions/app/README.md), in French, keyed by its English.
export default {
    app: 'app',
    "The app host: a project's page in the system webview and its bindings native in Hermes, as an app for macOS, Linux, Windows, iOS and Android.":
        'L’hôte de l’app\u00a0: la page d’un projet dans la webview du système et ses liaisons natives dans Hermes, en app pour macOS, Linux, Windows, iOS et Android.',
    npm: 'npm',
    Source: 'Code source',
    "That installs it with the app's package manager and lists `app()` in the app's `crossbind.config.js`, whose options are the app's settings; `target: { runtimeEnv: 'app' }` makes the project an app:":
        "Cela l’installe avec le gestionnaire de paquets de l’app et liste `app()` dans le `crossbind.config.js` de l’app, dont les options sont les réglages de l’app; `target: { runtimeEnv: 'app' }` fait du projet une app\u00a0:",
    Use: 'Utilisation',
    "`crossbind app dev` opens the app on the tool's dev server, and `crossbind app build` makes it for this machine or the platform `-p` names: a macOS, Linux or Windows app, an Xcode project for iOS, or an Android APK. The page imports `crossbind/app` for the app's own functions and events.":
        '`crossbind app dev` ouvre l’app sur le serveur de développement de l’outil, et `crossbind app build` la construit pour cette machine ou pour la plateforme que nomme `-p`\u00a0: une app macOS, Linux ou Windows, un projet Xcode pour iOS ou un APK Android. La page importe `crossbind/app` pour les fonctions et les événements propres à l’app.',
    Options: 'Options',
    "`app({ … })` takes the app's settings, each optional: its name, id, icon and window, the links and files that open it, the reasons it gives for devices, its installers and its stores. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) has each.":
        '`app({ … })` prend les réglages de l’app, tous facultatifs\u00a0: son nom, son identifiant, son icône et sa fenêtre, les liens et les fichiers qui l’ouvrent, les raisons qu’elle donne pour les appareils, ses installeurs et ses stores. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) décrit chacun.',
    Platforms: 'Plateformes',
    'macOS, Linux, Windows, iOS and Android. Its own extensions, as `links` and `files`, come with it.':
        'macOS, Linux, Windows, iOS et Android. Ses propres extensions, comme `links` et `files`, viennent avec lui.',
    "It carries webview/webview (MIT), JSI's `jsi.cpp` (MIT) and the WebView2 SDK's license (BSD-3-Clause) in `third_party/`; an app links Hermes (MIT), the release React Native publishes, built from its pinned source on Linux and Windows.":
        'Il embarque webview/webview (MIT), le `jsi.cpp` de JSI (MIT) et la licence du SDK WebView2 (BSD-3-Clause) dans `third_party/`; une app lie Hermes (MIT), la version que publie React Native, compilée depuis sa source épinglée sous Linux et Windows.',
};
