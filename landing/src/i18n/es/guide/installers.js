// The guide's "Installers and signing" page (src/guide/pages/installers.js) in Spanish, keyed by its English.
export default {
    'Installers and signing': 'Instaladores y firma',
    'The disk image, Debian package, setup program and archives a desktop app build writes, and the keys that sign a macOS or Windows app.':
        'La imagen de disco, el paquete de Debian, el programa de instalación y los archivos comprimidos que escribe la compilación de una app de escritorio, y las claves que firman una app de macOS o de Windows.',
    "`crossbind build` writes a desktop app's installers beside it: a disk image on macOS, a Debian package, a tar.gz and, on request, a snap on Linux, and a setup program, a zip and, on request, an MSIX package on Windows. Keys in the environment sign macOS and Windows apps; without them the app still builds, and the build warns what its users will see.":
        '`crossbind build` escribe los instaladores de una app de escritorio junto a ella: una imagen de disco en macOS, un paquete de Debian, un tar.gz y, si se pide, un snap en Linux, y un programa de instalación, un zip y, si se pide, un paquete MSIX en Windows. Las claves del entorno firman las apps de macOS y Windows; sin ellas la app se compila igualmente, y la compilación avisa de lo que verán quienes usan la app.',
    'What each platform gets': 'Qué recibe cada plataforma',
    '`release/<name>.dmg`: a disk image with the app beside a link to Applications, for its user to drag it there.':
        '`release/<name>.dmg`: una imagen de disco con la app junto a un enlace a Aplicaciones, para que quien la usa la arrastre allí.',
    '`release/<name>-linux-<arch>.deb`: a Debian package that puts the app in `/usr/lib/<package>`, its command in `/usr/bin`, and its entry and icon in the menu.':
        '`release/<name>-linux-<arch>.deb`: un paquete de Debian que pone la app en `/usr/lib/<package>`, su comando en `/usr/bin`, y su entrada y su icono en el menú.',
    "`release/<name>-linux-<arch>.tar.gz`: the app's folder, which unpacks anywhere its user can write.":
        '`release/<name>-linux-<arch>.tar.gz`: la carpeta de la app, que se descomprime en cualquier lugar donde su usuario pueda escribir.',
    '`release/<name>-linux-<arch>.snap`: a snap for the Snap Store, made only where `extensions` lists [`snap()`](/extensions/snap/).':
        '`release/<name>-linux-<arch>.snap`: un snap para la Snap Store, que solo se genera donde `extensions` enumera [`snap()`](/extensions/snap/).',
    '`release/<name>-win32-<arch>-setup.exe`: a setup program that installs the app for the current user, without administrator rights, in `%LOCALAPPDATA%\\Programs\\<app name>`.':
        '`release/<name>-win32-<arch>-setup.exe`: un programa de instalación que instala la app para el usuario actual, sin permisos de administrador, en `%LOCALAPPDATA%\\Programs\\<app name>`.',
    "`release/<name>-win32-<arch>.zip`: the app's folder, signed.":
        '`release/<name>-win32-<arch>.zip`: la carpeta de la app, firmada.',
    "`release/<name>-win32-<arch>.msix`: an MSIX package, made only on request. With `msix({ name, publisher, publisherDisplayName })` it carries the identity the [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) gives the app and stays unsigned, as the Store signs it; with `msix()` in `extensions` it is for handing out, signed with the app's key.":
        '`release/<name>-win32-<arch>.msix`: un paquete MSIX, que solo se genera si se pide. Con `msix({ name, publisher, publisherDisplayName })` lleva la identidad que la [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) da a la app y queda sin firmar, porque la firma la Store; con `msix()` en `extensions` es para distribuirlo por tu cuenta, firmado con la clave de la app.',
    "**The Debian package** depends on WebKitGTK 4.1 (2.40 or later), GTK 3 and the packages its extensions name in `linux.depends`; `apt install ./<name>-linux-<arch>.deb` installs them with it. Its name is `name` in lower case, with hyphens for underscores, and its maintainer and description come from `package.json`'s `author` and `description`. It is not signed: apt checks repositories, not packages.":
        '**El paquete de Debian** depende de WebKitGTK 4.1 (2.40 o posterior), GTK 3 y los paquetes que sus extensiones nombran en `linux.depends`; `apt install ./<name>-linux-<arch>.deb` los instala junto con él. Su nombre es `name` en minúsculas, con guiones en lugar de guiones bajos, y su responsable y su descripción vienen de `author` y `description` en `package.json`. No está firmado: apt comprueba los repositorios, no los paquetes.',
    "**The setup program** adds the app to the Start menu and to the apps list in Settings, whose Uninstall removes the app and keeps its data. Where the WebView2 Runtime is missing, it downloads Microsoft's installer and runs it after checking Microsoft's signature. While the app runs, an update or an uninstall asks to close it first. `/S` installs without a window.":
        '**El programa de instalación** añade la app al menú Inicio y a la lista de apps de Configuración, cuyo Desinstalar elimina la app y conserva sus datos. Donde falta WebView2 Runtime, descarga el instalador de Microsoft y lo ejecuta después de comprobar la firma de Microsoft. Mientras la app se ejecuta, una actualización o una desinstalación pide cerrarla primero. `/S` instala sin ventana.',
    "**The tar.gz and the zip** register neither the app's link schemes nor a menu entry.":
        '**El tar.gz y el zip** no registran los esquemas de enlace de la app ni una entrada de menú.',
    "The package, the shortcut and the folder take the app's name, so `crossbind build` stops before compiling on a `name` that makes no Debian name, or on an app name with any of `< > : / | ? *` or a space or dot at its end.":
        'El paquete, el acceso directo y la carpeta toman el nombre de la app, así que `crossbind build` se detiene antes de compilar con un `name` que no da un nombre de Debian válido, o con un nombre de app que contiene alguno de `< > : / | ? *` o termina en un espacio o un punto.',
    'Choosing installers': 'Elegir los instaladores',
    'A build runs every installer of its platform, with `without` listing any to skip.':
        'Una compilación ejecuta todos los instaladores de su plataforma; `without` enumera los que se omiten.',
    "That ships only a disk image and a Debian package. With the updater listed, keep `tar-gz` for Linux and `nsis` for Windows: they carry the app's [updates](/guide/updates/). Each installer is an [extension](/guide/using-extensions/), so one of your own can add a format such as AppImage.":
        'Eso solo distribuye una imagen de disco y un paquete Debian. Con el actualizador en la lista, conserva `tar-gz` para Linux y `nsis` para Windows: llevan las [actualizaciones](/guide/updates/) de la app. Cada instalador es una [extensión](/guide/using-extensions/), así que una propia puede añadir un formato como AppImage.',
    "The setup program and the MSIX package need the app's id, which `app({ id })` sets, as above; a new app from the template has one. Without it, the build leaves the setup program out and says so, and stops where `extensions` lists `msix()`.":
        'El programa de instalación y el paquete MSIX necesitan el id de la app, que define `app({ id })`, como arriba; una app nueva creada con la plantilla ya tiene uno. Sin él, la compilación deja fuera el programa de instalación y lo indica, y se detiene donde `extensions` enumera `msix()`.',
    'Signing a macOS app': 'Firmar una app de macOS',
    'Without a key, the build signs a macOS app ad hoc, and it opens only on the Mac that built it. With a Developer ID identity, the build signs the app with it, in the hardened runtime. With an App Store Connect API key as well, Apple notarizes the app and the build staples the ticket before making the disk image, so the app opens on any Mac, offline too. The disk image itself stays unsigned.':
        'Sin clave, la compilación firma una app de macOS ad hoc, y solo se abre en el equipo Mac que la compiló. Con una identidad Developer ID, la compilación firma la app con ella, en el hardened runtime. Si además hay una clave de API de App Store Connect, Apple notariza la app y la compilación le adjunta el ticket antes de crear la imagen de disco, así que la app se abre en cualquier equipo Mac, también sin conexión. La propia imagen de disco queda sin firmar.',
    'A code signing identity in the keychain, by name or hash, such as `Developer ID Application: <name> (<team>)`.':
        'Una identidad de firma de código del llavero, por nombre o por hash, como `Developer ID Application: <name> (<team>)`.',
    "The API key's `.p8` file, which App Store Connect gives once, or its text, as a CI secret holds it.":
        'El archivo `.p8` de la clave de API, que App Store Connect entrega una sola vez, o su texto, como lo guarda un secreto de CI.',
    "The key's ID. Not needed while the file keeps the name App Store Connect gives it, `AuthKey_<key id>.p8`.":
        'El ID de la clave. No hace falta mientras el archivo conserve el nombre que le da App Store Connect, `AuthKey_<key id>.p8`.',
    "The issuer ID of the key's team.": 'El ID del emisor del equipo de desarrollo de la clave.',
    "On your own Mac, `crossbind config set APPLE_API_KEY <its .p8 file>` and `crossbind config set APPLE_API_ISSUER <its issuer ID>` keep the key in `~/.crossbind/config.json`, which takes the file's path and never the key's own text; a variable the environment sets wins over each.":
        'En tu propio equipo Mac, `crossbind config set APPLE_API_KEY <its .p8 file>` y `crossbind config set APPLE_API_ISSUER <its issuer ID>` guardan la clave en `~/.crossbind/config.json`, que admite la ruta del archivo y nunca el texto de la propia clave; una variable definida en el entorno tiene prioridad sobre cada una.',
    'The API key alone signs nothing, since it also serves [App Store](/guide/app-store/) uploads: without an identity the app is signed ad hoc. The build stops before compiling when the keychain lacks the identity, or when two of its identities share the name, as after a renewal.':
        'La clave de API por sí sola no firma nada, ya que también sirve para las subidas a la [App Store](/guide/app-store/): sin una identidad, la app se firma ad hoc. La compilación se detiene antes de compilar cuando al llavero le falta la identidad, o cuando dos de sus identidades comparten el nombre, como tras una renovación.',
    "Notarizing takes a few minutes; the build gives up after two hours, and a rejection stops it with Apple's log. A signed app that is not notarized opens on another Mac only after its user allows it in System Settings.":
        'Notarizar tarda unos minutos; la compilación desiste tras dos horas, y un rechazo la detiene con el registro de Apple. Una app firmada pero no notarizada solo se abre en otro equipo Mac después de que su usuario la permita en Ajustes del Sistema.',
    'Signing a Windows app': 'Firmar una app de Windows',
    'Without a key, a Windows app and its setup program stay unsigned, so SmartScreen warns about them after a download. With a key in the environment, the build signs the app, the setup program and its uninstaller with Authenticode and a timestamp, using jsign.':
        'Sin clave, una app de Windows y su programa de instalación quedan sin firmar, así que SmartScreen avisa sobre ellos tras una descarga. Con una clave en el entorno, la compilación firma la app, el programa de instalación y su desinstalador con Authenticode y una marca de tiempo, mediante jsign.',
    'The key can be any that jsign takes: a cloud key service (Azure Artifact Signing, formerly Trusted Signing; Azure Key Vault; AWS or Google Cloud KMS; SSL.com eSigner) or a PKCS#12 file. Key files reach the container read-only, and passwords never appear on a command line:':
        'La clave puede ser cualquiera que admita jsign: un servicio de claves en la nube (Azure Artifact Signing, antes Trusted Signing; Azure Key Vault; AWS o Google Cloud KMS; SSL.com eSigner) o un archivo PKCS#12. Los archivos de claves llegan al contenedor en solo lectura, y las contraseñas nunca aparecen en una línea de comandos:',
    "jsign's store type, such as `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` or `PKCS12`.":
        'El tipo de almacén de jsign, como `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` o `PKCS12`.',
    "The key store: the service's endpoint or name, or the PKCS#12 file.":
        'El almacén de claves: el endpoint o el nombre del servicio, o el archivo PKCS#12.',
    "The key's name in it.": 'El nombre de la clave en él.',
    "Its password, or the service's access token.": 'Su contraseña, o el token de acceso del servicio.',
    "The key's password, where it is not the store's.": 'La contraseña de la clave, cuando no es la del almacén.',
    'The certificate chain, as a `.p7b` file, for a cloud key that comes without one.':
        'La cadena de certificados, como archivo `.p7b`, para una clave en la nube que viene sin ella.',
    'The timestamp server.': 'El servidor de marcas de tiempo.',
    'With Azure Artifact Signing, for example:': 'Con Azure Artifact Signing, por ejemplo:',
    'A hardware token cannot sign: the container does not reach it. SmartScreen trusts a certificate as its downloads build a reputation, so the first downloads of a new certificate may still warn.':
        'Un token de hardware no puede firmar: el contenedor no llega a él. SmartScreen confía en un certificado a medida que sus descargas acumulan reputación, así que las primeras descargas de un certificado nuevo aún pueden mostrar un aviso.',
    'Full reference: [Installers and signing](/reference/app/installers/).':
        'Referencia completa: [Instaladores y firma](/reference/app/installers/).',
};
