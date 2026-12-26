// The language extension's page, its README (extensions/language/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    language: 'language',
    "The language of an app whose page has several: it follows its user's system, or the one they choose in the app or in the system's settings.":
        'O idioma de um app cuja página tem vários: ele segue o sistema do usuário ou o idioma escolhido no app ou nos ajustes do sistema.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/extension-app`: there is nothing to install, and an app has it once its `crossbind.config.js` lists its languages, the default first:':
        'Ela vem com `@crossbind/extension-app`: não há nada para instalar, e um app a tem assim que o seu `crossbind.config.js` lista os idiomas dele, com o padrão primeiro:',
    Use: 'Uso',
    '[The guide](/guide/app-languages/) shows it in an app, and [the reference](/reference/js/app/#language) says how the language is chosen and kept.':
        '[O guia](/guide/app-languages/) a mostra em um app, e [a referência](/reference/js/app/#language) diz como o idioma é escolhido e guardado.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "It holds the role `language`. An extension with `replaces: 'language'` takes it; `without: ['language']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Ela ocupa o papel `language`. Uma extensão com `replaces: 'language'` o assume; `without: ['language']` no `crossbind.config.js` a deixa de fora. [O guia](/guide/using-extensions/#replace) mostra como, e [a referência](/reference/extension-api/host/#the-host-s-own-extensions), o que uma substituta responde.",
};
