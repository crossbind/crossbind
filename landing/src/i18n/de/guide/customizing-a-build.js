// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in German, keyed by its English.
export default {
    'Customizing a build': 'Einen Build anpassen',
    "Change what crossbind builds: a setting per target, a dependency built your way, or a library's own recipe, starting with the least invasive.":
        'Ändere, was crossbind baut: eine Einstellung pro Ziel, eine Abhängigkeit, die du selbst baust, oder das eigene Rezept einer Bibliothek – beginnend mit dem geringsten Eingriff.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. When one does not fit, change the least you can: a `targetSpecs` entry before a dependency override, and an override before a recipe of your own.':
        'crossbind wählt für jedes Build-Flag, jede Umgebungsvariable, jeden Pfad und jede Toolchain einen Standard. Passt einer nicht, ändere so wenig wie möglich: einen `targetSpecs`-Eintrag vor einer Überschreibung einer Abhängigkeit und eine Überschreibung vor einem eigenen Rezept.',
    'Start with the least invasive': 'Mit dem geringsten Eingriff beginnen',
    'Each override makes the build differ from the default in a way that is easy to miss: a `crossbind.build.js` hook doing what `targetSpecs[].specs.binary.emccFlags` could do makes the project harder to keep and to reason about. In order of preference:':
        'Jede Überschreibung lässt den Build auf leicht zu übersehende Weise vom Standard abweichen: Ein Hook in `crossbind.build.js`, der tut, was `targetSpecs[].specs.binary.emccFlags` könnte, macht das Projekt schwerer zu pflegen und zu durchschauen. In der Reihenfolge der Präferenz:',
    'No override: restate the constraint as a [target filter](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).':
        'Keine Überschreibung: Formuliere die Einschränkung als [Zielfilter](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).',
    "`targetSpecs[].specs`, for a declarative change per target, the running module's environment variables included ([targetSpecs](/reference/config/crossbind-config/#target-specs)).":
        '`targetSpecs[].specs`, für eine deklarative Änderung pro Ziel, einschließlich der Umgebungsvariablen des laufenden Moduls ([targetSpecs](/reference/config/crossbind-config/#target-specs)).',
    "`crossbind.build.js` hooks, which a library's author writes to fetch its source and run its build ([below](#recipes)).":
        'Hooks in `crossbind.build.js`, mit denen eine Bibliothek ihren Quellcode holt und ihren Build ausführt ([unten](#recipes)).',
    "`~/.crossbind/config.json`, for this machine's defaults.":
        '`~/.crossbind/config.json` für die Standards dieses Rechners.',
    'You want to': 'Du willst',
    Use: 'Verwendung',
    'Change something for every build': 'Etwas für jeden Build ändern',
    'Probably nothing: a `targetSpecs` entry with a precise filter':
        'Wahrscheinlich nichts: ein `targetSpecs`-Eintrag mit präzisem Filter',
    'Change something for one platform, runtime or build type':
        'Etwas für eine Plattform, eine Laufzeitumgebung oder einen Build-Typ ändern',
    'A `targetSpecs` entry with that filter': 'Ein `targetSpecs`-Eintrag mit diesem Filter',
    'Pass an environment variable to the running module': 'Dem laufenden Modul eine Umgebungsvariable übergeben',
    '`targetSpecs[].specs.env`, a function where it depends on the state':
        '`targetSpecs[].specs.env`, eine Funktion, wenn sie vom Zustand abhängt',
    'Build a dependency another way, or leave it out': 'Eine Abhängigkeit anders bauen oder weglassen',
    '`overrides` or `without` in `crossbind.config.js` ([below](#dependencies))':
        '`overrides` oder `without` in `crossbind.config.js` ([unten](#dependencies))',
    'Patch the source of a library you wrap': 'Den Quellcode einer gekapselten Bibliothek patchen',
    '`replaceList` or `sourceReplaceList` in its `crossbind.build.js`':
        '`replaceList` oder `sourceReplaceList` in ihrer `crossbind.build.js`',
    'Set the Xcode team, or pick a runner other than Docker':
        'Das Xcode-Team festlegen oder einen anderen Runner als Docker wählen',
    'Every override point, with what it changes and an example: [Override points](/reference/config/overrides/).':
        'Jeder Überschreibungspunkt, mit dem, was er ändert, und einem Beispiel: [Überschreibungspunkte](/reference/config/overrides/).',
    'Build a dependency your way': 'Eine Abhängigkeit selbst bauen',
    "An app that needs a library, as `@crossbind/extension-zlib`, built otherwise than its published prebuilt (another version, more build flags, patched sources, a feature its prebuilt lacks), or left out or replaced, says so with `overrides` and `without` in its `crossbind.config.js`. crossbind then rebuilds the named libraries from source on every platform, wasm through the bundler plugins, Android through the React Native Gradle plugin and iOS through `pod install`, and links them instead of the prebuilt ones. Both are read in the project being built alone: a library's own config changes nothing for the app that links it.":
        'Eine App, die eine Bibliothek wie `@crossbind/extension-zlib` anders gebaut braucht als ihre veröffentlichte vorkompilierte Fassung (eine andere Version, mehr Build-Flags, gepatchte Quellen, ein Feature, das der vorkompilierten Fassung fehlt), oder weggelassen oder ersetzt, sagt das mit `overrides` und `without` in ihrer `crossbind.config.js`. crossbind baut die genannten Bibliotheken dann auf jeder Plattform aus dem Quellcode neu, wasm über die Bundler-Plugins, Android über das React-Native-Gradle-Plugin und iOS über `pod install`, und linkt sie statt der vorkompilierten. Beide werden nur in dem Projekt gelesen, das gebaut wird: Die eigene Konfiguration einer Bibliothek ändert nichts für die App, die sie linkt.',
    "A library's own features, as `gdal({ features: { jpeg2000: true, curl: false } })`, need no override: its call asks for them, and a prebuilt built otherwise rebuilds from source as one with a recipe override does ([Libraries](/reference/extension-api/libraries/#libraries)).":
        'Die eigenen Features einer Bibliothek, etwa `gdal({ features: { jpeg2000: true, curl: false } })`, brauchen keine Überschreibung: Ihr Aufruf fordert sie an, und eine anders gebaute vorkompilierte Fassung wird wie eine mit überschriebenem Rezept aus dem Quellcode neu gebaut ([Bibliotheken](/reference/extension-api/libraries/#libraries)).',
    "Overridable recipe keys: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (append by default; `{ set: [...] }` to replace), `getBuildParams` (chained: receives the base recipe function first, then the recipe's own arguments, which it must pass on to `base`), `targetSpecs`, `export`.":
        'Überschreibbare Rezeptschlüssel: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (standardmäßig angehängt; `{ set: [...] }` zum Ersetzen), `getBuildParams` (verkettet: erhält zuerst die Rezeptfunktion der Basis, dann die eigenen Argumente des Rezepts, die es an `base` weitergeben muss), `targetSpecs`, `export`.',
    'One-off rebuilds without a file: `CROSSBIND_REBUILD_DEPS=all` (or a comma-separated name list) as an environment variable, or `crossbind build --rebuild-deps <names>`.':
        'Einmalige Neubauten ohne Datei: `CROSSBIND_REBUILD_DEPS=all` (oder eine kommagetrennte Namensliste) als Umgebungsvariable oder `crossbind build --rebuild-deps <names>`.',
    "In a library's own build, an override or a `without` that changes a dependency is said at each build, and stops the build npm runs before publishing (`prepublishOnly`, `prepack`): its users would link the dependency as its recipe says. The old `crossbind.overrides.js` stops the build, naming where its entries go now.":
        'Im eigenen Build einer Bibliothek wird eine Überschreibung oder ein `without`, das eine Abhängigkeit ändert, bei jedem Build gemeldet und bricht den Build ab, den npm vor dem Veröffentlichen ausführt (`prepublishOnly`, `prepack`): Wer die Bibliothek nutzt, würde die Abhängigkeit so linken, wie ihr Rezept es sagt. Die alte `crossbind.overrides.js` bricht den Build ab und nennt, wohin ihre Einträge jetzt gehören.',
    'How a rebuild works': 'Wie ein Neubau funktioniert',
    "The build compiles the dependency from source into `<app>/.crossbind/deps/<name>/` and writes a `.crossbind-rebuild.json` marker, keyed by a hash of its name, `nativeVersion`, package version and override. A new release of the dependency's package rebuilds it, since its recipe can build the same upstream release otherwise, as one that adds a patch does.":
        'Der Build kompiliert die Abhängigkeit aus dem Quellcode nach `<app>/.crossbind/deps/<name>/` und schreibt eine Markierung `.crossbind-rebuild.json`, deren Schlüssel ein Hash aus ihrem Namen, `nativeVersion`, der Paketversion und der Überschreibung ist. Eine neue Version des Pakets der Abhängigkeit baut sie neu, da ihr Rezept dieselbe Upstream-Version anders bauen kann, etwa eines, das einen Patch hinzufügt.',
    "Every config load takes a marker whose key still matches, and the dependency's paths switch to the rebuilt `dist`. This holds across processes: Android rebuilds as Gradle configures, and CMake's configure step picks the new paths up.":
        'Jedes Laden der Konfiguration übernimmt eine Markierung, deren Schlüssel noch passt, und die Pfade der Abhängigkeit wechseln auf das neu gebaute `dist`. Das gilt über Prozesse hinweg: Android baut neu, während Gradle konfiguriert, und der Configure-Schritt von CMake übernimmt die neuen Pfade.',
    "The Android plugin passes a stamp of the rebuilt set to CMake (`-DCROSSBIND_DEPS_STAMP`), so changing the overrides runs CMake's configure again, with no `.cxx` folder to clean by hand.":
        'Das Android-Plugin übergibt CMake einen Stempel der neu gebauten Menge (`-DCROSSBIND_DEPS_STAMP`), daher führt eine Änderung der Überschreibungen den Configure-Schritt von CMake erneut aus, ohne dass du einen `.cxx`-Ordner von Hand bereinigen musst.',
    'Rebuilds go target by target: adding a platform or an ABI later compiles only the missing targets. Builds of the same dependency at once wait for each other on a lock file (`<name>.lock`).':
        'Neubauten erfolgen Ziel für Ziel: Fügst du später eine Plattform oder eine ABI hinzu, werden nur die fehlenden Ziele kompiliert. Gleichzeitige Builds derselben Abhängigkeit warten über eine Sperrdatei (`<name>.lock`) aufeinander.',
    'Removing an override': 'Eine Überschreibung entfernen',
    "An override that changes the recipe, anything beyond `rebuild: true`, changes the marker's key, so deleting it goes back to the prebuilt artifacts at the next build.":
        'Eine Überschreibung, die das Rezept ändert, also alles über `rebuild: true` hinaus, ändert den Schlüssel der Markierung; löschst du sie, werden beim nächsten Build wieder die vorkompilierten Artefakte verwendet.',
    'A bare `{ rebuild: true }` has the key of no override, as its output is the same, so its artifacts stay in use after you delete it. To bring the prebuilt ones back, drop the cache:':
        'Ein bloßes `{ rebuild: true }` hat denselben Schlüssel wie keine Überschreibung, da seine Ausgabe dieselbe ist, daher bleiben seine Artefakte in Gebrauch, nachdem du es gelöscht hast. Um die vorkompilierten zurückzuholen, verwirf den Cache:',
    'Sharp edges': 'Stolperfallen',
    '**Override functions are keyed by their source text.** A value they capture from outside does not change the key, so editing it keeps the old cache: write every value inside the function.':
        '**Der Schlüssel von Überschreibungsfunktionen ist ihr Quelltext.** Ein Wert, den sie von außen übernehmen, ändert den Schlüssel nicht, daher behält eine Änderung daran den alten Cache: Schreib jeden Wert in die Funktion.',
    'An incomplete rebuild, as one a killed build left or one without `dist/prebuilt/CMakeLists.txt`, counts as missing and builds again; a process that only reads it logs a line and falls back to the prebuilt artifacts.':
        'Ein unvollständiger Neubau, etwa einer, den ein abgebrochener Build hinterlassen hat, oder einer ohne `dist/prebuilt/CMakeLists.txt`, gilt als fehlend und wird erneut gebaut; ein Prozess, der ihn nur liest, schreibt eine Zeile ins Log und greift auf die vorkompilierten Artefakte zurück.',
    'A dependency without a `crossbind.build` recipe, which publishes no source build, logs `using prebuilt` and is not rebuilt.':
        'Eine Abhängigkeit ohne `crossbind.build`-Rezept, die keinen Build aus dem Quellcode veröffentlicht, schreibt `using prebuilt` ins Log und wird nicht neu gebaut.',
    "**iOS takes overrides as the pods install:** the podspec's prepare command runs the rebuild and vendors the xcframework. After changing `overrides` or `without`, run `pod install` again, as an Xcode build alone keeps the previous artifacts.":
        '**iOS übernimmt Überschreibungen bei der Installation der Pods:** Der Prepare-Befehl des Podspecs führt den Neubau aus und liefert das xcframework mit. Führe nach einer Änderung an `overrides` oder `without` erneut `pod install` aus, da ein Xcode-Build allein die bisherigen Artefakte behält.',
    "A library's recipe": 'Das Rezept einer Bibliothek',
    "A library's `crossbind.build.js` says how to fetch and build the upstream code it wraps; an app never writes one. In crossbind's own libraries each platform variant has one, at `extensions/<name>/<platform>/crossbind.build.js`, which imports or extends the shared recipe in `extensions/<name>/base/build.mjs`. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        'Die `crossbind.build.js` einer Bibliothek legt fest, wie der gekapselte Upstream-Code geholt und gebaut wird; eine App schreibt nie eine. In den eigenen Bibliotheken von crossbind hat jede Plattformvariante eine, unter `extensions/<name>/<platform>/crossbind.build.js`, die das gemeinsame Rezept in `extensions/<name>/base/build.mjs` importiert oder erweitert. Der Build führt ihre Exporte in `config.build` der `crossbind.config.js` daneben zusammen.',
    'You need to': 'Du musst',
    'Download an upstream tarball': 'Einen Upstream-Tarball herunterladen',
    'Pass CMake or configure flags': 'CMake- oder configure-Flags übergeben',
    'Patch source files between the download and the build': 'Quelldateien zwischen Download und Build patchen',
    '`replaceList`, or `sourceReplaceList` per target in a `configure` build':
        '`replaceList` oder in einem `configure`-Build `sourceReplaceList` pro Ziel',
    'Backport an upstream fix the pinned release lacks':
        'Einen Upstream-Fix zurückportieren, der der festgelegten Version fehlt',
    'Start with the simplest hook that works: most libraries need only `getURL`, `buildType` and `getBuildParams`. zlib, the smallest:':
        'Beginne mit dem einfachsten Hook, der funktioniert: Die meisten Bibliotheken brauchen nur `getURL`, `buildType` und `getBuildParams`. zlib, die kleinste:',
    "An autotools build, as OpenSSL's, names its configure program and passes flags per platform:":
        'Ein autotools-Build wie der von OpenSSL nennt sein configure-Programm und übergibt Flags pro Plattform:',
    "`replaceList` patches the extracted source once, for every target. A `configure` build can also patch each target's copy: `sourceReplaceList(target, depPaths)` runs after the source is copied into the target's build directory, and its `paths` are relative to that directory.":
        '`replaceList` patcht den entpackten Quellcode einmal, für jedes Ziel. Ein `configure`-Build kann außerdem die Kopie jedes Ziels patchen: `sourceReplaceList(target, depPaths)` läuft, nachdem der Quellcode in das Build-Verzeichnis des Ziels kopiert wurde, und seine `paths` sind relativ zu diesem Verzeichnis.',
    'Every hook, with its arguments: [crossbind.build.js](/reference/config/crossbind-build/), and the `state` and `target` they receive: [Build state and targets](/reference/config/build-state/). Making a library package of your own: [Publishing a library](/guide/publishing-a-library/).':
        'Jeder Hook mit seinen Argumenten: [crossbind.build.js](/reference/config/crossbind-build/), und `state` und `target`, die sie erhalten: [Build-Zustand und Ziele](/reference/config/build-state/). Ein eigenes Bibliothekspaket erstellen: [Pakete veröffentlichen](/guide/publishing-a-library/).',
    'Anti-patterns': 'Anti-Patterns',
    'Replacing the build runner with `build: async (state)` where `getBuildParams` would do: you re-implement what crossbind already does. Override flags first.':
        'Den Build-Runner durch `build: async (state)` ersetzen, wo `getBuildParams` genügen würde: Du implementierst neu, was crossbind bereits tut. Überschreibe zuerst Flags.',
    "A project's settings in `~/.crossbind/config.json`: it is this machine's, and CI does not have it. They go in `crossbind.config.js`.":
        'Projekteinstellungen in `~/.crossbind/config.json`: Die Datei gehört zu diesem Rechner, und CI hat sie nicht. Sie gehören in `crossbind.config.js`.',
    'Emscripten flags in both `targetSpecs` and `getBuildParams`: pick one place.':
        'Emscripten-Flags sowohl in `targetSpecs` als auch in `getBuildParams`: Wähle eine Stelle.',
    'Editing the extracted upstream source by hand instead of with `replaceList`: a `replaceList` patch holds across version bumps, a hand edit does not.':
        'Den entpackten Upstream-Quellcode von Hand bearbeiten statt mit `replaceList`: Ein Patch mit `replaceList` übersteht Versionssprünge, eine Bearbeitung von Hand nicht.',
};
