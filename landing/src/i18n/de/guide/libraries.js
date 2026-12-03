// The guide's "crossbind ports" page (src/guide/pages/libraries.js) in German, keyed by its English.
export default {
    'crossbind ports': 'crossbind-Ports',
    'Use a prebuilt C or C++ library from npm: install it per platform, list it, import its headers.':
        'Nutze eine vorkompilierte C- oder C++-Bibliothek von npm: Installiere sie je Plattform, trage sie ein, importiere ihre Header-Dateien.',
    "16 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. Install the package for each platform you target, list it in `crossbind.config.js` and import the library's own headers.":
        '16 native Bibliotheken sind als vorkompilierte npm-Pakete veröffentlicht: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF und weitere. Installiere das Paket für jede Zielplattform, trage es in `crossbind.config.js` ein und importiere die eigenen Header-Dateien der Bibliothek.',
    'Install, list, import': 'Installieren, eintragen, importieren',
    'Install the package for your platform and list its config in `dependencies`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        'Installiere das Paket für deine Plattform und trage seine Konfiguration in `dependencies` ein. Dein Build kompiliert nur die Bindings für die Header-Dateien, die du importierst, und linkt die vorkompilierte Bibliothek.',
    "The path after `@crossbind/port-gdal/` is relative to the library's include folder: `@crossbind/port-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/bindings/#imports).":
        'Der Pfad nach `@crossbind/port-gdal/` ist relativ zum Include-Ordner der Bibliothek: `@crossbind/port-gdal/gdal.h` ist das eigene `gdal.h` von GDAL. Nur was du importierst, wird verfügbar; siehe [was die Header-Datei einer Bibliothek verfügbar macht](/guide/bindings/#imports).',
    'Meta package and platform variants': 'Metapaket und Plattformvarianten',
    'Each library is a family. The meta package, `@crossbind/port-gdal`, holds the recipe and the license metadata and gives the name you import headers by; every platform package depends on it. Install and list the platform packages you build for: each build links the one for its target. A React Native app lists two:':
        'Jede Bibliothek ist eine Familie. Das Metapaket, `@crossbind/port-gdal`, enthält das Rezept und die Lizenzmetadaten und gibt den Namen vor, unter dem du Header-Dateien importierst; jedes Plattformpaket hängt von ihm ab. Installiere die Plattformpakete, für die du baust, und trage sie ein: Jeder Build linkt das für sein Ziel. Eine React-Native-App trägt zwei ein:',
    'The recipe, the license metadata and the header name. Installed with every variant.':
        'Das Rezept, die Lizenzmetadaten und der Name für die Header-Dateien. Wird mit jeder Variante installiert.',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'wasm32-Bibliotheken, `st` und `mt`, für den Browser, Node.js und Edge-Laufzeitumgebungen.',
    'arm64-v8a and x86_64 libraries, for [React Native](/guide/react-native/).':
        'Bibliotheken für arm64-v8a und x86_64, für [React Native](/guide/react-native/).',
    'Device and simulator libraries as an xcframework, for [React Native](/guide/react-native/).':
        'Bibliotheken für Gerät und Simulator als xcframework, für [React Native](/guide/react-native/).',
    'arm64 and x64 libraries, for [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        'Bibliotheken für arm64 und x64, für [Node.js-Add-ons](/guide/node/#addon), [Electron](/guide/electron/) und [native ausführbare Dateien](/guide/executables/#native).',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        '`wasm32-wasip3`-Bibliotheken, für Befehle und Komponenten unter [WASI](/guide/executables/#wasi).',
    'Prebuilt Node-API addons: Node.js with nothing to build.':
        'Vorkompilierte Node-API-Add-ons: Node.js, ohne etwas zu bauen.',
    'The upstream command-line tools, as npm commands that run on wasmtime.':
        'Die Kommandozeilen-Tools des Upstream-Projekts als npm-Befehle, die auf wasmtime laufen.',
    Licenses: 'Lizenzen',
    "A port's npm `license` field is the wrapped library's license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/guide/cli/#licenses)).":
        'Das npm-Feld `license` eines Ports ist die Lizenz der Bibliothek, die er verpackt, und jedes Plattformpaket liefert ihren Lizenztext als `LICENSE` aus (das von GDAL auch die der Bibliotheken, die es einkompiliert, in `dist/licenses/`). Pakete enthalten keine Datei mit Lizenzhinweisen und keine SBOM: Schreibe sie für das, was dein Build linkt, mit `crossbind licenses --notices --sbom`, das auch Copyleft-Lizenzen wie die LGPL von GEOS und libiconv kennzeichnet ([CLI](/guide/cli/#licenses)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing/).':
        'Deine eigene Bibliothek kann genauso ausgeliefert werden: siehe [Pakete veröffentlichen](/guide/publishing/).',
    'The catalog': 'Der Katalog',
    "[The catalog](/ports/) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[Der Katalog](/ports/) listet jede Bibliothek mit ihrer Upstream-Version und Lizenz auf. Die Seite jeder Bibliothek enthält die Installationsbefehle für jede Plattform und, wo vorhanden, Live-Apps, die im Browser laufen, ausgearbeitete Beispiele und Kommandozeilen-Tools.',
    'Nothing to build': 'Nichts zu bauen',
    'Two kinds of package need no crossbind build. Every port has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} ports, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'Zwei Arten von Paketen brauchen keinen crossbind-Build. Jeder Port hat ein `-standalone-napi`-Paket für Node.js: npm installiert das vorkompilierte Add-on für deinen Rechner, und das Paket exportiert jede Funktion, Klasse und Konstante der öffentlichen Header-Dateien ([Node.js](/guide/node/#addon)). Für {count} Ports veröffentlicht ein `-standalone-wasi`-Paket die Kommandozeilen-Tools des Upstream-Projekts als npm-Befehle (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`), die auf wasmtime laufen ([Ausführbare Dateien](/guide/executables/#tools)). Beide liefern eine SBOM und ein `license`-Feld mit, das alles Eingelinkte abdeckt.',
    'Rebuilding from source': 'Aus dem Quellcode neu bauen',
    "To change a port's version, a flag or a patch, add `crossbind.overrides.js` next to your config. crossbind then rebuilds that dependency from source into `.crossbind/deps/` for each platform you build, and links it instead.":
        'Um die Version, ein Flag oder einen Patch eines Ports zu ändern, lege `crossbind.overrides.js` neben deine Konfiguration. crossbind baut diese Abhängigkeit dann für jede Plattform, für die du baust, aus dem Quellcode nach `.crossbind/deps/` neu und linkt sie an Stelle des Ports.',
    '`crossbind build --rebuild-deps <names>` rebuilds once without the file. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`crossbind build --rebuild-deps <names>` baut einmalig ohne die Datei neu. iOS übernimmt Überschreibungen bei `pod install`, daher führe es erneut aus, nachdem du sie geändert hast.',
};
