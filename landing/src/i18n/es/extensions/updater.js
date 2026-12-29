// The updater extension's page, its README (extensions/updater/README.md), in Spanish, keyed by its English.
export default {
    updater: 'updater',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'Las actualizaciones propias de una app, entera o solo de su página, cada una comprobada con su firma Ed25519.',
    npm: 'npm',
    Source: 'Código fuente',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        'Eso la instala con el gestor de paquetes de la app y la incluye en el `crossbind.config.js` de la app, con la dirección del manifiesto en el que figura una actualización y la clave pública Ed25519 que la comprueba:',
    Use: 'Uso',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` descarga la versión que encontró `updater.check`, la instala una vez que su firma es válida, y después cierra la app y abre la nueva.',
    'With `pageUrl` beside `publicKey`, an app from a store takes a new page without a new version there. `npx crossbind updater build` makes that update, `npx crossbind updater upload` puts it into the Cloudflare R2 bucket `uploadTo` names, and the page keeps it with `updater.ready()`. [The guide](/guide/updates/#page-updates) has the steps.':
        'Con `pageUrl` junto a `publicKey`, una app de una tienda recibe una página nueva sin una versión nueva allí. `npx crossbind updater build` crea esa actualización, `npx crossbind updater upload` la sube al bucket de Cloudflare R2 que indica `uploadTo`, y la página la conserva con `updater.ready()`. [La guía](/guide/updates/#page-updates) tiene los pasos.',
    "`npx crossbind key create updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`npx crossbind key create updater` crea el par de claves; una compilación con la clave privada en `CROSSBIND_UPDATER_PRIVATE_KEY` escribe junto a la app la actualización de cada plataforma y su manifiesto firmado.',
    Platforms: 'Plataformas',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there, unless the app takes updates of its page.':
        'macOS, Linux y Windows. Una app de Linux se actualiza desde lo que genera `tar-gz`, y una app de Windows, desde lo que genera `nsis`. Una app de iOS o Android se actualiza a través de su tienda, y una app de Windows instalada desde su paquete MSIX, a través de Windows: allí `updater.check()` rechaza la llamada, salvo que la app reciba actualizaciones de su página.',
    'The Mac App Store, the Microsoft Store and the Snap Store update their apps themselves: in the builds they get, updater takes updates of the page alone. GitHub Releases reads its url to warn where the app would not update from the newest release.':
        'Mac App Store, Microsoft Store y Snap Store actualizan sus apps ellas mismas: en las compilaciones que reciben, el actualizador solo recibe actualizaciones de la página. GitHub Releases lee su url para avisar cuando la app no se actualizaría desde la release más reciente.',
    '[The reference](/reference/app/updates/) has the manifest and where to put it.':
        '[La referencia](/reference/app/updates/) explica el manifiesto y dónde ponerlo.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'Lleva Monocypher 4.0.3 (BSD-2-Clause o CC0-1.0), cuyos Ed25519 y SHA-512 comprueban una actualización, en `native/monocypher/`; la procedencia, en su README.',
};
