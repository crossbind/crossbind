// The dmg extension's page, its README (extensions/dmg/README.md), in Spanish, keyed by its English.
export default {
    dmg: 'dmg',
    'A macOS disk image, which is also what Apple notarizes.':
        'Una imagen de disco de macOS, que es también lo que notariza Apple.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Viene con `@crossbind/core-app-host`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    'A macOS build writes a `.dmg` named after the app beside it: a window with the app and a link to Applications, which its user drags it to. With a Developer ID and an App Store Connect key, the disk image is what Apple notarizes.':
        'Una compilación de macOS escribe junto a la app un `.dmg` con el nombre de la app: una ventana con la app y un enlace a Aplicaciones, adonde su usuario la arrastra. Con un Developer ID y una clave de App Store Connect, la imagen de disco es lo que notariza Apple.',
    Platforms: 'Plataformas',
    'macOS.': 'macOS.',
    'Replace or leave out': 'Reemplazar u omitir',
    "An extension named `dmg` with an installer takes its place, and `app: { without: ['dmg'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Una extensión llamada `dmg` con un instalador ocupa su lugar, y `app: { without: ['dmg'] }` en `crossbind.config.js` la omite. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) explica qué debe aportar.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) tiene todos los instaladores, y `app.installers` nombra los que ejecuta una compilación, como `['dmg']`.",
};
