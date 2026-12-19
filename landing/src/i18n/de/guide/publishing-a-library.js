// The guide's "Publishing packages" page (src/guide/pages/publishing-a-library.js) in German, keyed by its English.
export default {
    'Publishing packages': 'Pakete veröffentlichen',
    'A library package exports its descriptor from the package root.':
        'Ein Bibliothekspaket exportiert seinen Deskriptor aus dem Stammordner des Pakets.',
    'A library package exports its descriptor from the package root. A project installs it for the build and lists the extension in its config.':
        'Ein Bibliothekspaket exportiert seinen Deskriptor aus dem Stammordner des Pakets. Ein Projekt installiert es für den Build und listet die Erweiterung in seiner Konfiguration auf.',
    'Choose the package layout': 'Paketaufbau wählen',
    'Start with `npm create crossbind@beta -- my-lib Library Prebuilt` for a prebuilt library. Use one package if the source and supported architectures fit together. For large archives, put the descriptor in a base package and list [platform packages](/reference/extension-api/libraries/#libraries) in `library.packages`.':
        'Beginne für eine vorkompilierte Bibliothek mit `npm create crossbind@beta -- my-lib Library Prebuilt`. Verwende ein einziges Paket, wenn die Quelle und die Archive aller unterstützten Architekturen hineinpassen. Lege bei großen Archiven den Deskriptor in ein Basispaket und liste [Plattformpakete](/reference/extension-api/libraries/#libraries) in `library.packages` auf.',
    'Write the descriptor': 'Den Deskriptor schreiben',
    'Declare the packages the descriptor imports as dependencies. Set `type` to `module`, export `./index.js` and include the `crossbind-extension` keyword. Include the headers and archives in the published files. Install build tools as development dependencies.':
        'Deklariere die Pakete, die der Deskriptor importiert, als Abhängigkeiten. Setze `type` auf `module`, exportiere `./index.js` und füge das Schlüsselwort `crossbind-extension` hinzu. Nimm die Header-Dateien und Archive in die veröffentlichten Dateien auf. Installiere Build-Tools als Entwicklungsabhängigkeiten.',
    'Build and try it': 'Bauen und ausprobieren',
    'Use `npm pack` to make a tarball. In a clean consumer, run `crossbind add ./paper-1.0.0.tgz` and call one of its functions. Check every architecture you intend to publish.':
        'Erstelle mit `npm pack` einen Tarball. Führe in einem sauberen Projekt, das die Bibliothek nutzt, `crossbind add ./paper-1.0.0.tgz` aus und rufe eine ihrer Funktionen auf. Prüfe jede Architektur, die du veröffentlichen willst.',
    'Platform packages': 'Plattformpakete',
    'The base package tells crossbind where each platform’s archives are available. Build each platform package before packing it. The iOS build links the archives for the requested SDK through the React Native module.':
        'Das Basispaket sagt crossbind, wo die Archive jeder Plattform liegen. Baue jedes Plattformpaket, bevor du es packst. Der iOS-Build linkt die Archive für das angeforderte SDK über das React-Native-Modul.',
    'Building upstream sources': 'Upstream-Quellen bauen',
    'A [recipe](/reference/config/crossbind-build/) can download, verify and patch a source archive. Pin the upstream version with `nativeVersion` and the download with `sha256`.':
        'Ein [Rezept](/reference/config/crossbind-build/) kann ein Quellarchiv herunterladen, prüfen und patchen. Lege die Upstream-Version mit `nativeVersion` und den Download mit `sha256` fest.',
    'Native dependencies': 'Native Abhängigkeiten',
    'Declare the extension dependencies and their npm packages together. The resolved dependency graph determines build order and which archives a consumer links.':
        'Deklariere die Erweiterungsabhängigkeiten und ihre npm-Pakete zusammen. Der aufgelöste Abhängigkeitsgraph bestimmt die Build-Reihenfolge und welche Archive ein nutzendes Projekt linkt.',
    Licenses: 'Lizenzen',
    'Ship the upstream license, identify the source revision and include notices for bundled code. [Check the licenses](/reference/cli/licenses/) in a consumer build before publishing.':
        'Liefere die Upstream-Lizenz mit, gib die Quellrevision an und füge Lizenzhinweise für mitgelieferten Code hinzu. [Prüfe die Lizenzen](/reference/cli/licenses/) vor dem Veröffentlichen im Build eines nutzenden Projekts.',
    'Rust crates': 'Rust-Crates',
    "A package that ships a Rust crate lists `rust({ crate: '.' })` in the descriptor. Include its sources and Cargo.toml so consumers can generate bindings.":
        "Ein Paket, das ein Rust-Crate ausliefert, listet `rust({ crate: '.' })` im Deskriptor auf. Nimm seine Quellen und die Cargo.toml auf, damit nutzende Projekte Bindings generieren können.",
};
