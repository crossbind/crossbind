// The activities extension's page, its README (extensions/activities/README.md), in Spanish, keyed by its English.
export default {
    activities: 'activities',
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'Handoff en iOS y macOS, para las actividades de usuario que la página define y continúa.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Viene con `@crossbind/core-app-host`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    Options: 'Opciones',
    "`app.activityTypes` lists the types of user activities the app sets and continues, as `['com.example.notes.edit']`. The app has this extension only where a type is listed.":
        "`app.activityTypes` enumera los tipos de actividades de usuario que la app define y continúa, como `['com.example.notes.edit']`. La app solo tiene esta extensión donde hay un tipo en la lista.",
    Platforms: 'Plataformas',
    'iOS and macOS. Elsewhere `app.setUserActivity` rejects.':
        'iOS y macOS. En los demás sistemas, `app.setUserActivity` rechaza la llamada.',
    'Replace or leave out': 'Reemplazar u omitir',
    "It holds the role `activities`. An extension with `replaces: 'activities'` takes it; `app: { without: ['activities'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.activityTypes` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Tiene el rol `activities`. Una extensión con `replaces: 'activities'` lo asume; `app: { without: ['activities'] }` en `crossbind.config.js` la omite. Omitirla mientras `app.activityTypes` está definido detiene la compilación. [La guía](/guide/extensions/#replace) muestra cómo, y [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), qué responde un reemplazo.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) has the rules of a type.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) tiene las reglas de un tipo.',
};
