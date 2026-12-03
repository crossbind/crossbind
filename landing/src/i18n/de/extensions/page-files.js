// The page-files extension's page, its README (extensions/page-files/README.md), in German, keyed by its English.
export default {
    'page-files': 'page-files',
    "The system's picker for a page's file input, on macOS and Android.":
        'Die Dateiauswahl des Systems für das Dateieingabefeld einer Seite, unter macOS und Android.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/core-app-host`: Es gibt nichts zu installieren oder einzutragen.',
    'What it does': 'Was sie tut',
    "A page's file input opens the system's picker, with the types and the multiple choice the input asks for. The picker closes as its page goes before its user picks: as another page replaces it, its origin ends or its window closes.":
        'Das Dateieingabefeld einer Seite öffnet die Auswahl des Systems, mit den Typen und der Mehrfachauswahl, die das Feld verlangt. Die Auswahl schließt sich, wenn ihre Seite verschwindet, bevor etwas ausgewählt wurde: wenn eine andere Seite sie ersetzt, ihr Ursprung endet oder ihr Fenster sich schließt.',
    Platforms: 'Plattformen',
    'macOS and Android; the other webviews show their own picker.':
        'macOS und Android; die anderen Webviews zeigen ihre eigene Auswahl.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "It holds the role `page-files`. An extension with `replaces: 'page-files'` takes it; `app: { without: ['page-files'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Sie hat die Rolle `page-files`. Eine Erweiterung mit `replaces: 'page-files'` übernimmt sie; `app: { without: ['page-files'] }` in `crossbind.config.js` lässt sie weg. [Der Leitfaden](/guide/extensions/#replace) zeigt, wie, und [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), was ein Ersatz beantwortet.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) enthält die Hooks, die ein Ersatz beantwortet.',
};
