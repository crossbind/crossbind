// The activities extension's page, its README (extensions/activities/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    activities: 'activities',
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'O Handoff no iOS e no macOS, para as atividades do usuário que a página define e continua.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ela vem com `@crossbind/core-app-host`: não há nada para instalar nem listar.',
    Use: 'Uso',
    Options: 'Opções',
    "`app.activityTypes` lists the types of user activities the app sets and continues, as `['com.example.notes.edit']`. The app has this extension only where a type is listed.":
        "`app.activityTypes` lista os tipos de atividades do usuário que o app define e continua, como `['com.example.notes.edit']`. O app só tem esta extensão quando algum tipo está listado.",
    Platforms: 'Plataformas',
    'iOS and macOS. Elsewhere `app.setUserActivity` rejects.':
        'iOS e macOS. Nas outras plataformas, `app.setUserActivity` rejeita.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "It holds the role `activities`. An extension with `replaces: 'activities'` takes it; `app: { without: ['activities'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.activityTypes` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ela ocupa o papel `activities`. Uma extensão com `replaces: 'activities'` o assume; `app: { without: ['activities'] }` no `crossbind.config.js` a deixa de fora. Deixá-la de fora enquanto `app.activityTypes` está definido interrompe a compilação. [O guia](/guide/extensions/#replace) mostra como, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), o que uma substituta responde.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) has the rules of a type.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) tem as regras de um tipo.',
};
