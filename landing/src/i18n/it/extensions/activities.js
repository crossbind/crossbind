// The activities extension's page, its README (extensions/activities/README.md), in Italian, keyed by its English.
export default {
    activities: 'activities',
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'Handoff su iOS e macOS, per le attività utente che la pagina imposta e riprende.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'È inclusa in `@crossbind/core-app-host`: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    Options: 'Opzioni',
    "`app.activityTypes` lists the types of user activities the app sets and continues, as `['com.example.notes.edit']`. The app has this extension only where a type is listed.":
        "`app.activityTypes` elenca i tipi di attività utente che l’app imposta e riprende, come `['com.example.notes.edit']`. L’app ha questa estensione solo dove è elencato un tipo.",
    Platforms: 'Piattaforme',
    'iOS and macOS. Elsewhere `app.setUserActivity` rejects.':
        'iOS e macOS. Altrove la Promise di `app.setUserActivity` viene rifiutata.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the role `activities`. An extension with `replaces: 'activities'` takes it; `app: { without: ['activities'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.activityTypes` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ha il ruolo `activities`. Un’estensione con `replaces: 'activities'` lo prende; `app: { without: ['activities'] }` in `crossbind.config.js` la esclude. Escluderla mentre `app.activityTypes` è impostato ferma la build. [La guida](/guide/extensions/#replace) mostra come, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) a cosa risponde un’estensione sostitutiva.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) has the rules of a type.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) riporta le regole di un tipo.',
};
