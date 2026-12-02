// The zip extension's page, its README (extensions/zip/README.md), in Spanish, keyed by its English.
export default {
    zip: 'zip',
    'A Windows zip, for those who take no setup program.':
        'Un zip de Windows, para quien no quiere un programa de instalación.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Viene con `@crossbind/core-app-host`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    'A Windows build writes a `.zip` of the signed app beside its folder. It registers nothing on the system.':
        'Una compilación de Windows escribe junto a la carpeta de la app un `.zip` de la app firmada. No registra nada en el sistema.',
    Platforms: 'Plataformas',
    'Windows, x64 and arm64.': 'Windows, x64 y arm64.',
    'Replace or leave out': 'Reemplazar u omitir',
    "An extension named `zip` with an installer takes its place, and `app: { without: ['zip'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Una extensión llamada `zip` con un instalador ocupa su lugar, y `app: { without: ['zip'] }` en `crossbind.config.js` la omite. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) explica qué debe aportar.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) tiene todos los instaladores, y `app.installers` nombra los que ejecuta una compilación, como `['dmg']`.",
};
