// The activities extension's page, its README (extensions/activities/README.md), in French, keyed by its English.
export default {
    activities: 'activities',
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'Handoff sur iOS et macOS, pour les activités utilisateur que la page définit et reprend.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    Options: 'Options',
    "`app.activityTypes` lists the types of user activities the app sets and continues, as `['com.example.notes.edit']`. The app has this extension only where a type is listed.":
        "`app.activityTypes` liste les types d’activités utilisateur que l’app définit et reprend, comme `['com.example.notes.edit']`. L’app n’inclut cette extension que si un type y figure.",
    Platforms: 'Plateformes',
    'iOS and macOS. Elsewhere `app.setUserActivity` rejects.':
        'iOS et macOS. Ailleurs, la promesse de `app.setUserActivity` est rejetée.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the role `activities`. An extension with `replaces: 'activities'` takes it; `app: { without: ['activities'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.activityTypes` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Elle tient le rôle `activities`. Une extension avec `replaces: 'activities'` le prend\u202f; `app: { without: ['activities'] }` dans `crossbind.config.js` l’omet. L’omettre alors que `app.activityTypes` est défini arrête le build. [Le guide](/guide/extensions/#replace) montre comment procéder, et [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ce à quoi répond un remplaçant.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) has the rules of a type.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) décrit les règles d’un type.',
};
