// The microsoft-store extension's page, its README (extensions/microsoft-store/README.md), in Italian, keyed by its English.
export default {
    'microsoft-store': 'microsoft-store',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API, and submits them for certification.":
        'Invia i pacchetti MSIX e la scheda di un’app Windows al Microsoft Store tramite l’API degli invii di Partner Center, e li invia per la certificazione.',
    npm: 'npm',
    Source: 'Codice sorgente',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'Questo la installa con il gestore di pacchetti dell’app e la elenca nel `crossbind.config.js` dell’app:',
    Use: 'Utilizzo',
    '`crossbind app store` lists what only Partner Center does: reserving the app\'s name as an "MSIX or PWA app", whose identity goes in `msix({ name, publisher, publisherDisplayName })`; the Entra ID application its API takes, whose tenant the account\'s owner associates first; and what the app\'s first submission still wants there, its age ratings first. An upload builds the MSIX packages, x64 and arm64, and leaves them with the listing in `store/microsoft-store` in a submission of the app, not submitted yet; the app\'s first goes up the same way and is finished in Partner Center. A release puts the listing into that submission again and commits it for certification, with no build, and `--rollout` gives the packages to a share of the app\'s users first. `crossbind app store microsoft-store --send` sends the listing alone, with no build, in a submission of the packages Partner Center has, and stops at one an upload left, naming the release.':
        '`crossbind app store` elenca ciò che fa solo Partner Center: riservare il nome dell’app come «MSIX or PWA app», la cui identità va in `msix({ name, publisher, publisherDisplayName })`; l’applicazione Entra ID richiesta dalla sua API, il cui tenant deve prima associare chi possiede l’account; e ciò che lì richiede ancora il primo invio dell’app, a cominciare dalle classificazioni per età. Un caricamento compila i pacchetti MSIX, x64 e arm64, e li lascia con la scheda in `store/microsoft-store` in un invio dell’app ancora in bozza; il primo invio dell’app viene caricato allo stesso modo e completato in Partner Center. Un rilascio reinserisce la scheda in quell’invio e lo invia per la certificazione, senza build, e `--rollout` rende i pacchetti disponibili prima a una quota di chi usa l’app. `crossbind app store microsoft-store --send` invia solo la scheda, senza build, in un invio dei pacchetti che Partner Center ha già, e si ferma a uno lasciato da un caricamento, rimandando al rilascio.',
    Platforms: 'Piattaforme',
    'A Windows app.': 'Un’app Windows.',
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) has what it needs, the listing's files and how an upload asks for what is missing.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) riporta ciò che serve, i file della scheda e come un caricamento chiede ciò che manca.',
};
