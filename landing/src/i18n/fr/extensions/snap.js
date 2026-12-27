// The snap extension's page, its README (extensions/snap/README.md), in French, keyed by its English.
export default {
    snap: 'snap',
    "A Linux app's snap, strictly confined, for the Snap Store.":
        'Le snap d’une app Linux, à confinement strict, pour le Snap Store.',
    npm: 'npm',
    Source: 'Code source',
    Use: 'Utilisation',
    "A Linux build then writes a `.snap` named after the app and its architecture beside the app's folder. It holds the app alone: WebKitGTK and GTK come from the GNOME runtime snap, which snapd installs with it.":
        'Un build Linux génère alors un `.snap`, nommé d’après l’app et son architecture, à côté du dossier de l’app. Il ne contient que l’app\u00a0: WebKitGTK et GTK viennent du snap de l’environnement d’exécution GNOME, que snapd installe avec lui.',
    'Try it on a Linux machine with `sudo snap install --dangerous ./my-app-linux-x64.snap`, then send it to the Snap Store with [`snapStore()`](/guide/snap-store/).':
        'Essayez-le sur une machine Linux avec `sudo snap install --dangerous ./my-app-linux-x64.snap`, puis envoyez-le sur le Snap Store avec [`snapStore()`](/guide/snap-store/).',
    'The Store updates the app. It keeps a prerelease, such as `1.2.3-beta.1`, to its `edge` and `beta` channels.':
        'Le Store met l’app à jour. Il réserve une préversion, comme `1.2.3-beta.1`, à ses canaux `edge` et `beta`.',
    Permissions: 'Autorisations',
    "A snap reaches only what its plugs name. The app gets its windows, sound, network, sign-in and the user's files without asking. `plugs` adds others by [snapd's names](https://snapcraft.io/docs/supported-interfaces), as `camera` and `audio-record`. The user turns those two on, in the system's settings or with `sudo snap connect my-app:camera`, and opens the app again.":
        'Un snap n’accède qu’à ce que nomment ses plugs. L’app obtient ses fenêtres, le son, le réseau, la connexion au compte et les fichiers de l’utilisateur sans rien demander. `plugs` en ajoute d’autres par [leurs noms dans snapd](https://snapcraft.io/docs/supported-interfaces), comme `camera` et `audio-record`. L’utilisateur active ces deux-là dans les réglages du système ou avec `sudo snap connect my-app:camera`, puis rouvre l’app.',
    Platforms: 'Plateformes',
    'Linux, x64 and arm64.': 'Linux, x64 et arm64.',
    'Replace or leave out': 'Remplacer ou omettre',
    "An extension named `snap` with an installer takes its place, and `without: ['snap']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Une extension nommée `snap` dotée d’un installateur prend sa place, et `without: ['snap']` dans `crossbind.config.js` l’omet. [La référence](/reference/extension-api/publishers/#installers) indique ce que fournit un installateur.",
};
