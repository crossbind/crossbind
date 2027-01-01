// The reference's "Descriptor and roles" page (src/reference/pages/extension-api/descriptor.js) in French, keyed by its English.
export default {
    'Extension descriptors': 'Descripteurs d’extension',
    'Import the package root in the build config and call its default export.':
        'Importez la racine du paquet dans la configuration de build et appelez son export par défaut.',
    'Import the package root in the build config and call its default export. The returned descriptor states what this extension supplies and which extensions it needs.':
        'Importez la racine du paquet dans la configuration de build et appelez son export par défaut. Le descripteur renvoyé indique ce que fournit cette extension et de quelles extensions elle a besoin.',
    'A native app part': 'Une partie native de l’app',
    'Stable extension name used in diagnostics, `without` and extension commands.':
        'Nom stable de l’extension, utilisé dans les diagnostics, dans `without` et dans les commandes de l’extension.',
    'Absolute package folder for the extension’s files.': 'Dossier absolu du paquet pour les fichiers de l’extension.',
    'Other extensions this one brings. Declare the packages it imports as dependencies.':
        'Autres extensions qu’apporte celle-ci. Déclarez comme dépendances les paquets qu’elle importe.',
    'Platforms where the extension works.': 'Plateformes où l’extension fonctionne.',
    'Options received from the project.': 'Options reçues du projet.',
    'Contributions to a channel opened by another extension. An app opens `app:part`.':
        'Contributions à un canal ouvert par une autre extension. Une app ouvre `app:part`.',
    '`contract` names the version of this API the extension is written for. This crossbind takes versions `13` to `15`. Name the oldest one that has everything the extension uses, so it builds with as many crossbind versions as it can.':
        '`contract` indique la version de cette API pour laquelle l’extension est écrite. Ce crossbind prend en charge les versions `13` à `15`. Indiquez la plus ancienne qui contient tout ce que l’extension utilise, afin qu’elle se compile avec le plus grand nombre possible de versions de crossbind.',
    'The oldest version this crossbind takes.': 'La version la plus ancienne que ce crossbind prend en charge.',
    'Adds `usePage()` and `nativePart()` to the [native code](/reference/extension-api/native/), `assets`, `hybridManifests` and `window.hybrid` to the [Android part](/reference/extension-api/mobile/), `inStore` to [a part](/reference/extension-api/descriptor/#parts) and `output()` to [a command](/reference/extension-api/publishers/#commands).':
        'Ajoute `usePage()` et `nativePart()` au [code natif](/reference/extension-api/native/), `assets`, `hybridManifests` et `window.hybrid` à la [partie Android](/reference/extension-api/mobile/), `inStore` à [une partie](/reference/extension-api/descriptor/#parts) et `output()` à [une commande](/reference/extension-api/publishers/#commands).',
    'Adds `tv` and the Java class `BackHolder` to the [Android part](/reference/extension-api/mobile/), and `optIn: false` to [an output](/reference/extension-api/api/#the-api). The `install` of a [package source](/reference/extension-api/libraries/#package-sources) receives `libraries`, those the project links.':
        'Ajoute `tv` et la classe Java `BackHolder` à la [partie Android](/reference/extension-api/mobile/), et `optIn: false` à [une sortie](/reference/extension-api/api/#the-api). Le `install` d’une [source de paquets](/reference/extension-api/libraries/#package-sources) reçoit `libraries`, les bibliothèques que lie le projet.',
    'On any other version the build stops and says what to update: the extension or crossbind. An extension that also works with versions from before a breaking change lists them, as in `contract: [12, 13]`. To use a newer function only where the host has it, check `#if CROSSBIND_EXTENSION_CONTRACT >= 15` in C++ and `Extension.CONTRACT` in Java. [The contract](/guide/using-extensions/#contract) says which changes raise the version.':
        'Avec toute autre version, le build s’arrête et dit quoi mettre à jour\u00a0: l’extension ou crossbind. Une extension qui fonctionne aussi avec des versions antérieures à un changement incompatible les énumère, comme `contract: [12, 13]`. Pour n’utiliser une fonction plus récente que là où l’hôte la possède, vérifiez `#if CROSSBIND_EXTENSION_CONTRACT >= 15` en C++ et `Extension.CONTRACT` en Java. [Le contrat](/guide/using-extensions/#contract) indique quels changements relèvent la version.',
    'Parts and roles': 'Parties et rôles',
    'Set `roles` to the roles a part implements. If a part takes `tray` only on macOS, other platforms keep the host’s tray. Set `app:part.options` to a JSON value or return one from a function of `{ platform, app, project }`. The native entry reads it through `registry.options()`. A part that updates the app provides `update`. List third-party code in `bundled` so `crossbind licenses` can include it.':
        'Définissez `roles` sur les rôles qu’implémente une partie. Si une partie prend `tray` uniquement sous macOS, les autres plateformes gardent l’icône de la zone de notification de l’hôte. Définissez `app:part.options` sur une valeur JSON ou renvoyez-en une depuis une fonction de `{ platform, app, project }`. Le point d’entrée natif la lit via `registry.options()`. Une partie qui met à jour l’app fournit `update`. Listez le code tiers dans `bundled` pour que `crossbind licenses` puisse l’inclure.',
    'A build for a store that updates its apps itself leaves out an extension whose part has `update`. To have another part there instead, give it as `inStore` beside `update`.':
        'Un build pour un store qui met lui-même ses apps à jour laisse de côté une extension dont la partie a `update`. Pour y avoir une autre partie à la place, donnez-la comme `inStore` à côté de `update`.',
    'Put shared files under `sources` and platform-specific files under `macos`, `linux`, `windows`, `ios` or `android`. A platform may add `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` and `maven` as appropriate. See [mobile parts](/reference/extension-api/mobile/), [native code](/reference/extension-api/native/) and [page requests](/reference/extension-api/page/).':
        'Placez les fichiers partagés sous `sources` et les fichiers propres à chaque plateforme sous `macos`, `linux`, `windows`, `ios` ou `android`. Une plateforme peut ajouter `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` et `maven` selon les besoins. Voir [parties mobiles](/reference/extension-api/mobile/), [code natif](/reference/extension-api/native/) et [requêtes de la page](/reference/extension-api/page/).',
    "On macOS and iOS, `localizedPlist` gives a text of the `plist` in the app’s other languages, as `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. The build writes those of the languages `app({ languages })` lists.":
        "Sur macOS et iOS, `localizedPlist` donne un texte du `plist` dans les autres langues de l’app, comme `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. Le build écrit ceux des langues que liste `app({ languages })`.",
    'In `app:part`, use `ios.swiftPackages` for Swift products pinned to an exact version, `ios.xcodeSources` for Swift files compiled in the app target and `android.strings` for public identifiers in Android resources.':
        'Dans `app:part`, utilisez `ios.swiftPackages` pour les produits Swift à version fixe, `ios.xcodeSources` pour les fichiers Swift compilés dans la cible de l’application et `android.strings` pour les identifiants publics des ressources Android.',
    'Other contributions': 'Autres contributions',
    '[Archives, recipes and package sources](/reference/extension-api/libraries/).':
        '[Archives, recettes et sources de paquets](/reference/extension-api/libraries/).',
    '[Source files and bindings](/reference/extension-api/languages/).':
        '[Fichiers sources et bindings](/reference/extension-api/languages/).',
    '[Build and serve a page](/reference/extension-api/languages/#integrations).':
        '[Compiler et servir une page](/reference/extension-api/languages/#integrations).',
    'Describe a platform’s machines and toolchain.': 'Décrivez les machines et la toolchain d’une plateforme.',
    'Return one command as an array of strings for each step. The step supplies `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (names only), `hasNetwork` and `isHeavy`. For package sources, `step.sourceRoot` gives a stable `{ host, container }` mount that covers the store and the work directory. A persistent runner can use it in place of the separate mounts. The runner decides how to mount tools and whether heavy jobs must take turns. The app extension requires `runner.usesDocker = true` for its local Docker image builds. It can read its own `settings`. These are omitted when serializing the step. A runner that transfers files sets `runner.transfersFiles = true` so package sources must declare the store folders to return. A runner that handles `step.cache` (the local directory and sccache variable names) sets `runner.supportsSccache = true`. An optional `runner.describe(settings, { exec, hasImage })` returns lines for `crossbind doctor`.':
        'Renvoyez une commande sous forme de tableau de chaînes pour chaque étape. L’étape fournit `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (les noms seulement), `hasNetwork` et `isHeavy`. Pour les sources de paquets, `step.sourceRoot` donne un montage stable `{ host, container }` qui couvre le magasin de paquets et le répertoire de travail. Un runner persistant peut l’utiliser à la place des montages séparés. Le runner décide comment monter les outils et si les jobs lourds doivent passer chacun leur tour. L’extension app exige `runner.usesDocker = true` pour ses builds d’images Docker locaux. Le runner peut lire ses propres `settings`. Ils sont omis quand l’étape est sérialisée. Un runner qui transfère des fichiers définit `runner.transfersFiles = true`, si bien que les sources de paquets doivent déclarer les dossiers du magasin à renvoyer. Un runner qui gère `step.cache` (le répertoire local et les noms des variables sccache) définit `runner.supportsSccache = true`. Un `runner.describe(settings, { exec, hasImage })` facultatif renvoie des lignes pour `crossbind doctor`.',
    '[Build files for selected targets](/reference/extension-api/api/).':
        '[Compiler des fichiers pour les cibles sélectionnées](/reference/extension-api/api/).',
    '[Make a distribution file](/reference/extension-api/publishers/#installers).':
        '[Créer un fichier de distribution](/reference/extension-api/publishers/#installers).',
    '[Send files or a project](/reference/extension-api/publishers/).':
        '[Envoyer des fichiers ou un projet](/reference/extension-api/publishers/).',
    '[Add commands](/reference/extension-api/publishers/#commands) under the extension name.':
        '[Ajouter des commandes](/reference/extension-api/publishers/#commands) sous le nom de l’extension.',
    'Declare settings the extension reads on this machine.':
        'Déclarez les paramètres que l’extension lit sur cette machine.',
    'Describe keys the project can manage with `crossbind key`.':
        'Décrivez les clés que le projet peut gérer avec `crossbind key`.',
};
