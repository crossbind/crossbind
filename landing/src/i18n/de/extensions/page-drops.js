// The page-drops extension's page, its README (extensions/page-drops/README.md), in German, keyed by its English.
export default {
    'page-drops': 'page-drops',
    'The paths of files dropped on a desktop page, which a web page never gets.':
        'Die Pfade der auf einer Desktop-Seite abgelegten Dateien, die eine Webseite nie bekommt.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/extension-app`: Es gibt nichts zu installieren oder einzutragen.',
    'What it does': 'Was sie tut',
    "When its user drops files on a desktop page, the page gets the event `drop`, `{ paths, x, y }`: their absolute paths, which a web page never gets, and where they were dropped. The page's own `drop` event still fires, with its `File`s.":
        'Werden Dateien auf einer Desktop-Seite abgelegt, bekommt die Seite das Ereignis `drop`, `{ paths, x, y }`: ihre absoluten Pfade, die eine Webseite nie bekommt, und wo sie abgelegt wurden. Das eigene `drop`-Ereignis der Seite wird weiterhin ausgelöst, mit seinen `File`-Objekten.',
    Platforms: 'Plattformen',
    'macOS, Linux and Windows.': 'macOS, Linux und Windows.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "It holds the role `page-drops`. An extension with `replaces: 'page-drops'` takes it; `without: ['page-drops']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Sie hat die Rolle `page-drops`. Eine Erweiterung mit `replaces: 'page-drops'` übernimmt sie; `without: ['page-drops']` in `crossbind.config.js` lässt sie weg. [Der Leitfaden](/guide/using-extensions/#replace) zeigt, wie, und [die Referenz](/reference/extension-api/host/#the-host-s-own-extensions), was ein Ersatz beantwortet.",
    '[The reference](/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.':
        '[Die Referenz](/reference/extension-api/page/#the-page-s-requests) enthält die Hooks, die ein Ersatz beantwortet.',
};
