// The back extension's page, its README (extensions/back/README.md), in Italian, keyed by its English.
export default {
    back: 'back',
    "Android's Back, which a page takes while it shows what Back closes.":
        'Il tasto Indietro di Android, che una pagina prende finché mostra ciò che Indietro chiude.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'È inclusa in `@crossbind/core-app-host`: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    "`back.take(listener)` resolves once the app holds Back for the page, with the function that lets go of it. While it is taken, each Back calls `listener` and does nothing else: the page's history stays where it is, and the app stays in front. Of several takers the newest alone hears a Back, and once it lets go, the one before it hears the next. While the keyboard shows, Back is the keyboard's, as it is with none taken: it takes the keyboard down, and no listener hears it; the next Back is the newest taker's. With none, Back is the app's own: back in the page's history first, and out of the app with none, by the system's own back, whose animation of leaving shows.":
        'La Promise di `back.take(listener)` si risolve quando l’app tiene Indietro per la pagina, con la funzione che lo rilascia. Finché è preso, ogni Indietro chiama `listener` e non fa nient’altro: la cronologia della pagina resta dov’è, e l’app resta in primo piano. Se più parti lo prendono, solo l’ultima riceve un Indietro, e quando lo rilascia, la precedente riceve il successivo. Mentre la tastiera è visibile, Indietro appartiene alla tastiera, come quando nessuno lo ha preso: chiude la tastiera e nessun listener lo riceve; il successivo Indietro va all’ultima parte che lo ha preso. Se nessuno lo ha preso, Indietro è dell’app stessa: prima torna indietro nella cronologia della pagina e, se non ce n’è, esce dall’app con l’Indietro di sistema, di cui si vede l’animazione di uscita.',
    "The function that lets go returns nothing and may be called again. A page that goes, by a reload or another page, lets go of all it took. A `listener` that throws leaves Back taken, and its error is the page's, as any uncaught one.":
        'La funzione che lo rilascia non restituisce nulla e si può chiamare di nuovo. Una pagina che se ne va, per un ricaricamento o un’altra pagina, rilascia tutto ciò che ha preso. Un `listener` che lancia un errore lascia Indietro preso, e il suo errore è della pagina, come qualsiasi errore non catturato.',
    Platforms: 'Piattaforme',
    "Android, for pages of the role `app`: a page of another role, as a project's in the crossbind app, is refused in the host's words for a role. macOS, iOS, Linux and Windows have no Back: there `back.take` resolves with a function that does nothing, asks the app for nothing, and never calls `listener`.":
        'Android, per le pagine del ruolo `app`: una pagina di un altro ruolo, come quella di un progetto nell’app crossbind, viene rifiutata con le parole dell’host per un ruolo. macOS, iOS, Linux e Windows non hanno Indietro: lì la Promise di `back.take` si risolve con una funzione che non fa nulla, non chiede nulla all’app e non chiama mai `listener`.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the role `back`. An extension with `replaces: 'back'` takes it; `app: { without: ['back'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ha il ruolo `back`. Un’estensione con `replaces: 'back'` lo prende; `app: { without: ['back'] }` in `crossbind.config.js` la esclude. [La guida](/guide/extensions/#replace) mostra come, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) a cosa risponde un’estensione sostitutiva.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has the app's other functions.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) riporta le altre funzioni dell’app.',
};
