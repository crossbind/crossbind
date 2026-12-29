// The meta-horizon-store extension's page, its README (extensions/meta-horizon-store/README.md), in Spanish, keyed by its English.
export default {
    'meta-horizon-store': 'meta-horizon-store',
    'Sends an Android app to a testing channel of the Meta Horizon Store, and puts what the testers have out to everyone.':
        'Envía una app de Android a un canal de prueba de la Meta Horizon Store y publica para todo el mundo lo que tiene el grupo de prueba.',
    npm: 'npm',
    Source: 'Código fuente',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'Eso la instala con el gestor de paquetes de la app y la incluye en el `crossbind.config.js` de la app:',
    "`appId` is the App ID that Meta's dashboard shows under Development › API. `ageGroup` is `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`.":
        '`appId` es el App ID que el panel de Meta muestra en Development › API. `ageGroup` es `TEENS_AND_ADULTS`, `MIXED_AGES` o `CHILDREN`.',
    Use: 'Uso',
    "An upload builds the APK, signs it with the app's release key and puts it on a testing channel: `alpha` unless `--channel` names another. The text in `store/meta-horizon-store/release_notes.txt` goes with it as its release notes. A release copies the newest build of the testing channels to the store, with no build. Invite your own account to the testing channel in the dashboard: Meta shows its builds to members alone, and a release needs to see them.":
        'Una subida compila el APK, lo firma con la clave de publicación de la app y lo pone en un canal de prueba: `alpha` salvo que `--channel` nombre otro. El texto de `store/meta-horizon-store/release_notes.txt` lo acompaña como notas de la versión. Una publicación copia a la tienda, sin compilar, la compilación más reciente de los canales de prueba. Invita también a tu propia cuenta al canal de prueba en el panel: Meta muestra sus compilaciones solo a los miembros, y una publicación necesita verlas.',
    "A new app goes to Meta's review once you press Submit for Review in the dashboard. After Meta has approved it, a release goes out to everyone at once. The app's page, its pictures and a phased release are set in the dashboard alone. [The guide](/guide/meta-horizon-store/) goes through all of it, from your organization's verification to the review.":
        'Una app nueva pasa a la revisión de Meta cuando pulsas Submit for Review en el panel. Una vez que Meta la ha aprobado, una publicación llega a todo el mundo a la vez. La página de la app, sus imágenes y un lanzamiento por fases se configuran solo en el panel. [La guía](/guide/meta-horizon-store/) lo recorre todo, desde la verificación de tu organización hasta la revisión.',
    "An upload runs [Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), from the PATH or from where `crossbind config set OVR_PLATFORM_UTIL` says. On a terminal it asks for your account's token, which the dashboard makes under Account › Account settings, and keeps it in the system keychain. CI sets `CROSSBIND_META_HORIZON_STORE_TOKEN`. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Una subida ejecuta [`ovr-platform-util` de Meta](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), desde el PATH o desde donde indique `crossbind config set OVR_PLATFORM_UTIL`. En un terminal pide el token de tu cuenta, que el panel crea en Account › Account settings, y lo guarda en el llavero del sistema. CI define `CROSSBIND_META_HORIZON_STORE_TOKEN`. El programa de Meta recibe el token en su línea de comandos, donde otros usuarios de la máquina pueden verlo mientras se ejecuta.',
    Platforms: 'Plataformas',
    'An Android app, in a window with [`quest()`](/extensions/quest/) or with a VR scene.':
        'Una app de Android, en una ventana con [`quest()`](/extensions/quest/) o con una escena de VR.',
};
