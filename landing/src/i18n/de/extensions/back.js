// The back extension's page, its README (extensions/back/README.md), in German, keyed by its English.
export default {
    back: 'back',
    "Android's Back, which a page takes while it shows what Back closes.":
        'Die Zurück-Taste von Android, die eine Seite übernimmt, solange sie zeigt, was „Zurück“ schließt.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/core-app-host`: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    "`back.take(listener)` resolves once the app holds Back for the page, with the function that lets go of it. While it is taken, each Back calls `listener` and does nothing else: the page's history stays where it is, and the app stays in front. Of several takers the newest alone hears a Back, and once it lets go, the one before it hears the next. While the keyboard shows, Back is the keyboard's, as it is with none taken: it takes the keyboard down, and no listener hears it; the next Back is the newest taker's. With none, Back is the app's own: back in the page's history first, and out of the app with none, by the system's own back, whose animation of leaving shows.":
        '`back.take(listener)` wird aufgelöst, sobald die App die Zurück-Taste für die Seite hält, mit der Funktion, die sie wieder freigibt. Solange sie übernommen ist, ruft jedes „Zurück“ `listener` auf und tut sonst nichts: Der Verlauf der Seite bleibt, wo er ist, und die App bleibt im Vordergrund. Von mehreren Übernahmen hört nur die neueste ein „Zurück“, und sobald sie freigibt, hört die vorherige das nächste. Solange die Tastatur angezeigt wird, gehört „Zurück“ der Tastatur, wie auch ohne Übernahme: Es blendet die Tastatur aus, und kein Listener hört es; das nächste „Zurück“ gehört der neuesten Übernahme. Ohne Übernahme gehört „Zurück“ der App selbst: zuerst zurück im Verlauf der Seite und ohne Verlauf aus der App heraus, über das eigene Zurück des Systems, dessen Animation beim Verlassen zu sehen ist.',
    "The function that lets go returns nothing and may be called again. A page that goes, by a reload or another page, lets go of all it took. A `listener` that throws leaves Back taken, and its error is the page's, as any uncaught one.":
        'Die Funktion zum Freigeben gibt nichts zurück und darf erneut aufgerufen werden. Eine Seite, die verschwindet, durch Neuladen oder eine andere Seite, gibt alles frei, was sie übernommen hat. Ein `listener`, der einen Fehler wirft, lässt die Zurück-Taste übernommen, und sein Fehler gehört der Seite, wie jeder nicht abgefangene.',
    Platforms: 'Plattformen',
    "Android, for pages of the role `app`: a page of another role, as a project's in the crossbind app, is refused in the host's words for a role. macOS, iOS, Linux and Windows have no Back: there `back.take` resolves with a function that does nothing, asks the app for nothing, and never calls `listener`.":
        'Android, für Seiten der Rolle `app`: Eine Seite einer anderen Rolle, etwa die eines Projekts in der crossbind-App, wird mit den Worten des Hosts für eine Rolle abgelehnt. macOS, iOS, Linux und Windows haben keine Zurück-Taste: Dort wird `back.take` mit einer Funktion aufgelöst, die nichts tut, die App um nichts bittet und `listener` nie aufruft.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "It holds the role `back`. An extension with `replaces: 'back'` takes it; `app: { without: ['back'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Sie hat die Rolle `back`. Eine Erweiterung mit `replaces: 'back'` übernimmt sie; `app: { without: ['back'] }` in `crossbind.config.js` lässt sie weg. [Der Leitfaden](/guide/extensions/#replace) zeigt, wie, und [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), was ein Ersatz beantwortet.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has the app's other functions.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) enthält die anderen Funktionen der App.',
};
