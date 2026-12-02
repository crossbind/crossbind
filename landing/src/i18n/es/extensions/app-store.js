// The app-store extension's page, its README (extensions/app-store/README.md), in Spanish, keyed by its English.
export default {
    'app-store': 'app-store',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'Sube una app de iOS o de macOS a App Store Connect, para TestFlight y App Review.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Viene con `@crossbind/core-app-host`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    "An upload sends the iOS app, then the macOS one; `-p` sends one alone, and `crossbind app upload -p ios` with no store name comes here. `crossbind app store` lists what only Apple's sites take, and `crossbind app store app-store --send` sends the listing in `store/app-store` alone, with no build, into the version of `package.json`'s number, through the App Store Connect API key.":
        'Una subida envía la app de iOS y después la de macOS; `-p` envía solo una, y `crossbind app upload -p ios` sin nombre de tienda viene aquí. `crossbind app store` enumera lo que solo admiten los sitios de Apple, y `crossbind app store app-store --send` envía solo la ficha de `store/app-store`, sin compilar, a la versión con el número de `package.json`, mediante la clave de API de App Store Connect.',
    '**iOS:** the upload builds the app with the next build number, archives it and uploads it to App Store Connect, whose TestFlight hands it to testers.':
        '**iOS:** la subida compila la app con el siguiente número de compilación, la archiva y la sube a App Store Connect, cuyo TestFlight la entrega a los testers.',
    "**macOS:** the upload builds the app in the App Sandbox, without its updater and for macOS 13 or later, and Xcode exports it into the iOS app's record, as a universal purchase. Xcode's account or an Admin key signs the app and its installer package in the cloud, so you make no certificate by hand.":
        '**macOS:** la subida compila la app en el App Sandbox, sin su actualizador y para macOS 13 o posterior, y Xcode la exporta al registro de la app de iOS, como compra universal. La cuenta de Xcode o una clave Admin firma en la nube la app y su paquete de instalación, así que no creas ningún certificado a mano.',
    "A release hands the version to App Review, with no build, with the newest build of it TestFlight's testers have and the listing in `store/app-store`: its `APP_DESKTOP` screenshots go with the macOS version, the others with the iOS one. `--rollout` releases what App Review approves in phases over 7 days.":
        'Una publicación envía la versión a App Review, sin compilar, con la compilación más reciente de esa versión que tienen los testers de TestFlight y la ficha de `store/app-store`: sus capturas `APP_DESKTOP` van con la versión de macOS, y las demás, con la de iOS. `--rollout` publica por fases a lo largo de 7 días lo que aprueba App Review.',
    Platforms: 'Plataformas',
    'An iOS app, built on a Mac with Xcode, and a macOS app, built and uploaded on macOS.':
        'Una app de iOS, compilada en un equipo Mac con Xcode, y una app de macOS, compilada y subida en macOS.',
    'Replace or leave out': 'Reemplazar u omitir',
    "An extension named `app-store` with a publisher takes its place, and `app: { without: ['app-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Una extensión llamada `app-store` con un publicador ocupa su lugar, y `app: { without: ['app-store'] }` en `crossbind.config.js` la omite. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) explica qué debe aportar.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) has what it needs before the build and how it asks for what is missing, and its [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) section what the App Sandbox changes.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) explica lo que necesita antes de la compilación y cómo pide lo que falta, y su sección [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store), lo que cambia el App Sandbox.',
};
