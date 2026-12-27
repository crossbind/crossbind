// The snap-store extension's page, its README (extensions/snap-store/README.md), in Italian, keyed by its English.
export default {
    'snap-store': 'snap-store',
    "Sends a Linux app's snaps to a testing channel of the Snap Store, puts what the testers have out to everyone, and sends the app's page.":
        'Invia gli snap di un’app Linux a un canale di test dello Snap Store, pubblica per tutti ciò che hanno i tester e invia la pagina dell’app.',
    npm: 'npm',
    Source: 'Codice sorgente',
    Install: 'Installazione',
    "That installs both with the app's package manager and lists them in the app's `crossbind.config.js`:":
        'Questo le installa entrambe con il gestore di pacchetti dell’app e le elenca nel `crossbind.config.js` dell’app:',
    Use: 'Utilizzo',
    'An upload builds a snap for each architecture and puts it on a testing channel: `edge` unless `--channel` names `beta` or `candidate`. A release puts the newest snaps the testing channels have on `stable`, with no build, and `--rollout` gives them to a percent of the devices first. The page in `store/snap-store` goes with a release, or alone with `crossbind store snap-store --send`.':
        'Un caricamento compila uno snap per ogni architettura e lo mette in un canale di test: `edge`, a meno che `--channel` non indichi `beta` o `candidate`. Un rilascio mette in `stable`, senza build, gli snap più recenti dei canali di test, e `--rollout` li dà prima a una percentuale dei dispositivi. La pagina in `store/snap-store` va con un rilascio, o da sola con `crossbind store snap-store --send`.',
    Platforms: 'Piattaforme',
    'A Linux app, which [`snap()`](/extensions/snap/) packs.':
        'Un’app Linux, che [`snap()`](/extensions/snap/) impacchetta.',
    "[The guide](/guide/snap-store/) has what it needs, how it signs in and the page's files.":
        '[La guida](/guide/snap-store/) riporta ciò che serve, come avviene l’accesso e i file della pagina.',
};
