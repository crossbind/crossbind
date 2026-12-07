// The cpp extension's page, its README (extensions/cpp/README.md), in German, keyed by its English.
export default {
    cpp: 'cpp',
    'C and C++ headers, as crossbind binds them through SWIG, with the settings a library gives its own.':
        'C- und C++-Header-Dateien, wie crossbind sie über SWIG bindet, mit den Einstellungen, die eine Bibliothek ihren eigenen gibt.',
    npm: 'npm',
    Source: 'Quelle',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes where the project's headers are and what it binds:":
        'Das installiert sie mit dem Paketmanager des Projekts und listet sie in `crossbind.config.js`, wo sie aufnimmt, wo die Header-Dateien des Projekts liegen und was es bindet:',
    "A library that ships headers brings it from its own `crossbind.extension.js`, with what SWIG needs to read them, which reaches that library's headers alone: a project that imports only its libraries' headers installs nothing.":
        'Eine Bibliothek, die Header-Dateien ausliefert, bringt sie aus ihrer eigenen `crossbind.extension.js` mit, zusammen mit dem, was SWIG zum Lesen dieser Dateien braucht, und das gilt nur für die Header-Dateien dieser Bibliothek: Ein Projekt, das nur die Header-Dateien seiner Bibliotheken importiert, installiert nichts.',
    Use: 'Verwendung',
    "The project's own headers bind every function and class, a library's header what the app imports of it, and a SWIG module (`.i`) beside a header what it says. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) lists every setting, and [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) what binds.":
        'Die eigenen Header-Dateien des Projekts binden jede Funktion und Klasse, die Header-Datei einer Bibliothek das, was die App aus ihr importiert, und ein SWIG-Modul (`.i`) neben einer Header-Datei das, was es vorgibt. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) listet jede Einstellung auf, [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) das, was gebunden wird.',
    Platforms: 'Plattformen',
    "Every platform crossbind builds. On a Mac, `@crossbind/bridge-tools` runs SWIG and the preprocessor for every bridge but Android's, and the toolchain images run them for the rest. `crossbind doctor` checks that the bridge tools load.":
        'Jede Plattform, für die crossbind baut. Auf einem Mac führt `@crossbind/bridge-tools` SWIG und den Präprozessor für jede Bridge außer der von Android aus, und die Toolchain-Images führen sie für den Rest aus. `crossbind doctor` prüft, dass die Bridge-Tools laden.',
};
