// The reference's "crossbind doctor" page (src/reference/pages/cli/doctor.js) in Italian, keyed by its English.
export default {
    'crossbind doctor': 'crossbind doctor',
    doctor: 'doctor',
    'Checks this machine and the project for what a build needs.':
        'Controlla che questa macchina e il progetto abbiano ciò che serve a una build.',
    "`crossbind doctor` checks this machine and the project for what crossbind's builds need.":
        '`crossbind doctor` controlla che questa macchina e il progetto abbiano ciò che serve alle build di crossbind.',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'Controlla che questa macchina e il progetto della cartella corrente abbiano ciò che serve alle build di crossbind: Node; Docker, o i runner di `RUNNER=REMOTE`; su un Mac, Xcode, CMake e `@crossbind/bridge-tools`; che la configurazione e le estensioni del progetto si carichino; e per un’app, il suo strumento, `adb` e ciò che serve a ciascun installer. Un’estensione può aggiungere controlli propri: ad esempio `@crossbind/extension-conan` controlla il `conan` nel `PATH`.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'Ogni controllo stampa una riga: `✓` se è superato, `!` per un avviso, che ferma alcune build, o `✗` per un problema, che ferma una build, con ciò che c’è da fare. Termina con il codice di uscita 1 se c’è un problema. Non chiede nulla e non cambia nulla, quindi può girare anche in CI; fuori da un progetto controlla solo la macchina. Per gli store e le chiavi che firmano l’app, esegui `crossbind app store` e `crossbind app key`.',
};
