// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in German, keyed by its English.
export default {
    'Targets and build state': 'Ziele und Build-Zustand',
    'A platform defines the machines available to a build.':
        'Eine Plattform legt fest, welche Rechner einem Build zur Verfügung stehen.',
    'A platform defines the machines available to a build. An output specifies which of those machines it can use. Crossbind selects their compatible combinations before invoking a tool.':
        'Eine Plattform legt fest, welche Rechner einem Build zur Verfügung stehen. Eine Ausgabe gibt an, welche dieser Rechner sie nutzen kann. crossbind wählt ihre kompatiblen Kombinationen, bevor es ein Tool aufruft.',
    'One target': 'Ein Ziel',
    'The public platform name, such as `macos`.': 'Der öffentliche Plattformname, etwa `macos`.',
    'The architecture or device choice for the platform.': 'Die Architektur oder Gerätewahl für die Plattform.',
    '`st` or `mt`.': '`st` oder `mt`.',
    '`release` by default, or `debug`.': 'Standardmäßig `release`, oder `debug`.',
    'The selected output. A compiler can share an archive across outputs, so `compileFlags` is evaluated without an output.':
        'Die gewählte Ausgabe. Ein Compiler kann ein Archiv über Ausgaben hinweg teilen, daher wird `compileFlags` ohne Ausgabe ausgewertet.',
    'Machine information provided by the platform.': 'Rechnerinformationen, die die Plattform bereitstellt.',
    'Choosing targets': 'Ziele wählen',
    'A project can choose several outputs and platforms. Use `crossbind build -p host` to select the current machine’s platform. Request a single architecture with `-a`.':
        'Ein Projekt kann mehrere Ausgaben und Plattformen wählen. Mit `crossbind build -p host` wählst du die Plattform des aktuellen Rechners. Eine einzelne Architektur forderst du mit `-a` an.',
    'Browser, edge and Node outputs use `wasm`. The default is wasm32 and single-threaded. A multithreaded browser build needs cross-origin isolation.':
        'Browser-, Edge- und Node-Ausgaben nutzen `wasm`. Standard ist wasm32 mit einem einzigen Thread. Ein Browser-Build mit mehreren Threads braucht Cross-Origin-Isolation.',
    Memory64: 'Memory64',
    'Choose `-a wasm64` explicitly when supported by the output and runtime.':
        'Wähle `-a wasm64` ausdrücklich, wenn die Ausgabe und die Laufzeit es unterstützen.',
    WASI: 'WASI',
    'Choose `wasi-cli` for a command or `wasi-http` for an HTTP component on `wasi`.':
        'Wähle `wasi-cli` für einen Befehl oder `wasi-http` für eine HTTP-Komponente auf `wasi`.',
    Android: 'Android',
    'The machines are `arm64`, `x64` and the 32-bit `arm`, which a TV may run alone. A library’s own package builds all three. An app builds `arm` in its package for TVs, and no other output does unless you name it. React Native requests its native module from Gradle.':
        'Die Maschinen sind `arm64`, `x64` und `arm` mit 32 Bit, das auf manchen Fernsehern als Einziges läuft. Das eigene Paket einer Bibliothek baut alle drei. Eine App baut `arm` in ihrem Paket für Fernseher; keine andere Ausgabe tut das, solange du es nicht angibst. React Native fordert sein natives Modul über Gradle an.',
    'Extension context': 'Erweiterungskontext',
    'Read the arguments of your extension callback. The [descriptor](/reference/extension-api/descriptor/) determines which callbacks crossbind calls.':
        'Lies die Argumente des Callbacks deiner Erweiterung. Der [Deskriptor](/reference/extension-api/descriptor/) bestimmt, welche Callbacks crossbind aufruft.',
    '[Project settings](/reference/config/crossbind-config/) apply to the selected target. Extensions receive their own options.':
        '[Projekteinstellungen](/reference/config/crossbind-config/) gelten für das gewählte Ziel. Erweiterungen erhalten ihre eigenen Optionen.',
    Reuse: 'Wiederverwendung',
    'The project’s `.crossbind` folder holds intermediate files. New lists of bound headers can create separate bridge directories. An unchanged header list reuses the same directory.':
        'Der Ordner `.crossbind` des Projekts enthält Zwischendateien. Neue Listen gebundener Header-Dateien können eigene Bridge-Verzeichnisse erzeugen. Eine unveränderte Liste verwendet dasselbe Verzeichnis wieder.',
    'Machine settings': 'Lokale Einstellungen',
    '[Machine settings](/reference/cli/config/) belong to the extensions that declare them.':
        '[Lokale Einstellungen](/reference/cli/config/) gehören den Erweiterungen, die sie deklarieren.',
    'Target-specific settings': 'Zielspezifische Einstellungen',
    'Use [functions of the target](/reference/config/crossbind-config/#target-specs) for flags, environment and data.':
        'Verwende [Funktionen des Ziels](/reference/config/crossbind-config/#target-specs) für Flags, Umgebung und Daten.',
    'Build tools': 'Build-Tools',
    'Use [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) for recipe helpers.':
        'Verwende [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) für Rezept-Hilfsfunktionen.',
    iOS: 'iOS',
    'Use `device` or `simulator` to distinguish the SDKs.': 'Unterscheide die SDKs mit `device` oder `simulator`.',
};
