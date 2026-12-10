// The reference's "crossbind doctor" page (src/reference/pages/cli/doctor.js) in German, keyed by its English.
export default {
    'crossbind doctor': 'crossbind doctor',
    doctor: 'doctor',
    'Checks this machine and the project for what a build needs.':
        'Prüft diesen Rechner und das Projekt auf das, was ein Build braucht.',
    "`crossbind doctor` checks this machine and the project for what crossbind's builds need.":
        '`crossbind doctor` prüft diesen Rechner und das Projekt auf das, was die Builds von crossbind brauchen.',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'Prüft, ob dieser Rechner und das Projekt im aktuellen Ordner haben, was die Builds von crossbind brauchen: Node; Docker oder die Runner von `RUNNER=REMOTE`; auf einem Mac Xcode, CMake und `@crossbind/bridge-tools`; ob sich die Konfiguration und die Erweiterungen des Projekts laden lassen; und bei einer App ihr Tool, `adb` und was jeder Installer braucht. Eine Erweiterung kann eigene Prüfungen hinzufügen; so prüft `@crossbind/extension-conan` das `conan` im `PATH`.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'Jede Prüfung gibt eine Zeile aus: `✓`, wenn sie bestanden ist, `!` für eine Warnung, an der manche Builds scheitern, oder `✗` für ein Problem, an dem ein Build scheitert, jeweils mit dem, was zu tun ist. Bei einem Problem endet der Befehl mit dem Exit-Code 1. Er fragt nichts und ändert nichts, daher läuft er auch in CI; außerhalb eines Projekts prüft er nur den Rechner. Für die Stores und die Schlüssel, die die App signieren, führe `crossbind app store` und `crossbind app key` aus.',
};
