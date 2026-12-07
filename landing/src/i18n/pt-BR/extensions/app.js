// The app extension's page, its README (extensions/app/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    app: 'app',
    "The app host: a project's page in the system webview and its bindings native in Hermes, as an app for macOS, Linux, Windows, iOS and Android.":
        'O host do app: a página de um projeto no webview do sistema e seus bindings nativos no Hermes, como app para macOS, Linux, Windows, iOS e Android.',
    npm: 'npm',
    Source: 'Código-fonte',
    "That installs it with the app's package manager and lists `app()` in the app's `crossbind.config.js`, whose options are the app's settings; `target: { runtimeEnv: 'app' }` makes the project an app:":
        "Isso o instala com o gerenciador de pacotes do app e lista `app()` no `crossbind.config.js` do app, cujas opções são as configurações do app; `target: { runtimeEnv: 'app' }` faz do projeto um app:",
    Use: 'Uso',
    "`crossbind app dev` opens the app on the tool's dev server, and `crossbind app build` makes it for this machine or the platform `-p` names: a macOS, Linux or Windows app, an Xcode project for iOS, or an Android APK. The page imports `crossbind/app` for the app's own functions and events.":
        '`crossbind app dev` abre o app no servidor de desenvolvimento da ferramenta, e `crossbind app build` o compila para esta máquina ou para a plataforma que `-p` nomeia: um app de macOS, Linux ou Windows, um projeto do Xcode para iOS ou um APK de Android. A página importa `crossbind/app` para as funções e os eventos próprios do app.',
    Options: 'Opções',
    "`app({ … })` takes the app's settings, each optional: its name, id, icon and window, the links and files that open it, the reasons it gives for devices, its installers and its stores. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) has each.":
        '`app({ … })` recebe as configurações do app, todas opcionais: nome, id, ícone e janela, os links e arquivos que o abrem, os motivos que ele dá para os dispositivos, seus instaladores e suas lojas. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) descreve cada uma.',
    Platforms: 'Plataformas',
    'macOS, Linux, Windows, iOS and Android. Its own extensions, as `links` and `files`, come with it.':
        'macOS, Linux, Windows, iOS e Android. Suas próprias extensões, como `links` e `files`, vêm com ele.',
    "It carries webview/webview (MIT), JSI's `jsi.cpp` (MIT) and the WebView2 SDK's license (BSD-3-Clause) in `third_party/`; an app links Hermes (MIT), the release React Native publishes, built from its pinned source on Linux and Windows.":
        'Ele traz webview/webview (MIT), o `jsi.cpp` do JSI (MIT) e a licença do SDK do WebView2 (BSD-3-Clause) em `third_party/`; um app vincula o Hermes (MIT), a versão que o React Native publica, compilada a partir do código-fonte fixado no Linux e no Windows.',
};
