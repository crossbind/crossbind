// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in French, keyed by its English.
export default {
    'Customizing a build': 'Personnaliser un build',
    'Start with one command, then move repeatable choices into the project.':
        'Commencez par une commande, puis déplacez dans le projet les choix qui se répètent.',
    'Start with one command, then move repeatable choices into the project. Look at the [configuration reference](/reference/config/crossbind-config/) for the complete set of settings.':
        'Commencez par une commande, puis déplacez dans le projet les choix qui se répètent. Consultez la [référence de configuration](/reference/config/crossbind-config/) pour l’ensemble des paramètres.',
    'Select one build': 'Sélectionner un build',
    'For a setting that varies with the target, write a function. Return the whole list for that target. A compiler can reuse an object across outputs, so select by platform or build type in `compileFlags`.':
        'Pour un paramètre qui varie selon la cible, écrivez une fonction. Renvoyez la liste complète pour cette cible. Un compilateur peut réutiliser un objet d’une sortie à l’autre\u202f; dans `compileFlags`, sélectionnez donc par plateforme ou par type de build.',
    'Choose dependencies': 'Choisir les dépendances',
    'Install a library with `crossbind add`. To choose a dependency per platform, make `extensions` a function of `{ platform }`. Use `without` to leave out a named extension brought in by another package.':
        'Installez une bibliothèque avec `crossbind add`. Pour choisir une dépendance par plateforme, faites de `extensions` une fonction de `{ platform }`. Utilisez `without` pour écarter une extension nommée qu’apporte un autre paquet.',
    'Change a recipe': 'Modifier une recette',
    'Set [overrides](/reference/config/overrides/) to patch one library in this project. Rebuild after changing the recipe. Use `crossbind clean-deps` to discard locally rebuilt dependencies when you return to the published archives.':
        'Définissez des [remplacements](/reference/config/overrides/) pour patcher une bibliothèque dans ce projet. Recompilez après avoir modifié la recette. Utilisez `crossbind clean-deps` pour écarter les dépendances recompilées localement quand vous revenez aux archives publiées.',
    'Keep the settings separate': 'Garder les paramètres séparés',
    'Use `outDir` for files and `output` for the kind of build. Put C++ options on [cpp()](/reference/extension-options/cpp/), bundler arguments after `--` and runtime options in [initNative](/reference/js/init-native/).':
        'Utilisez `outDir` pour les fichiers et `output` pour le type de build. Placez les options C++ sur [cpp()](/reference/extension-options/cpp/), les arguments du bundler après `--` et les options d’exécution dans [initNative](/reference/js/init-native/).',
};
