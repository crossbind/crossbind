// The reference's "login, logout, usage and account" page (src/reference/pages/cli/account.js) in French, keyed by its English.
export default {
    'login, logout, usage and account': 'login, logout, usage et account',
    account: 'account',
    'The commands of your crossbind cloud account.': 'Les commandes de votre compte crossbind cloud.',
    'Sign in to crossbind cloud, see what you used, sign out, and delete the account.':
        'Connectez-vous à crossbind cloud, voyez ce que vous avez utilisé, déconnectez-vous, et supprimez le compte.',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'Se connecte à crossbind cloud\u00a0: saisissez le code affiché sur crossbind.dev/device, en vous y connectant avec Apple, Google ou GitHub, puis tapez le nombre qu’affiche la page\u202f; la commande a donc besoin d’un terminal. Le jeton est conservé dans `~/.crossbind/credentials.json`.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'Oublie et révoque le jeton de cette machine. `--all` révoque les jetons de toutes les machines connectées au compte.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'Le temps de build cloud du mois par image et ce qu’il en reste, et les compilations du Playground qui restent pour aujourd’hui.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'Supprime le compte et déconnecte toutes les machines. Sans `--yes`, rien n’est supprimé.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'Elles communiquent avec `CLOUD_URL`\u00a0: `https://api.crossbind.dev`, sauf si `~/.crossbind/config.json` ou `CROSSBIND_CLOUD_URL` en désigne une autre. Les limites, et ce que conserve le cloud\u00a0: [Builds distants](/guide/remote-builds/#cloud).',
    "List workspaces, view usage and list or create projects.":
        "Listez les espaces, consultez la consommation et listez ou créez des projets.",
    "Build a Playground JSON file, list builds and read logs or results. Reuse the same key for retries.":
        "Compilez un JSON du Playground, listez les compilations et consultez journaux ou résultats. Réutilisez la clé à chaque nouvelle tentative.",
    "List shared previews or upload a web build for project members.":
        "Listez les aperçus partagés ou envoyez une compilation web aux membres du projet.",
    "Select the workspace and project. For CI, set `CROSSBIND_API_KEY` or grant a GitHub Actions workflow `id-token: write` and set `CROSSBIND_OIDC_GRANT`.":
        "Choisissez un espace et un projet. Pour la CI, définissez `CROSSBIND_API_KEY` ou accordez `id-token: write` au workflow GitHub Actions et définissez `CROSSBIND_OIDC_GRANT`.",
    'Limits of an upload': 'Limites d’un envoi',
    'At most 50 MB and 500 files, with `index.html` at the root.':
        'Au plus 50\u00a0MB et 500 fichiers, avec `index.html` à la racine.',
    'Each upload stays for 30 days. Your next upload to the same project replaces it.':
        'Chaque envoi est conservé 30 jours. Votre prochain envoi vers le même projet le remplace.',
    'An account keeps ten uploads at a time, those of `crossbind app preview --cloud` included.':
        'Un compte conserve dix envois à la fois, ceux de `crossbind app preview --cloud` compris.',
    'Every member of the workspace can open them. A viewer cannot upload.':
        'Tous les membres de l’espace de travail peuvent les ouvrir. Un membre en lecture seule (viewer) ne peut rien envoyer.',
};
