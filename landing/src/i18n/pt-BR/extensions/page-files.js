// The page-files extension's page, its README (extensions/page-files/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    'page-files': 'page-files',
    "The system's picker for a page's file input, on macOS and Android.":
        'O seletor do sistema para o campo de arquivo de uma página, no macOS e no Android.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ela vem com `@crossbind/core-app-host`: não há nada para instalar nem listar.',
    'What it does': 'O que ela faz',
    "A page's file input opens the system's picker, with the types and the multiple choice the input asks for. The picker closes as its page goes before its user picks: as another page replaces it, its origin ends or its window closes.":
        'O campo de arquivo de uma página abre o seletor do sistema, com os tipos e a escolha múltipla que o campo pede. O seletor fecha se a página dele sai antes de quem usa o app escolher: quando outra página a substitui, quando a origem dela termina ou quando a janela dela fecha.',
    Platforms: 'Plataformas',
    'macOS and Android; the other webviews show their own picker.':
        'macOS e Android; as outras webviews mostram o próprio seletor.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "It holds the role `page-files`. An extension with `replaces: 'page-files'` takes it; `app: { without: ['page-files'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ela ocupa o papel `page-files`. Uma extensão com `replaces: 'page-files'` o assume; `app: { without: ['page-files'] }` no `crossbind.config.js` a deixa de fora. [O guia](/guide/extensions/#replace) mostra como, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), o que uma substituta responde.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) tem os hooks que uma substituta responde.',
};
