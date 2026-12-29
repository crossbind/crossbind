// The reference's "Publishers, installers, commands and keys" page (src/reference/pages/extension-api/publishers.js) in French, keyed by its English.
export default {
    'Publishers, packagers and commands': 'Éditeurs, empaqueteurs et commandes',
    'A publisher declares the files it accepts.': 'Un éditeur déclare les fichiers qu’il accepte.',
    'A publisher declares the files it accepts. Crossbind finds the path from each output through any packagers that can make the requested form.':
        'Un éditeur déclare les fichiers qu’il accepte. crossbind trouve le chemin depuis chaque sortie à travers les empaqueteurs capables de produire la forme demandée.',
    'What a store takes': 'Ce que prend un store',
    'Use platform names for one call per platform, `any` for a single call across platforms or `project` to receive the project itself.':
        'Utilisez des noms de plateforme pour un appel par plateforme, `any` pour un seul appel pour toutes les plateformes ou `project` pour recevoir le projet lui-même.',
    'Request a form from one output. If two outputs qualify, use `-o` to select one. Omit the form to receive all matching files.':
        'Demandez une forme à une sortie. Si deux sorties conviennent, utilisez `-o` pour en sélectionner une. Omettez la forme pour recevoir tous les fichiers correspondants.',
    'Declare options for the upload command.': 'Déclarez les options de la commande d’envoi.',
    'Validate the request before building. A returned session is available to the upload.':
        'Validez la requête avant le build. Une session renvoyée est disponible pour l’envoi.',
    'Send the selected files or the project.': 'Envoyez les fichiers sélectionnés ou le projet.',
    'A project upload': 'Un envoi de projet',
    'A call groups one version. Crossbind rejects different versions and conflicting filenames before sending files.':
        'Un appel regroupe une version. crossbind refuse des versions différentes et des noms de fichiers en conflit avant d’envoyer des fichiers.',
    '`files` contains each file’s path, form, architecture and product. `product` at the call level contains the facts shared by the whole group.':
        '`files` contient le chemin, la forme, l’architecture et le produit de chaque fichier. `product` au niveau de l’appel contient les informations communes à tout le groupe.',
    'A packager': 'Un empaqueteur',
    'Declare `packager.from` as a map of platforms to input forms. `makes` names the resulting form. The `make` callback receives the file, platform, architecture, product and work directory and returns the files it produced. An installer is one use of a packager.':
        'Déclarez `packager.from` comme une table des plateformes vers les formes d’entrée. `makes` nomme la forme obtenue. La fonction de rappel `make` reçoit le fichier, la plateforme, l’architecture, le produit et le répertoire de travail, et renvoie les fichiers qu’elle a produits. Un installateur est un usage d’un empaqueteur.',
    'Extension commands': 'Commandes d’extension',
    'An extension named `notes` exposes that command as `crossbind notes open todo.md --theme dark`. Missing arguments, extra words and unknown options stop the command.':
        'Une extension nommée `notes` expose cette commande sous la forme `crossbind notes open todo.md --theme dark`. Les arguments manquants, les mots en trop et les options inconnues arrêtent la commande.',
    "With `platform: true` the command works for one platform, which `-p` names. `run` also gets `output(name)`, a release of one of the project’s outputs: `await output('app')` gives its `product`, the facts a publisher gets, and `page()`, which builds its page and resolves to the folder.":
        "Avec `platform: true`, la commande travaille pour une seule plateforme, celle que nomme `-p`. `run` reçoit aussi `output(name)`, une version de publication de l’une des sorties du projet\u00a0: `await output('app')` donne son `product`, les informations que reçoit un éditeur, et `page()`, qui compile sa page et renvoie le dossier.",
    'Settings and keys': 'Paramètres et clés',
    'A setting declares `help` and may supply a default or mark a path or secret. Use `keys` to describe how to create or import a key. The core saves declared settings and puts secrets in the system keychain when available. See [crossbind config](/reference/cli/config/).':
        'Un paramètre déclare `help` et peut fournir une valeur par défaut ou marquer un chemin ou un secret. Utilisez `keys` pour décrire comment créer ou importer une clé. Le cœur enregistre les paramètres déclarés et place les secrets dans le trousseau du système quand il est disponible. Voir [crossbind config](/reference/cli/config/).',
    Installers: 'Installateurs',
};
