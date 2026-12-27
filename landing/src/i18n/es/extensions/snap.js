// The snap extension's page, its README (extensions/snap/README.md), in Spanish, keyed by its English.
export default {
    snap: 'snap',
    "A Linux app's snap, strictly confined, for the Snap Store.":
        'El snap de una app de Linux, con confinamiento estricto, para la Snap Store.',
    npm: 'npm',
    Source: 'Código fuente',
    Use: 'Uso',
    "A Linux build then writes a `.snap` named after the app and its architecture beside the app's folder. It holds the app alone: WebKitGTK and GTK come from the GNOME runtime snap, which snapd installs with it.":
        'Una compilación de Linux escribe entonces un `.snap` con el nombre de la app y su arquitectura junto a la carpeta de la app. Contiene solo la app: WebKitGTK y GTK vienen del snap del entorno de ejecución de GNOME, que snapd instala con él.',
    'Try it on a Linux machine with `sudo snap install --dangerous ./my-app-linux-x64.snap`, then send it to the Snap Store with [`snapStore()`](/guide/snap-store/).':
        'Pruébalo en un equipo Linux con `sudo snap install --dangerous ./my-app-linux-x64.snap` y envíalo después a la Snap Store con [`snapStore()`](/guide/snap-store/).',
    'The Store updates the app. It keeps a prerelease, such as `1.2.3-beta.1`, to its `edge` and `beta` channels.':
        'La tienda actualiza la app. Una versión preliminar, como `1.2.3-beta.1`, la deja solo en sus canales `edge` y `beta`.',
    Permissions: 'Permisos',
    "A snap reaches only what its plugs name. The app gets its windows, sound, network, sign-in and the user's files without asking. `plugs` adds others by [snapd's names](https://snapcraft.io/docs/supported-interfaces), as `camera` and `audio-record`. The user turns those two on, in the system's settings or with `sudo snap connect my-app:camera`, and opens the app again.":
        'Un snap solo llega a lo que nombran sus plugs. La app obtiene sus ventanas, el sonido, la red, el inicio de sesión y los archivos del usuario sin preguntar. `plugs` añade otros por [sus nombres en snapd](https://snapcraft.io/docs/supported-interfaces), como `camera` y `audio-record`. El usuario activa esos dos en los ajustes del sistema o con `sudo snap connect my-app:camera`, y vuelve a abrir la app.',
    Platforms: 'Plataformas',
    'Linux, x64 and arm64.': 'Linux, x64 y arm64.',
    'Replace or leave out': 'Reemplazar u omitir',
    "An extension named `snap` with an installer takes its place, and `without: ['snap']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Una extensión llamada `snap` con un instalador ocupa su lugar, y `without: ['snap']` en `crossbind.config.js` la omite. [La referencia](/reference/extension-api/publishers/#installers) explica qué debe aportar.",
};
