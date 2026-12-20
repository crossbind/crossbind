// The guide's "Writing an extension" page (src/guide/pages/writing-an-extension.js) in Spanish, keyed by its English.
export default {
    'Process bytes on a worker':
        'Procesar bytes en un hilo de trabajo',
    'Set the shared limits in the app config, then rebuild. The extension checks for cancellation between blocks.':
        'Define los límites compartidos en la configuración y vuelve a compilar la aplicación. La extensión comprueba entre bloques si se ha solicitado la cancelación.',
    '[Native jobs](/reference/extension-api/host/#native-jobs)':
        '[Tareas nativas](/reference/extension-api/host/#native-jobs)',
    'Writing an extension': 'Escribir una extensión',
    'Give an app a native function its host lacks, as a package any crossbind app lists: its shape, its steps and its checks.':
        'Da a una app una función nativa que le falta a su host, como un paquete que cualquier app de crossbind puede incluir: su forma, sus pasos y sus comprobaciones.',
    "An extension adds functions to an app's host, which its page calls by name on every platform the extension takes. Write one when an app needs something of the device, as the clipboard, a sensor or a system dialog, that the web's own API cannot do in the system webview, or does worse.":
        'Una extensión añade funciones al host de una app, a las que su página llama por su nombre en todas las plataformas que admite la extensión. Escribe una cuando una app necesite algo del dispositivo, como el portapapeles, un sensor o un diálogo del sistema, que la propia API de la web no puede hacer en el webview del sistema, o hace peor.',
    'What it is, and when': 'Qué es y cuándo usarla',
    'An extension is a package that:': 'Una extensión es un paquete que:',
    "adds functions to an app's host, which its page calls by name, on every platform it takes;":
        'añade funciones al host de una app, a las que su página llama por su nombre, en todas las plataformas que admite;',
    'builds from sources it carries, with no download;':
        'se compila a partir del código fuente que lleva, sin descargas;',
    'checks every option the page gives, and rejects what it refuses with what mends it;':
        'comprueba cada opción que da la página, y rechaza lo que no acepta indicando cómo corregirlo;',
    'has page-side checks that pass in an app on each of its platforms.':
        'tiene comprobaciones del lado de la página que se superan en una app en cada una de sus plataformas.',
    "For C or C++ the page calls as a library, with no host of its own, publish the library instead ([Publishing a library](/guide/publishing-a-library/)). For code of one app alone, keep the extension in the app's repository and list it in its `crossbind.config.js` with `root` its folder, as a package would give. For the packages of another package manager, which a project declares and imports as it does Conan's, write a package source, which needs no app ([Package sources](/reference/extension-api/libraries/#package-sources)).":
        'Para C o C++ que la página llama como una biblioteca, sin host propio, publica la biblioteca en su lugar ([Publicar paquetes](/guide/publishing-a-library/)). Para código de una sola app, conserva la extensión en el repositorio de la app e inclúyela en su `crossbind.config.js` con `root` como su carpeta, tal como lo daría un paquete. Para los paquetes de otro gestor de paquetes, que un proyecto declara e importa como hace con los de Conan, escribe una fuente de paquetes, que no necesita ninguna app ([Fuentes de paquetes](/reference/extension-api/libraries/#package-sources)).',
    'The package': 'El paquete',
    "`{create} -- <name> Extension` makes a start: `crossbind-extension-<name>`, with one function every platform compiles from `native/<name>.cpp`, the page's module and types, and a README, named after the project.":
        '`{create} -- <name> Extension` crea un punto de partida: `crossbind-extension-<name>`, con una función que todas las plataformas compilan desde `native/<name>.cpp`, el módulo y los tipos de la página, y un README, con el nombre del proyecto.',
    "Compare it with crossbind's [clipboard extension](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard):":
        'Compárala con la [extensión clipboard](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard) de crossbind:',
    "Put shared sources in `gives['app:part'].sources` and platform code under the platform name, for example `macos: { sources: ['native/darwin.mm'] }`. On platforms where the part has no sources, the host omits it and calls from the page reject. List the supported platforms in the README.":
        "Pon las fuentes compartidas en `gives['app:part'].sources` y el código de cada plataforma bajo el nombre de la plataforma, por ejemplo `macos: { sources: ['native/darwin.mm'] }`. En las plataformas donde la parte no tiene fuentes, el host la omite y las llamadas desde la página se rechazan. Enumera las plataformas compatibles en el README.",
    Steps: 'Pasos',
    'The [Extension API](/reference/extension-api/descriptor/) is the contract in full; the steps are the order of the work:':
        'La [API de extensiones](/reference/extension-api/descriptor/) es el contrato completo; los pasos son el orden del trabajo:',
    "**Name it.** Lowercase letters and digits, from a letter, dashes between. Look on npm for the keyword `crossbind-extension` first, so two extensions do not take one name, which stops an app that lists both: crossbind keeps `app`, `events`, `windows`, `crossbind` and those that start with `page-`, one named as a role of the host's stops the build, and one named as an extension of the host's takes its place. Give it `contract: 13`, the version of the contract it is written for, and `roles` for each role of the host's it takes.":
        '**Ponle nombre.** Letras minúsculas y dígitos, empezando por una letra, con guiones entre ellos. Busca primero en npm la palabra clave `crossbind-extension`, para que dos extensiones no tomen el mismo nombre, lo que detiene una app que incluya ambas: crossbind se reserva `app`, `events`, `windows`, `crossbind` y los que empiezan por `page-`, una con el nombre de un rol del host detiene la compilación, y una con el nombre de una extensión del host ocupa su lugar. Dale `contract: 13`, la versión del contrato para la que está escrita, y `roles` para cada rol del host que asume.',
    "**Write the shared C++.** The entry registers each function as `<name>.<function>`, which the app checks as it starts, checks the options, and hands the call to the platform's code. A function that waits, as one that reads a file, goes `inBackground()`; one that calls the platform's UI goes `onMainThread()`, which runs it after what waits there, or through the Java on Android. What the extension starts as the app runs it starts in `onStart`, and what it keeps for a page it lets go of in `onPage`.":
        '**Escribe el C++ compartido.** El punto de entrada registra cada función como `<name>.<function>`, que la app comprueba al arrancar, comprueba las opciones y pasa la llamada al código de la plataforma. Una función que espera, como una que lee un archivo, va con `inBackground()`; una que llama a la interfaz de la plataforma va con `onMainThread()`, que la ejecuta después de lo que espera allí, o mediante el Java en Android. Lo que la extensión inicia mientras se ejecuta la app lo inicia en `onStart`, y lo que guarda para una página lo suelta en `onPage`.',
    '**Write each platform.** Each answers the call once, from any thread. A failure rejects with `crossbind: ` and what happened; a function never does nothing.':
        '**Escribe cada plataforma.** Cada una responde a la llamada una vez, desde cualquier hilo. Un fallo se rechaza con `crossbind: ` y lo que ocurrió; ninguna función termina sin hacer nada.',
    "**Declare platform requirements.** In `crossbind.extension.js`, put include folders, defines and platform settings in `gives['app:part']`. Under `ios`, declare frameworks, entitlements, usage descriptions, privacy reasons and any separate targets such as widgets. Under `android`, list permissions, manifest entries and resources. The build generates the native projects from these settings.":
        "**Declara los requisitos de la plataforma.** En `crossbind.extension.js`, pon las carpetas de inclusión, los defines y los ajustes de plataforma en `gives['app:part']`. En `ios`, declara frameworks, entitlements, descripciones de uso, motivos de privacidad y cualquier target aparte, como los widgets. En `android`, enumera permisos, entradas del manifiesto y recursos. La compilación genera los proyectos nativos a partir de estos ajustes.",
    "**Write the page's module and types.** Each function checks its arguments before it calls `invoke`, so a wrong type fails at once, with the extension's name.":
        '**Escribe el módulo y los tipos de la página.** Cada función comprueba sus argumentos antes de llamar a `invoke`, así que un tipo incorrecto falla de inmediato, con el nombre de la extensión.',
    '**Try it in an app.** Run `npm pack` in the extension folder. From the app, run `crossbind add ./crossbind-extension-greeter-0.1.0.tgz -p macos` with the path to your tarball, then `crossbind build -o app -p macos`. Repeat for each platform you support. If you link the extension during development, keep both packages in the same workspace.':
        '**Pruébala en una app.** Ejecuta `npm pack` en la carpeta de la extensión. Desde la app, ejecuta `crossbind add ./crossbind-extension-greeter-0.1.0.tgz -p macos` con la ruta de tu tarball y después `crossbind build -o app -p macos`. Repite para cada plataforma que admitas. Si enlazas la extensión durante el desarrollo, mantén ambos paquetes en el mismo workspace.',
    "**Check it.** The app's page calls each function and checks its answer, on each platform: on the desktop with `crossbind app dev`, on iOS in the Simulator and on Android in the emulator. crossbind's own extensions have their checks in `e2e/desktop-app/src/main.js`, as `checkClipboard`. How crossbind checks its own: [Testing](/reference/extension-api/packaging/#testing).":
        '**Compruébala.** La página de la app llama a cada función y comprueba su respuesta, en cada plataforma: en el escritorio con `crossbind app dev`, en iOS en el Simulator y en Android en el emulador. Las extensiones propias de crossbind tienen sus comprobaciones en `e2e/desktop-app/src/main.js`, como `checkClipboard`. Cómo comprueba crossbind las suyas: [Pruebas](/reference/extension-api/packaging/#testing).',
    "**Publish.** `npm publish` with the package's license as its SPDX expression, the keyword `crossbind-extension`, `crossbind` as a peer dependency of the versions it was checked with, and `crossbind.category` naming the heading crossbind.dev's Extensions page lists it under ([Extension categories](/reference/extension-api/packaging/#categories)). Publish from CI with `npm publish --provenance`, or through a trusted publisher, for the page's Provenance mark.":
        '**Publícala.** `npm publish` con la licencia del paquete como expresión SPDX, la palabra clave `crossbind-extension`, `crossbind` como dependencia peer de las versiones con las que se comprobó, y `crossbind.category` con la sección bajo la que la incluye la página Extensiones de crossbind.dev ([Categorías de extensiones](/reference/extension-api/packaging/#categories)). Publica desde CI con `npm publish --provenance`, o mediante un publicador de confianza, para obtener la marca Procedencia de la página.',
    'Beyond functions': 'Más allá de las funciones',
    'An extension takes more than calls, through the same registry, each with its section in the Extension API:':
        'Una extensión admite más que llamadas, a través del mismo registro, cada una con su sección en la API de extensiones:',
    'URLs the page loads, as `<img>` and `<video>` do: `registry.route()`, [Routes](/reference/extension-api/routes/#routes).':
        'URL que carga la página, como hacen `<img>` y `<video>`: `registry.route()`, [Rutas](/reference/extension-api/routes/#routes).',
    "Progress before an answer, and the page's cancel: `call.send()`, `call.onCancel()`, [Messages, cancels and bytes](/reference/extension-api/messages/).":
        'El progreso antes de una respuesta, y la cancelación de la página: `call.send()`, `call.onCancel()`, [Mensajes, cancelaciones y bytes](/reference/extension-api/messages/).',
    "What it starts as the app runs, the app's windows, pages, state before its user, quit and reopening: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [The native side](/reference/extension-api/native/).":
        'Lo que inicia mientras se ejecuta la app, las ventanas y las páginas de la app, su estado frente a quien la usa, el cierre y la reapertura: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [El lado nativo](/reference/extension-api/native/).',
    'Events the page listens for: `registry.events()`, [The native side](/reference/extension-api/native/).':
        'Los eventos que escucha la página: `registry.events()`, [El lado nativo](/reference/extension-api/native/).',
    'Launches, and the links, files, user activities and quick actions the system opens the app with: `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, with what the descriptor declares, [Launches and links](/reference/extension-api/links/#launches-and-links).':
        'Las aperturas, y los enlaces, archivos, actividades de usuario y acciones rápidas con los que el sistema abre la app: `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, con lo que declara el descriptor, [Aperturas y enlaces](/reference/extension-api/links/#launches-and-links).',
    'Notifications and push on iOS and macOS: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [Notifications and push](/reference/extension-api/links/#notifications-and-push).':
        'Notificaciones y push en iOS y macOS: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [Notificaciones y push](/reference/extension-api/links/#notifications-and-push).',
    "The page's navigations, downloads, drops, dialogs, permissions and file inputs: the hooks of the role of each, which an extension takes from the host's with `roles`, [The page's requests](/reference/extension-api/page/#the-page-s-requests).":
        'Las navegaciones, descargas, archivos soltados, diálogos, permisos y campos de archivo de la página: los hooks del rol de cada uno, que una extensión asume en lugar de los del host con `roles`, [Las solicitudes de la página](/reference/extension-api/page/#the-page-s-requests).',
    "What one of the host's own does, as its tray: `roles`, [The host's own extensions](/reference/extension-api/host/#the-host-s-own-extensions).":
        'Lo que hace una de las extensiones propias del host, como su bandeja: `roles`, [Las extensiones propias del host](/reference/extension-api/host/#the-host-s-own-extensions).',
    'Files the app carries for it, as models: `app:part.files`, `registry.files()`, [What an extension is](/reference/extension-api/descriptor/#what-an-extension-is).':
        'Archivos que la app incluye para ella, como modelos: `app:part.files`, `registry.files()`, [Qué es una extensión](/reference/extension-api/descriptor/#what-an-extension-is).',
    'A store the app is published to, or what installs a desktop app: `publisher`, `installer`, [Publishers](/reference/extension-api/publishers/#publishers), [Installers](/reference/extension-api/publishers/#installers).':
        'Una tienda en la que se publica la app, o lo que instala una app de escritorio: `publisher`, `installer`, [Publicadores](/reference/extension-api/publishers/#publishers), [Instaladores](/reference/extension-api/publishers/#installers).',
    'A command of `crossbind app`: `commands`, [Commands](/reference/extension-api/publishers/#commands).':
        'Un comando de `crossbind app`: `commands`, [Comandos](/reference/extension-api/publishers/#commands).',
    'A widget, a share extension or a notification service of an iOS app, and the App Group it shares with the app: `ios.targets`, [iOS app extensions](/reference/extension-api/mobile/#ios-app-extensions).':
        'Un widget, una extensión para compartir o un servicio de notificaciones de una app de iOS, y el App Group que comparte con la app: `ios.targets`, [Extensiones de app de iOS](/reference/extension-api/mobile/#ios-app-extensions).',
    "What the system hands an app at launch reaches the owner the descriptor names: a scheme, a file type, a site, a user activity's type or a quick action has one owner, the app or one extension, and an extension that declares one calls its hook. What the host keeps for itself, [What the host keeps](/reference/extension-api/limits/#what-the-host-keeps) lists.":
        'Lo que el sistema entrega a una app al abrirla llega al propietario que nombra el descriptor: un esquema, un tipo de archivo, un sitio, el tipo de una actividad de usuario o una acción rápida tiene un solo propietario, la app o una extensión, y una extensión que declara uno llama a su hook. Lo que el host se reserva lo enumera [Lo que se reserva el host](/reference/extension-api/limits/#what-the-host-keeps).',
    'Before you publish': 'Antes de publicar',
    "Every option the page gives is checked in C++, and in the page's module.":
        'Cada opción que da la página se comprueba en C++ y en el módulo de la página.',
    'Each call is answered once on every path, a failure as well.':
        'Cada llamada se responde una vez en todos los caminos, también cuando falla.',
    "Nothing holds up the module's thread.": 'Nada bloquea el hilo del módulo.',
    "Nothing reaches beyond what the page could do itself without the app's opt-in in the extension's options.":
        'Nada va más allá de lo que la página podría hacer por sí misma sin que la app lo active en las opciones de la extensión.',
    'Each platform the README names has passed its page-side checks.':
        'Cada plataforma que nombra el README ha superado sus comprobaciones del lado de la página.',
    'The package carries its sources. The `bundled` field of `app:part` lists third-party code shipped with the part.':
        'El paquete lleva sus fuentes. El campo `bundled` de `app:part` enumera el código de terceros que se distribuye con la parte.',
    "The extension gives the `contract` it is written for, and `roles` for each role of the host's it takes.":
        'La extensión indica el `contract` para el que está escrita, y `roles` para cada rol del host que asume.',
    "Each hook does its work on the thread its section names, and hands what the page should hear of on through `registry.events()`, with `hold()` where it may come before the page listens, as a launch's does.":
        'Cada hook hace su trabajo en el hilo que nombra su sección, y transmite lo que la página debe saber mediante `registry.events()`, con `hold()` donde pueda llegar antes de que la página escuche, como el de una apertura.',
    'Each scheme, file type, site, user activity type and quick action the extension owns is in its descriptor, and the hook that gets them is called on each platform the system hands them over on.':
        'Cada esquema, tipo de archivo, sitio, tipo de actividad de usuario y acción rápida que pertenece a la extensión está en su descriptor, y el hook que los recibe se llama en cada plataforma en la que el sistema los entrega.',
    'The files it carries are its own, inside its folder, with no link.':
        'Los archivos que lleva son suyos, dentro de su carpeta, sin ningún enlace.',
};
