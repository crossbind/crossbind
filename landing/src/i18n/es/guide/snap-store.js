// The guide's "Snap Store" page (src/guide/pages/snap-store.js) in Spanish, keyed by its English.
export default {
    'Snap Store': 'Snap Store',
    'Release a Linux app in the Snap Store with one command, to its testers first and then to everyone, with its page kept in files.':
        'Publica una app de Linux en la Snap Store con un solo comando, primero para quienes la prueban y luego para todo el mundo, con su página guardada en archivos.',
    "`crossbind upload snap-store -p linux` builds the Linux app's snaps, x64 and arm64, and puts them out to the testers of a Snap Store channel, `edge` unless you name another; `crossbind release snap-store -p linux` then puts them out to everyone.":
        '`crossbind upload snap-store -p linux` compila los snaps de la app de Linux, x64 y arm64, y los publica para quienes la prueban en un canal de la Snap Store, `edge` salvo que nombres otro; después, `crossbind release snap-store -p linux` los publica para todo el mundo.',
    'What it needs': 'Qué necesita',
    'Both extensions: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` installs and lists them.':
        'Las dos extensiones: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` las instala y las incluye.',
    "The snap's name, registered to your account on [the Store's page](https://dashboard.snapcraft.io/register-snap/). It is the `name` in `crossbind.config.js`, in lower case with a hyphen for each underscore and dot.":
        'El nombre del snap, registrado en tu cuenta en [la página de la tienda](https://dashboard.snapcraft.io/register-snap/). Es el `name` de `crossbind.config.js`, en minúsculas y con un guion por cada guion bajo y punto.',
    'A [sign-in](#sign-in) to that account.': 'Un [inicio de sesión](#sign-in) en esa cuenta.',
    'The upload checks all of it before the build, and `crossbind store snap-store` lists it at any time, with what each channel has now.':
        'La subida comprueba todo esto antes de la compilación, y `crossbind store snap-store` lo muestra en cualquier momento, con lo que tiene ahora cada canal.',
    'Signing in': 'Iniciar sesión',
    "The Snap Store takes uploads from an Ubuntu One account. The first upload in a terminal signs you in to it in your browser, on Ubuntu One's own page, so crossbind never sees your password. The browser has to run on the same machine. The system keychain keeps the sign-in, which lasts a year; `crossbind config delete SNAP_STORE_CREDENTIALS` removes it.":
        'La Snap Store acepta subidas desde una cuenta de Ubuntu One. La primera subida en una terminal inicia tu sesión en ella en tu navegador, en la propia página de Ubuntu One, así que crossbind nunca ve tu contraseña. El navegador tiene que ejecutarse en el mismo equipo. El llavero del sistema guarda la sesión, que dura un año; `crossbind config delete SNAP_STORE_CREDENTIALS` la elimina.',
    'Channels and rollouts': 'Canales y lanzamientos graduales',
    'The testing channel an upload puts the snaps on: `edge`, `beta` or `candidate`. A prerelease version, such as `1.2.3-beta.1`, goes to `edge` and `beta` alone.':
        'El canal de prueba en el que una subida pone los snaps: `edge`, `beta` o `candidate`. Una versión preliminar, como `1.2.3-beta.1`, solo va a `edge` y `beta`.',
    'Testers get the app with `sudo snap install <name> --edge`. The Store checks each snap, and a person may look at the first one and at one with a new permission: the upload says so, and the snap goes out to its channel once it is let through.':
        'Quienes prueban la app la obtienen con `sudo snap install <name> --edge`. La tienda comprueba cada snap, y una persona puede revisar el primero y los que piden un permiso nuevo: la subida lo indica, y el snap sale en su canal en cuanto se aprueba.',
    '`crossbind release snap-store` puts the newest snaps the testing channels have on `stable`, with no build, after the [page](#page). `--rollout 10` gives them to that percent of the devices first, and a release with a higher `--rollout`, or none, raises it.':
        '`crossbind release snap-store` envía primero la [página](#page) y después pone en `stable`, sin compilar, los snaps más recientes de los canales de prueba. `--rollout 10` los entrega primero a ese porcentaje de los dispositivos, y una publicación con un `--rollout` mayor, o sin él, lo aumenta.',
    "The app's page": 'La página de la app',
    "The first snap brings its title, summary and description to the page. A release or `crossbind store snap-store --send` adds the app's icon where the page has none. `store/snap-store` holds the rest, in one language, as the Snap Store shows a page in one:":
        'El primer snap lleva a la página su título, su resumen y su descripción. Una publicación o `crossbind store snap-store --send` añade el icono de la aplicación si la página no tiene ninguno. `store/snap-store` contiene el resto, en un solo idioma, porque la Snap Store muestra cada página en uno solo:',
    '`crossbind store snap-store --send` sends what differs from the page the Store has, and a release sends it too. What the folder leaves out stays as the Store has it. Images are PNG or JPEG, and one the Store would refuse stops the command before anything goes.':
        '`crossbind store snap-store --send` envía lo que difiere de la página que tiene la tienda, y una publicación también lo envía. Lo que la carpeta omite queda como lo tiene la tienda. Las imágenes son PNG o JPEG, y una que la tienda rechazaría detiene el comando antes de enviar nada.',
    Permissions: 'Permisos',
    "The user turns on the camera and the microphone of a snap, as [`snap()`](/extensions/snap/#permissions) says. The Store's reviewers can turn one on from the start for an app that needs it: ask in [the Store's forum](https://forum.snapcraft.io/c/store-requests/19).":
        'El usuario activa la cámara y el micrófono de un snap, como explica [`snap()`](/extensions/snap/#permissions). El equipo de revisión de la tienda puede activar uno desde el principio para una app que lo necesite: pídelo en [el foro de la tienda](https://forum.snapcraft.io/c/store-requests/19).',
    'From CI': 'Desde CI',
    "CI asks nothing, so it takes the sign-in from `CROSSBIND_SNAP_STORE_CREDENTIALS`, a secret that holds what this command of Canonical's snapcraft prints:":
        'CI no pregunta nada, así que toma la sesión de `CROSSBIND_SNAP_STORE_CREDENTIALS`, un secreto con lo que imprime este comando de snapcraft, la herramienta de Canonical:',
    "The snaps build in crossbind's linux image, so any Linux runner with Docker uploads them. A release builds nothing and runs anywhere.":
        'Los snaps se compilan en la imagen linux de crossbind, así que los sube cualquier ejecutor de Linux con Docker. Una publicación no compila nada y funciona en cualquier sitio.',
    'The [snap-store](/extensions/snap-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'La extensión [snap-store](/extensions/snap-store/) es este publicador; una extensión propia con ese nombre lo reemplaza ([Extensiones](/guide/using-extensions/#replace)). Referencia completa: [Tiendas](/reference/app/stores/).',
};
