// The page-dialogs extension's page, its README (extensions/page-dialogs/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    'page-dialogs': 'page-dialogs',
    "A page's alert, confirm and prompt, as the system's dialogs.":
        'O alert, o confirm e o prompt de uma página, como diálogos do sistema.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ela vem com `@crossbind/core-app-host`: não há nada para instalar nem listar.',
    'What it does': 'O que ela faz',
    "The page's `alert()`, `confirm()` and `prompt()` show as the system's own dialogs, under the app's name, or for a page of an origin an extension serves under that origin's label, and the page waits for their answer, as in a browser.":
        'O `alert()`, o `confirm()` e o `prompt()` da página aparecem como os próprios diálogos do sistema, com o nome do app ou, para uma página de uma origem que uma extensão serve, com o rótulo dessa origem, e a página espera a resposta deles, como em um navegador.',
    Platforms: 'Plataformas',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows e Android.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "It holds the role `page-dialogs`. An extension with `replaces: 'page-dialogs'` takes it; `app: { without: ['page-dialogs'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ela ocupa o papel `page-dialogs`. Uma extensão com `replaces: 'page-dialogs'` o assume; `app: { without: ['page-dialogs'] }` no `crossbind.config.js` a deixa de fora. [O guia](/guide/extensions/#replace) mostra como, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), o que uma substituta responde.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) tem os hooks que uma substituta responde.',
};
