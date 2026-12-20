// What the playground service answers with (tooling/cloud-contracts/playground.js) and what its compiler says of a project it
// will not take (tooling/playground/compiler/validate.js), in German, keyed by the English they send. A message that names
// a number stays English.
export default {
    'Send JSON.': 'Sende JSON.',
    'The body is not JSON.': 'Der Inhalt der Anfrage ist kein JSON.',
    'The compiler is restarting; try again in a moment.': 'Der Compiler startet neu; versuche es gleich noch einmal.',
    'The compiler is busy; try again in a moment.': 'Der Compiler ist ausgelastet; versuche es gleich noch einmal.',
    'The compiler failed; try again later.': 'Der Compiler ist fehlgeschlagen; versuche es später noch einmal.',
    'The playground has run out of compiles for today; it opens again tomorrow.':
        'Der Playground hat für heute keine Kompilierungen mehr übrig; morgen ist er wieder geöffnet.',
    'The playground is paused; the examples on this page still run.':
        'Der Playground ist pausiert; die Beispiele auf dieser Seite laufen weiterhin.',
    'Compiles are accepted from the playground page only.':
        'Kompilierungen werden nur von der Playground-Seite angenommen.',
    'This account was deleted; sign in again to make a new one.':
        'Dieses Konto wurde gelöscht; melde dich erneut an, um ein neues anzulegen.',
    'This account or network may not compile here.': 'Dieses Konto oder Netzwerk darf hier nicht kompilieren.',
    'This account was signed out everywhere; sign in again.':
        'Dieses Konto wurde überall abgemeldet; melde dich erneut an.',
    'The browser check did not pass; reload the page and try again.':
        'Die Browserprüfung ist fehlgeschlagen; lade die Seite neu und versuche es noch einmal.',
    'Sign out from the playground page.': 'Melde dich auf der Playground-Seite ab.',
    'crossbind cloud answers over https alone.': 'crossbind cloud antwortet nur über https.',
    'Too many requests from this network; try again in a minute.':
        'Zu viele Anfragen aus diesem Netzwerk; versuche es in einer Minute noch einmal.',
    'Not found.': 'Nicht gefunden.',
    'Send {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.':
        'Sende {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.',
    'Each file must be text.': 'Jede Datei muss Text sein.',
    'Send "packages" as a list of package ids.': 'Sende "packages" als Liste von Paket-IDs.',
    'Send {"files": {...}, "packages": [...]} and nothing else.':
        'Sende {"files": {...}, "packages": [...]} und sonst nichts.',
    'Nothing to bind: add a header or a Rust file under native/, or a package main.js imports.':
        'Nichts in JavaScript verfügbar zu machen: Füge unter native/ eine Header-Datei oder eine Rust-Datei hinzu oder ein Paket, das main.js importiert.',
};
