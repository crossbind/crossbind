// The page-permissions extension's page, its README (extensions/page-permissions/README.md), in Italian, keyed by its English.
export default {
    'page-permissions': 'page-permissions',
    'What a page may use, such as the camera and the microphone.':
        'Ciò che una pagina può usare, come la fotocamera e il microfono.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'È inclusa in `@crossbind/extension-app`: non c’è nulla da installare né da elencare.',
    'What it does': 'Cosa fa',
    "The page gets the devices `app({ permissions })` lists, such as the camera and the microphone, and the clipboard's text on a user gesture, and nothing else, so the webview never asks the app's user anything itself. The system still asks for each device.":
        'La pagina riceve i dispositivi elencati in `app({ permissions })`, come la fotocamera e il microfono, e il testo degli appunti a seguito di un gesto dell’utente, e nient’altro, quindi la webview non chiede mai nulla da sé a chi usa l’app. Il sistema chiede comunque per ogni dispositivo.',
    Options: 'Opzioni',
    "`app({ permissions })` lists each device with the reason the system shows, as `{ camera: 'To scan barcodes' }`.":
        "`app({ permissions })` elenca ogni dispositivo con il motivo che il sistema mostra, come `{ camera: 'To scan barcodes' }`.",
    Platforms: 'Piattaforme',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows e Android.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the role `page-permissions`. An extension with `replaces: 'page-permissions'` takes it; `without: ['page-permissions']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ha il ruolo `page-permissions`. Un’estensione con `replaces: 'page-permissions'` lo prende; `without: ['page-permissions']` in `crossbind.config.js` la esclude. Escluderla mentre `app({ permissions })` è impostato ferma la build. [La guida](/guide/extensions/#replace) mostra come, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) a cosa risponde un’estensione sostitutiva.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) riporta gli hook a cui risponde un’estensione sostitutiva.',
};
