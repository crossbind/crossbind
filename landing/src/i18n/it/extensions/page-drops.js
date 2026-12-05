// The page-drops extension's page, its README (extensions/page-drops/README.md), in Italian, keyed by its English.
export default {
    'page-drops': 'page-drops',
    'The paths of files dropped on a desktop page, which a web page never gets.':
        'I percorsi dei file rilasciati su una pagina desktop, che una pagina web non riceve mai.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'È inclusa in `@crossbind/core-app-host`: non c’è nulla da installare né da elencare.',
    'What it does': 'Cosa fa',
    "When its user drops files on a desktop page, the page gets the event `drop`, `{ paths, x, y }`: their absolute paths, which a web page never gets, and where they were dropped. The page's own `drop` event still fires, with its `File`s.":
        'Quando chi la usa rilascia dei file su una pagina desktop, la pagina riceve l’evento `drop`, `{ paths, x, y }`: i loro percorsi assoluti, che una pagina web non riceve mai, e il punto in cui sono stati rilasciati. L’evento `drop` della pagina stessa viene comunque generato, con i suoi `File`.',
    Platforms: 'Piattaforme',
    'macOS, Linux and Windows.': 'macOS, Linux e Windows.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the role `page-drops`. An extension with `replaces: 'page-drops'` takes it; `app: { without: ['page-drops'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ha il ruolo `page-drops`. Un’estensione con `replaces: 'page-drops'` lo prende; `app: { without: ['page-drops'] }` in `crossbind.config.js` la esclude. [La guida](/guide/extensions/#replace) mostra come, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) a cosa risponde un’estensione sostitutiva.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) riporta gli hook a cui risponde un’estensione sostitutiva.',
};
