// The reference's "Override points" page (src/reference/pages/config/overrides.js) in French, keyed by its English.
export default {
    'Changing a build': 'Modifier un build',
    'Use a command option for a single build, a project setting for a repeatable choice and a library override for a dependency.':
        'Utilisez une option de commande pour un seul build, un paramètre du projet pour un choix qui se répète et un remplacement de bibliothèque pour une dépendance.',
    'Select targets': 'Sélectionner les cibles',
    'Measure performance with `-b release`. Debug builds use `-O0` and skip optimization. Explicit selections must have a job to run. A default list can cover several platforms and outputs. See [configuration](/reference/config/crossbind-config/#target).':
        'Mesurez les performances avec `-b release`. Les builds de débogage utilisent `-O0` et sautent l’optimisation. Une sélection explicite doit avoir un job à exécuter. Une liste par défaut peut couvrir plusieurs plateformes et sorties. Voir la [configuration](/reference/config/crossbind-config/#target).',
    'Choose flags per target': 'Choisir les flags par cible',
    'Change a dependency': 'Modifier une dépendance',
    'Each key of `overrides` names an extension. Write the field directly under that key, even for a [recipe](/reference/config/crossbind-build/) field. A function receives the original value in `own` together with the recipe context.':
        'Chaque clé de `overrides` nomme une extension. Écrivez le champ directement sous cette clé, même pour un champ de la [recette](/reference/config/crossbind-build/). Une fonction reçoit la valeur d’origine dans `own`, avec le contexte de la recette.',
    'Changing a recipe, version, native folder, archive type or dependencies requests a source build. Relative override paths start in the project. Relative paths from the original recipe stay relative to its package.':
        'Modifier la recette, la version, le dossier natif, le type d’archive ou les dépendances demande un build depuis les sources. Les chemins relatifs d’un remplacement partent du projet. Les chemins relatifs de la recette d’origine restent relatifs à son paquet.',
    Defaults: 'Valeurs par défaut',
    'Omit a setting to keep the extension’s default. In a function setting, return `null` to leave the target unchanged. Use [crossbind config](/reference/cli/config/) to set the runner for this machine.':
        'Omettez un paramètre pour garder la valeur par défaut de l’extension. Dans un paramètre fonction, renvoyez `null` pour laisser la cible inchangée. Utilisez [crossbind config](/reference/cli/config/) pour définir le runner de cette machine.',
    Source: 'Code source',
};
