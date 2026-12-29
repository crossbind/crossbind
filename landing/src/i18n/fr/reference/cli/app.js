// The reference's "crossbind app" page (src/reference/pages/cli/app.js) in French, keyed by its English.
export default {
    "VR previews in crossbind Lab":
        "Aperçus en VR dans crossbind Lab",
    "In hybrid builds, **Open in window** blocks `openxr.*` calls. **Open with VR** allows only the verified project to make those calls while its preview is open. After `session.end()` the project can start another session. After pressing Back in VR, reopen the project from Lab to grant access again.":
        "Dans les builds hybrides, **Ouvrir dans une fenêtre** bloque les appels à `openxr.*`. Avec **Ouvrir avec la VR**, seul le projet vérifié peut effectuer ces appels tant que son aperçu reste ouvert. Après `session.end()`, le projet peut démarrer une autre session. Si vous appuyez sur Retour en VR, rouvrez le projet depuis Lab pour lui redonner accès.",
    "Override Lab detection with `window`, `vr` or `hybrid`.":
        "Forcez `window`, `vr` ou `hybrid` dans Lab.",
    'Add this option to `app preview --web --snapshot <id>` to print a private browser link. The recipient needs their own project key with `snapshots:read` permission. The browser displays the offline web build in a sandbox. For the local simulator, omit `--link`.':
        'Ajoutez cette option à `app preview --web --snapshot <id>` pour afficher un lien privé. Le destinataire doit utiliser sa propre clé de projet avec l’autorisation `snapshots:read`. Le navigateur affiche la version web hors ligne dans un environnement isolé. Pour le simulateur local, omettez `--link`.',
    'Use `crossbind app preview --web` or `crossbind app dev --web` to simulate native controls in a browser without signing in. It uses the web build on 127.0.0.1 and excludes `--cloud` and `--remove`. Check appearance and system features with `app dev`.':
        'Utilisez `crossbind app preview --web` ou `crossbind app dev --web` pour simuler les contrôles natifs dans un navigateur sans vous connecter. La commande sert la version web sur 127.0.0.1 et ne prend en charge ni `--cloud` ni `--remove`. Vérifiez l’apparence et les fonctions système avec `app dev`.',
    'With `app preview --web`, open a trusted build from `crossbind cloud previews`. You need `snapshots:read` access. The build must work offline with `index.html` at the root. The CLI serves it from memory on a fresh local port. Omit `--host` and `--port`.':
        'Avec `app preview --web`, ouvrez une version de confiance répertoriée par `crossbind cloud previews`. Vous devez disposer de l’autorisation `snapshots:read`. La version doit fonctionner hors ligne et contenir `index.html` à la racine. La CLI la sert depuis la mémoire sur un nouveau port local. Omettez `--host` et `--port`.',
    'For `--snapshot`, supply both IDs or set `CROSSBIND_WORKSPACE` and `CROSSBIND_PROJECT`.':
        'Pour `--snapshot`, indiquez les deux identifiants ou définissez `CROSSBIND_WORKSPACE` et `CROSSBIND_PROJECT`.',
    'Upload the directory saved by `--stage-package` without rebuilding. Specify one store and platform.':
        'Téléversez le dossier enregistré avec `--stage-package` sans recompiler. Indiquez une seule boutique et une seule plateforme.',
    'Stop `release` if the latest tested build has a different number. Send Google Play listing changes separately with `store --send`.':
        'Si le dernier build testé porte un autre numéro, `release` s’arrête. Envoyez les modifications de la fiche Google Play séparément avec `store --send`.',
    'Use `store` to check this build in Google Play production or App Store review.':
        'Utilisez `store` pour vérifier l’état de ce build en production sur Google Play ou en évaluation sur l’App Store.',
    'crossbind app': 'crossbind app',
    app: 'app',
    'Run an app during development or share a preview.':
        'Exécutez une app pendant le développement ou partagez un aperçu.',
    "Run an app during development or share a preview. Install [the app extension](/guide/apps/) and select `output: 'app'`. Linux, Windows and Android builds use Docker by default. Build a distributable app with [crossbind build](/reference/cli/build/).":
        "Exécutez une app pendant le développement ou partagez un aperçu. Installez [l’extension app](/guide/apps/) et sélectionnez `output: 'app'`. Les builds Linux, Windows et Android utilisent Docker par défaut. Compilez une app distribuable avec [crossbind build](/reference/cli/build/).",
    Commands: 'Commandes',
    'Serve the page, open the app and watch for changes. A failed rebuild keeps the last working version open.':
        'Sert la page, ouvre l’app et surveille les modifications. Un nouveau build qui échoue laisse ouverte la dernière version fonctionnelle.',
    'Build the project that `crossbind build -p ios` or `-p android` wrote and open the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page console appears in the terminal, and the command ends when the app ends.':
        'Compile le projet écrit par `crossbind build -p ios` ou `-p android` et ouvre l’app dans le Simulator iOS, sur un iPhone ou un iPad avec `-a device` ou sur l’appareil Android connecté, avec sa propre page et sans serveur de développement. La console de la page s’affiche dans le terminal, et la commande se termine quand l’app se termine.',
    'Run `crossbind app preview` to open a preview in the crossbind app. Use `--cloud` for a cloud preview.':
        'Exécutez `crossbind app preview` pour ouvrir un aperçu dans l’app crossbind. Utilisez `--cloud` pour un aperçu dans le cloud.',
    'List the key types. Use `crossbind key create <name>` to generate a key.':
        'Liste les types de clés. Utilisez `crossbind key create <name>` pour générer une clé.',
    'Build, package and send files to the selected stores. List store names separated by commas. A store receives each group of files in one call with a single version.':
        'Compile, empaquette et envoie des fichiers vers les stores sélectionnés. Listez les noms des stores séparés par des virgules. Un store reçoit chaque groupe de fichiers en un seul appel, avec une seule version.',
    'Release the pending version in the selected stores. A store must provide a release action. `crossbind release app-store` sends the newest TestFlight build to App Review. `crossbind release microsoft-store` sends the submission to certification.':
        'Publie la version en attente dans les stores sélectionnés. Le store doit fournir une action de publication. `crossbind release app-store` envoie le build TestFlight le plus récent à App Review. `crossbind release microsoft-store` envoie la soumission en certification.',
    "Build and sign an update of the app's page for one platform. Installed apps get it from the `pageUrl` of `updater()`.":
        'Compile et signe une mise à jour de la page de l’app pour une plateforme. Les apps installées la récupèrent depuis la `pageUrl` de `updater()`.',
    'Upload the updates that `updater build` made to the bucket that `uploadTo` of `updater()` names.':
        'Envoie les mises à jour créées par `updater build` dans le bucket qu’indique `uploadTo` dans `updater()`.',
    'Prepare a store page. Use `--send` to submit it.':
        'Prépare la page d’un store. Utilisez `--send` pour la soumettre.',
    Options: 'Options',
    'Choose platforms, separated by commas. `host` selects this machine.':
        'Choisissez les plateformes, séparées par des virgules. `host` sélectionne cette machine.',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        'Choisissez une ou plusieurs sorties. Utilisez `-o app` pour sélectionner l’app quand une autre sortie produit la même forme.',
    'Choose architectures, such as `arm64` or `x64`.': 'Choisissez les architectures, comme `arm64` ou `x64`.',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        'Choisissez `st` pour du code monothread ou `mt` pour du code multithread quand la sortie prend en charge les deux.',
    'Choose a connected iPhone or iPad by name when several are connected. Use `-a device` for a physical iOS device.':
        'Choisissez par son nom un iPhone ou un iPad connecté quand plusieurs le sont. Utilisez `-a device` pour un appareil iOS physique.',
    'Choose the host for the development or preview server.':
        'Choisissez l’hôte du serveur de développement ou d’aperçu.',
    'Choose its port.': 'Choisissez son port.',
    'Remove a preview.': 'Supprimez un aperçu.',
    'Use crossbind cloud for a preview.': 'Utilisez crossbind cloud pour un aperçu.',
    'Select the Google Play track on upload, for example `internal`.':
        'Sélectionnez le canal Google Play à l’envoi, par exemple `internal`.',
    'Select the testing channel on upload: `edge`, `beta` or `candidate` in the Snap Store, `alpha`, `beta`, `rc` or one of your own in the Meta Horizon Store.':
        'Sélectionnez le canal de test à l’envoi\u00a0: `edge`, `beta` ou `candidate` sur le Snap Store, `alpha`, `beta`, `rc` ou l’un des vôtres sur le Meta Horizon Store.',
    'Limit the release where the store supports a staged rollout. For example, `--rollout 10%` requests ten percent.':
        'Limitez la publication là où le store prend en charge un déploiement progressif. Par exemple, `--rollout 10%` demande dix pour cent.',
    'Send the store page.': 'Soumettez la page du store.',
    'Open an app that `app open` built earlier instead of building it again.':
        'Ouvrez une app que `app open` a compilée auparavant, sans la recompiler.',
    'Require this app id. If the app has another, nothing is installed or removed.':
        'Exigez que l’app ait cet ID. Si elle en a un autre, rien n’est installé ni supprimé.',
    'Remove the app and its data before installing it.':
        'Supprimez l’app et ses données avant de l’installer.',
    "Write the app's id, the device and the app's path to this file once the app is open.":
        'Écrivez l’ID de l’app, l’appareil et le chemin de l’app dans ce fichier une fois l’app ouverte.',
    'Page tool': 'Outil de la page',
    "crossbind chooses the page tool from the config files in the project root. If it finds more than one, set `page` to the tool name, for example `page: 'webpack'`. To select Rspack or Rolldown, include its config file.":
        "crossbind choisit l’outil de la page d’après les fichiers de configuration à la racine du projet. S’il en trouve plusieurs, définissez `page` sur le nom de l’outil, par exemple `page: 'webpack'`. Pour sélectionner Rspack ou Rolldown, incluez son fichier de configuration.",
    Tool: 'Outil',
    Rolldown: 'Rolldown',
    "For a custom script, set `page` to the command and its arguments, for example `page: ['node', 'build.mjs']` for esbuild or `page: ['bun', 'build.ts']` for Bun. For scripts, Rollup and Rolldown, crossbind serves the page itself and reruns the command on edits.":
        "Pour un script personnalisé, définissez `page` sur la commande et ses arguments, par exemple `page: ['node', 'build.mjs']` pour esbuild ou `page: ['bun', 'build.ts']` pour Bun. Pour les scripts, Rollup et Rolldown, crossbind sert lui-même la page et relance la commande à chaque modification.",
    "Pass page arguments after `--`. If the page and app folders overlap, set `outDir: 'release'` in crossbind.config.js and keep the page in `dist`.":
        "Passez les arguments de la page après `--`. Si les dossiers de la page et de l’app se chevauchent, définissez `outDir: 'release'` dans crossbind.config.js et gardez la page dans `dist`.",
};
