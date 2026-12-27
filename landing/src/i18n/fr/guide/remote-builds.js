// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in French, keyed by its English.
export default {
    'Use HTTPS for `CROSSBIND_REMOTE_URL`. HTTP is allowed only on `localhost`, `127.0.0.1` and `[::1]`.':
        'Utilisez HTTPS pour `CROSSBIND_REMOTE_URL`. HTTP est autorisé uniquement sur `localhost`, `127.0.0.1` et `[::1]`.',
    'Remote builds': 'Builds distants',
    'Run toolchain commands on crossbind cloud or on a server you operate.':
        'Exécutez les commandes de la toolchain sur crossbind cloud ou sur un serveur que vous gérez.',
    'Run toolchain commands on crossbind cloud or on a server you operate. Crossbind cloud includes 60 build minutes a month per account. Select a runner in the environment or in [machine settings](/reference/cli/config/).':
        'Exécutez les commandes de la toolchain sur crossbind cloud ou sur un serveur que vous gérez. crossbind cloud inclut 60 minutes de build par mois et par compte. Sélectionnez un runner dans l’environnement ou dans les [paramètres locaux](/reference/cli/config/).',
    'Where compilation runs': 'Où la compilation s’exécute',
    'Docker runs container steps by default. macOS and iOS steps that use Xcode still run on your Mac. A runner changes where a tool runs and leaves the project’s outputs in the usual folder.':
        'Docker exécute les étapes en conteneur par défaut. Les étapes macOS et iOS qui utilisent Xcode s’exécutent toujours sur votre Mac. Un runner change l’endroit où un outil s’exécute et laisse les sorties du projet dans le dossier habituel.',
    'Crossbind cloud': 'Crossbind cloud',
    'Use `CROSSBIND_CLOUD_TOKEN` for a cloud token in CI. Keep it in the job’s secret settings.':
        'Utilisez `CROSSBIND_CLOUD_TOKEN` pour un jeton cloud dans la CI. Conservez-le dans les paramètres de secrets du job.',
    'Your own server': 'Votre propre serveur',
    'Keep the token generated at startup. For a hosted service, [crossbind remote init](/reference/cli/runner/) writes deployment files. Set `CROSSBIND_REMOTE_URL` to the server address and `CROSSBIND_REMOTE_TOKEN` to its token. For several servers, supply comma-separated addresses and tokens in matching order. Give each server its own token.':
        'Conservez le jeton généré au démarrage. Pour un service hébergé, [crossbind remote init](/reference/cli/runner/) écrit les fichiers de déploiement. Définissez `CROSSBIND_REMOTE_URL` sur l’adresse du serveur et `CROSSBIND_REMOTE_TOKEN` sur son jeton. Pour plusieurs serveurs, fournissez des adresses et des jetons séparés par des virgules, dans le même ordre. Donnez à chaque serveur son propre jeton.',
    'Reuse a local container': 'Réutiliser un conteneur local',
    '[docker-exec](/reference/cli/docker/) reuses a container in the workspace. Deleting it also interrupts any other projects currently using it.':
        '[docker-exec](/reference/cli/docker/) réutilise un conteneur dans l’espace de travail. Le supprimer interrompt aussi tout autre projet qui l’utilise à ce moment-là.',
    'What travels': 'Ce qui transite',
    'A remote build sends what its steps read: from the workspace, the source, header, build and output folders of the project and its dependencies, and the package that holds each file a command names; from outside the workspace, each package linked in, whole. JavaScript and TypeScript files, `node_modules`, `.git` and credential files such as `.env`, `.npmrc` and `.netrc` stay on the machine. Keep other private files out of those folders, and use a runner you trust.':
        'Un build distant envoie ce que lisent ses étapes\u00a0: depuis l’espace de travail, les dossiers de sources, d’en-têtes, de build et de sortie du projet et de ses dépendances, et le paquet qui contient chaque fichier qu’une commande nomme\u202f; depuis l’extérieur de l’espace de travail, chaque paquet lié, en entier. Les fichiers JavaScript et TypeScript, `node_modules`, `.git` et les fichiers d’identifiants comme `.env`, `.npmrc` et `.netrc` restent sur la machine. Gardez les autres fichiers privés hors de ces dossiers, et utilisez un runner de confiance.',
    'See [runner limits](/reference/cli/runner/#limits) for image versions, concurrency and file transfers.':
        'Voir les [limites des runners](/reference/cli/runner/#limits) pour les versions d’image, la concurrence et les transferts de fichiers.',
};
