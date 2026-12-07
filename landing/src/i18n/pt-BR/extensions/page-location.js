// The page-location extension's page, its README (extensions/page-location/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    'page-location': 'page-location',
    'navigator.geolocation on macOS, which WKWebView leaves out.':
        'navigator.geolocation no macOS, que o WKWebView deixa de fora.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Ela vem com `@crossbind/extension-app`: não há nada para instalar nem listar.',
    'What it does': 'O que ela faz',
    'A macOS page gets `navigator.geolocation`, which WKWebView does not give it, when `app({ permissions })` lists the location. The system asks its user first.':
        'Uma página de macOS recebe `navigator.geolocation`, que o WKWebView não oferece, quando `app({ permissions })` lista a localização. O sistema pergunta antes a quem usa o app.',
    Options: 'Opções',
    "`app({ permissions: { location } })` turns it on, with the reason the system shows, as `{ location: 'To show where you are' }`.":
        "`app({ permissions: { location } })` a ativa, com o motivo que o sistema mostra, como `{ location: 'To show where you are' }`.",
    Platforms: 'Plataformas',
    'macOS alone.': 'Só no macOS.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "It holds the role `page-location`. An extension with `replaces: 'page-location'` takes it; `without: ['page-location']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions: { location } })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ela ocupa o papel `page-location`. Uma extensão com `replaces: 'page-location'` o assume; `without: ['page-location']` no `crossbind.config.js` a deixa de fora. Deixá-la de fora enquanto `app({ permissions: { location } })` está definido interrompe a compilação. [O guia](/guide/extensions/#replace) mostra como, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), o que uma substituta responde.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) tem os hooks que uma substituta responde.',
};
