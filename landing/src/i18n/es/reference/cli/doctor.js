// The reference's "crossbind doctor" page (src/reference/pages/cli/doctor.js) in Spanish, keyed by its English.
export default {
    'crossbind doctor': 'crossbind doctor',
    doctor: 'doctor',
    'Checks this machine and the project for what a build needs.':
        'Comprueba que este equipo y el proyecto tengan lo que necesita una compilación.',
    "`crossbind doctor` checks this machine and the project for what crossbind's builds need.":
        '`crossbind doctor` comprueba que este equipo y el proyecto tengan lo que necesitan las compilaciones de crossbind.',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'Comprueba que este equipo y el proyecto de la carpeta actual tengan lo que necesitan las compilaciones de crossbind: Node; Docker, o los ejecutores de `RUNNER=REMOTE`; en un Mac, Xcode, CMake y `@crossbind/bridge-tools`; que la configuración y las extensiones del proyecto se carguen; y, en una app, su herramienta, `adb` y lo que necesita cada instalador. Una extensión puede añadir comprobaciones propias, como `@crossbind/extension-conan`, que comprueba el `conan` del `PATH`.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'Cada comprobación imprime una línea: `✓` si se supera, `!` para una advertencia, que detiene algunas compilaciones, o `✗` para un problema, que detiene una compilación, con lo que hay que hacer. Termina con el código de salida 1 si hay un problema. No pregunta nada ni cambia nada, así que también puede ejecutarse en CI; fuera de un proyecto solo comprueba el equipo. Para las tiendas y las claves que firman la app, ejecuta `crossbind app store` y `crossbind app key`.',
};
