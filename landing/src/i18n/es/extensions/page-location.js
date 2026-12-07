// The page-location extension's page, its README (extensions/page-location/README.md), in Spanish, keyed by its English.
export default {
    'page-location': 'page-location',
    'navigator.geolocation on macOS, which WKWebView leaves out.':
        'navigator.geolocation en macOS, que WKWebView deja fuera.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Viene con `@crossbind/extension-app`: no hay nada que instalar ni enumerar.',
    'What it does': 'Qué hace',
    'A macOS page gets `navigator.geolocation`, which WKWebView does not give it, when `app({ permissions })` lists the location. The system asks its user first.':
        'Una página de macOS recibe `navigator.geolocation`, que WKWebView no le da, cuando `app({ permissions })` enumera la ubicación. El sistema pregunta primero a su usuario.',
    Options: 'Opciones',
    "`app({ permissions: { location } })` turns it on, with the reason the system shows, as `{ location: 'To show where you are' }`.":
        "`app({ permissions: { location } })` la activa, con el motivo que muestra el sistema, como `{ location: 'To show where you are' }`.",
    Platforms: 'Plataformas',
    'macOS alone.': 'Solo macOS.',
    'Replace or leave out': 'Reemplazar u omitir',
    "It holds the role `page-location`. An extension with `replaces: 'page-location'` takes it; `without: ['page-location']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions: { location } })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Tiene el rol `page-location`. Una extensión con `replaces: 'page-location'` lo asume; `without: ['page-location']` en `crossbind.config.js` la omite. Omitirla mientras `app({ permissions: { location } })` está definido detiene la compilación. [La guía](/guide/extensions/#replace) muestra cómo, y [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), qué responde un reemplazo.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) tiene los hooks que responde un reemplazo.',
};
