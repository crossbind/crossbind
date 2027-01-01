// The reference's "login, logout, usage and account" page (src/reference/pages/cli/account.js) in German, keyed by its English.
export default {
    'login, logout, usage and account': 'login, logout, usage und account',
    account: 'account',
    'The commands of your crossbind cloud account.': 'Die Befehle deines Kontos bei crossbind cloud.',
    'Sign in to crossbind cloud, see what you used, sign out, and delete the account.':
        'Melde dich bei crossbind cloud an, sieh nach, was du verbraucht hast, melde dich ab und lösche das Konto.',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'Meldet sich bei crossbind cloud an: Gib den ausgegebenen Code auf crossbind.dev/device ein, dort mit Apple, Google oder GitHub angemeldet, und tippe dann die Zahl ein, die die Seite zeigt; daher braucht der Befehl ein Terminal. Das Token wird in `~/.crossbind/credentials.json` aufbewahrt.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'Vergisst und widerruft das Token dieses Rechners. `--all` widerruft die Tokens aller Rechner, die bei dem Konto angemeldet sind.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'Die Cloud-Build-Zeit dieses Monats nach Image und was noch übrig ist sowie die heute verbleibenden Kompilierungen im Playground.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'Löscht das Konto und meldet jeden Rechner ab. Ohne `--yes` löscht er nichts.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'Sie sprechen mit `CLOUD_URL`: `https://api.crossbind.dev`, sofern `~/.crossbind/config.json` oder `CROSSBIND_CLOUD_URL` keine andere nennt. Grenzen und was die Cloud speichert: [Remote-Builds](/guide/remote-builds/#cloud).',
    "List workspaces, view usage and list or create projects.":
        "Arbeitsbereiche auflisten, Nutzung anzeigen und Projekte auflisten oder anlegen.",
    "Build a Playground JSON file, list builds and read logs or results. Reuse the same key for retries.":
        "Eine Playground-JSON-Datei bauen, Builds auflisten und Protokolle oder Ergebnisse abrufen. Bei erneuten Versuchen denselben Schlüssel verwenden.",
    "List shared previews or upload a web build for project members.":
        "Geteilte Vorschauen auflisten oder einen Web-Build für Projektmitglieder hochladen.",
    "Select the workspace and project. For CI, set `CROSSBIND_API_KEY` or grant a GitHub Actions workflow `id-token: write` and set `CROSSBIND_OIDC_GRANT`.":
        "Arbeitsbereich und Projekt auswählen. Für CI `CROSSBIND_API_KEY` setzen oder dem GitHub-Actions-Workflow `id-token: write` gewähren und `CROSSBIND_OIDC_GRANT` setzen.",
    'Limits of an upload': 'Grenzen eines Uploads',
    'At most 50 MB and 500 files, with `index.html` at the root.':
        'Höchstens 50 MB und 500 Dateien, mit `index.html` im Stammverzeichnis.',
    'Each upload stays for 30 days. Your next upload to the same project replaces it.':
        'Jeder Upload bleibt 30 Tage erhalten. Dein nächster Upload in dasselbe Projekt ersetzt ihn.',
    'An account keeps ten uploads at a time, those of `crossbind app preview --cloud` included.':
        'Ein Konto behält zehn Uploads gleichzeitig, die von `crossbind app preview --cloud` mitgezählt.',
    'Every member of the workspace can open them. A viewer cannot upload.':
        'Jedes Mitglied des Arbeitsbereichs kann sie öffnen. Wer nur Leserechte hat (viewer), kann nichts hochladen.',
};
