// The page-downloads extension's page, its README (extensions/page-downloads/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    'page-downloads': 'page-downloads',
    "Where a page's downloads go, asking on macOS, iOS and Android and saving to Downloads on Linux.":
        'Para onde vão os downloads de uma página, perguntando no macOS, no iOS e no Android e salvando em Downloads no Linux.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ela vem com `@crossbind/core-app-host`: não há nada para instalar nem listar.',
    'What it does': 'O que ela faz',
    "A download the page starts, as a link with the `download` attribute, asks where to save: in a save panel on macOS, in the system's export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder.":
        'Um download que a página inicia, como um link com o atributo `download`, pergunta onde salvar: em um painel de salvamento no macOS, no painel de exportação do sistema no iOS e no seletor de salvamento dele no Android. No Linux, ele vai para a pasta Downloads do usuário.',
    Platforms: 'Plataformas',
    'macOS, iOS, Android and Linux; on Windows, WebView2 shows its own downloads.':
        'macOS, iOS, Android e Linux; no Windows, o WebView2 mostra os próprios downloads.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "It holds the role `page-downloads`. An extension with `replaces: 'page-downloads'` takes it; `app: { without: ['page-downloads'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ela ocupa o papel `page-downloads`. Uma extensão com `replaces: 'page-downloads'` o assume; `app: { without: ['page-downloads'] }` no `crossbind.config.js` a deixa de fora. [O guia](/guide/extensions/#replace) mostra como, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), o que uma substituta responde.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) tem os hooks que uma substituta responde.',
};
