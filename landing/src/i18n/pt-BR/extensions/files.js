// The files extension's page, its README (extensions/files/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    files: 'files',
    'The files the system opens the app with.': 'Os arquivos com que o sistema abre o app.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Ela vem com `@crossbind/extension-app`: não há nada para instalar nem listar.',
    Use: 'Uso',
    Options: 'Opções',
    "`app({ fileTypes })` lists the types of files the app opens, as `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. The page gets those no extension's type takes. The app has this extension only where a type is listed.":
        "`app({ fileTypes })` lista os tipos de arquivo que o app abre, como `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. A página recebe os arquivos cujo tipo nenhuma extensão assume. O app só tem esta extensão quando algum tipo está listado.",
    Platforms: 'Plataformas',
    'macOS, Linux, Windows, iOS and Android.': 'macOS, Linux, Windows, iOS e Android.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "It holds the role `files`. An extension with `replaces: 'files'` takes it; `without: ['files']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ fileTypes })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ela ocupa o papel `files`. Uma extensão com `replaces: 'files'` o assume; `without: ['files']` no `crossbind.config.js` a deixa de fora. Deixá-la de fora enquanto `app({ fileTypes })` está definido interrompe a compilação. [O guia](/guide/extensions/#replace) mostra como, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), o que uma substituta responde.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) has each platform's rules.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) tem as regras de cada plataforma.',
};
