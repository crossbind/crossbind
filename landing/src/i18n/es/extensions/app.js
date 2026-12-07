// The app extension's page, its README (extensions/app/README.md), in Spanish, keyed by its English.
export default {
    app: 'app',
    "The app host: a project's page in the system webview and its bindings native in Hermes, as an app for macOS, Linux, Windows, iOS and Android.":
        'El host de la app: la página de un proyecto en el webview del sistema y sus bindings nativos en Hermes, como app para macOS, Linux, Windows, iOS y Android.',
    npm: 'npm',
    Source: 'Código fuente',
    "That installs it with the app's package manager and lists `app()` in the app's `crossbind.config.js`, whose options are the app's settings; `target: { runtimeEnv: 'app' }` makes the project an app:":
        "Eso lo instala con el gestor de paquetes de la app y lista `app()` en el `crossbind.config.js` de la app, cuyas opciones son los ajustes de la app; `target: { runtimeEnv: 'app' }` convierte el proyecto en una app:",
    Use: 'Uso',
    "`crossbind app dev` opens the app on the tool's dev server, and `crossbind app build` makes it for this machine or the platform `-p` names: a macOS, Linux or Windows app, an Xcode project for iOS, or an Android APK. The page imports `crossbind/app` for the app's own functions and events.":
        '`crossbind app dev` abre la app en el servidor de desarrollo de la herramienta, y `crossbind app build` la compila para esta máquina o para la plataforma que nombra `-p`: una app de macOS, Linux o Windows, un proyecto de Xcode para iOS o un APK de Android. La página importa `crossbind/app` para las funciones y los eventos propios de la app.',
    Options: 'Opciones',
    "`app({ … })` takes the app's settings, each optional: its name, id, icon and window, the links and files that open it, the reasons it gives for devices, its installers and its stores. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) has each.":
        '`app({ … })` toma los ajustes de la app, todos opcionales: su nombre, id, icono y ventana, los enlaces y archivos que la abren, los motivos que da para los dispositivos, sus instaladores y sus tiendas. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) describe cada uno.',
    Platforms: 'Plataformas',
    'macOS, Linux, Windows, iOS and Android. Its own extensions, as `links` and `files`, come with it.':
        'macOS, Linux, Windows, iOS y Android. Sus propias extensiones, como `links` y `files`, vienen con él.',
    "It carries webview/webview (MIT), JSI's `jsi.cpp` (MIT) and the WebView2 SDK's license (BSD-3-Clause) in `third_party/`; an app links Hermes (MIT), the release React Native publishes, built from its pinned source on Linux and Windows.":
        'Incluye webview/webview (MIT), `jsi.cpp` de JSI (MIT) y la licencia del SDK de WebView2 (BSD-3-Clause) en `third_party/`; una app enlaza Hermes (MIT), la versión que publica React Native, compilada desde su código fuente fijado en Linux y Windows.',
};
