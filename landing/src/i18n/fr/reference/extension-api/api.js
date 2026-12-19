// The reference's "The api and doctor" page (src/reference/pages/extension-api/api.js) in French, keyed by its English.
export default {
    'Outputs and build services': 'Sorties et services de build',
    'An output declares how to make its files and what kind of file each one is.':
        'Une sortie déclare comment produire ses fichiers et de quel type est chacun d’eux.',
    'An output declares how to make its files and what kind of file each one is. An extension uses the services passed into its callbacks.':
        'Une sortie déclare comment produire ses fichiers et de quel type est chacun d’eux. Une extension utilise les services passés à ses fonctions de rappel.',
    'Output callbacks': 'Fonctions de rappel d’une sortie',
    'The `outputs` map keys are the names selected by `-o`. An output that needs a web page sets `page: true`. The core asks the selected tool for the page before calling `assemble`. A development session serves the page separately.':
        'Les clés de la table `outputs` sont les noms que sélectionne `-o`. Une sortie qui a besoin d’une page web définit `page: true`. Le cœur demande la page à l’outil sélectionné avant d’appeler `assemble`. Une session de développement sert la page séparément.',
    '`build` and `assemble` return a map from produced files to their publication names. A plain name copies files individually into the output directory. Use this for an editable project where Xcode or Gradle adds files. This mode cannot publish symbolic links.':
        '`build` et `assemble` renvoient une table des fichiers produits vers leurs noms de publication. Un simple nom copie les fichiers un par un dans le répertoire de sortie. Utilisez-le pour un projet modifiable auquel Xcode ou Gradle ajoute des fichiers. Ce mode ne peut pas publier de liens symboliques.',
    'An object such as `{ name, form, arch }` publishes the item as a unit. It preserves symbolic links. An unrelated file in an existing directory prevents replacement. Choose this for a self-contained bundle such as a macOS app.':
        'Un objet comme `{ name, form, arch }` publie l’élément comme un tout. Il conserve les liens symboliques. Un fichier étranger dans un répertoire existant empêche le remplacement. Choisissez-le pour un bundle autonome comme une app macOS.',
    'The output’s `product` describes properties such as the app identity. The [publisher](/reference/extension-api/publishers/) receives shared properties once and platform-specific values on each file.':
        'Le `product` de la sortie décrit des propriétés comme l’identité de l’app. L’[éditeur](/reference/extension-api/publishers/) reçoit les propriétés communes une fois et les valeurs propres à chaque plateforme avec chaque fichier.',
    Diagnostics: 'Diagnostic',
    'Use `crossbind doctor` to check the project. A custom command receives its declared arguments and options. Use the supplied `run` service for programs and `settings` for machine settings. Shared build utilities are available from [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).':
        'Utilisez `crossbind doctor` pour vérifier le projet. Une commande personnalisée reçoit ses arguments et options déclarés. Utilisez le service `run` fourni pour les programmes et `settings` pour les paramètres locaux. Les utilitaires de build communs sont disponibles dans [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).',
};
