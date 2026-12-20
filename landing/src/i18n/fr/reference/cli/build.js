// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in French, keyed by its English.
export default {
    'Save a release in a new directory without uploading. Set `CROSSBIND_BUILD_NUMBER` and choose `-p android` or `-p ios`.':
        'Enregistrez une version dans un nouveau dossier sans la téléverser. Définissez `CROSSBIND_BUILD_NUMBER` et choisissez `-p android` ou `-p ios`.',
    'crossbind build': 'crossbind build',
    build: 'build',
    'Build the outputs and platforms selected by the command or the project.':
        'Compilez les sorties et les plateformes que sélectionnent la commande ou le projet.',
    'Build the outputs and platforms selected by the command or the project. The [configuration](/reference/config/crossbind-config/) sets the output folder and the project defaults.':
        'Compilez les sorties et les plateformes que sélectionnent la commande ou le projet. La [configuration](/reference/config/crossbind-config/) définit le dossier de sortie et les valeurs par défaut du projet.',
    'Choose platforms, separated by commas. `host` selects this machine.':
        'Choisissez les plateformes, séparées par des virgules. `host` sélectionne cette machine.',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        'Choisissez une ou plusieurs sorties. Utilisez `-o app` pour sélectionner l’app quand une autre sortie produit la même forme.',
    'Choose architectures, such as `arm64` or `x64`.': 'Choisissez les architectures, comme `arm64` ou `x64`.',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        'Choisissez `st` pour du code monothread ou `mt` pour du code multithread quand la sortie prend en charge les deux.',
    'Select `debug` or `release`.': 'Sélectionnez `debug` ou `release`.',
    'Build dependencies from source. [Clear these builds](/reference/cli/clean-deps/) to use prebuilt archives again.':
        'Compile les dépendances depuis les sources. [Effacez ces builds](/reference/cli/clean-deps/) pour utiliser de nouveau les archives précompilées.',
    'Include JavaScript imports in a browser build when the page resolves them itself. Node always includes imports.':
        'Inclut les imports JavaScript dans un build pour navigateur quand la page les résout elle-même. Node inclut toujours les imports.',
    'For an output with a page, put the bundler’s arguments after `--`. The bundler builds the page first. The output then assembles the application.':
        'Pour une sortie avec une page, placez les arguments du bundler après `--`. Le bundler compile d’abord la page. La sortie assemble ensuite l’application.',
};
