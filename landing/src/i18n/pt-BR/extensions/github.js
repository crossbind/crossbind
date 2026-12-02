// The github extension's page, its README (extensions/github/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    github: 'github',
    "Puts a desktop app's installers and update on a GitHub release.":
        'Coloca os instaladores e a atualização de um app de desktop em uma release do GitHub.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ela vem com `@crossbind/core-app-host`: não há nada para instalar nem listar.',
    Use: 'Uso',
    "An upload builds the desktop app and puts its installers, and with `app.updater` its update and the update's manifest, on the draft GitHub release of the version `package.json` gives. A release puts the draft out, with no build.":
        'Um envio compila o app de desktop e coloca os instaladores dele e, com `app.updater`, a atualização e o manifesto da atualização na release em rascunho do GitHub da versão que o `package.json` indica. Uma publicação lança o rascunho, sem compilar.',
    Platforms: 'Plataformas',
    'macOS, Linux and Windows apps.': 'Apps de macOS, Linux e Windows.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "An extension named `github` with a publisher takes its place, and `app: { without: ['github'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Uma extensão chamada `github` com um publicador ocupa o lugar dela, e `app: { without: ['github'] }` no `crossbind.config.js` a deixa de fora. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) diz o que um publicador oferece.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) has the token it takes and the address `app.updater.url` points at.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) tem o token que ela exige e o endereço para o qual `app.updater.url` aponta.',
};
