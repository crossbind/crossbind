// The activities extension's page, its README (extensions/activities/README.md), in Russian, keyed by its English.
export default {
    activities: 'activities',
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'Handoff на iOS и macOS для пользовательских действий (user activities), которые страница задаёт и продолжает.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/core-app-host`: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    Options: 'Параметры',
    "`app.activityTypes` lists the types of user activities the app sets and continues, as `['com.example.notes.edit']`. The app has this extension only where a type is listed.":
        "`app.activityTypes` перечисляет типы пользовательских действий, которые приложение задаёт и продолжает, например `['com.example.notes.edit']`. Это расширение есть у приложения, только если перечислен хотя бы один тип.",
    Platforms: 'Платформы',
    'iOS and macOS. Elsewhere `app.setUserActivity` rejects.':
        'iOS и macOS. На других платформах `app.setUserActivity` отклоняется.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the role `activities`. An extension with `replaces: 'activities'` takes it; `app: { without: ['activities'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.activityTypes` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Оно выполняет роль `activities`. Расширение с `replaces: 'activities'` забирает её; `app: { without: ['activities'] }` в `crossbind.config.js` исключает его. Если исключить его при заданном `app.activityTypes`, сборка остановится. Как это сделать, показывает [руководство](/guide/extensions/#replace), а что отвечает замена\u00a0— [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions).",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) has the rules of a type.':
        'Правила для типа описаны в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities).',
};
