// The updater extension's page, its README (extensions/updater/README.md), in Spanish, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.":
        'Las actualizaciones propias de una app de escritorio, cada una comprobada con su firma Ed25519.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Viene con `@crossbind/core-app-host`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` descarga la versión que encontró `updater.check`, la instala una vez que su firma es válida, y después cierra la app y abre la nueva.',
    Options: 'Opciones',
    "`app.updater` turns it on: `{ url, publicKey }`, the address of the manifest an update is listed in and the Ed25519 public key that checks it. `npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`app.updater` lo activa: `{ url, publicKey }`, la dirección del manifiesto en el que figura una actualización y la clave pública Ed25519 que la comprueba. `npx crossbind app key updater` crea el par de claves; una compilación con la clave privada en `CROSSBIND_UPDATER_PRIVATE_KEY` escribe junto a la app la actualización de cada plataforma y su manifiesto firmado.',
    Platforms: 'Plataformas',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS, Linux y Windows. Una app de Linux se actualiza desde lo que genera `tar-gz`, y una app de Windows, desde lo que genera `nsis`. Una app de iOS o Android se actualiza a través de su tienda, y una app de Windows instalada desde su paquete MSIX, a través de Windows: allí `updater.check()` rechaza la llamada.',
    'Replace or leave out': 'Reemplazar u omitir',
    "It holds the role `updater`. An extension with `replaces: 'updater'` takes it; `app: { without: ['updater'] }` in `crossbind.config.js` leaves it out. Its update goes with it. Leaving it out while `app.updater` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Tiene el rol `updater`. Una extensión con `replaces: 'updater'` lo asume; `app: { without: ['updater'] }` en `crossbind.config.js` la omite, y con ella su actualización. Omitirla mientras `app.updater` está definido detiene la compilación. [La guía](/guide/extensions/#replace) muestra cómo, y [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), qué responde un reemplazo.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) explica el manifiesto y dónde ponerlo.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'Lleva Monocypher 4.0.3 (BSD-2-Clause o CC0-1.0), cuyos Ed25519 y SHA-512 comprueban una actualización, en `native/monocypher/`; la procedencia, en su README.',
};
