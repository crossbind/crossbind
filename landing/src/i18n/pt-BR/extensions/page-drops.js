// The page-drops extension's page, its README (extensions/page-drops/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    'page-drops': 'page-drops',
    'The paths of files dropped on a desktop page, which a web page never gets.':
        'Os caminhos dos arquivos soltos em uma página de desktop, que uma página web nunca recebe.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Ela vem com `@crossbind/extension-app`: não há nada para instalar nem listar.',
    'What it does': 'O que ela faz',
    "When its user drops files on a desktop page, the page gets the event `drop`, `{ paths, x, y }`: their absolute paths, which a web page never gets, and where they were dropped. The page's own `drop` event still fires, with its `File`s.":
        'Quando quem usa o app solta arquivos em uma página de desktop, a página recebe o evento `drop`, `{ paths, x, y }`: os caminhos absolutos deles, que uma página web nunca recebe, e onde foram soltos. O próprio evento `drop` da página continua disparando, com os `File`s dele.',
    Platforms: 'Plataformas',
    'macOS, Linux and Windows.': 'macOS, Linux e Windows.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "It holds the role `page-drops`. An extension with `replaces: 'page-drops'` takes it; `without: ['page-drops']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Ela ocupa o papel `page-drops`. Uma extensão com `replaces: 'page-drops'` o assume; `without: ['page-drops']` no `crossbind.config.js` a deixa de fora. [O guia](/guide/using-extensions/#replace) mostra como, e [a referência](/reference/extension-api/host/#the-host-s-own-extensions), o que uma substituta responde.",
    '[The reference](/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.':
        '[A referência](/reference/extension-api/page/#the-page-s-requests) tem os hooks que uma substituta responde.',
};
