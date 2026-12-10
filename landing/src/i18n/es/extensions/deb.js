// The deb extension's page, its README (extensions/deb/README.md), in Spanish, keyed by its English.
export default {
    deb: 'deb',
    'A Debian package for Linux, whose dependencies bring WebKitGTK.':
        'Un paquete de Debian para Linux, cuyas dependencias traen WebKitGTK.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Viene con `@crossbind/extension-app`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    'A Linux build writes a `.deb` named after the app beside its folder. Its dependencies bring the WebKitGTK and GTK the app runs on, and whatever its extensions list.':
        'Una compilación de Linux escribe junto a la carpeta de la app un `.deb` con el nombre de la app. Sus dependencias traen el WebKitGTK y el GTK sobre los que se ejecuta la app, y lo que enumeren sus extensiones.',
    Platforms: 'Plataformas',
    'Linux, x64 and arm64.': 'Linux, x64 y arm64.',
    'Replace or leave out': 'Reemplazar u omitir',
    "An extension named `deb` with an installer takes its place, and `without: ['deb']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Una extensión llamada `deb` con un instalador ocupa su lugar, y `without: ['deb']` en `crossbind.config.js` la omite. [La referencia](/reference/extension-api/publishers/#installers) explica qué debe aportar.",
    "[The reference](/reference/app/installers/#installers) has every installer, and `app({ installers })` names those a build runs, as `['dmg']`.":
        "[La referencia](/reference/app/installers/#installers) tiene todos los instaladores, y `app({ installers })` nombra los que ejecuta una compilación, como `['dmg']`.",
};
