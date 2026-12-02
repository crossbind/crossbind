// The tar-gz extension's page, its README (extensions/tar-gz/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    'tar-gz': 'tar-gz',
    'A Linux archive, which a Linux app updates itself from.':
        'Um arquivo compactado de Linux, a partir do qual um app de Linux se atualiza.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ela vem com `@crossbind/core-app-host`: não há nada para instalar nem listar.',
    Use: 'Uso',
    'A Linux build writes a `.tar.gz` named after the app beside its folder: the app, which unpacks anywhere its user can write and registers nothing. A Linux app with `app.updater` updates itself from it.':
        'Uma compilação para Linux escreve, ao lado da pasta do app, um `.tar.gz` com o nome dele: o próprio app, que se descompacta em qualquer lugar onde quem o usa pode escrever e não registra nada. Um app de Linux com `app.updater` se atualiza a partir dele.',
    Platforms: 'Plataformas',
    'Linux, x64 and arm64.': 'Linux, x64 e arm64.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "An extension named `tar-gz` with an installer takes its place, and `app: { without: ['tar-gz'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Uma extensão chamada `tar-gz` com um instalador ocupa o lugar dela, e `app: { without: ['tar-gz'] }` no `crossbind.config.js` a deixa de fora. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) diz o que um instalador oferece.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) tem todos os instaladores, e `app.installers` indica os que uma compilação roda, como `['dmg']`.",
};
