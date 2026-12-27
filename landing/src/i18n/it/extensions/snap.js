// The snap extension's page, its README (extensions/snap/README.md), in Italian, keyed by its English.
export default {
    snap: 'snap',
    "A Linux app's snap, strictly confined, for the Snap Store.":
        'Lo snap di un’app Linux, con confinamento rigoroso, per lo Snap Store.',
    npm: 'npm',
    Source: 'Codice sorgente',
    Use: 'Utilizzo',
    "A Linux build then writes a `.snap` named after the app and its architecture beside the app's folder. It holds the app alone: WebKitGTK and GTK come from the GNOME runtime snap, which snapd installs with it.":
        'Una build Linux scrive quindi uno `.snap`, con il nome dell’app e della sua architettura, accanto alla cartella dell’app. Contiene solo l’app: WebKitGTK e GTK arrivano dallo snap del runtime GNOME, che snapd installa con esso.',
    'Try it on a Linux machine with `sudo snap install --dangerous ./my-app-linux-x64.snap`, then send it to the Snap Store with [`snapStore()`](/guide/snap-store/).':
        'Provalo su una macchina Linux con `sudo snap install --dangerous ./my-app-linux-x64.snap`, poi invialo allo Snap Store con [`snapStore()`](/guide/snap-store/).',
    'The Store updates the app. It keeps a prerelease, such as `1.2.3-beta.1`, to its `edge` and `beta` channels.':
        'Lo Store aggiorna l’app. Una versione preliminare, come `1.2.3-beta.1`, resta nei suoi canali `edge` e `beta`.',
    Permissions: 'Permessi',
    "A snap reaches only what its plugs name. The app gets its windows, sound, network, sign-in and the user's files without asking. `plugs` adds others by [snapd's names](https://snapcraft.io/docs/supported-interfaces), as `camera` and `audio-record`. The user turns those two on, in the system's settings or with `sudo snap connect my-app:camera`, and opens the app again.":
        'Uno snap raggiunge solo ciò che indicano i suoi plug. L’app ottiene le finestre, l’audio, la rete, l’accesso all’account e i file dell’utente senza chiedere. `plugs` ne aggiunge altri con [i loro nomi in snapd](https://snapcraft.io/docs/supported-interfaces), come `camera` e `audio-record`. L’utente attiva questi due nelle impostazioni del sistema o con `sudo snap connect my-app:camera`, poi riapre l’app.',
    Platforms: 'Piattaforme',
    'Linux, x64 and arm64.': 'Linux, x64 e arm64.',
    'Replace or leave out': 'Sostituire o escludere',
    "An extension named `snap` with an installer takes its place, and `without: ['snap']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Un’estensione chiamata `snap` con un installer ne prende il posto, e `without: ['snap']` in `crossbind.config.js` la esclude. [Il riferimento](/reference/extension-api/publishers/#installers) spiega cosa deve fornire.",
};
