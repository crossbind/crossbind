// The snap-store extension's page, its README (extensions/snap-store/README.md), in Spanish, keyed by its English.
export default {
    'snap-store': 'snap-store',
    "Sends a Linux app's snaps to a testing channel of the Snap Store, puts what the testers have out to everyone, and sends the app's page.":
        'Envía los snaps de una app de Linux a un canal de prueba de la Snap Store, publica para todo el mundo lo que tienen quienes la prueban y envía la página de la app.',
    npm: 'npm',
    Source: 'Código fuente',
    Install: 'Instalación',
    "That installs both with the app's package manager and lists them in the app's `crossbind.config.js`:":
        'Eso instala las dos con el gestor de paquetes de la app y las incluye en el `crossbind.config.js` de la app:',
    Use: 'Uso',
    'An upload builds a snap for each architecture and puts it on a testing channel: `edge` unless `--channel` names `beta` or `candidate`. A release puts the newest snaps the testing channels have on `stable`, with no build, and `--rollout` gives them to a percent of the devices first. The page in `store/snap-store` goes with a release, or alone with `crossbind store snap-store --send`.':
        'Una subida compila un snap para cada arquitectura y lo pone en un canal de prueba: `edge` salvo que `--channel` nombre `beta` o `candidate`. Una publicación pone en `stable`, sin compilar, los snaps más recientes de los canales de prueba, y `--rollout` los entrega primero a un porcentaje de los dispositivos. La página de `store/snap-store` se envía con una publicación, o sola con `crossbind store snap-store --send`.',
    Platforms: 'Plataformas',
    'A Linux app, which [`snap()`](/extensions/snap/) packs.':
        'Una app de Linux, que empaqueta [`snap()`](/extensions/snap/).',
    "[The guide](/guide/snap-store/) has what it needs, how it signs in and the page's files.":
        '[La guía](/guide/snap-store/) explica lo que necesita, cómo inicia sesión y los archivos de la página.',
};
