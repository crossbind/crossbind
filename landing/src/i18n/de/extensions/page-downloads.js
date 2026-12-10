// The page-downloads extension's page, its README (extensions/page-downloads/README.md), in German, keyed by its English.
export default {
    'page-downloads': 'page-downloads',
    "Where a page's downloads go, asking on macOS, iOS and Android and saving to Downloads on Linux.":
        'Wohin die Downloads einer Seite gehen, mit Nachfrage unter macOS, iOS und Android und unter Linux in den Ordner „Downloads“.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/extension-app`: Es gibt nichts zu installieren oder einzutragen.',
    'What it does': 'Was sie tut',
    "A download the page starts, as a link with the `download` attribute, asks where to save: in a save panel on macOS, in the system's export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder.":
        'Ein Download, den die Seite startet, etwa über einen Link mit dem Attribut `download`, fragt, wohin gespeichert werden soll: in einem Speichern-Dialog unter macOS, im Exportfenster des Systems unter iOS und in seiner Speicherauswahl unter Android. Unter Linux landet er im Ordner „Downloads“ des Benutzerkontos.',
    Platforms: 'Plattformen',
    'macOS, iOS, Android and Linux; on Windows, WebView2 shows its own downloads.':
        'macOS, iOS, Android und Linux; unter Windows zeigt WebView2 seine eigenen Downloads.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "It holds the role `page-downloads`. An extension with `replaces: 'page-downloads'` takes it; `without: ['page-downloads']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Sie hat die Rolle `page-downloads`. Eine Erweiterung mit `replaces: 'page-downloads'` übernimmt sie; `without: ['page-downloads']` in `crossbind.config.js` lässt sie weg. [Der Leitfaden](/guide/using-extensions/#replace) zeigt, wie, und [die Referenz](/reference/extension-api/host/#the-host-s-own-extensions), was ein Ersatz beantwortet.",
    '[The reference](/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.':
        '[Die Referenz](/reference/extension-api/page/#the-page-s-requests) enthält die Hooks, die ein Ersatz beantwortet.',
};
