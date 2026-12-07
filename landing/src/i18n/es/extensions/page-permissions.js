// The page-permissions extension's page, its README (extensions/page-permissions/README.md), in Spanish, keyed by its English.
export default {
    'page-permissions': 'page-permissions',
    'What a page may use, such as the camera and the microphone.':
        'Lo que puede usar una página, como la cámara y el micrófono.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Viene con `@crossbind/extension-app`: no hay nada que instalar ni enumerar.',
    'What it does': 'Qué hace',
    "The page gets the devices `app({ permissions })` lists, such as the camera and the microphone, and the clipboard's text on a user gesture, and nothing else, so the webview never asks the app's user anything itself. The system still asks for each device.":
        'La página recibe los dispositivos que enumera `app({ permissions })`, como la cámara y el micrófono, y el texto del portapapeles con un gesto del usuario, y nada más, así que el webview nunca pregunta nada por su cuenta a quien usa la app. El sistema sigue preguntando por cada dispositivo.',
    Options: 'Opciones',
    "`app({ permissions })` lists each device with the reason the system shows, as `{ camera: 'To scan barcodes' }`.":
        "`app({ permissions })` enumera cada dispositivo con el motivo que muestra el sistema, como `{ camera: 'To scan barcodes' }`.",
    Platforms: 'Plataformas',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows y Android.',
    'Replace or leave out': 'Reemplazar u omitir',
    "It holds the role `page-permissions`. An extension with `replaces: 'page-permissions'` takes it; `without: ['page-permissions']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Tiene el rol `page-permissions`. Una extensión con `replaces: 'page-permissions'` lo asume; `without: ['page-permissions']` en `crossbind.config.js` la omite. Omitirla mientras `app({ permissions })` está definido detiene la compilación. [La guía](/guide/extensions/#replace) muestra cómo, y [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), qué responde un reemplazo.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) tiene los hooks que responde un reemplazo.',
};
