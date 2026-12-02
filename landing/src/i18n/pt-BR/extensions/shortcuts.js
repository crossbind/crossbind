// The shortcuts extension's page, its README (extensions/shortcuts/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    shortcuts: 'shortcuts',
    "The quick actions of a phone app's icon.": 'As ações rápidas do ícone de um app de celular.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ela vem com `@crossbind/core-app-host`: não há nada para instalar nem listar.',
    Use: 'Uso',
    Options: 'Opções',
    "`app.shortcutItems` lists the quick actions of the app's icon, as `[{ type: 'new-note', title: 'New note' }]`. The app has this extension only where one is listed.":
        "`app.shortcutItems` lista as ações rápidas do ícone do app, como `[{ type: 'new-note', title: 'New note' }]`. O app só tem esta extensão quando alguma está listada.",
    Platforms: 'Plataformas',
    'iOS and Android.': 'iOS e Android.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "It holds the role `shortcuts`. An extension with `replaces: 'shortcuts'` takes it; `app: { without: ['shortcuts'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.shortcutItems` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ela ocupa o papel `shortcuts`. Uma extensão com `replaces: 'shortcuts'` o assume; `app: { without: ['shortcuts'] }` no `crossbind.config.js` a deixa de fora. Deixá-la de fora enquanto `app.shortcutItems` está definido interrompe a compilação. [O guia](/guide/extensions/#replace) mostra como, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), o que uma substituta responde.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) has what an item takes.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) tem o que um item aceita.',
};
