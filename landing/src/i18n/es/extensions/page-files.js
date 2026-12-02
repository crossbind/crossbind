// The page-files extension's page, its README (extensions/page-files/README.md), in Spanish, keyed by its English.
export default {
    'page-files': 'page-files',
    "The system's picker for a page's file input, on macOS and Android.":
        'El selector del sistema para la entrada de archivos de una página, en macOS y Android.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Viene con `@crossbind/core-app-host`: no hay nada que instalar ni enumerar.',
    'What it does': 'Qué hace',
    "A page's file input opens the system's picker, with the types and the multiple choice the input asks for. The picker closes as its page goes before its user picks: as another page replaces it, its origin ends or its window closes.":
        'La entrada de archivos de una página abre el selector del sistema, con los tipos y la selección múltiple que pide la entrada. El selector se cierra si su página desaparece antes de que se elija algo: si otra página la reemplaza, si su origen termina o si su ventana se cierra.',
    Platforms: 'Plataformas',
    'macOS and Android; the other webviews show their own picker.':
        'macOS y Android; los demás webviews muestran su propio selector.',
    'Replace or leave out': 'Reemplazar u omitir',
    "It holds the role `page-files`. An extension with `replaces: 'page-files'` takes it; `app: { without: ['page-files'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Tiene el rol `page-files`. Una extensión con `replaces: 'page-files'` lo asume; `app: { without: ['page-files'] }` en `crossbind.config.js` la omite. [La guía](/guide/extensions/#replace) muestra cómo, y [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), qué responde un reemplazo.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) tiene los hooks que responde un reemplazo.',
};
