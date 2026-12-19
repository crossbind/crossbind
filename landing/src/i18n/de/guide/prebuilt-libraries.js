// The guide's "Prebuilt libraries" page (src/guide/pages/prebuilt-libraries.js) in German, keyed by its English.
export default {
    'Prebuilt libraries': 'Vorkompilierte Bibliotheken',
    'Use a prebuilt C or C++ library from npm: add it, import its headers.':
        'Eine vorkompilierte C- oder C++-Bibliothek von npm nutzen: hinzufügen, ihre Header-Dateien importieren.',
    "16 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. `crossbind add` installs one with its package for each platform you build and lists it in `crossbind.config.js`; then import the library's own headers.":
        '16 native Bibliotheken sind als vorkompilierte npm-Pakete veröffentlicht: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF und mehr. `crossbind add` installiert eine mit ihrem Paket für jede Plattform, die du baust, und listet sie in `crossbind.config.js`; dann importierst du die eigenen Header-Dateien der Bibliothek.',
    'Add, import': 'Hinzufügen, importieren',
    '`crossbind add` installs the library with its packages for the platforms the project builds, the web, Android and iOS unless `-p` names others, and lists it in `extensions`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        '`crossbind add` installiert die Bibliothek mit ihren Paketen für die Plattformen, die das Projekt baut, Web, Android und iOS, sofern `-p` keine anderen nennt, und listet sie in `extensions`. Dein Build kompiliert nur die Bindings für die Header-Dateien, die du importierst, und linkt die vorkompilierte Bibliothek.',
    "The path after `@crossbind/extension-gdal/` is relative to the library's include folder: `@crossbind/extension-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/cpp/#imports).":
        'Der Pfad nach `@crossbind/extension-gdal/` ist relativ zum Include-Ordner der Bibliothek: `@crossbind/extension-gdal/gdal.h` ist das eigene `gdal.h` von GDAL. Nur was du importierst, wird verfügbar; siehe [was die Header-Datei einer Bibliothek verfügbar macht](/guide/cpp/#imports).',
    'Meta package and platform variants': 'Metapaket und Plattformvarianten',
    'Each library is a family. The meta package, `@crossbind/extension-gdal`, holds the recipe and the license metadata, gives the name you import headers by and is what your config lists; every platform package depends on it. Each build links the platform package of its target: `-p` installs those of other platforms, and a build for a platform whose package is missing stops, naming it.':
        'Jede Bibliothek ist eine Familie. Das Metapaket, `@crossbind/extension-gdal`, enthält das Rezept und die Lizenz-Metadaten, gibt den Namen, über den du Header-Dateien importierst, und ist das, was deine Konfiguration listet; jedes Plattformpaket hängt davon ab. Jeder Build linkt das Plattformpaket seines Ziels: `-p` installiert die anderer Plattformen, und ein Build für eine Plattform, deren Paket fehlt, stoppt und nennt es.',
    'The recipe, the license metadata, the header name and what your config lists. Installed with every variant.':
        'Das Rezept, die Lizenz-Metadaten, der Name der Header-Dateien und das, was deine Konfiguration listet. Wird mit jeder Variante installiert.',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'wasm32-Bibliotheken, `st` und `mt`, für den Browser, Node.js und Edge-Laufzeitumgebungen.',
    'arm64-v8a and x86_64 libraries, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        'Bibliotheken für arm64-v8a und x86_64, für [Apps](/guide/apps/) und [React Native](/guide/react-native/).',
    'Device and simulator libraries, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        'Bibliotheken für Gerät und Simulator, für [Apps](/guide/apps/) und [React Native](/guide/react-native/).',
    'arm64 and x64 libraries, for [Apps](/guide/apps/) (all but `-linuxmusl`), [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        'Bibliotheken für arm64 und x64, für [Apps](/guide/apps/) (außer `-linuxmusl`), [Node.js-Add-ons](/guide/node/#addon), [Electron](/guide/electron/) und [native ausführbare Dateien](/guide/executables/#native).',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        '`wasm32-wasip3`-Bibliotheken, für Befehle und Komponenten unter [WASI](/guide/executables/#wasi).',
    'Prebuilt Node-API addons: Node.js with nothing to build.':
        'Vorkompilierte Node-API-Add-ons: Node.js, ohne etwas zu bauen.',
    'The upstream command-line tools, as npm commands that run on wasmtime.':
        'Die Kommandozeilen-Tools des Upstream-Projekts als npm-Befehle, die auf wasmtime laufen.',
    Licenses: 'Lizenzen',
    "A library's npm `license` field is its upstream license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/reference/cli/licenses/)).":
        'Das npm-Feld `license` einer Bibliothek ist ihre Upstream-Lizenz, und jedes Plattformpaket liefert ihren Lizenztext als `LICENSE` aus (das von GDAL auch die der Bibliotheken, die es einkompiliert, in `dist/licenses/`). Pakete enthalten keine Datei mit Lizenzhinweisen und keine SBOM: Schreibe sie für das, was dein Build linkt, mit `crossbind licenses --notices --sbom`, das auch Copyleft-Lizenzen wie die LGPL von GEOS und libiconv kennzeichnet ([CLI](/reference/cli/licenses/)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing-a-library/).':
        'Deine eigene Bibliothek kann genauso ausgeliefert werden: siehe [Pakete veröffentlichen](/guide/publishing-a-library/).',
    'The catalog': 'Der Katalog',
    "[The catalog](/extensions/#libraries) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[Der Katalog](/extensions/#libraries) listet jede Bibliothek mit ihrer Upstream-Version und Lizenz auf. Die Seite jeder Bibliothek enthält die Installationsbefehle für jede Plattform und, wo vorhanden, Live-Apps, die im Browser laufen, ausgearbeitete Beispiele und Kommandozeilen-Tools.',
    'Nothing to build': 'Nichts zu bauen',
    'Two kinds of package need no crossbind build. Every library has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} libraries, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'Zwei Arten von Paketen brauchen keinen crossbind-Build. Jede Bibliothek hat ein `-standalone-napi`-Paket für Node.js: npm installiert das vorkompilierte Add-on für deinen Rechner, und das Paket exportiert jede Funktion, Klasse und Konstante der öffentlichen Header-Dateien ([Node.js](/guide/node/#addon)). Für {count} Bibliotheken veröffentlicht ein `-standalone-wasi`-Paket die Kommandozeilen-Tools des Upstream-Projekts als npm-Befehle (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`), die auf wasmtime laufen ([Ausführbare Dateien](/guide/executables/#tools)). Beide liefern eine SBOM und ein `license`-Feld mit, das alles Eingelinkte abdeckt.',
    'Rebuilding from source': 'Aus dem Quellcode neu bauen',
    "A library's features turn on what its prebuilt leaves out, or off what it has: `gdal({ features: { jpeg2000: true, curl: false } })`. A library asked for features other than its prebuilt's, or named in `overrides` to change its version, a flag or a patch, is rebuilt from source into `.crossbind/deps/` for each platform you build, and linked instead.":
        'Die Features einer Bibliothek schalten ein, was ihre vorkompilierte Fassung weglässt, oder aus, was sie hat: `gdal({ features: { jpeg2000: true, curl: false } })`. Eine Bibliothek, von der andere Features als die ihrer vorkompilierten Fassung verlangt werden oder die in `overrides` genannt ist, um ihre Version, ein Flag oder einen Patch zu ändern, wird für jede Plattform, die du baust, aus dem Quellcode nach `.crossbind/deps/` neu gebaut und stattdessen gelinkt.',
    '`without` leaves a library out wherever the graph links it. `overrides` and `without` are read in the project being built alone, and stop the publish of a library that has them. `crossbind build --rebuild-deps <names>` rebuilds once without an override. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`without` lässt eine Bibliothek überall weg, wo der Graph sie linkt. `overrides` und `without` werden nur im gebauten Projekt gelesen und stoppen die Veröffentlichung einer Bibliothek, die sie enthält. `crossbind build --rebuild-deps <names>` baut einmal ohne Überschreibung neu. iOS übernimmt Überschreibungen bei `pod install`, führe es also nach einer Änderung erneut aus.',
};
