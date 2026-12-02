// The page-downloads extension's page, its README (extensions/page-downloads/README.md), in Spanish, keyed by its English.
export default {
    'page-downloads': 'page-downloads',
    "Where a page's downloads go, asking on macOS, iOS and Android and saving to Downloads on Linux.":
        'Adónde van las descargas de una página: pregunta en macOS, iOS y Android, y guarda en Descargas en Linux.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Viene con `@crossbind/core-app-host`: no hay nada que instalar ni enumerar.',
    'What it does': 'Qué hace',
    "A download the page starts, as a link with the `download` attribute, asks where to save: in a save panel on macOS, in the system's export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder.":
        'Una descarga que inicia la página, como un enlace con el atributo `download`, pregunta dónde guardar: en un panel de guardado en macOS, en la hoja de exportación del sistema en iOS y en su selector de guardado en Android. En Linux va a la carpeta Descargas del usuario.',
    Platforms: 'Plataformas',
    'macOS, iOS, Android and Linux; on Windows, WebView2 shows its own downloads.':
        'macOS, iOS, Android y Linux; en Windows, WebView2 muestra sus propias descargas.',
    'Replace or leave out': 'Reemplazar u omitir',
    "It holds the role `page-downloads`. An extension with `replaces: 'page-downloads'` takes it; `app: { without: ['page-downloads'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Tiene el rol `page-downloads`. Una extensión con `replaces: 'page-downloads'` lo asume; `app: { without: ['page-downloads'] }` en `crossbind.config.js` la omite. [La guía](/guide/extensions/#replace) muestra cómo, y [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), qué responde un reemplazo.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) tiene los hooks que responde un reemplazo.',
};
