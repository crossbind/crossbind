// The dmg extension's page, its README (extensions/dmg/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    dmg: 'dmg',
    'A macOS disk image, which is also what Apple notarizes.':
        'Uma imagem de disco do macOS, que também é o que a Apple notariza.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ela vem com `@crossbind/core-app-host`: não há nada para instalar nem listar.',
    Use: 'Uso',
    'A macOS build writes a `.dmg` named after the app beside it: a window with the app and a link to Applications, which its user drags it to. With a Developer ID and an App Store Connect key, the disk image is what Apple notarizes.':
        'Uma compilação para macOS escreve ao lado do app um `.dmg` com o nome dele: uma janela com o app e um link para a pasta Aplicativos, para onde quem usa o app o arrasta. Com um Developer ID e uma chave do App Store Connect, a imagem de disco é o que a Apple notariza.',
    Platforms: 'Plataformas',
    'macOS.': 'macOS.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "An extension named `dmg` with an installer takes its place, and `app: { without: ['dmg'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Uma extensão chamada `dmg` com um instalador ocupa o lugar dela, e `app: { without: ['dmg'] }` no `crossbind.config.js` a deixa de fora. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) diz o que um instalador oferece.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) tem todos os instaladores, e `app.installers` indica os que uma compilação roda, como `['dmg']`.",
};
