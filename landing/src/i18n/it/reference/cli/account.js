// The reference's "login, logout, usage and account" page (src/reference/pages/cli/account.js) in Italian, keyed by its English.
export default {
    'login, logout, usage and account': 'login, logout, usage e account',
    account: 'account',
    'The commands of your crossbind cloud account.': 'I comandi del tuo account crossbind cloud.',
    'Sign in to crossbind cloud, see what you used, sign out, and delete the account.':
        'Accedi a crossbind cloud, vedi cosa hai usato, esci ed elimina l’account.',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'Accede a crossbind cloud: inserisci il codice stampato su crossbind.dev/device, dopo aver eseguito lì l’accesso con Apple, Google o GitHub, poi digita il numero che mostra la pagina; per questo richiede un terminale. Il token è conservato in `~/.crossbind/credentials.json`.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'Dimentica e revoca il token di questa macchina. `--all` revoca i token di tutte le macchine che hanno eseguito l’accesso all’account.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'Il tempo di build cloud di questo mese per immagine e quanto ne resta, e le compilazioni del Playground rimaste per oggi.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'Elimina l’account e disconnette tutte le macchine. Senza `--yes` non elimina nulla.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'Comunicano con `CLOUD_URL`: `https://api.crossbind.dev`, a meno che `~/.crossbind/config.json` o `CROSSBIND_CLOUD_URL` non ne indichi un altro. Limiti, e cosa conserva il cloud: [Build remote](/guide/remote-builds/#cloud).',
    "List workspaces, view usage and list or create projects.":
        "Elenca gli spazi di lavoro, controlla i consumi ed elenca o crea progetti.",
    "Build a Playground JSON file, list builds and read logs or results. Reuse the same key for retries.":
        "Compila un JSON del Playground, elenca le build e leggi log o risultati. Riutilizza la chiave per i nuovi tentativi.",
    "List shared previews or upload a web build for project members.":
        "Elenca le anteprime condivise o carica una build web per i membri del progetto.",
    "Select the workspace and project. For CI, set `CROSSBIND_API_KEY` or grant a GitHub Actions workflow `id-token: write` and set `CROSSBIND_OIDC_GRANT`.":
        "Seleziona spazio e progetto. Per la CI imposta `CROSSBIND_API_KEY` o concedi `id-token: write` al flusso GitHub Actions e imposta `CROSSBIND_OIDC_GRANT`.",
    'Limits of an upload': 'Limiti di un caricamento',
    'At most 50 MB and 500 files, with `index.html` at the root.':
        'Al massimo 50 MB e 500 file, con `index.html` nella radice.',
    'Each upload stays for 30 days. Your next upload to the same project replaces it.':
        'Ogni caricamento resta per 30 giorni. Il tuo caricamento successivo nello stesso progetto lo sostituisce.',
    'An account keeps ten uploads at a time, those of `crossbind app preview --cloud` included.':
        'Un account conserva dieci caricamenti alla volta, compresi quelli di `crossbind app preview --cloud`.',
    'Every member of the workspace can open them. A viewer cannot upload.':
        'Tutti i membri dello spazio di lavoro possono aprirli. Chi ha solo il permesso di lettura (viewer) non può caricare nulla.',
};
