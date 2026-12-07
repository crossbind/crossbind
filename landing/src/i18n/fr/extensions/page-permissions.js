// The page-permissions extension's page, its README (extensions/page-permissions/README.md), in French, keyed by its English.
export default {
    'page-permissions': 'page-permissions',
    'What a page may use, such as the camera and the microphone.':
        'Ce qu’une page peut utiliser, comme la caméra et le micro.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/extension-app`\u00a0: il n’y a rien à installer ni à déclarer.',
    'What it does': 'Ce qu’elle fait',
    "The page gets the devices `app({ permissions })` lists, such as the camera and the microphone, and the clipboard's text on a user gesture, and nothing else, so the webview never asks the app's user anything itself. The system still asks for each device.":
        'La page reçoit les périphériques que liste `app({ permissions })`, comme la caméra et le micro, ainsi que le texte du presse-papiers lors d’un geste utilisateur, et rien d’autre\u00a0: la webview ne demande donc jamais rien d’elle-même à la personne qui utilise l’app. Le système demande tout de même l’autorisation pour chaque périphérique.',
    Options: 'Options',
    "`app({ permissions })` lists each device with the reason the system shows, as `{ camera: 'To scan barcodes' }`.":
        "`app({ permissions })` liste chaque périphérique avec la raison qu’affiche le système, comme `{ camera: 'To scan barcodes' }`.",
    Platforms: 'Plateformes',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows et Android.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the role `page-permissions`. An extension with `replaces: 'page-permissions'` takes it; `without: ['page-permissions']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Elle tient le rôle `page-permissions`. Une extension avec `replaces: 'page-permissions'` le prend\u202f; `without: ['page-permissions']` dans `crossbind.config.js` l’omet. L’omettre alors que `app({ permissions })` est défini arrête le build. [Le guide](/guide/extensions/#replace) montre comment procéder, et [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ce à quoi répond un remplaçant.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) décrit les hooks auxquels répond un remplaçant.',
};
