// The deb extension's page, its README (extensions/deb/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    deb: 'deb',
    'A Debian package for Linux, whose dependencies bring WebKitGTK.':
        'Um pacote Debian para Linux, cujas dependências trazem o WebKitGTK.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ela vem com `@crossbind/core-app-host`: não há nada para instalar nem listar.',
    Use: 'Uso',
    'A Linux build writes a `.deb` named after the app beside its folder. Its dependencies bring the WebKitGTK and GTK the app runs on, and whatever its extensions list.':
        'Uma compilação para Linux escreve, ao lado da pasta do app, um `.deb` com o nome dele. As dependências do pacote trazem o WebKitGTK e o GTK sobre os quais o app roda, e o que as extensões dele listarem.',
    Platforms: 'Plataformas',
    'Linux, x64 and arm64.': 'Linux, x64 e arm64.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "An extension named `deb` with an installer takes its place, and `app: { without: ['deb'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Uma extensão chamada `deb` com um instalador ocupa o lugar dela, e `app: { without: ['deb'] }` no `crossbind.config.js` a deixa de fora. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) diz o que um instalador oferece.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) tem todos os instaladores, e `app.installers` indica os que uma compilação roda, como `['dmg']`.",
};
