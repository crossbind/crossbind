// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Spanish, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Inspect the machine settings declared by the extensions in this project.':
        'Consulta los ajustes locales que declaran las extensiones de este proyecto.',
    'Inspect the machine settings declared by the extensions in this project. Outside a project only the built-in settings are available.':
        'Consulta los ajustes locales que declaran las extensiones de este proyecto. Fuera de un proyecto solo están disponibles los ajustes integrados.',
    'Use `crossbind config set NAME value` for ordinary values. For a secret, omit the value and enter it at the prompt. The command shows where a secret is stored and keeps its value out of the listing. File settings take paths.':
        'Usa `crossbind config set NAME value` para los valores normales. Para un secreto, omite el valor e introdúcelo cuando se te pida. El comando muestra dónde se guarda un secreto y deja su valor fuera del listado. Los ajustes de archivo aceptan rutas.',
    'Set `CROSSBIND_` followed by the name to override a setting for this process. For example, `CROSSBIND_RUNNER=cloud crossbind build` uses the cloud runner. Ordinary settings live in `~/.crossbind/config.json`. Secrets use the system keychain.':
        'Define `CROSSBIND_` seguido del nombre para sobrescribir un ajuste en este proceso. Por ejemplo, `CROSSBIND_RUNNER=cloud crossbind build` usa el ejecutor de la nube. Los ajustes normales se guardan en `~/.crossbind/config.json`. Los secretos usan el llavero del sistema.',
    'Settings in an app with the store extensions': 'Ajustes en una app con las extensiones de tienda',
    'Where commands run (crossbind).': 'Dónde se ejecutan los comandos (crossbind).',
    'The origin of the cloud service (cloud).': 'El origen del servicio en la nube (cloud).',
    'The cloud token for a CI build (cloud).': 'El token de la nube para una compilación en CI (cloud).',
    'The App Store Connect API key, a .p8 file (macos, app-store).':
        'La clave de API de App Store Connect, un archivo .p8 (macos, app-store).',
    'Its ID, where its file is not named AuthKey_<key id>.p8 (macos, app-store).':
        'Su ID, cuando su archivo no se llama AuthKey_<key id>.p8 (macos, app-store).',
    "Its issuer's ID (macos, app-store).": 'El ID de su emisor (macos, app-store).',
    'The Apple team that signs an app whose config names none (macos).':
        'El equipo de Apple que firma una app cuya configuración no nombra ninguno (macos).',
    'The Developer ID a macOS app is signed with outside the App Store (macos).':
        'El Developer ID con el que se firma una app de macOS fuera de la App Store (macos).',
    'The addresses of your build servers, separated by commas (remote).':
        'Las direcciones de tus servidores de compilación, separadas por comas (remote).',
    'One token per address, in the same order (remote).': 'Un token por dirección, en el mismo orden (remote).',
    'The local WASI SDK folder (wasi).': 'La carpeta local del WASI SDK (wasi).',
    'The kind of key that signs a Windows app, as jsign names it (windows, msix, nsis).':
        'El tipo de clave que firma una app de Windows, como lo nombra jsign (windows, msix, nsis).',
    "Its file, or its name at the cloud's key service (windows, msix, nsis).":
        'Su archivo, o su nombre en el servicio de claves de la nube (windows, msix, nsis).',
    "The key's name in it (windows, msix, nsis).": 'El nombre de la clave dentro de él (windows, msix, nsis).',
    'Its password (windows, msix, nsis).': 'Su contraseña (windows, msix, nsis).',
    "The key's own password (windows, msix, nsis).": 'La contraseña propia de la clave (windows, msix, nsis).',
    'Its certificates, where the key comes without them (windows, msix, nsis).':
        'Sus certificados, cuando la clave viene sin ellos (windows, msix, nsis).',
    'The server that says when a program was signed (windows, msix, nsis).':
        'El servidor que certifica cuándo se firmó un programa (windows, msix, nsis).',
    "The repository releases go to, as owner/name, where it is not package.json's (github).":
        'El repositorio al que van las releases, como owner/name, cuando no es el de package.json (github).',
    "What writes to the repository's contents (github).": 'Lo que escribe en el contenido del repositorio (github).',
    'The service account that uploads, by its e-mail, whose token your own gcloud sign-in gets (google-play).':
        'La cuenta de servicio que sube, por su correo electrónico, cuyo token obtiene tu propio inicio de sesión de gcloud (google-play).',
    'Its JSON key, where no gcloud is signed in (google-play).':
        'Su clave JSON, cuando no hay ninguna sesión iniciada en gcloud (google-play).',
    'An access token of it, as a CI makes one (google-play).':
        'Un token de acceso suyo, como lo crea una CI (google-play).',
    "Your Google account's sign-in, which an upload on a terminal makes (google-play).":
        'El inicio de sesión de tu cuenta de Google, que crea una subida desde una terminal (google-play).',
    'The tenant of the Entra ID application Partner Center knows (microsoft-store).':
        'El inquilino de la aplicación de Entra ID que conoce Partner Center (microsoft-store).',
    'Its client id (microsoft-store).': 'Su ID de cliente (microsoft-store).',
    'Its key (microsoft-store).': 'Su clave (microsoft-store).',
    'The sign-in to the Ubuntu One account a snap is registered with, which an upload on a terminal makes (snap-store).':
        'La sesión de la cuenta de Ubuntu One en la que está registrado un snap; la crea una subida en una terminal (snap-store).',
    "Your Meta account's token, which its dashboard makes and an upload on a terminal asks for (meta-horizon-store).":
        'El token de tu cuenta de Meta, que crea su panel y que pide una subida en una terminal (meta-horizon-store).',
    "Meta's ovr-platform-util program, by its path or its name on the PATH (meta-horizon-store).":
        'El programa ovr-platform-util de Meta, por su ruta o por su nombre en el PATH (meta-horizon-store).',
    "The key that signs an app's updates (updater).": 'La clave que firma las actualizaciones de una app (updater).',
    'The ID of the access key to the bucket that page updates go to (updater).':
        'El ID de la clave de acceso al bucket al que van las actualizaciones de la página (updater).',
    'The secret of that access key (updater).':
        'El secreto de esa clave de acceso (updater).',
    'The keystore of the key that signs an Android app for a store (android-key).':
        'El almacén de claves de la clave que firma una app de Android para una tienda (android-key).',
    "The key's name in it (android-key).": 'El nombre de la clave dentro de él (android-key).',
    'Its password (android-key).': 'Su contraseña (android-key).',
    "The key's own password, where it has one (android-key).":
        'La contraseña propia de la clave, si tiene una (android-key).',
    "Godot's editor program, such as `/Applications/Godot.app/Contents/MacOS/Godot` (godot).":
        'El programa del editor de Godot, como `/Applications/Godot.app/Contents/MacOS/Godot` (godot).',
    'Meta XR Simulator, such as `/Applications/MetaXRSimulator.app` (openxr).':
        'Meta XR Simulator, como `/Applications/MetaXRSimulator.app` (openxr).',
};
