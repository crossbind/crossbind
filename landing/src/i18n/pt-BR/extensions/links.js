// The links extension's page, its README (extensions/links/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    links: 'links',
    'URL schemes and, on a phone, the https links of your sites.':
        'Esquemas de URL e, em um celular, os links https dos seus sites.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Ela vem com `@crossbind/extension-app`: não há nada para instalar nem listar.',
    Use: 'Uso',
    'Listening first, then asking, misses no link, the one the app was launched with among them.':
        'Começar a escutar antes e só depois perguntar não deixa escapar nenhum link, incluindo aquele com que o app foi aberto.',
    Options: 'Opções',
    "`app({ urlSchemes })` names the schemes whose links open the app, as `['myapp']`, and on iOS and Android `app({ links })` the https links of your sites, as `['example.com/invite']`. The app has this extension only where one of them is set.":
        "`app({ urlSchemes })` indica os esquemas cujos links abrem o app, como `['myapp']`, e, no iOS e no Android, `app({ links })`, os links https dos seus sites, como `['example.com/invite']`. O app só tem esta extensão quando um deles está definido.",
    Platforms: 'Plataformas',
    'URL schemes on macOS, Linux, Windows, iOS and Android; https links on iOS and Android.':
        'Esquemas de URL no macOS, no Linux, no Windows, no iOS e no Android; links https no iOS e no Android.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "It holds the role `links`. An extension with `replaces: 'links'` takes it; `without: ['links']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ urlSchemes })` or `app({ links })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ela ocupa o papel `links`. Uma extensão com `replaces: 'links'` o assume; `without: ['links']` no `crossbind.config.js` a deixa de fora. Deixá-la de fora enquanto `app({ urlSchemes })` ou `app({ links })` está definido interrompe a compilação. [O guia](/guide/extensions/#replace) mostra como, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), o que uma substituta responde.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) has the rules of each.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) tem as regras de cada um.',
};
