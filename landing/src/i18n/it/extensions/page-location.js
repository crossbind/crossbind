// The page-location extension's page, its README (extensions/page-location/README.md), in Italian, keyed by its English.
export default {
    'page-location': 'page-location',
    'navigator.geolocation on macOS, which WKWebView leaves out.':
        'navigator.geolocation su macOS, che WKWebView non fornisce.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'È inclusa in `@crossbind/extension-app`: non c’è nulla da installare né da elencare.',
    'What it does': 'Cosa fa',
    'A macOS page gets `navigator.geolocation`, which WKWebView does not give it, when `app({ permissions })` lists the location. The system asks its user first.':
        'Una pagina macOS riceve `navigator.geolocation`, che WKWebView non le fornisce, quando `app({ permissions })` elenca la posizione. Il sistema chiede prima a chi la usa.',
    Options: 'Opzioni',
    "`app({ permissions: { location } })` turns it on, with the reason the system shows, as `{ location: 'To show where you are' }`.":
        "`app({ permissions: { location } })` la attiva, con il motivo che il sistema mostra, come `{ location: 'To show where you are' }`.",
    Platforms: 'Piattaforme',
    'macOS alone.': 'Solo macOS.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the role `page-location`. An extension with `replaces: 'page-location'` takes it; `without: ['page-location']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions: { location } })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ha il ruolo `page-location`. Un’estensione con `replaces: 'page-location'` lo prende; `without: ['page-location']` in `crossbind.config.js` la esclude. Escluderla mentre `app({ permissions: { location } })` è impostato ferma la build. [La guida](/guide/extensions/#replace) mostra come, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) a cosa risponde un’estensione sostitutiva.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) riporta gli hook a cui risponde un’estensione sostitutiva.',
};
