// The snap-store extension's page, its README (extensions/snap-store/README.md), in Polish, keyed by its English.
export default {
    'snap-store': 'snap-store',
    "Sends a Linux app's snaps to a testing channel of the Snap Store, puts what the testers have out to everyone, and sends the app's page.":
        'Wysyła snapy aplikacji dla systemu Linux na kanał testowy Snap Store, udostępnia wszystkim to, co mają testerzy, i wysyła stronę aplikacji.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    Install: 'Instalacja',
    "That installs both with the app's package manager and lists them in the app's `crossbind.config.js`:":
        'To polecenie instaluje oba menedżerem pakietów aplikacji i wpisuje je na listę w pliku `crossbind.config.js` aplikacji:',
    Use: 'Użycie',
    'An upload builds a snap for each architecture and puts it on a testing channel: `edge` unless `--channel` names `beta` or `candidate`. A release puts the newest snaps the testing channels have on `stable`, with no build, and `--rollout` gives them to a percent of the devices first. The page in `store/snap-store` goes with a release, or alone with `crossbind store snap-store --send`.':
        'Przesyłanie buduje snap dla każdej architektury i umieszcza go na kanale testowym: `edge`, chyba że `--channel` wskazuje `beta` lub `candidate`. Wydanie bez budowania umieszcza na kanale `stable` najnowsze snapy z kanałów testowych, a `--rollout` najpierw udostępnia je określonemu odsetkowi urządzeń. Strona z `store/snap-store` jest wysyłana z wydaniem albo osobno przez `crossbind store snap-store --send`.',
    Platforms: 'Platformy',
    'A Linux app, which [`snap()`](/extensions/snap/) packs.':
        'Aplikacja dla systemu Linux, którą pakuje [`snap()`](/extensions/snap/).',
    "[The guide](/guide/snap-store/) has what it needs, how it signs in and the page's files.":
        '[Przewodnik](/guide/snap-store/) opisuje, czego rozszerzenie potrzebuje, jak się loguje i jakie pliki ma strona.',
};
