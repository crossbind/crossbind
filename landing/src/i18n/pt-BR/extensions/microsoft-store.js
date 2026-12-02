// The microsoft-store extension's page, its README (extensions/microsoft-store/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    'microsoft-store': 'microsoft-store',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API, and submits them for certification.":
        'Envia os pacotes MSIX e a página da loja de um app de Windows à Microsoft Store pela API de envios do Partner Center e os submete para certificação.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ela vem com `@crossbind/core-app-host`: não há nada para instalar nem listar.',
    Use: 'Uso',
    '`crossbind app store` lists what only Partner Center does: reserving the app\'s name as an "MSIX or PWA app", whose identity goes in `app.windows.msix`; the Entra ID application its API takes, whose tenant the account\'s owner associates first; and what the app\'s first submission still wants there, its age ratings first. An upload builds the MSIX packages, x64 and arm64, and leaves them with the listing in `store/microsoft-store` in a submission of the app, not submitted yet; the app\'s first goes up the same way and is finished in Partner Center. A release puts the listing into that submission again and commits it for certification, with no build, and `--rollout` gives the packages to a share of the app\'s users first. `crossbind app store microsoft-store --send` sends the listing alone, with no build, in a submission of the packages Partner Center has, and stops at one an upload left, naming the release.':
        '`crossbind app store` lista o que só o Partner Center faz: reservar o nome do app como um “MSIX or PWA app”, cuja identidade vai em `app.windows.msix`; o aplicativo do Entra ID que a API dele exige, cujo locatário quem é dono da conta associa primeiro; e o que o primeiro envio do app ainda pede lá, a começar pelas classificações etárias. Um upload compila os pacotes MSIX, x64 e arm64, e os deixa, com a página da loja em `store/microsoft-store`, em um envio do app ainda não submetido; o primeiro envio do app sobe do mesmo jeito e é concluído no Partner Center. Uma publicação coloca a página da loja nesse envio de novo e o submete para certificação, sem compilar, e `--rollout` entrega os pacotes primeiro a uma parte de quem usa o app. `crossbind app store microsoft-store --send` envia só a página da loja, sem compilar, em um envio com os pacotes que o Partner Center tem, e para diante de um envio que um upload deixou, indicando o comando release.',
    Platforms: 'Plataformas',
    'A Windows app.': 'Um app de Windows.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "An extension named `microsoft-store` with a publisher takes its place, and `app: { without: ['microsoft-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Uma extensão chamada `microsoft-store` com um publicador ocupa o lugar dela, e `app: { without: ['microsoft-store'] }` no `crossbind.config.js` a deixa de fora. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) diz o que um publicador oferece.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) has what it needs, the listing's files and how an upload asks for what is missing.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) tem o que ela precisa, os arquivos da página da loja e como um upload pede o que falta.',
};
