// The deb extension's page, its README (extensions/deb/README.md), in Spanish, keyed by its English.
export default {
    deb: 'deb',
    'A Debian package for Linux, whose dependencies bring WebKitGTK.':
        'Un paquete de Debian para Linux, cuyas dependencias traen WebKitGTK.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Viene con `@crossbind/core-app-host`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    'A Linux build writes a `.deb` named after the app beside its folder. Its dependencies bring the WebKitGTK and GTK the app runs on, and whatever its extensions list.':
        'Una compilación de Linux escribe junto a la carpeta de la app un `.deb` con el nombre de la app. Sus dependencias traen el WebKitGTK y el GTK sobre los que se ejecuta la app, y lo que enumeren sus extensiones.',
    Platforms: 'Plataformas',
    'Linux, x64 and arm64.': 'Linux, x64 y arm64.',
    'Replace or leave out': 'Reemplazar u omitir',
    "An extension named `deb` with an installer takes its place, and `app: { without: ['deb'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Una extensión llamada `deb` con un instalador ocupa su lugar, y `app: { without: ['deb'] }` en `crossbind.config.js` la omite. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) explica qué debe aportar.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) tiene todos los instaladores, y `app.installers` nombra los que ejecuta una compilación, como `['dmg']`.",
};
