// The activities extension's page, its README (extensions/activities/README.md), in Polish, keyed by its English.
export default {
    activities: 'activities',
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'Handoff w systemach iOS i macOS, dla aktywności użytkownika, które strona ustawia i kontynuuje.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    Options: 'Opcje',
    "`app.activityTypes` lists the types of user activities the app sets and continues, as `['com.example.notes.edit']`. The app has this extension only where a type is listed.":
        "`app.activityTypes` wymienia typy aktywności użytkownika, które aplikacja ustawia i kontynuuje, na przykład `['com.example.notes.edit']`. Aplikacja ma to rozszerzenie tylko wtedy, gdy jest wymieniony jakiś typ.",
    Platforms: 'Platformy',
    'iOS and macOS. Elsewhere `app.setUserActivity` rejects.':
        'iOS i macOS. Gdzie indziej Promise zwracany przez `app.setUserActivity` jest odrzucany.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the role `activities`. An extension with `replaces: 'activities'` takes it; `app: { without: ['activities'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.activityTypes` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Pełni rolę `activities`. Rozszerzenie z `replaces: 'activities'` ją przejmuje; `app: { without: ['activities'] }` w `crossbind.config.js` je pomija. Pominięcie go przy ustawionym `app.activityTypes` zatrzymuje budowanie. [Przewodnik](/guide/extensions/#replace) pokazuje, jak to zrobić, a [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) – na co musi odpowiadać zastępujące rozszerzenie.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) has the rules of a type.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) opisuje reguły dotyczące typu.',
};
