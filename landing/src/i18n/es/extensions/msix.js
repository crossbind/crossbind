// The msix extension's page, its README (extensions/msix/README.md), in Spanish, keyed by its English.
export default {
    msix: 'msix',
    "A Windows app's MSIX package: for the Microsoft Store, which signs, hosts and updates it, or handed out, signed with the app's key.":
        'El paquete MSIX de una app de Windows: para la Microsoft Store, que lo firma, lo aloja y lo actualiza, o para distribuirlo por tu cuenta, firmado con la clave de la app.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Viene con `@crossbind/core-app-host`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    'For the Store, `app.windows.msix` in `crossbind.config.js` gives the identity Partner Center\'s Product identity page shows once the app\'s name is reserved as an "MSIX or PWA app":':
        'Para la Store, `app.windows.msix` en `crossbind.config.js` da la identidad que muestra la página Product identity de Partner Center una vez reservado el nombre de la app como «MSIX or PWA app»:',
    "A Windows build then writes an `.msix` named after the app and its architecture beside the app's folder, unsigned, which Partner Center takes and the Store signs.":
        'Después, una compilación de Windows escribe junto a la carpeta de la app un `.msix` sin firmar con el nombre de la app y su arquitectura, que acepta Partner Center y firma la Store.',
    "A package to hand out instead, with `msix` in `app.installers` and no `app.windows.msix`, takes the app's id as its name and its publisher from the certificate of the app's signing key (`CROSSBIND_WINDOWS_SIGNING_*`), which signs it too. Windows installs it where that certificate is trusted.":
        'En cambio, un paquete para distribuir por tu cuenta, con `msix` en `app.installers` y sin `app.windows.msix`, toma como nombre el ID de la app, y como editor, el del certificado de la clave de firma de la app (`CROSSBIND_WINDOWS_SIGNING_*`), que también lo firma. Windows lo instala donde se confía en ese certificado.',
    "The version is `package.json`'s, as `1.2.3.0`. A prerelease such as `1.2.3-beta.1` stops the build, as the Store cannot tell it from the release.":
        'La versión es la de `package.json`, como `1.2.3.0`. Una versión preliminar como `1.2.3-beta.1` detiene la compilación, ya que la Store no puede distinguirla de la versión final.',
    "The logos come from `app.icon`, and the URL schemes and file types from `app.urlSchemes` and `app.fileTypes`. The app also opens by its executable's name, as an alias.":
        'Los logotipos vienen de `app.icon`, y los esquemas de URL y los tipos de archivo, de `app.urlSchemes` y `app.fileTypes`. La app también se abre por el nombre de su ejecutable, como alias.',
    'An app from its package does not update itself: `updater.check()` rejects there, and the Store, or a newer package, updates it.':
        'Una app instalada desde su paquete no se actualiza sola: allí `updater.check()` rechaza la llamada, y la actualizan la Store o un paquete más reciente.',
    Platforms: 'Plataformas',
    'Windows 10 1809 and later, x64 and arm64.': 'Windows 10 1809 y posterior, x64 y arm64.',
    'Replace or leave out': 'Reemplazar u omitir',
    "An extension named `msix` with an installer takes its place, and `app: { without: ['msix'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Una extensión llamada `msix` con un instalador ocupa su lugar, y `app: { without: ['msix'] }` en `crossbind.config.js` la omite. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) explica qué debe aportar.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) tiene todos los instaladores.',
};
