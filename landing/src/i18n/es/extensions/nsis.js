// The nsis extension's page, its README (extensions/nsis/README.md), in Spanish, keyed by its English.
export default {
    nsis: 'nsis',
    'A Windows setup program, which a Windows app updates itself from.':
        'Un programa de instalación de Windows, desde el que se actualiza una app de Windows.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Viene con `@crossbind/core-app-host`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    "A Windows build writes a `-setup.exe` named after the app beside its folder. It installs the app for the current user, with a Start menu shortcut, its URL schemes and file types, and an uninstaller; Settings lists the app with `package.json`'s `author` as its publisher. With a signing key in the environment, the setup program and its uninstaller are signed. A Windows app with `app.updater` updates itself from it.":
        'Una compilación de Windows escribe junto a la carpeta de la app un `-setup.exe` con el nombre de la app. Instala la app para el usuario actual, con un acceso directo en el menú Inicio, sus esquemas de URL y tipos de archivo, y un desinstalador; Configuración muestra la app con el `author` de `package.json` como editor. Con una clave de firma en el entorno, el programa de instalación y su desinstalador se firman. Una app de Windows con `app.updater` se actualiza desde él.',
    Platforms: 'Plataformas',
    'Windows.': 'Windows.',
    "It carries NSIS 3.11's license (zlib, and MIT for its System plugin), whose stub and plugins the setup program holds, in `third_party/nsis/`; provenance in its README.":
        'Lleva la licencia de NSIS 3.11 (zlib, y MIT para su plugin System), cuyo stub y cuyos plugins contiene el programa de instalación, en `third_party/nsis/`; la procedencia, en su README.',
    'Replace or leave out': 'Reemplazar u omitir',
    "An extension named `nsis` with an installer takes its place, and `app: { without: ['nsis'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Una extensión llamada `nsis` con un instalador ocupa su lugar, y `app: { without: ['nsis'] }` en `crossbind.config.js` la omite. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) explica qué debe aportar.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) tiene todos los instaladores, y `app.installers` nombra los que ejecuta una compilación, como `['dmg']`.",
};
