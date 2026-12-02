// The microsoft-store extension's page, its README (extensions/microsoft-store/README.md), in Spanish, keyed by its English.
export default {
    'microsoft-store': 'microsoft-store',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API, and submits them for certification.":
        'Envía los paquetes MSIX y la ficha de una app de Windows a la Microsoft Store mediante la API de envíos de Partner Center, y los envía a certificación.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Viene con `@crossbind/core-app-host`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    '`crossbind app store` lists what only Partner Center does: reserving the app\'s name as an "MSIX or PWA app", whose identity goes in `app.windows.msix`; the Entra ID application its API takes, whose tenant the account\'s owner associates first; and what the app\'s first submission still wants there, its age ratings first. An upload builds the MSIX packages, x64 and arm64, and leaves them with the listing in `store/microsoft-store` in a submission of the app, not submitted yet; the app\'s first goes up the same way and is finished in Partner Center. A release puts the listing into that submission again and commits it for certification, with no build, and `--rollout` gives the packages to a share of the app\'s users first. `crossbind app store microsoft-store --send` sends the listing alone, with no build, in a submission of the packages Partner Center has, and stops at one an upload left, naming the release.':
        '`crossbind app store` enumera lo que solo hace Partner Center: reservar el nombre de la app como «MSIX or PWA app», cuya identidad va en `app.windows.msix`; la aplicación de Entra ID que requiere su API, cuyo inquilino asocia primero la persona propietaria de la cuenta; y lo que el primer envío de la app aún necesita allí, empezando por sus clasificaciones por edad. Una subida compila los paquetes MSIX, x64 y arm64, y los deja con la ficha de `store/microsoft-store` en un envío de la app que aún no se ha enviado; el primero de la app se sube del mismo modo y se termina en Partner Center. Una publicación vuelve a poner la ficha en ese envío y lo envía a certificación, sin compilar, y `--rollout` entrega primero los paquetes a una parte de los usuarios de la app. `crossbind app store microsoft-store --send` envía solo la ficha, sin compilar, en un envío con los paquetes que tiene Partner Center, y se detiene ante uno que haya dejado una subida, nombrando el paso de publicación.',
    Platforms: 'Plataformas',
    'A Windows app.': 'Una app de Windows.',
    'Replace or leave out': 'Reemplazar u omitir',
    "An extension named `microsoft-store` with a publisher takes its place, and `app: { without: ['microsoft-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Una extensión llamada `microsoft-store` con un publicador ocupa su lugar, y `app: { without: ['microsoft-store'] }` en `crossbind.config.js` la omite. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) explica qué debe aportar.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) has what it needs, the listing's files and how an upload asks for what is missing.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) explica lo que necesita, los archivos de la ficha y cómo pide una subida lo que falta.',
};
