// The guide's "Extensions" page (src/guide/pages/using-extensions.js) in French, keyed by its English.
export default {
    'What an extension of a crossbind app is, how to add, replace, leave out or write one, what it reaches and what the contract promises.':
        'Ce qu’est une extension d’app crossbind, comment en ajouter, en remplacer, en omettre ou en écrire une, ce à quoi elle a accès et ce que promet le contrat.',
    "Almost everything a crossbind app does beyond running your page and native code comes from npm packages: the dialogs, the menus, the updater, the installers, the store uploads. Yours use the same contract, so you can add to an app, replace a part or take one out. [The catalog](/extensions/) lists crossbind's own.":
        'Presque tout ce que fait une app crossbind, au-delà d’exécuter votre page et votre code natif, vient de paquets npm\u00a0: les boîtes de dialogue, les menus, l’updater, les installateurs, les envois vers les stores. Les vôtres suivent le même contrat\u00a0: vous pouvez donc compléter une app, en remplacer une partie ou en retirer une. [Le catalogue](/extensions/) liste les extensions de crossbind.',
    'What an extension is': 'Ce qu’est une extension',
    "A package with three parts: a descriptor the build reads, native code the app's host compiles in, and functions your page imports. Below is a whole one, from `examples/app-extension`.":
        'Un paquet en trois parties\u00a0: un descripteur que lit le build, du code natif que l’hôte de l’app intègre à la compilation, et des fonctions qu’importe votre page. En voici une complète, tirée de `examples/app-extension`.',
    'The build reads the descriptor with your config and compiles the sources into the app. A call from the page goes by name, `starter.greet`, to the function the extension registered, with JSON values and bytes either way.':
        'Le build lit le descripteur avec votre configuration et compile les sources dans l’app. Un appel depuis la page passe par un nom, `starter.greet`, jusqu’à la fonction qu’a enregistrée l’extension, avec des valeurs JSON et des octets dans les deux sens.',
    'Code that is the same everywhere goes in `app:part.sources`. What one platform needs goes under `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` or `app:part.android`, in Objective-C, Swift, Java or Kotlin where that is what the platform speaks.':
        'Le code identique partout va dans `app:part.sources`. Ce dont une seule plateforme a besoin va sous `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` ou `app:part.android`, en Objective-C, Swift, Java ou Kotlin là où c’est la langue de la plateforme.',
    Descriptor: 'Descripteur',
    'Native code': 'Code natif',
    'Page functions': 'Fonctions de la page',
    'Your config': 'Votre configuration',
    'Your page': 'Votre page',
    'Add one': 'En ajouter une',
    '`crossbind add` installs the package with your package manager and lists it in your config. The next build compiles it in.':
        '`crossbind add` installe le paquet avec votre gestionnaire de paquets et le déclare dans votre configuration. Le build suivant l’intègre à la compilation.',
    "Only the extensions `extensions` lists are built in, with those they bring and the host's own; nothing loads at run time. An extension's options are its call's, as `shell({ openPath: ['logs'] })` gives the host's `shell` one.":
        "Seules les extensions que liste `extensions` sont intégrées au build, avec celles qu’elles apportent et celles propres à l’hôte\u202f; rien ne se charge à l’exécution. Les options d’une extension sont celles de son appel, comme `shell({ openPath: ['logs'] })` en donne une au `shell` de l’hôte.",
    "A build checks each extension as the config loads, before anything compiles, and what they give together, as their Info.plist keys and Android manifests, as it writes each platform's project. In Docker it sees the project's workspace root, and a package linked in from outside it, as a sibling folder's, read-only.":
        'Un build vérifie chaque extension au chargement de la configuration, avant toute compilation, et ce qu’elles fournissent ensemble, comme leurs clés Info.plist et leurs manifestes Android, quand il écrit le projet de chaque plateforme. Dans Docker, il voit la racine de l’espace de travail du projet et, en lecture seule, un paquet lié depuis l’extérieur de celle-ci, comme celui d’un dossier voisin.',
    'Replace one': 'En remplacer une',
    "Each default holds roles. Take a role with `roles` and the default gives up that role alone: here `menu` keeps the menus and notifications while this extension answers `tray.set` and `tray.remove`, and the page's code stays as it is. The `page-*` extensions are roles too: a browser-like app takes `page-navigation` to decide where its pages go.":
        'Chaque extension par défaut remplit des rôles. Prenez un rôle avec `roles` et l’extension par défaut cède ce seul rôle\u00a0: ici, `menu` garde les menus et les notifications tandis que cette extension répond à `tray.set` et `tray.remove`, et le code de la page ne change pas. Les extensions `page-*` sont aussi des rôles\u00a0: une app de type navigateur prend `page-navigation` pour décider où vont ses pages.',
    "Or give an extension the name of a default other than a `page-*` one: it takes that default's whole place, with a warning. This is how to replace a store or an installer, with an extension named `google-play`, `dmg` and so on.":
        'Ou donnez à une extension le nom d’une extension par défaut autre qu’une `page-*`\u00a0: elle prend toute la place de cette extension par défaut, avec un avertissement. Voici comment remplacer un store ou un installateur\u00a0: avec une extension nommée `google-play`, `dmg`, etc.',
    'Leave one out': 'En omettre une',
    "Its native code, commands, stores and installers go with it. A setting that nothing would honor stops the build: `without: ['links']` beside `app({ urlSchemes })` is an error. Name unwanted packagers in `without` as well.":
        "Son code natif, ses commandes, ses stores et ses installateurs partent avec elle. Un paramètre que rien ne prendrait en compte arrête le build\u00a0: `without: ['links']` à côté de `app({ urlSchemes })` est une erreur. Nommez aussi dans `without` les empaqueteurs dont vous ne voulez pas.",
    'Write one': 'En écrire une',
    'The template is the extension above, ready to rename; [Writing an extension](/guide/writing-an-extension/) takes it from a name to a publish. Publish it with the npm keyword `crossbind-extension` so others can [find it](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).':
        'Le modèle est l’extension ci-dessus, prête à être renommée\u202f; [Écrire une extension](/guide/writing-an-extension/) vous accompagne du choix d’un nom jusqu’à la publication. Publiez-la avec le mot-clé npm `crossbind-extension` pour que d’autres puissent [la trouver](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).',
    'On the Extensions page': 'Sur la page Extensions',
    'The [Extensions page](/extensions/) lists every package npm finds by the keyword `crossbind-extension` whose latest version takes `crossbind` as a peer dependency, as npm serves it when the site is built: its name, its description and its repository, none of its README and none of its code. Deprecating it on npm takes it off the page.':
        'La [page Extensions](/extensions/) liste chaque paquet que npm trouve par le mot-clé `crossbind-extension` et dont la dernière version prend `crossbind` comme dépendance peer, tel que npm le sert lors de la construction du site\u00a0: son nom, sa description et son dépôt, rien de son README ni de son code. Le marquer comme déprécié sur npm le retire de la page.',
    'In `package.json`, set `crossbind.category` to an ID from the [Extension categories](/reference/extension-api/packaging/#categories) table.':
        'Dans `package.json`, donnez à `crossbind.category` un identifiant du tableau [Catégories d’extensions](/reference/extension-api/packaging/#categories).',
    '**Community** marks every package crossbind did not publish, which crossbind does not review.':
        '**Communauté** marque chaque paquet que crossbind n’a pas publié, et que crossbind n’examine pas.',
    '**Provenance** marks one npm holds a provenance attestation for: a CI workflow built it from its public repository. Publishing from CI with `npm publish --provenance`, or through a trusted publisher, gives it one.':
        '**Provenance** marque un paquet pour lequel npm détient une attestation de provenance\u00a0: un workflow de CI l’a construit à partir de son dépôt public. Publier depuis la CI avec `npm publish --provenance`, ou via un éditeur de confiance (trusted publisher), lui en donne une.',
    "**Outdated** marks one whose `crossbind` range takes neither the site's version nor the stable release it leads to.":
        '**Obsolète** marque un paquet dont la plage `crossbind` n’accepte ni la version du site ni la version stable à laquelle elle mène.',
    'What it reaches': 'Ce à quoi elle a accès',
    'An extension reaches what the defaults do, through the same calls. The [Extension API](/reference/extension-api/descriptor/) describes each in full.':
        'Une extension a accès à ce qu’atteignent les extensions par défaut, par les mêmes appels. L’[API des extensions](/reference/extension-api/descriptor/) décrit chacun d’eux en détail.',
    '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, each with what it declares, as `app:part.urlSchemes`':
        '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, chacun avec ce que l’extension déclare, comme `app:part.urlSchemes`',
    '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, each with `roles` under `app:part`':
        '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, chacun avec `roles` sous `app:part`',
    "`packager`, `publisher`, `commands`, each with an `api` in place of crossbind's own modules":
        '`packager`, `publisher`, `commands`, chacun avec un objet `api` à la place des modules propres à crossbind',
    'The contract': 'Le contrat',
    "An extension names the contract version it is written for, `contract: 13`, and a build stops on one it does not take: [Versions](/reference/extension-api/descriptor/#versions) lists what each one added. The contract is the [Extension API](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` and Android's `dev.crossbind.app.Extension` and `ExtensionHost`; nothing else of crossbind's is part of it.":
        'Une extension indique la version du contrat pour laquelle elle est écrite, `contract: 13`, et un build s’arrête sur une version qu’il ne prend pas en charge\u00a0: [Versions](/reference/extension-api/descriptor/#versions) liste ce qu’a ajouté chacune. Le contrat, c’est l’[API des extensions](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` et, sur Android, `dev.crossbind.app.Extension` et `ExtensionHost`\u202f; rien d’autre dans crossbind n’en fait partie.',
    'Additions raise the newest version, and extensions written for older ones keep building. A breaking change raises the oldest version too: until crossbind 2.0.0 it may come in any release, marked as breaking in the notes; from 2.0.0 only in a major version.':
        'Les ajouts relèvent la version la plus récente, et les extensions écrites pour des versions plus anciennes continuent de se compiler. Un changement incompatible relève aussi la version la plus ancienne\u00a0: jusqu’à crossbind 2.0.0, il peut arriver dans n’importe quelle version, signalé comme incompatible dans les notes de version\u202f; à partir de 2.0.0, uniquement dans une version majeure.',
    'Good to know': 'Bon à savoir',
    '**Some enter only where asked.** Those that open the app, as `links` and `files`, stay out of a build unless the config asks for them, and the updater, the stores, quick actions and Handoff only once you add them.':
        '**Certaines n’entrent que sur demande.** Celles qui ouvrent l’app, comme `links` et `files`, restent hors d’un build tant que la configuration ne les demande pas, et l’updater, les stores, les actions rapides et Handoff seulement une fois que vous les ajoutez.',
    "**What stays in the host.** The windows, the app's folders, quitting, events, calls by name and handing links and files to their owners: a page imports these from `@crossbind/extension-app/page`. Extensions can use the underlying functions from `@crossbind/core-app-page`.":
        '**Ce qui reste dans l’hôte.** Les fenêtres, les dossiers de l’app, la fermeture, les événements, les appels par nom et la remise des liens et des fichiers à leurs propriétaires\u00a0: une page les importe depuis `@crossbind/extension-app/page`. Les extensions peuvent utiliser les fonctions sous-jacentes de `@crossbind/core-app-page`.',
    '**Compiled in, not loaded.** Adding or removing one takes a rebuild, and nothing loads at run time, so what an app ships is what its config listed.':
        '**Compilées, pas chargées.** En ajouter ou en retirer une demande une recompilation, et rien ne se charge à l’exécution\u00a0: ce qu’une app publie correspond donc à ce que listait sa configuration.',
    "**Yours to vet.** An extension's native code runs in your app's process with your app's rights. crossbind has not reviewed the ones others publish under [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): read one as you would any native dependency.":
        '**À vous de les vérifier.** Le code natif d’une extension s’exécute dans le processus de votre app, avec les droits de votre app. crossbind n’a pas vérifié celles que publient des tiers sous [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension)\u00a0: examinez-en une comme vous le feriez pour toute dépendance native.',
    '**Leave one out for what an app exposes, not for size:** the defaults add little ([measured](/guide/performance/#size)).':
        '**Omettez-en une pour ce qu’une app expose, pas pour la taille\u00a0:** les extensions par défaut pèsent peu ([voir les mesures](/guide/performance/#size)).',
    '**A TypeScript page** reads the defaults\' types with `/// <reference types="@crossbind/extension-app/app" />`, as it reads `vite/client`\'s, because a bundler plugin puts `@crossbind/extension-app/page` together.':
        '**Une page TypeScript** lit les types des extensions par défaut avec `/// <reference types="@crossbind/extension-app/app" />`, comme elle lit ceux de `vite/client`, car c’est un plugin de bundler qui assemble `@crossbind/extension-app/page`.',
    Extensions: 'Extensions',
};
