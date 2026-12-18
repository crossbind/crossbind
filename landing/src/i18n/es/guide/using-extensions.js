// The guide's "Extensions" page (src/guide/pages/using-extensions.js) in Spanish, keyed by its English.
export default {
    'What an extension of a crossbind app is, how to add, replace, leave out or write one, what it reaches and what the contract promises.':
        'Qué es una extensión de una app de crossbind, cómo añadir, reemplazar, dejar fuera o escribir una, a qué llega y qué promete el contrato.',
    "Almost everything a crossbind app does beyond running your page and native code comes from npm packages: the dialogs, the menus, the updater, the installers, the store uploads. Yours use the same contract, so you can add to an app, replace a part or take one out. [The catalog](/extensions/) lists crossbind's own.":
        'Casi todo lo que hace una app de crossbind además de ejecutar tu página y tu código nativo viene de paquetes de npm: los diálogos, los menús, el actualizador, los instaladores, las subidas a las tiendas. Los tuyos usan el mismo contrato, así que puedes añadir algo a una app, reemplazar una parte o quitarla. [El catálogo](/extensions/) enumera las propias de crossbind.',
    'What an extension is': 'Qué es una extensión',
    "A package with three parts: a descriptor the build reads, native code the app's host compiles in, and functions your page imports. Below is a whole one, from `examples/app-extension`.":
        'Un paquete con tres partes: un descriptor que lee la compilación, código nativo que el host de la app incorpora y funciones que importa tu página. Abajo hay una completa, de `examples/app-extension`.',
    'The build reads the descriptor with your config and compiles the sources into the app. A call from the page goes by name, `starter.greet`, to the function the extension registered, with JSON values and bytes either way.':
        'La compilación lee el descriptor junto con tu configuración y compila el código fuente en la app. Una llamada desde la página va por nombre, `starter.greet`, a la función que registró la extensión, con valores JSON y bytes en ambos sentidos.',
    'Code that is the same everywhere goes in `app:part.sources`. What one platform needs goes under `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` or `app:part.android`, in Objective-C, Swift, Java or Kotlin where that is what the platform speaks.':
        'El código que es igual en todas partes va en `app:part.sources`. Lo que necesita una plataforma va en `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` o `app:part.android`, en Objective-C, Swift, Java o Kotlin cuando ese es el lenguaje de la plataforma.',
    Descriptor: 'Descriptor',
    'Native code': 'Código nativo',
    'Page functions': 'Funciones de la página',
    'Your config': 'Tu configuración',
    'Your page': 'Tu página',
    'Add one': 'Añade una',
    '`crossbind add` installs the package with your package manager and lists it in your config. The next build compiles it in.':
        '`crossbind add` instala el paquete con tu gestor de paquetes y lo enumera en tu configuración. La siguiente compilación lo incorpora.',
    "Only the extensions `extensions` lists are built in, with those they bring and the host's own; nothing loads at run time. An extension's options are its call's, as `shell({ openPath: ['logs'] })` gives the host's `shell` one.":
        "Solo se incorporan las extensiones que enumera `extensions`, con las que traen y las propias del host; nada se carga en tiempo de ejecución. Las opciones de una extensión son las de su llamada, como `shell({ openPath: ['logs'] })` le da una al `shell` del host.",
    "A build checks each extension as the config loads, before anything compiles, and what they give together, as their Info.plist keys and Android manifests, as it writes each platform's project. In Docker it sees the project's workspace root, and a package linked in from outside it, as a sibling folder's, read-only.":
        'Una compilación comprueba cada extensión al cargar la configuración, antes de compilar nada, y lo que aportan en conjunto, como sus claves de Info.plist y sus manifiestos de Android, al escribir el proyecto de cada plataforma. En Docker ve la raíz del workspace del proyecto y, en modo de solo lectura, un paquete enlazado desde fuera de ella, como el de una carpeta vecina.',
    'Replace one': 'Reemplaza una',
    "Each default holds roles. Take a role with `roles` and the default gives up that role alone: here `menu` keeps the menus and notifications while this extension answers `tray.set` and `tray.remove`, and the page's code stays as it is. The `page-*` extensions are roles too: a browser-like app takes `page-navigation` to decide where its pages go.":
        'Cada extensión predeterminada tiene roles. Toma un rol con `roles` y la predeterminada cede solo ese rol: aquí `menu` conserva los menús y las notificaciones mientras esta extensión responde a `tray.set` y `tray.remove`, y el código de la página sigue igual. Las extensiones `page-*` también son roles: una app tipo navegador toma `page-navigation` para decidir adónde van sus páginas.',
    "Or give an extension the name of a default other than a `page-*` one: it takes that default's whole place, with a warning. This is how to replace a store or an installer, with an extension named `google-play`, `dmg` and so on.":
        'O dale a una extensión el nombre de una predeterminada que no sea `page-*`: ocupa todo el lugar de esa predeterminada, con un aviso. Así se reemplaza una tienda o un instalador, con una extensión llamada `google-play`, `dmg`, etc.',
    'Leave one out': 'Deja una fuera',
    "Its native code, commands, stores and installers go with it. A setting that nothing would honor stops the build: `without: ['links']` beside `app({ urlSchemes })` is an error. Name unwanted packagers in `without` as well.":
        "Su código nativo, sus comandos, sus tiendas y sus instaladores se van con ella. Un ajuste que nada cumpliría detiene la compilación: `without: ['links']` junto a `app({ urlSchemes })` es un error. Nombra también en `without` los generadores de paquetes que no quieras.",
    'Write one': 'Escribe una',
    'The template is the extension above, ready to rename; [Writing an extension](/guide/writing-an-extension/) takes it from a name to a publish. Publish it with the npm keyword `crossbind-extension` so others can [find it](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).':
        'La plantilla es la extensión de arriba, lista para cambiarle el nombre; [Escribir una extensión](/guide/writing-an-extension/) la lleva de un nombre a una publicación. Publícala con la palabra clave de npm `crossbind-extension` para que otras personas puedan [encontrarla](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).',
    'On the Extensions page': 'En la página de extensiones',
    'The [Extensions page](/extensions/) lists every package npm finds by the keyword `crossbind-extension` whose latest version takes `crossbind` as a peer dependency, as npm serves it when the site is built: its name, its description and its repository, none of its README and none of its code. Deprecating it on npm takes it off the page.':
        'La [página de extensiones](/extensions/) lista cada paquete que npm encuentra con la palabra clave `crossbind-extension` y cuya última versión toma `crossbind` como dependencia peer, tal como npm lo sirve cuando se compila el sitio: su nombre, su descripción y su repositorio, nada de su README y nada de su código. Marcarlo como obsoleto (deprecated) en npm lo quita de la página.',
    'Name the heading it goes under in its `package.json`, as `crossbind.category`: `geo`, `image`, `database`, `crypto`, `network`, `text` or `compression` for a library, `system`, `links` or `webview` for what an app does, `publishing` or `installers` for how it ships, `integrations`, `languages` or `sources` for a tool. Any other goes under Other.':
        'Indica en su `package.json`, como `crossbind.category`, el encabezado bajo el que va: `geo`, `image`, `database`, `crypto`, `network`, `text` o `compression` para una biblioteca; `system`, `links` o `webview` para lo que hace una app; `publishing` o `installers` para cómo se distribuye; `integrations`, `languages` o `sources` para una herramienta. Cualquier otro valor va en Otros.',
    '**Community** marks every package crossbind did not publish, which crossbind does not review.':
        '**Comunidad** marca cada paquete que no publicó crossbind, que crossbind no revisa.',
    '**Provenance** marks one npm holds a provenance attestation for: a CI workflow built it from its public repository. Publishing from CI with `npm publish --provenance`, or through a trusted publisher, gives it one.':
        '**Procedencia** marca el que tiene en npm una atestación de procedencia: un flujo de trabajo de CI lo compiló desde su repositorio público. Publicar desde CI con `npm publish --provenance`, o mediante un publicador de confianza (trusted publisher), le da una.',
    "**Outdated** marks one whose `crossbind` range takes neither the site's version nor the stable release it leads to.":
        '**Desactualizado** marca el que tiene un rango de `crossbind` que no admite ni la versión del sitio ni la versión estable a la que lleva.',
    'What it reaches': 'A qué llega',
    'An extension reaches what the defaults do, through the same calls. The [Extension API](/reference/extension-api/descriptor/) describes each in full.':
        'Una extensión llega a lo mismo que las predeterminadas, con las mismas llamadas. La [API de extensiones](/reference/extension-api/descriptor/) describe cada una en detalle.',
    '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, each with what it declares, as `app:part.urlSchemes`':
        '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, cada uno con lo que declara, como `app:part.urlSchemes`',
    '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, each with `roles` under `app:part`':
        '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, cada uno con `roles` en `app:part`',
    "`packager`, `publisher`, `commands`, each with an `api` in place of crossbind's own modules":
        '`packager`, `publisher`, `commands`, cada uno con una `api` en lugar de los módulos propios de crossbind',
    'The contract': 'El contrato',
    "An extension names the contract version it is written for, `contract: 13`, and a build stops on one it does not take: [Versions](/reference/extension-api/descriptor/#versions) lists what each one added. The contract is the [Extension API](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` and Android's `dev.crossbind.app.Extension` and `ExtensionHost`; nothing else of crossbind's is part of it.":
        'Una extensión indica la versión del contrato para la que está escrita, `contract: 13`, y una compilación se detiene con una que no admite: [Versiones](/reference/extension-api/descriptor/#versions) enumera lo que añadió cada una. El contrato es la [API de extensiones](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` y `dev.crossbind.app.Extension` y `ExtensionHost` de Android; nada más de crossbind forma parte de él.',
    'Additions raise the newest version, and extensions written for older ones keep building. A breaking change raises the oldest version too: until crossbind 2.0.0 it may come in any release, marked as breaking in the notes; from 2.0.0 only in a major version.':
        'Las incorporaciones suben la versión más reciente, y las extensiones escritas para versiones anteriores siguen compilando. Un cambio incompatible también sube la versión más antigua: hasta crossbind 2.0.0 puede llegar en cualquier versión, marcado como incompatible en las notas; a partir de 2.0.0, solo en una versión mayor.',
    'Good to know': 'Conviene saber',
    '**Some enter only where asked.** Those that open the app, as `links` and `files`, stay out of a build unless the config asks for them, and the updater, the stores, quick actions and Handoff only once you add them.':
        '**Algunas entran solo si se piden.** Las que abren la app, como `links` y `files`, quedan fuera de una compilación salvo que la configuración las pida, y el actualizador, las tiendas, las acciones rápidas y Handoff solo una vez que los añades.',
    "**What stays in the host.** The windows, the app's folders, quitting, events, calls by name and handing links and files to their owners: a page imports these from `@crossbind/extension-app/page`. Extensions can use the underlying functions from `@crossbind/core-app-page`.":
        '**Lo que queda en el host.** Las ventanas, las carpetas de la app, el cierre, los eventos, las llamadas por nombre y la entrega de enlaces y archivos a sus dueños: una página los importa de `@crossbind/extension-app/page`. Las extensiones pueden usar las funciones subyacentes de `@crossbind/core-app-page`.',
    '**Compiled in, not loaded.** Adding or removing one takes a rebuild, and nothing loads at run time, so what an app ships is what its config listed.':
        '**Compiladas, no cargadas.** Añadir o quitar una requiere recompilar, y nada se carga en tiempo de ejecución, así que lo que publica una app es lo que enumeró su configuración.',
    "**Yours to vet.** An extension's native code runs in your app's process with your app's rights. crossbind has not reviewed the ones others publish under [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): read one as you would any native dependency.":
        '**Te toca revisarlas.** El código nativo de una extensión se ejecuta en el proceso de tu app con los permisos de tu app. crossbind no ha revisado las que publican otras personas con [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): lee una como leerías cualquier dependencia nativa.',
    '**Leave one out for what an app exposes, not for size:** the defaults add little ([measured](/guide/performance/#size)).':
        '**Deja una fuera por lo que expone una app, no por tamaño:** las predeterminadas añaden poco ([medido](/guide/performance/#size)).',
    '**A TypeScript page** reads the defaults\' types with `/// <reference types="@crossbind/extension-app/app" />`, as it reads `vite/client`\'s, because a bundler plugin puts `@crossbind/extension-app/page` together.':
        '**Una página en TypeScript** lee los tipos de las predeterminadas con `/// <reference types="@crossbind/extension-app/app" />`, como lee los de `vite/client`, porque un plugin de empaquetador arma `@crossbind/extension-app/page`.',
    Extensions: 'Extensiones',
};
