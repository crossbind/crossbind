// The app extension's page, its README (extensions/app/README.md), in Russian, keyed by its English.
export default {
    app: 'app',
    "The app host: a project's page in the system webview and its bindings native in Hermes, as an app for macOS, Linux, Windows, iOS and Android.":
        'Хост приложения: страница проекта в системном webview и его привязки, работающие нативно в Hermes, как приложение для macOS, Linux, Windows, iOS и Android.',
    npm: 'npm',
    Source: 'Исходный код',
    "That installs it with the app's package manager and lists `app()` in the app's `crossbind.config.js`, whose options are the app's settings; `target: { runtimeEnv: 'app' }` makes the project an app:":
        "Эта команда устанавливает его менеджером пакетов приложения и добавляет `app()` в `crossbind.config.js` приложения; его опции — это настройки приложения, а `target: { runtimeEnv: 'app' }` делает проект приложением:",
    Use: 'Использование',
    "`crossbind app dev` opens the app on the tool's dev server, and `crossbind app build` makes it for this machine or the platform `-p` names: a macOS, Linux or Windows app, an Xcode project for iOS, or an Android APK. The page imports `crossbind/app` for the app's own functions and events.":
        '`crossbind app dev` открывает приложение на dev-сервере инструмента, а `crossbind app build` собирает его для этой машины или для платформы, которую называет `-p`: приложение для macOS, Linux или Windows, проект Xcode для iOS или APK для Android. Страница импортирует `crossbind/app` ради собственных функций и событий приложения.',
    Options: 'Параметры',
    "`app({ … })` takes the app's settings, each optional: its name, id, icon and window, the links and files that open it, the reasons it gives for devices, its installers and its stores. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) has each.":
        '`app({ … })` принимает настройки приложения, каждая из которых необязательна: его имя, id, значок и окно, ссылки и файлы, которые его открывают, причины, которые оно указывает для доступа к устройствам, его установщики и магазины. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) описывает каждую.',
    Platforms: 'Платформы',
    'macOS, Linux, Windows, iOS and Android. Its own extensions, as `links` and `files`, come with it.':
        'macOS, Linux, Windows, iOS и Android. Его собственные расширения, такие как `links` и `files`, идут вместе с ним.',
    "It carries webview/webview (MIT), JSI's `jsi.cpp` (MIT) and the WebView2 SDK's license (BSD-3-Clause) in `third_party/`; an app links Hermes (MIT), the release React Native publishes, built from its pinned source on Linux and Windows.":
        'Он содержит webview/webview (MIT), `jsi.cpp` из JSI (MIT) и лицензию WebView2 SDK (BSD-3-Clause) в `third_party/`; приложение связывается с Hermes (MIT) — релизом, который публикует React Native, а на Linux и Windows собранным из закреплённого исходного кода.',
};
