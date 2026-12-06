// The updater extension's page, its README (extensions/updater/README.md), in Spanish, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.":
        'Las actualizaciones propias de una app de escritorio, cada una comprobada con su firma Ed25519.',
    npm: 'npm',
    Source: 'Código fuente',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        'Eso la instala con el gestor de paquetes de la app y la incluye en el `crossbind.config.js` de la app, con la dirección del manifiesto en el que figura una actualización y la clave pública Ed25519 que la comprueba:',
    Use: 'Uso',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` descarga la versión que encontró `updater.check`, la instala una vez que su firma es válida, y después cierra la app y abre la nueva.',
    "`npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`npx crossbind app key updater` crea el par de claves; una compilación con la clave privada en `CROSSBIND_UPDATER_PRIVATE_KEY` escribe junto a la app la actualización de cada plataforma y su manifiesto firmado.',
    Platforms: 'Plataformas',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS, Linux y Windows. Una app de Linux se actualiza desde lo que genera `tar-gz`, y una app de Windows, desde lo que genera `nsis`. Una app de iOS o Android se actualiza a través de su tienda, y una app de Windows instalada desde su paquete MSIX, a través de Windows: allí `updater.check()` rechaza la llamada.',
    "A store whose build takes no update of the app's own, as the Microsoft Store and the Mac App Store, leaves updater out of the build it publishes. GitHub Releases reads its url to warn where the app would not update from the newest release.":
        'Una tienda cuya compilación no acepta una actualización propia de la app, como Microsoft Store y Mac App Store, deja el actualizador fuera de la compilación que publica. GitHub Releases lee su url para avisar cuando la app no se actualizaría desde la release más reciente.',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) explica el manifiesto y dónde ponerlo.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'Lleva Monocypher 4.0.3 (BSD-2-Clause o CC0-1.0), cuyos Ed25519 y SHA-512 comprueban una actualización, en `native/monocypher/`; la procedencia, en su README.',
};
