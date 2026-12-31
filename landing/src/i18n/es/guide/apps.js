// The guide's "Apps" page (src/guide/pages/apps.js) in Spanish, keyed by its English.
export default {
    Overview: 'Descripción general',
    'Build a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code, and with no Node.js and no browser engine inside.':
        'Compila una página en una app para macOS, Linux, Windows, iOS y Android, con o sin código nativo, y sin Node.js ni motor de navegador dentro.',
    "crossbind builds a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code. The page runs in the system webview; any C++ or Rust it imports runs natively in the app's own process, with no Node.js and no browser engine of its own.":
        'crossbind compila una página en una app para macOS, Linux, Windows, iOS y Android, con o sin código nativo. La página se ejecuta en el webview del sistema; el C++ o el Rust que importe se ejecuta de forma nativa en el propio proceso de la app, sin Node.js ni un motor de navegador propio.',
    Setup: 'Configuración',
    'Start from the template:': 'Empieza con la plantilla:',
    'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:':
        'O, en un proyecto existente, instala el host de la app, inclúyelo como `app()` en `extensions` y define el entorno de ejecución como `app`:',
    "Keep `crossbind()` in the tool’s config. A direct `vite build` builds the website. `crossbind build` first asks the tool for the page, then builds the app. Put a custom command in `page`, for example `page: ['node', 'build.mjs']`. Use separate page and app folders. Your script controls any cleanup before it starts the bundler.":
        "Mantén `crossbind()` en la configuración de la herramienta. Un `vite build` directo compila el sitio web. `crossbind build` primero pide la página a la herramienta y después compila la app. Pon un comando propio en `page`, por ejemplo `page: ['node', 'build.mjs']`. Usa carpetas separadas para la página y la app. Tu script controla cualquier limpieza antes de iniciar el empaquetador.",
    "Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threads/). An object lives in the app's process while the page holds its handle, and an error keeps its own fields, such as `code`.":
        'Cada llamada, cada `new` y cada lectura de una propiedad devuelve una promesa, como en un [worker](/guide/threads/) del navegador. Un objeto vive en el proceso de la app mientras la página conserva su handle, y un error conserva sus propios campos, como `code`.',
    'Develop and build': 'Desarrolla y compila',
    "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and a custom `page` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.":
        'Abre la app de este equipo en el servidor de desarrollo de la herramienta, o en el propio de crossbind para Rollup, Rolldown y un comando `page` propio, que no tienen uno. Editar la página la recarga; editar el código nativo recompila la app y la vuelve a abrir. La consola de la página se muestra en la terminal.',
    'Writes the app and what installs it: `release/<name>.app` for both Apple silicon and Intel by default, signed ad hoc or with a [Developer ID](/reference/app/installers/#signing-a-macos-app), and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.':
        'Escribe la app y lo que la instala: `release/<name>.app` para Apple silicon e Intel de forma predeterminada, firmada ad hoc o con un [Developer ID](/reference/app/installers/#signing-a-macos-app), y su `.dmg` en macOS; una carpeta, su `.tar.gz` y su `.deb` en Linux.',
    'The Linux app for x64 and arm64, from a Mac too.': 'La app de Linux para x64 y arm64, también desde macOS.',
    'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.':
        'La app de Windows para x64 y arm64, cada una con su `.zip` y su `-setup.exe`, también desde macOS o Linux.',
    'Opens the app in the iOS Simulator on the dev server: the one booted, else an iPhone of the newest iOS.':
        'Abre la app en el Simulator de iOS con el servidor de desarrollo: el que esté arrancado o, si no, un iPhone con el iOS más reciente.',
    "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). With several connected, `--device <name>` picks one by its name or UDID. The phone reaches the dev server through its cable, or over the local network when it is paired that way.":
        'Abre la app en el iPhone o iPad conectado, firmada por Xcode para el equipo de desarrollo de la app (un Personal Team gratuito sirve). Si hay varios conectados, `--device <name>` elige uno por su nombre o UDID. El teléfono llega al servidor de desarrollo a través del cable, o por la red local cuando está emparejado de esa forma.',
    "Writes the app's Xcode project, `release/<name>-ios/`.":
        'Escribe el proyecto de Xcode de la app, `release/<name>-ios/`.',
    'Installs the app on the attached Android device or emulator and opens it on the dev server. crossbind starts no emulator: start one, or connect a phone with USB debugging on; with several attached, set `ANDROID_SERIAL`. On an Apple silicon Mac its amd64 build image runs emulated, so the app takes a while to reopen after an edit to native code.':
        'Instala la app en el dispositivo Android o el emulador conectado y la abre con el servidor de desarrollo. crossbind no inicia ningún emulador: inicia uno, o conecta un teléfono con la depuración por USB activada; si hay varios conectados, define `ANDROID_SERIAL`. En un Mac con Apple silicon, su imagen de compilación amd64 se ejecuta emulada, así que la app tarda un rato en volver a abrirse tras editar el código nativo.',
    "Writes the app's Gradle project and its release `.apk`, for arm64-v8a and x86_64, and an `.aab` with an upload key.":
        'Escribe el proyecto de Gradle de la app y su `.apk` de producción, para arm64-v8a y x86_64, y un `.aab` con una clave de subida.',
    "Writes the app's package for Android TV, once `androidTV({ banner })` of [the Android TV extension](/reference/config/crossbind-config/#android-tv) is among the extensions.":
        'Escribe el paquete de la app para Android TV, siempre que `androidTV({ banner })` de [la extensión de Android TV](/reference/config/crossbind-config/#android-tv) esté entre las extensiones.',
    "Builds the project that `crossbind build -p ios` or `-p android` wrote and opens the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page's console shows in the terminal.":
        'Compila el proyecto que escribió `crossbind build -p ios` o `-p android` y abre la app en el Simulator de iOS, en un iPhone o iPad con `-a device` o en el dispositivo Android conectado, con su propia página y sin servidor de desarrollo. La consola de la página se muestra en la terminal.',
    "The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode's command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind's Docker images on this machine, under the default runner or `RUNNER=docker-exec`; a [remote](/guide/remote-builds/) or local runner cannot build them.":
        'La plantilla tiene un script de npm para cada uno: `npm run dev`, `npm run build:windows`, `npm run dev:android`, etc. Las apps de macOS se compilan con las herramientas de línea de comandos de Xcode, y las de iOS, con Xcode. Las apps de Linux, Windows y Android se compilan en las imágenes de Docker de crossbind en este equipo, con el ejecutor predeterminado o `RUNNER=docker-exec`; un ejecutor [remoto](/guide/remote-builds/) o local no puede compilarlas.',
    "An Android app reaches the device through this machine's `adb`, which crossbind does not install: `brew install --cask android-platform-tools` on macOS, `sudo apt install adb` on Debian and Ubuntu, or Android Studio's. An app the device already has under another key, such as the one Google Play installed, cannot be updated: crossbind names the `adb uninstall` that removes it, with its data, and leaves running it to you.":
        'Una app de Android llega al dispositivo a través del `adb` de este equipo, que crossbind no instala: `brew install --cask android-platform-tools` en macOS, `sudo apt install adb` en Debian y Ubuntu, o el de Android Studio. Una app que el dispositivo ya tiene con otra clave, como la que instaló Google Play, no se puede actualizar: crossbind indica el `adb uninstall` que la elimina, junto con sus datos, y deja en tus manos ejecutarlo.',
    'To ship a website too, use the same entry point with the bundler. Use `vite` to serve the website, `vite build` to build it, and `crossbind app dev` for the native app. Pass tool arguments after `--`, as in `crossbind build -- --mode staging`.':
        'Para publicar también un sitio web, usa el mismo punto de entrada con el empaquetador. Usa `vite` para servir el sitio web, `vite build` para compilarlo y `crossbind app dev` para la app nativa. Pasa los argumentos de la herramienta después de `--`, como en `crossbind build -- --mode staging`.',
    'What the app does for the page': 'Lo que la app hace por la página',
    "The page imports the app's own functions from `@crossbind/extension-app/page`, and the app's C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:":
        'La página importa las funciones propias de la app desde `@crossbind/extension-app/page`, y el C++ de la app llega a ellas por su nombre con `invoke()` de `<crossbind/extension.h>`:',
    "**Files:** open and message dialogs everywhere, save dialogs on the desktop, the paths of the files dropped on a desktop window, as the event `drop`, and the app's own data, cache and log folders.":
        '**Archivos:** diálogos de apertura y de mensaje en todas partes, diálogos de guardado en el escritorio, las rutas de los archivos que se sueltan sobre una ventana de escritorio, con el evento `drop`, y las carpetas propias de datos, caché y registros de la app.',
    "**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet, a TV or a desktop (`device.formFactor`), and the system's version, as the page starts.":
        '**Dónde se ejecuta:** `device` le indica a la página su plataforma, su arquitectura, si el dispositivo es un teléfono, una tableta, un televisor o un equipo de escritorio (`device.formFactor`), y la versión del sistema, cuando arranca la página.',
    '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.':
        '**El shell:** abrir un enlace en el navegador predeterminado, abrir un archivo en su app predeterminada donde `shell({ openPath })` lo permite, mostrar un archivo en su carpeta, mover uno a la papelera.',
    "**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app's C++ emits.":
        '**Menús, un icono en la bandeja y notificaciones** en el escritorio. Sus clics llegan a la página como eventos, igual que los eventos que emite el C++ de la app.',
    '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.':
        '**Enlaces y una sola instancia:** `app({ urlSchemes })` abre la app desde sus propios enlaces, y `instance({ single: true })` pasa un segundo lanzamiento a la app que ya se está ejecutando.',
    "**Devices:** the camera, the microphone and the location reach the page through the web's own APIs, once `app({ permissions })` gives the reason for each.":
        '**Dispositivos:** la cámara, el micrófono y la ubicación llegan a la página a través de las propias API de la web, una vez que `app({ permissions })` da el motivo de cada uno.',
    'The [reference](/reference/js/app/#the-app-s-functions) lists which platform has which.':
        'La [referencia](/reference/js/app/#the-app-s-functions) indica qué tiene cada plataforma.',
    "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.":
        'Una extensión es un paquete que le da a la página más funciones de la app. `crossbind add <package>` instala una y la enumera en `crossbind.config.js`; el host de la app incorpora su código nativo.',
    "Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/using-extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.":
        'Cada extensión lleva la palabra clave de npm [crossbind-extension]({search}), también las propias de crossbind, y crossbind no ha revisado las que publican otras personas. `{create} -- my-extension Extension` inicia una propia. [Extensiones](/guide/using-extensions/) muestra cómo usar y escribir una, y [el catálogo]({catalog}) enumera las propias de crossbind.',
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
    'The Apple team that signs an iOS app.': 'El equipo de desarrollo de Apple que firma una app de iOS.',
    "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.":
        "Las opciones de una extensión van en su llamada en `extensions`: `instance({ single: true })` mantiene una app de escritorio en una sola instancia, `shell({ openPath: ['data', 'picked'] })` indica dónde puede abrir archivos `shell.openPath` de la página, y `updater({ url, publicKey })` dónde encuentra sus actualizaciones una app de escritorio.",
    Distribute: 'Distribución',
    "`crossbind build` writes what installs a desktop app beside it, and `crossbind upload <store>` builds the app and sends it to a store's testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app's installers and update to a draft GitHub release; `crossbind release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:":
        '`crossbind build` escribe junto a una app de escritorio lo que la instala, y `crossbind upload <store>` compila la app y la envía al grupo de prueba de una tienda: `app-store` a App Store Connect y TestFlight, `google-play` a un canal de pruebas de Google Play y `github` los instaladores y la actualización de una app de escritorio a un borrador de release de GitHub; después, `crossbind release <store>` la publica para todos. `crossbind add @crossbind/extension-<store>` añade una tienda a la app. Cada una tiene su página:',
    '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.':
        '[Instaladores y firma](/guide/installers/): la imagen de disco, el paquete de Debian y el programa de instalación, y las claves que firman una app de macOS o Windows.',
    '[Updates](/guide/updates/): a desktop app that updates itself and a store app that updates its page, with updates only your key signs.':
        '[Actualizaciones](/guide/updates/): una app de escritorio que se actualiza sola y una app de tienda que actualiza su página, con actualizaciones que solo firma tu clave.',
    '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.':
        '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) y [GitHub Releases](/guide/github-releases/): un comando para cada una, desde tu equipo o desde CI.',
    '[Snap Store](/guide/snap-store/): a Linux app, to its testers and then to everyone.':
        '[Snap Store](/guide/snap-store/): una app de Linux, primero para quienes la prueban y luego para todo el mundo.',
    "[Meta Horizon Store](/guide/meta-horizon-store/): a Quest app, to a private testing channel and then to Meta's review.":
        '[Meta Horizon Store](/guide/meta-horizon-store/): una app de Quest, primero a un canal de prueba privado y después a la revisión de Meta.',
    '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.':
        '[winget y Microsoft Store](/guide/winget-microsoft-store/): ambos toman el instalador de Windows de una release de GitHub.',
    "Each store is a publisher that an [extension](/guide/using-extensions/) adds; an extension of yours with the same name replaces crossbind's.":
        'Cada tienda es un publicador que añade una [extensión](/guide/using-extensions/); una extensión tuya con el mismo nombre reemplaza la de crossbind.',
    Size: 'Tamaño',
    "No browser engine ships inside, so an app stays small: see [the sample app's sizes](/guide/performance/#size).":
        'Dentro no va ningún motor de navegador, así que una app se mantiene pequeña: consulta [los tamaños de la app de ejemplo](/guide/performance/#size).',
    Limits: 'Límites',
    "**A page from a build tool:** Vite, Rsbuild, Rspack, webpack, Next.js's static export, Rollup, Rolldown, esbuild or Bun. The app carries its page and runs no server, so a page rendered at each request, as Next.js's dynamic routes, cannot be it: make it client-rendered, with its data from an API. To show a deployed site as it is, add `@crossbind/extension-page-navigation`, list the site's origin in `pageNavigation({ load })` and open it with `location.href`; it reaches none of the app's functions, and a store may turn down an app that only shows a website ([Security](/reference/app/security/)).":
        '**Una página de una herramienta de compilación:** Vite, Rsbuild, Rspack, webpack, la exportación estática de Next.js, Rollup, Rolldown, esbuild o Bun. La app lleva su página y no ejecuta ningún servidor, así que una página que se renderiza en cada solicitud, como las rutas dinámicas de Next.js, no puede serlo: haz que se renderice en el cliente, con sus datos desde una API. Para mostrar un sitio desplegado tal como está, añade `@crossbind/extension-page-navigation`, incluye el origen del sitio en `pageNavigation({ load })` y ábrelo con `location.href`; no llega a ninguna de las funciones de la app, y una tienda puede rechazar una app que solo muestra un sitio web ([Seguridad](/reference/app/security/)).',
    '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later. An Android TV app runs from Android 12 on, on 32-bit armeabi-v7a too.':
        '**macOS 11, iOS 15.1 y Android 13** o posterior: iOS solo en arm64, Android en arm64-v8a y x86_64 con Android System WebView 116 o posterior. Una app de Android TV funciona a partir de Android 12, también en armeabi-v7a de 32 bits.',
    '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.':
        '**Linux** necesita un sistema con glibc y WebKitGTK 4.1, versión 2.40 o posterior. **Windows** necesita WebView2 Runtime, que incluye Windows 11.',
    '**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](/reference/app/limits/) lists what is still unchecked on each platform.':
        '**Todavía no está todo comprobado en todas partes:** la firma con un Developer ID real y la notarización, la firma en Windows con un servicio de claves en la nube, la compilación en un equipo Windows y varias funciones de escritorio en Linux y Windows. La [referencia](/reference/app/limits/) indica qué falta por comprobar en cada plataforma.',
    '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [Identity and window](/reference/app/window/) and the pages after it.':
        '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) es la plantilla: una página, C++ y una biblioteca precompilada, con un script para cada plataforma. Referencia completa: [Identidad y ventana](/reference/app/window/) y las páginas que la siguen.',
    Apps: 'Apps',
    Extensions: 'Extensiones',
    '[{name}](https://www.npmjs.com/package/{name}): {summary}':
        '[{name}](https://www.npmjs.com/package/{name}): {summary}',
};
