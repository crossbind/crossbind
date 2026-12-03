// The page-dialogs extension's page, its README (extensions/page-dialogs/README.md), in German, keyed by its English.
export default {
    'page-dialogs': 'page-dialogs',
    "A page's alert, confirm and prompt, as the system's dialogs.":
        'Die Funktionen alert, confirm und prompt einer Seite als Systemdialoge.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/core-app-host`: Es gibt nichts zu installieren oder einzutragen.',
    'What it does': 'Was sie tut',
    "The page's `alert()`, `confirm()` and `prompt()` show as the system's own dialogs, under the app's name, or for a page of an origin an extension serves under that origin's label, and the page waits for their answer, as in a browser.":
        '`alert()`, `confirm()` und `prompt()` der Seite erscheinen als eigene Dialoge des Systems, unter dem Namen der App oder, bei einer Seite aus einem Ursprung, den eine Erweiterung bereitstellt, unter der Bezeichnung dieses Ursprungs, und die Seite wartet wie in einem Browser auf ihre Antwort.',
    Platforms: 'Plattformen',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows und Android.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "It holds the role `page-dialogs`. An extension with `replaces: 'page-dialogs'` takes it; `app: { without: ['page-dialogs'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Sie hat die Rolle `page-dialogs`. Eine Erweiterung mit `replaces: 'page-dialogs'` übernimmt sie; `app: { without: ['page-dialogs'] }` in `crossbind.config.js` lässt sie weg. [Der Leitfaden](/guide/extensions/#replace) zeigt, wie, und [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), was ein Ersatz beantwortet.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) enthält die Hooks, die ein Ersatz beantwortet.',
};
