// The dmg extension's page, its README (extensions/dmg/README.md), in Italian, keyed by its English.
export default {
    dmg: 'dmg',
    'A macOS disk image, which is also what Apple notarizes.':
        'Un’immagine disco macOS, che è anche ciò che Apple notarizza.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'È inclusa in `@crossbind/extension-app`: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    'A macOS build writes a `.dmg` named after the app beside it: a window with the app and a link to Applications, which its user drags it to. With a Developer ID and an App Store Connect key, the disk image is what Apple notarizes.':
        'Una build macOS scrive accanto all’app un `.dmg` con il nome dell’app: una finestra con l’app e un collegamento ad Applicazioni, in cui chi la usa la trascina. Con un Developer ID e una chiave di App Store Connect, l’immagine disco è ciò che Apple notarizza.',
    Platforms: 'Piattaforme',
    'macOS.': 'macOS.',
    'Replace or leave out': 'Sostituire o escludere',
    "An extension named `dmg` with an installer takes its place, and `without: ['dmg']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Un’estensione chiamata `dmg` con un installer ne prende il posto, e `without: ['dmg']` in `crossbind.config.js` la esclude. [Il riferimento](/reference/extension-api/publishers/#installers) spiega cosa deve fornire.",
    "[The reference](/reference/app/installers/#installers) has every installer, and `app({ installers })` names those a build runs, as `['dmg']`.":
        "[Il riferimento](/reference/app/installers/#installers) elenca ogni installer, e `app({ installers })` indica quelli che una build esegue, come `['dmg']`.",
};
