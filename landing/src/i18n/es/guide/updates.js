// The guide's "Updates" page (src/guide/pages/updates.js) in Spanish, keyed by its English.
export default {
    Updates: 'Actualizaciones',
    'Update a desktop app as a whole, or the page of an app from a store, with updates that only your key signs.':
        'Actualiza una app de escritorio entera, o la página de una app de una tienda, con actualizaciones que solo firma tu clave.',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. An app from a store updates through its store, but it can [take a new page](/guide/updates/#page-updates) from your server in between.':
        'Una app de escritorio puede actualizarse sola desde la dirección de `updater({ url })`, con actualizaciones firmadas por una clave que solo tienes tú. La compilación escribe cada actualización junto a la app, y tu página decide cuándo instalarla. Una app de una tienda se actualiza a través de su tienda, pero entretanto puede [recibir una página nueva](/guide/updates/#page-updates) de tu servidor.',
    'The key': 'La clave',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind key create updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` instala el actualizador y lo incluye, y `crossbind key create updater` crea el par de claves. La clave pública va en su llamada, junto a la dirección del manifiesto de la actualización:',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        'La clave privada va en `CROSSBIND_UPDATER_PRIVATE_KEY` donde se compila la app, y en ningún otro sitio: quien la tenga puede firmar una actualización que la app instale.',
    'What the build writes': 'Qué escribe la compilación',
    "With the private key, `crossbind build` writes each desktop app's update beside the app, signed with Ed25519:":
        'Con la clave privada, `crossbind build` escribe la actualización de cada app de escritorio junto a la app, firmada con Ed25519:',
    "`release/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '`release/<name>-<platform>-<arch>.update.json`, el manifiesto: la versión de `package.json`, el archivo de la actualización y su firma.',
    'The update file: on macOS `release/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. Keep those packagers out of `without`.':
        'El archivo de actualización: en macOS, `release/<name>-darwin-<arch>.app.zip`, la app firmada y notarizada; en Linux, el `.tar.gz` del instalador `tar-gz`; en Windows, el programa de instalación del instalador `nsis`. Deja esos generadores de paquetes fuera de `without`.',
    'Upload both where `url` points, the file beside the manifest; `{platform}` is `darwin`, `linux` or `win32`, and `{arch}` is `x64` or `arm64`. A GitHub release works as it is: [GitHub Releases](/guide/github-releases/#updates) uploads them and gives the address.':
        'Sube ambos adonde apunta `url`, el archivo junto al manifiesto; `{platform}` es `darwin`, `linux` o `win32`, y `{arch}` es `x64` o `arm64`. Una versión de GitHub sirve tal cual: [GitHub Releases](/guide/github-releases/#updates) los sube y da la dirección.',
    'Checking from the page': 'Buscar desde la página',
    'The page checks for an update and installs it when it decides to, such as after its user agrees; the app never asks on its own:':
        'La página busca una actualización y la instala cuando lo decide, por ejemplo después de que su usuario acepte; la app nunca pregunta por su cuenta:',
    "`updater.check()` resolves to `{ version }` when the manifest's version is newer than the app's (by semver), else `null`.":
        '`updater.check()` se resuelve en `{ version }` cuando la versión del manifiesto es más reciente que la de la app (según semver), y en `null` si no.',
    "`updater.install()` downloads the file and installs it only if the signature covers the app's id, platform, architecture, version and the file's SHA-512. The app then quits and opens the new version, so save what you need first; the promise rejects if installing fails.":
        '`updater.install()` descarga el archivo y lo instala solo si la firma cubre el ID de la app, la plataforma, la arquitectura, la versión y el SHA-512 del archivo. Después la app se cierra y abre la nueva versión, así que guarda antes lo que necesites; la promesa se rechaza si falla la instalación.',
    'One check or install runs at a time; another rejects meanwhile. A manifest over 64 KiB or a file over 2 GiB fails.':
        'Solo se ejecuta una búsqueda o instalación a la vez; otra que llegue mientras tanto se rechaza. Un manifiesto de más de 64 KiB o un archivo de más de 2 GiB falla.',
    'In development, `check()` works but `install()` replaces nothing.':
        'En desarrollo, `check()` funciona, pero `install()` no reemplaza nada.',
    'The app\'s C++ calls the same by name, with `invoke("updater.check", …)` from `<crossbind/extension.h>`.':
        'El C++ de la app llama a lo mismo por su nombre, con `invoke("updater.check", …)` de `<crossbind/extension.h>`.',
    'How it installs': 'Cómo se instala',
    "**macOS:** the bundle in the zip takes the app's place, and opens.":
        '**macOS:** el bundle del zip ocupa el lugar de la app, y se abre.',
    "**Linux:** the folder in the archive takes the app's place, and its executable opens.":
        '**Linux:** la carpeta del archivo comprimido ocupa el lugar de la app, y se abre su ejecutable.',
    '**Windows:** the setup program waits up to 30 seconds for the app to quit, installs the update and opens it; if the app does not quit, it opens the old one again.':
        '**Windows:** el programa de instalación espera hasta 30 segundos a que la app se cierre, instala la actualización y la abre; si la app no se cierra, vuelve a abrir la anterior.',
    'On macOS and Linux the swap happens in one step, which local file systems such as APFS and ext4 support; on a network share the update fails and the app stays as it is. An app updates only where its user can change it: a macOS app run from its disk image or download folder updates once moved to Applications, and a Linux app installed from its Debian package updates through the package manager.':
        'En macOS y Linux el reemplazo ocurre en un solo paso, que admiten los sistemas de archivos locales como APFS y ext4; en una carpeta compartida de red la actualización falla y la app se queda como está. Una app solo se actualiza donde su usuario puede modificarla: una app de macOS ejecutada desde su imagen de disco o su carpeta de descargas se actualiza una vez movida a Aplicaciones, y una app de Linux instalada desde su paquete de Debian se actualiza mediante el gestor de paquetes.',
    'Who an update comes from': 'De quién viene una actualización',
    'An app signed for its platform accepts updates only from its own signer, so the updater key alone cannot install anything else:':
        'Una app firmada para su plataforma solo acepta actualizaciones de su propio firmante, así que la clave del actualizador por sí sola no puede instalar nada más:',
    "**macOS:** the bundle in the zip must meet the requirement the app's own signature states; for a Developer ID, that names its identifier and team.":
        '**macOS:** el bundle del zip debe cumplir el requisito que indica la propia firma de la app; para un Developer ID, ese requisito nombra su identificador y su equipo de desarrollo.',
    "**Windows:** the setup program must carry an Authenticode signature Windows trusts, whose certificate has the same common name as the app's. A common name is only a name: any authority Windows trusts may certify it for whoever it finds holds it, and Windows checks no revocation for it.":
        '**Windows:** el programa de instalación debe llevar una firma Authenticode en la que Windows confíe, cuyo certificado tenga el mismo nombre común que el de la app. Un nombre común es solo un nombre: cualquier autoridad en la que Windows confíe puede certificarlo para quien compruebe que lo posee, y Windows no comprueba su revocación.',
    'A renewed certificate keeps the team and the common name, so its updates install. An app signed ad hoc or not at all, and a Linux app, accept any update the key signed. A Windows app signed with a certificate Windows does not trust, such as a self-signed one, installs no update and says why.':
        'Un certificado renovado conserva el equipo de desarrollo y el nombre común, así que sus actualizaciones se instalan. Una app firmada ad hoc o sin firmar, y una app de Linux, aceptan cualquier actualización que haya firmado la clave. Una app de Windows firmada con un certificado en el que Windows no confía, como uno autofirmado, no instala ninguna actualización e indica por qué.',
    'Updating the page of a store app': 'Actualizar la página de una app de tienda',
    'An app from the App Store, Google Play or another store can take a new page from your server without a new version in the store: its HTML, CSS, JavaScript and the files beside them. Its C++, its extensions and their options stay as the store installed them. Add `pageUrl` to the call before you send the app to the store, as an app without it never asks:':
        'Una app de App Store, Google Play u otra tienda puede recibir una página nueva de tu servidor sin una versión nueva en la tienda: su HTML, CSS, JavaScript y los archivos que los acompañan. Su C++, sus extensiones y las opciones de estas quedan como la tienda los instaló. Añade `pageUrl` a la llamada antes de enviar la app a la tienda, porque una app sin ella nunca pregunta:',
    'An app that has no desktop version outside the stores needs no `url`. In the page, call `updater.ready()` once the page has drawn and its calls to the C++ answer, then look for an update:':
        'Una app sin versión de escritorio fuera de las tiendas no necesita `url`. En la página, llama a `updater.ready()` cuando se haya dibujado y sus llamadas al C++ respondan, y después busca una actualización:',
    '`updater.ready()` keeps an update. If its page does not call it within 10 seconds in front of the user, or in three starts, the app goes back to the page before and does not install that version again.':
        '`updater.ready()` conserva una actualización. Si su página no la llama en 10 segundos ante el usuario, o en tres inicios, la app vuelve a la página anterior y no instala esa versión de nuevo.',
    '`restart: false` shows the new page from the next start of the app. Without it every window shows the new page at once, so save what you need first.':
        '`restart: false` muestra la página nueva a partir del siguiente inicio de la app. Sin ello, cada ventana muestra la página nueva al momento, así que guarda antes lo que necesites.',
    'To send an update, raise the version in `package.json`, build the page for each platform with the private key set, and upload what is in `release/updates/` to where `pageUrl` points, the `.page-update` file last:':
        'Para enviar una actualización, sube la versión en `package.json`, compila la página para cada plataforma con la clave privada definida y sube lo que hay en `release/updates/` adonde apunta `pageUrl`, con el archivo `.page-update` al final:',
    "Where `pageUrl` shows a bucket of Cloudflare R2, `crossbind updater upload` does the upload. Name the bucket in `updater()` as `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'`, and keep its access key with `crossbind config set UPDATER_ACCESS_KEY_ID` and `crossbind config set UPDATER_SECRET_ACCESS_KEY`.":
        "Si `pageUrl` muestra un bucket de Cloudflare R2, `crossbind updater upload` se encarga de la subida. Indica el bucket en `updater()` como `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'` y guarda su clave de acceso con `crossbind config set UPDATER_ACCESS_KEY_ID` y `crossbind config set UPDATER_SECRET_ACCESS_KEY`.",
    'Do the same for each version you send to a store, so that its address answers from the first day. After a change of the C++, an extension or crossbind, the apps that are out do not take the update, and the command says so: send that change through the store.':
        'Haz lo mismo con cada versión que envíes a una tienda, para que su dirección responda desde el primer día. Tras un cambio en el C++, en una extensión o en crossbind, las apps ya publicadas no reciben la actualización, y el comando lo dice: envía ese cambio a través de la tienda.',
    "Use this for fixes, texts and small changes. Apple's App Review Guideline 2.5.2 does not allow an app to download code that adds or changes its features, so a new feature goes through the store. [Page updates](/reference/app/updates/#page-updates) has the files, the limits and which apps an update fits.":
        'Úsalo para correcciones, textos y cambios pequeños. La App Review Guideline 2.5.2 de Apple no permite que una app descargue código que añada o cambie sus funciones, así que una función nueva va por la tienda. [Actualizaciones de la página](/reference/app/updates/#page-updates) recoge los archivos, los límites y a qué apps sirve una actualización.',
    'What the build checks': 'Qué comprueba la compilación',
    "`crossbind build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        '`crossbind build` se detiene antes de compilar a menos que `url` sea https (o http en localhost) y nombre un manifiesto, la clave pública sea válida, la versión de `package.json` siga semver, y la clave privada sea la pareja de la clave pública.',
    'The [updater](/extensions/updater/) extension does all of this; an app has it only where its config lists it. Full reference: [Updates](/reference/app/updates/).':
        'La extensión [updater](/extensions/updater/) hace todo esto; una app solo la tiene donde su configuración la incluye. Referencia completa: [Actualizaciones](/reference/app/updates/).',
};
