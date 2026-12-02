// The page-navigation extension's page, its README (extensions/page-navigation/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    'page-navigation': 'page-navigation',
    "Loads the app's pages and the origins it lists, and opens other links the user follows in the browser.":
        'Carrega as páginas do app e as origens que ele lista, e abre no navegador os outros links que quem usa o app segue.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ela vem com `@crossbind/core-app-host`: não há nada para instalar nem listar.',
    'What it does': 'O que ela faz',
    "The app's own pages load, and so do those of the origins `app.navigation.load` lists. A link to another origin that the user follows opens in the default browser; any other navigation loads nothing. It also holds `page-authentication` and answers nothing there, so the host cancels HTTP sign-ins and certificate errors; an extension that takes `page-authentication` can answer them.":
        'As próprias páginas do app carregam, e também as das origens que `app.navigation.load` lista. Um link para outra origem que quem usa o app segue abre no navegador padrão; qualquer outra navegação não carrega nada. Ela também ocupa `page-authentication` e não responde nada ali, então o host cancela os logins HTTP e os erros de certificado; uma extensão que assume `page-authentication` pode respondê-los.',
    Options: 'Opções',
    "`app.navigation.load` lists the origins that load in the app, as `['https://login.example.com']`.":
        "`app.navigation.load` lista as origens que carregam no app, como `['https://login.example.com']`.",
    Platforms: 'Plataformas',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows e Android.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "It holds the roles `page-authentication` and `page-navigation`. An extension with `replaces: 'page-authentication'` takes that role alone, and this one keeps the rest; `app: { without: ['page-navigation'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.navigation` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ela ocupa os papéis `page-authentication` e `page-navigation`. Uma extensão com `replaces: 'page-authentication'` assume só esse papel, e esta mantém o outro; `app: { without: ['page-navigation'] }` no `crossbind.config.js` a deixa de fora. Deixá-la de fora enquanto `app.navigation` está definido interrompe a compilação. [O guia](/guide/extensions/#replace) mostra como, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), o que uma substituta responde.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) tem os hooks que uma substituta responde.',
};
