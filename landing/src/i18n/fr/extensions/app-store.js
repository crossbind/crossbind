// The app-store extension's page, its README (extensions/app-store/README.md), in French, keyed by its English.
export default {
    'app-store': 'app-store',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'Envoie une app iOS ou macOS vers App Store Connect, pour TestFlight et App Review.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    "An upload sends the iOS app, then the macOS one; `-p` sends one alone, and `crossbind app upload -p ios` with no store name comes here. `crossbind app store` lists what only Apple's sites take, and `crossbind app store app-store --send` sends the listing in `store/app-store` alone, with no build, into the version of `package.json`'s number, through the App Store Connect API key.":
        'Un envoi transmet l’app iOS, puis l’app macOS\u202f; `-p` n’en envoie qu’une, et `crossbind app upload -p ios` sans nom de store aboutit ici. `crossbind app store` liste ce qui ne se fait que sur les sites d’Apple, et `crossbind app store app-store --send` envoie seulement la fiche de `store/app-store`, sans compiler, dans la version qui porte le numéro de `package.json`, au moyen de la clé d’API App Store Connect.',
    '**iOS:** the upload builds the app with the next build number, archives it and uploads it to App Store Connect, whose TestFlight hands it to testers.':
        '**iOS\u00a0:** l’envoi compile l’app avec le numéro de build suivant, l’archive et l’envoie vers App Store Connect, dont TestFlight la met à la disposition des personnes qui testent l’app.',
    "**macOS:** the upload builds the app in the App Sandbox, without its updater and for macOS 13 or later, and Xcode exports it into the iOS app's record, as a universal purchase. Xcode's account or an Admin key signs the app and its installer package in the cloud, so you make no certificate by hand.":
        '**macOS\u00a0:** l’envoi compile l’app avec l’App Sandbox, sans son updater et pour macOS 13 ou version ultérieure, et Xcode l’exporte dans l’enregistrement de l’app iOS, en achat universel. Le compte de Xcode ou une clé Admin signe l’app et son paquet d’installation dans le cloud\u00a0: vous n’avez donc aucun certificat à créer à la main.',
    "A release hands the version to App Review, with no build, with the newest build of it TestFlight's testers have and the listing in `store/app-store`: its `APP_DESKTOP` screenshots go with the macOS version, the others with the iOS one. `--rollout` releases what App Review approves in phases over 7 days.":
        'Une publication soumet la version à App Review, sans compiler, avec le build le plus récent de cette version dont disposent les personnes qui la testent sur TestFlight, et la fiche de `store/app-store`\u00a0: ses captures d’écran `APP_DESKTOP` accompagnent la version macOS, les autres la version iOS. `--rollout` publie par phases, sur 7 jours, ce qu’approuve App Review.',
    Platforms: 'Plateformes',
    'An iOS app, built on a Mac with Xcode, and a macOS app, built and uploaded on macOS.':
        'Une app iOS, compilée sur un Mac avec Xcode, et une app macOS, compilée et envoyée sur macOS.',
    'Replace or leave out': 'Remplacer ou omettre',
    "An extension named `app-store` with a publisher takes its place, and `app: { without: ['app-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Une extension nommée `app-store` dotée d’un éditeur prend sa place, et `app: { without: ['app-store'] }` dans `crossbind.config.js` l’omet. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) indique ce que fournit un éditeur.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) has what it needs before the build and how it asks for what is missing, and its [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) section what the App Sandbox changes.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) décrit ce dont elle a besoin avant le build et comment elle demande ce qui manque, et sa section [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) ce que change l’App Sandbox.',
};
