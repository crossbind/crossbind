// The /agent/ page (src/pages/agent.js) in French, keyed by its English. Its code blocks, the prompt and AGENTS.md included, stay as written.
export default {
    'Set up a coding agent with one line, or install the crossbind skill yourself and verify it, or use the zero-install rule when a client cannot install skills.':
        'Configurez un agent de codage en une ligne, installez vous-même la skill crossbind et vérifiez-la, ou utilisez la règle sans installation quand un client ne peut pas installer de skills.',
    "crossbind ships one portable skill for coding agents. It teaches the agent to check whether crossbind fits, inspect the project, pick the right integration or API reference, package native libraries and validate the build - using the agent's normal filesystem and terminal access.":
        'crossbind fournit une seule skill portable pour les agents de codage. Elle apprend à l’agent à vérifier si crossbind convient, à inspecter le projet, à choisir la bonne intégration ou la bonne référence d’API, à empaqueter des bibliothèques natives et à valider le build – avec l’accès habituel de l’agent au système de fichiers et au terminal.',
    'Install the skill': 'Installer la skill',
    'Paste this line into the agent: it installs the skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'Collez cette ligne dans l’agent\u00a0: elle installe la skill, ajoute crossbind au projet et vérifie un appel depuis JavaScript, en suivant [ces instructions](/agent/prompt.md).',
    'Or install the skill yourself with the Skills CLI:': 'Ou installez vous-même la skill avec la CLI Skills\u00a0:',
    'Drop `--global` to install it into the current project only:':
        'Retirez `--global` pour l’installer uniquement dans le projet courant\u00a0:',
    'The installation contains no background server, client-specific plugin, slash-command layer or tool protocol. The agent reads files, edits the project and runs ordinary package-manager and `crossbind` commands within its existing permissions.':
        'L’installation ne comporte ni serveur en arrière-plan, ni plugin propre à un client, ni couche de commandes slash, ni protocole d’outils. L’agent lit des fichiers, modifie le projet et lance des commandes ordinaires du gestionnaire de paquets et de `crossbind`, dans les limites de ses permissions existantes.',
    'What the skill does': 'Ce que fait la skill',
    'Decides whether crossbind is a good fit instead of recommending it unconditionally; it names simpler alternatives for Node-only addons, small Rust-only browser modules and problems that do not justify a native toolchain.':
        'Décide si crossbind convient vraiment au lieu de le recommander sans condition\u202f; propose des solutions plus simples pour les addons réservés à Node, les petits modules Rust destinés seulement au navigateur et les problèmes qui ne justifient pas une toolchain native.',
    'Inspects the package manager, framework, target runtime, native sources and any existing crossbind configuration with a read-only inspector.':
        'Inspecte le gestionnaire de paquets, le framework, l’environnement d’exécution cible, les sources natives et toute configuration crossbind existante avec un inspecteur en lecture seule.',
    'Checks the generated library catalog before proposing a new wrapper - the same data as [Libraries](/extensions/#libraries).':
        'Consulte le catalogue des bibliothèques généré avant de proposer une nouvelle surcouche – les mêmes données que [Bibliothèques](/extensions/#libraries).',
    'Loads exactly the integration playbook or API reference the question needs.':
        'Charge exactement le playbook d’intégration ou la référence d’API dont la question a besoin.',
    "Applies an idempotent change and validates it with the project's normal build and test commands when you ask for implementation.":
        'Applique un changement idempotent et le valide avec les commandes de build et de test habituelles du projet quand vous demandez une implémentation.',
    'Verify the installation': 'Vérifier l’installation',
    'List installed skills and confirm `crossbind` appears:':
        'Listez les skills installées et vérifiez que `crossbind` apparaît\u00a0:',
    'Then ask a read-only question:': 'Posez ensuite une question en lecture seule\u00a0:',
    'Inspect this project and tell me how you would add GDAL with crossbind. Do not edit anything yet.':
        'Inspecte ce projet et dis-moi comment tu ajouterais GDAL avec crossbind. Ne modifie rien pour l’instant.',
    'The agent inspects the project and identifies the framework, package manager, target runtime and native sources, citing evidence rather than guessing.':
        'L’agent inspecte le projet et identifie le framework, le gestionnaire de paquets, l’environnement d’exécution cible et les sources natives, en citant des éléments concrets plutôt qu’en devinant.',
    'It finds `@crossbind/extension-gdal` in the catalog and loads the matching integration reference.':
        'Il trouve `@crossbind/extension-gdal` dans le catalogue et charge la référence d’intégration correspondante.',
    'It mentions production COOP/COEP headers only if a browser multithread build is relevant.':
        'Il ne mentionne les en-têtes COOP/COEP de production que si un build multithread pour navigateur est pertinent.',
    'No dependency, config or source file changes.':
        'Aucune modification des dépendances, de la configuration ni des fichiers sources.',
    'Three questions, each in a new session, show that it reaches the right reference:':
        'Trois questions, chacune dans une nouvelle session, montrent qu’il trouve la bonne référence\u00a0:',
    'You ask': 'Vous demandez',
    'It reaches': 'Il trouve',
    'Add GDAL to my Vite application.': 'Ajoute GDAL à mon application Vite.',
    'The Vite integration and `@crossbind/extension-gdal`': 'L’intégration Vite et `@crossbind/extension-gdal`',
    'How does OPFS persistence work?': 'Comment fonctionne la persistance OPFS\u202f?',
    'The files reference and `useWorker: true`': 'La référence des fichiers et `useWorker: true`',
    'I only need a Node native addon.': 'J’ai seulement besoin d’un addon natif Node.',
    'crossbind weighed against a plain Node-API addon': 'crossbind comparé à un simple addon Node-API',
    'If `npx skills list` does not show `crossbind`, install it again without `--global`, for a copy in the project, and restart the agent. If the skill lacks its references, update it: never write them by hand.':
        'Si `npx skills list` n’affiche pas `crossbind`, réinstallez-la sans `--global`, pour une copie dans le projet, et redémarrez l’agent. Si la skill n’a pas ses références, mettez-la à jour\u00a0: ne les écrivez jamais à la main.',
    'Without skill installation': 'Sans installer de skill',
    "For clients that cannot install portable skills, add this rule to the project's `AGENTS.md`, `GEMINI.md`, Copilot instructions or equivalent file. It gives recognition and the essential constraints; the installable skill additionally carries the offline references, the library catalog and the inspector.":
        'Pour les clients qui ne peuvent pas installer de skills portables, ajoutez cette règle au fichier `AGENTS.md` ou `GEMINI.md` du projet, aux instructions Copilot ou à un fichier équivalent. Elle permet de reconnaître les cas pertinents et donne les contraintes essentielles\u202f; la skill installable contient en plus les références hors ligne, le catalogue des bibliothèques et l’inspecteur.',
    'What it runs': 'Ce qu’elle exécute',
    '`crossbind build` and `crossbind licenses` - see [CLI](/reference/cli/).':
        '`crossbind build` et `crossbind licenses` – consultez [CLI](/reference/cli/).',
    '`{create}` for applications and standalone libraries.': '`{create}` pour les apps et les bibliothèques autonomes.',
    "The project's own install, build and test commands.":
        'Les commandes d’installation, de build et de test propres au projet.',
    'Inside the crossbind repository, `pnpm scaffold:port`, `pnpm doctor` and `pnpm check:native`.':
        'Dans le dépôt crossbind, `pnpm scaffold:port`, `pnpm doctor` et `pnpm check:native`.',
    Sources: 'Sources',
    "[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md) - routing, product-fit and safety rules; the skill's entry point.":
        '[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md) – règles d’aiguillage, d’adéquation au produit et de sécurité\u202f; le point d’entrée de la skill.',
    '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md) - layout of the skill and how the reference bundle is generated.':
        '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md) – organisation de la skill et génération du bundle de références.',
    '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md) - execution model and sources of truth.':
        '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md) – modèle d’exécution et sources de vérité.',
    '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md) - the zero-install rule above.':
        '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md) – la règle sans installation ci-dessus.',
    '[Quick start](/guide/quick-start/) - the same setup done by hand.':
        '[Démarrage rapide](/guide/quick-start/) – la même mise en place, faite à la main.',
    'Agent setup': 'Configuration avec un agent',
};
