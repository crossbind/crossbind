// The guide's "Native functions and events" page (src/guide/pages/native-functions.js) in Spanish, keyed by its English.
export default {
    'Native functions and events': 'Funciones nativas y eventos',
    "Call what an app's host does from its page through @crossbind/extension-app/page, add functions with extensions, and send progress and events from C++ back to the page.":
        'Llama a lo que hace el host de una app desde su página mediante @crossbind/extension-app/page, añade funciones con extensiones y envía el progreso y los eventos de C++ de vuelta a la página.',
    "An app's page calls what its host does for it, as its dialogs, its folders and its shell, through `@crossbind/extension-app/page`, and your C++ through the headers it imports, as a web page does. Native code answers through callbacks and events.":
        'La página de una app llama a lo que su host hace por ella, como sus diálogos, sus carpetas y su shell, mediante `@crossbind/extension-app/page`, y a tu C++ mediante los archivos de encabezado que importa, como hace una página web. El código nativo responde mediante callbacks y eventos.',
    'Call the host': 'Llamar al host',
    "Import the host's functions from `@crossbind/extension-app/page`. Each returns a promise once `initNative()` has run, and rejects on a platform that has not got it. A save dialog that hands its path to your C++, and the app's own folders:":
        'Importa las funciones del host desde `@crossbind/extension-app/page`. Cada una devuelve una promesa una vez que se ha ejecutado `initNative()`, y se rechaza en una plataforma que no la tiene. Un diálogo de guardado que pasa su ruta a tu C++, y las carpetas propias de la app:',
    "Your C++ reaches the same folders, and quitting, through `<crossbind/app.h>`, which an app's build finds, with `CROSSBIND_APP` defined:":
        'Tu C++ llega a las mismas carpetas, y a cerrar la app, mediante `<crossbind/app.h>`, que encuentra la compilación de una app, con `CROSSBIND_APP` definido:',
    'A message dialog answers the index of the button its user clicks. Put the choice that changes nothing last, where each platform puts Cancel:':
        'Un diálogo de mensaje responde con el índice del botón en el que hace clic quien lo usa. Pon al final la opción que no cambia nada, donde cada plataforma pone Cancelar:',
    'Every function, its options and what each platform does: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).':
        'Cada función, sus opciones y lo que hace cada plataforma: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).',
    'More functions from extensions': 'Más funciones desde extensiones',
    "An app takes more functions from extensions: `extensions` in `crossbind.config.js` lists them, and the app's host builds their native code in. `crossbind add <package>` installs one and lists it:":
        'Una app obtiene más funciones de las extensiones: `extensions` en `crossbind.config.js` las enumera, y el host de la app incorpora su código nativo. `crossbind add <package>` instala una y la incluye en la lista:',
    "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), for one, reads and writes the clipboard's text on every platform. An extension's package calls its functions by name with `invoke` from `@crossbind/extension-app/page`, as `invoke('clipboard.readText')`, and the page imports the package's own functions:":
        "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), por ejemplo, lee y escribe el texto del portapapeles en todas las plataformas. El paquete de una extensión llama a sus funciones por su nombre con `invoke` de `@crossbind/extension-app/page`, como `invoke('clipboard.readText')`, y la página importa las funciones propias del paquete:",
    'Writing one: [Writing an extension](/guide/writing-an-extension/).':
        'Cómo escribir una: [Escribir una extensión](/guide/writing-an-extension/).',
    'Progress through a callback': 'Progreso mediante un callback',
    'Native code reaches the page in two ways, each one way. A function the page passes to the module, as a progress callback, runs in the page when native code calls it:':
        'El código nativo llega a la página de dos formas, cada una en un solo sentido. Una función que la página pasa al módulo, como un callback de progreso, se ejecuta en la página cuando el código nativo la llama:',
    "Native code goes on at once and gets `undefined` for an answer, so pass a function where native code calls one whose answer it does not use, as an `emscripten::val`, a Rust `JsFunction` or a `void` callback. It calls it on the module's thread; from another thread, emit an event instead. The rules: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'El código nativo continúa de inmediato y recibe `undefined` como respuesta, así que pasa una función donde el código nativo llama a una cuya respuesta no usa, como un `emscripten::val`, un `JsFunction` de Rust o un callback `void`. La llama en el hilo del módulo; desde otro hilo, emite un evento en su lugar. Las reglas: [Eventos y callbacks](/reference/js/app/#events-and-callbacks).',
    'Events from C++': 'Eventos desde C++',
    "An event the app's C++ emits reaches every page's listeners of its name, with the value its JSON text holds. Any thread may emit one:":
        'Un evento que emite el C++ de la app llega a los listeners de su nombre en todas las páginas, con el valor que contiene su texto JSON. Cualquier hilo puede emitir uno:',
    '`events.on` returns at once the function that stops it.':
        '`events.on` devuelve de inmediato la función que lo detiene.',
    'Events a page must not miss': 'Eventos que una página no debe perderse',
    'An event that may come before the page listens, as one of a launch, the C++ holds with `holdEvent`. The page listens first, then asks for the ones it missed with `events.held()`:':
        'Un evento que puede llegar antes de que la página escuche, como uno del arranque, lo retiene el C++ con `holdEvent`. La página escucha primero y luego pide los que se perdió con `events.held()`:',
    "Each held event reaches one page once. How long the host keeps them, and which page each of the host's own events reaches, as `suspend`, `resume`, `active`, `inactive` and `drop`: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'Cada evento retenido llega una vez a una sola página. Cuánto tiempo los guarda el host, y a qué página llega cada uno de los eventos propios del host, como `suspend`, `resume`, `active`, `inactive` y `drop`: [Eventos y callbacks](/reference/js/app/#events-and-callbacks).',
};
