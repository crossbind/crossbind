// The app-store extension's page, its README (extensions/app-store/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    'app-store': 'app-store',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'Envia um app de iOS ou de macOS ao App Store Connect, para o TestFlight e o App Review.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ela vem com `@crossbind/core-app-host`: não há nada para instalar nem listar.',
    Use: 'Uso',
    "An upload sends the iOS app, then the macOS one; `-p` sends one alone, and `crossbind app upload -p ios` with no store name comes here. `crossbind app store` lists what only Apple's sites take, and `crossbind app store app-store --send` sends the listing in `store/app-store` alone, with no build, into the version of `package.json`'s number, through the App Store Connect API key.":
        'Um envio manda o app de iOS e depois o de macOS; `-p` manda só um, e `crossbind app upload -p ios` sem nome de loja vem para cá. `crossbind app store` lista o que só os sites da Apple aceitam, e `crossbind app store app-store --send` envia só a página da loja em `store/app-store`, sem compilar, para a versão com o número do `package.json`, pela chave de API do App Store Connect.',
    '**iOS:** the upload builds the app with the next build number, archives it and uploads it to App Store Connect, whose TestFlight hands it to testers.':
        '**iOS:** o envio compila o app com o próximo número de compilação, gera o archive dele e o envia ao App Store Connect, cujo TestFlight o entrega a quem testa o app.',
    "**macOS:** the upload builds the app in the App Sandbox, without its updater and for macOS 13 or later, and Xcode exports it into the iOS app's record, as a universal purchase. Xcode's account or an Admin key signs the app and its installer package in the cloud, so you make no certificate by hand.":
        '**macOS:** o envio compila o app no App Sandbox, sem o atualizador e para macOS 13 ou posterior, e o Xcode o exporta para o registro do app de iOS, como uma compra universal. A conta do Xcode ou uma chave Admin assina na nuvem o app e o pacote de instalação dele, então você não cria nenhum certificado à mão.',
    "A release hands the version to App Review, with no build, with the newest build of it TestFlight's testers have and the listing in `store/app-store`: its `APP_DESKTOP` screenshots go with the macOS version, the others with the iOS one. `--rollout` releases what App Review approves in phases over 7 days.":
        'Uma publicação entrega a versão ao App Review, sem compilar, com a compilação mais recente dela disponível para quem testa pelo TestFlight e com a página da loja em `store/app-store`: as capturas de tela `APP_DESKTOP` dela vão com a versão de macOS, e as outras, com a de iOS. `--rollout` lança em fases, ao longo de 7 dias, o que o App Review aprovar.',
    Platforms: 'Plataformas',
    'An iOS app, built on a Mac with Xcode, and a macOS app, built and uploaded on macOS.':
        'Um app de iOS, compilado em um Mac com o Xcode, e um app de macOS, compilado e enviado no macOS.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "An extension named `app-store` with a publisher takes its place, and `app: { without: ['app-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Uma extensão chamada `app-store` com um publicador ocupa o lugar dela, e `app: { without: ['app-store'] }` no `crossbind.config.js` a deixa de fora. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) diz o que um publicador oferece.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) has what it needs before the build and how it asks for what is missing, and its [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) section what the App Sandbox changes.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) tem o que ela precisa antes da compilação e como pede o que falta, e a seção [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) dele, o que o App Sandbox muda.',
};
