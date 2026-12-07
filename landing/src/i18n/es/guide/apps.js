// The guide's "Apps" page (src/guide/pages/apps.js) in Spanish, keyed by its English.
export default {
    Apps: 'Apps',
    'Build a page and the C++ or Rust it imports into an app for macOS, Linux, Windows, iOS and Android, with no Node.js and no browser engine inside.':
        'Compila una página y el C++ o el Rust que importa en una app para macOS, Linux, Windows, iOS y Android, sin Node.js ni motor de navegador dentro.',
    "crossbind builds a page and the native code it imports into an app for macOS, Linux, Windows, iOS and Android. The page runs in the system webview; the C++ and Rust run natively in the app's own process, with no Node.js and no browser engine of its own.":
        'crossbind compila una página y el código nativo que importa en una app para macOS, Linux, Windows, iOS y Android. La página se ejecuta en el webview del sistema; el C++ y el Rust se ejecutan de forma nativa en el propio proceso de la app, sin Node.js ni un motor de navegador propio.',
    Setup: 'Configuración',
    'Start from the template:': 'Empieza con la plantilla:',
    'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:':
        'O, en un proyecto existente, instala el host de la app, inclúyelo como `app()` en `extensions` y define el entorno de ejecución como `app`:',
    "The tool's config has [`crossbind()`](/guide/bundler-plugins/), as for the browser, and `crossbind app` runs that tool: Vite, Rsbuild, Rspack, webpack, Next.js (its static export), Rollup or Rolldown. An esbuild or Bun script, which no config file shows, runs as `app({ build })` in `crossbind.config.js` names it. C++ goes in `src/native`, and the page imports its headers as a web page does:":
        'La configuración de la herramienta lleva [`crossbind()`](/guide/bundler-plugins/), como para el navegador, y `crossbind app` ejecuta esa herramienta: Vite, Rsbuild, Rspack, webpack, Next.js (su exportación estática), Rollup o Rolldown. Un script de esbuild o Bun, que ningún archivo de configuración muestra, se ejecuta como lo indica `app({ build })` en `crossbind.config.js`. El C++ va en `src/native`, y la página importa sus archivos de encabezado como lo hace una página web:',
    "Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threading/). An object lives in the app's process while the page holds its handle, and an error keeps its own fields, such as `code`.":
        'Cada llamada, cada `new` y cada lectura de una propiedad devuelve una promesa, como en un [worker](/guide/threading/) del navegador. Un objeto vive en el proceso de la app mientras la página conserva su handle, y un error conserva sus propios campos, como `code`.',
    'Develop and build': 'Desarrolla y compila',
    "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and an `app({ build })` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.":
        'Abre la app de este equipo en el servidor de desarrollo de la herramienta, o en el propio de crossbind para Rollup, Rolldown y un comando `app({ build })`, que no tienen uno. Editar la página la recarga; editar el código nativo recompila la app y la vuelve a abrir. La consola de la página se muestra en la terminal.',
    'Writes the app and what installs it: `dist/<name>.app` and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.':
        'Escribe la app y lo que la instala: `dist/<name>.app` y su `.dmg` en macOS; una carpeta, su `.tar.gz` y su `.deb` en Linux.',
    'The Linux app for x64 and arm64, from a Mac too.': 'La app de Linux para x64 y arm64, también desde macOS.',
    'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.':
        'La app de Windows para x64 y arm64, cada una con su `.zip` y su `-setup.exe`, también desde macOS o Linux.',
    'Opens the app in the iOS Simulator on the dev server.':
        'Abre la app en el Simulador de iOS con el servidor de desarrollo.',
    "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). The phone reaches the dev server through its cable.":
        'Abre la app en el iPhone o iPad conectado, firmada por Xcode para el equipo de desarrollo de la app (un Personal Team gratuito sirve). El teléfono llega al servidor de desarrollo a través del cable.',
    "Writes the app's Xcode project, `dist/<name>-ios/`.":
        'Escribe el proyecto de Xcode de la app, `dist/<name>-ios/`.',
    'Installs the app on the attached Android device or emulator and opens it on the dev server.':
        'Instala la app en el dispositivo Android o el emulador conectado y la abre en el servidor de desarrollo.',
    "Writes the app's Gradle project and its release `.apk`, and an `.aab` with an upload key.":
        'Escribe el proyecto de Gradle de la app y su `.apk` de producción, y un `.aab` con una clave de subida.',
    "The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode's command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind's Docker images on this machine, under the default runner or `RUNNER=DOCKER_EXEC`; a [remote](/guide/remote-builds/) or local runner cannot build them.":
        'La plantilla tiene un script de npm para cada uno: `npm run dev`, `npm run build:windows`, `npm run dev:android`, etc. Las apps de macOS se compilan con las herramientas de línea de comandos de Xcode, y las de iOS, con Xcode. Las apps de Linux, Windows y Android se compilan en las imágenes de Docker de crossbind en este equipo, con el ejecutor predeterminado o `RUNNER=DOCKER_EXEC`; un ejecutor [remoto](/guide/remote-builds/) o local no puede compilarlas.',
    "One project can also be a web page. Leave `target.runtimeEnv` out of `crossbind.config.js` and list a WebAssembly build of each dependency: `crossbind app build` then makes the app and the tool's own build, as `vite build`, the web page. `process.env.CROSSBIND_APP_PLATFORM` tells them apart: it is undefined on the web, so the web build leaves out the apps' code.":
        'Un mismo proyecto también puede ser una página web. Deja `target.runtimeEnv` fuera de `crossbind.config.js` y enumera una compilación WebAssembly de cada dependencia: `crossbind app build` genera entonces la app, y la compilación propia de la herramienta, como `vite build`, la página web. `process.env.CROSSBIND_APP_PLATFORM` las distingue: no está definido en la web, así que la compilación web deja fuera el código de las apps.',
    'What the app does for the page': 'Lo que la app hace por la página',
    "The page imports the app's own functions from `crossbind/app`, and the app's C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:":
        'La página importa las funciones propias de la app desde `crossbind/app`, y el C++ de la app llega a ellas por su nombre con `invoke()` de `<crossbind/extension.h>`:',
    "**Files:** open and message dialogs everywhere, save dialogs on the desktop, and the app's own data, cache and log folders.":
        '**Archivos:** diálogos de apertura y de mensaje en todas partes, diálogos de guardado en el escritorio, y las carpetas propias de datos, caché y registros de la app.',
    "**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet or a desktop, and the system's version, as the page starts.":
        '**Dónde se ejecuta:** `device` le indica a la página su plataforma, su arquitectura, si el dispositivo es un teléfono, una tableta o un equipo de escritorio, y la versión del sistema, cuando arranca la página.',
    '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.':
        '**El shell:** abrir un enlace en el navegador predeterminado, abrir un archivo en su app predeterminada donde `shell({ openPath })` lo permite, mostrar un archivo en su carpeta, mover uno a la papelera.',
    "**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app's C++ emits.":
        '**Menús, un icono en la bandeja y notificaciones** en el escritorio. Sus clics llegan a la página como eventos, igual que los eventos que emite el C++ de la app.',
    '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.':
        '**Enlaces y una sola instancia:** `app({ urlSchemes })` abre la app desde sus propios enlaces, y `instance({ single: true })` pasa un segundo lanzamiento a la app que ya se está ejecutando.',
    "**Devices:** the camera, the microphone and the location reach the page through the web's own APIs, once `app({ permissions })` gives the reason for each.":
        '**Dispositivos:** la cámara, el micrófono y la ubicación llegan a la página a través de las propias API de la web, una vez que `app({ permissions })` da el motivo de cada uno.',
    'The [reference](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) lists which platform has which.':
        'La [referencia](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) indica qué tiene cada plataforma.',
    Extensions: 'Extensiones',
    "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.":
        'Una extensión es un paquete que le da a la página más funciones de la app. `crossbind add <package>` instala una y la enumera en `crossbind.config.js`; el host de la app incorpora su código nativo.',
    '[{name}](https://www.npmjs.com/package/{name}): {summary}':
        '[{name}](https://www.npmjs.com/package/{name}): {summary}',
    "Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.":
        'Cada extensión lleva la palabra clave de npm [crossbind-extension]({search}), también las propias de crossbind, y crossbind no ha revisado las que publican otras personas. `{create} -- my-extension Extension` inicia una propia. [Extensiones](/guide/extensions/) muestra cómo usar y escribir una, y [el catálogo]({catalog}) enumera las propias de crossbind.',
    Configuration: 'Configuración',
    'The options of `app()` in `crossbind.config.js` describe the app. Every one is optional:':
        'Las opciones de `app()` en `crossbind.config.js` describen la app. Todas son opcionales:',
    "The name the app shows: its window's title, its menus, the label under its icon.":
        'El nombre que muestra la app: el título de su ventana, sus menús, la etiqueta bajo su icono.',
    'The bundle id on Apple platforms, the application id on Android.':
        'El bundle ID en las plataformas de Apple, el application ID en Android.',
    "A square PNG, best at 1024 × 1024, made into each platform's icon.":
        'Un PNG cuadrado, mejor de 1024 × 1024, convertido en el icono de cada plataforma.',
    "The first desktop window's size and limits, `resizable`, `fullscreen` and `titleBar` (which lays a macOS page under the title bar's buttons), and every window's `backgroundColor`.":
        'El tamaño y los límites de la primera ventana de escritorio, `resizable`, `fullscreen` y `titleBar` (que coloca una página de macOS bajo los botones de la barra de título), y el `backgroundColor` de cada ventana.',
    'The category macOS and Linux menus list the app under, and the line its About panel shows.':
        'La categoría en la que los menús de macOS y Linux ponen la app, y la línea que muestra su panel Acerca de.',
    'The schemes whose links open the app.': 'Los esquemas cuyos enlaces abren la app.',
    'The reason the app gives for the camera, the microphone and the location.':
        'El motivo que da la app para usar la cámara, el micrófono y la ubicación.',
    "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.":
        "Las opciones de una extensión van en su llamada en `extensions`: `instance({ single: true })` mantiene una app de escritorio en una sola instancia, `shell({ openPath: ['data', 'picked'] })` indica dónde puede abrir archivos `shell.openPath` de la página, y `updater({ url, publicKey })` dónde encuentra sus actualizaciones una app de escritorio.",
    'The Apple team that signs an iOS app.': 'El equipo de desarrollo de Apple que firma una app de iOS.',
    Distribute: 'Distribución',
    "`crossbind app build` writes what installs a desktop app beside it, and `crossbind app upload <store>` builds the app and sends it to a store's testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app's installers and update to a draft GitHub release; `crossbind app release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:":
        '`crossbind app build` escribe junto a una app de escritorio lo que la instala, y `crossbind app upload <store>` compila la app y la envía a los testers de una tienda: `app-store` a App Store Connect y TestFlight, `google-play` a un canal de pruebas de Google Play y `github` los instaladores y la actualización de una app de escritorio a un borrador de release de GitHub; después, `crossbind app release <store>` la publica para todos. `crossbind add @crossbind/extension-<store>` añade una tienda a la app. Cada una tiene su página:',
    '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.':
        '[Instaladores y firma](/guide/installers/): la imagen de disco, el paquete de Debian y el programa de instalación, y las claves que firman una app de macOS o Windows.',
    '[Updates](/guide/updates/): a desktop app that updates itself, with updates only your key signs.':
        '[Actualizaciones](/guide/updates/): una app de escritorio que se actualiza sola, con actualizaciones que solo firma tu clave.',
    '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.':
        '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) y [GitHub Releases](/guide/github-releases/): un comando para cada una, desde tu equipo o desde CI.',
    '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.':
        '[winget y Microsoft Store](/guide/winget-microsoft-store/): ambos toman el instalador de Windows de una release de GitHub.',
    "Each store is a publisher that an [extension](/guide/extensions/) adds; an extension of yours with the same name replaces crossbind's.":
        'Cada tienda es un publicador que añade una [extensión](/guide/extensions/); una extensión tuya con el mismo nombre reemplaza la de crossbind.',
    Size: 'Tamaño',
    "No browser engine ships inside, so an app stays small: see [the sample app's sizes](/guide/performance/#size).":
        'Dentro no va ningún motor de navegador, así que una app se mantiene pequeña: consulta [los tamaños de la app de ejemplo](/guide/performance/#size).',
    Limits: 'Límites',
    '**Vite** for the page.': '**Vite** para la página.',
    '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later.':
        '**macOS 11, iOS 15.1 y Android 13** o posterior: iOS solo en arm64, Android en arm64-v8a y x86_64 con Android System WebView 116 o posterior.',
    '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.':
        '**Linux** necesita un sistema con glibc y WebKitGTK 4.1, versión 2.40 o posterior. **Windows** necesita WebView2 Runtime, que incluye Windows 11.',
    '**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#limits) lists what is still unchecked on each platform.':
        '**Todavía no está todo comprobado en todas partes:** la firma con un Developer ID real y la notarización, la firma en Windows con un servicio de claves en la nube, la compilación en un equipo Windows y varias funciones de escritorio en Linux y Windows. La [referencia](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#limits) indica qué falta por comprobar en cada plataforma.',
    '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md).':
        '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) es la plantilla: una página, C++ y una biblioteca precompilada, con un script para cada plataforma. Referencia completa: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md).',
};
