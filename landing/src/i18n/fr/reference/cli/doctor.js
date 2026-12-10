// The reference's "crossbind doctor" page (src/reference/pages/cli/doctor.js) in French, keyed by its English.
export default {
    'crossbind doctor': 'crossbind doctor',
    doctor: 'doctor',
    'Checks this machine and the project for what a build needs.':
        'Vérifie que cette machine et le projet ont ce dont un build a besoin.',
    "`crossbind doctor` checks this machine and the project for what crossbind's builds need.":
        '`crossbind doctor` vérifie que cette machine et le projet ont ce dont les builds de crossbind ont besoin.',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'Vérifie que cette machine et le projet du dossier courant ont ce dont les builds de crossbind ont besoin\u00a0: Node\u202f; Docker, ou les runners de `RUNNER=REMOTE`\u202f; sur un Mac, Xcode, CMake et `@crossbind/bridge-tools`\u202f; que la configuration et les extensions du projet se chargent\u202f; et, pour une app, son outil, `adb` et ce dont chaque installateur a besoin. Une extension peut ajouter ses propres vérifications\u202f; par exemple, `@crossbind/extension-conan` vérifie le `conan` du `PATH`.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'Chaque vérification affiche une ligne\u00a0: `✓` quand elle réussit, `!` pour un avertissement, qui arrête certains builds, ou `✗` pour un problème, qui arrête un build, avec ce qu’il faut faire. La commande se termine avec le code de sortie 1 en cas de problème. Elle ne demande rien et ne modifie rien, donc la CI peut aussi l’exécuter\u202f; hors d’un projet, elle ne vérifie que la machine. Pour les stores et les clés qui signent l’app, lancez `crossbind app store` et `crossbind app key`.',
};
