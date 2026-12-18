// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in German, keyed by its English.
export default {
    'Customizing a build': 'Einen Build anpassen',
    'Start with one command, then move repeatable choices into the project.':
        'Beginne mit einem Befehl und verschiebe wiederkehrende Entscheidungen dann ins Projekt.',
    'Start with one command, then move repeatable choices into the project. Look at the [configuration reference](/reference/config/crossbind-config/) for the complete set of settings.':
        'Beginne mit einem Befehl und verschiebe wiederkehrende Entscheidungen dann ins Projekt. Alle Einstellungen findest du in der [Konfigurationsreferenz](/reference/config/crossbind-config/).',
    'Select one build': 'Einen Build auswählen',
    'For a setting that varies with the target, write a function. Return the whole list for that target. A compiler can reuse an object across outputs, so select by platform or build type in `compileFlags`.':
        'Schreibe für eine Einstellung, die vom Ziel abhängt, eine Funktion. Gib die ganze Liste für dieses Ziel zurück. Ein Compiler kann eine Objektdatei über Ausgaben hinweg wiederverwenden, also wähle in `compileFlags` nach Plattform oder Build-Typ.',
    'Choose dependencies': 'Abhängigkeiten wählen',
    'Install a library with `crossbind add`. To choose a dependency per platform, make `extensions` a function of `{ platform }`. Use `without` to leave out a named extension brought in by another package.':
        'Installiere eine Bibliothek mit `crossbind add`. Um eine Abhängigkeit je Plattform zu wählen, mache `extensions` zu einer Funktion von `{ platform }`. Mit `without` lässt du eine benannte Erweiterung weg, die ein anderes Paket mitbringt.',
    'Change a recipe': 'Ein Rezept ändern',
    'Set [overrides](/reference/config/overrides/) to patch one library in this project. Rebuild after changing the recipe. Use `crossbind clean-deps` to discard locally rebuilt dependencies when you return to the published archives.':
        'Setze [Überschreibungen](/reference/config/overrides/), um eine Bibliothek in diesem Projekt zu patchen. Baue nach einer Rezeptänderung neu. Mit `crossbind clean-deps` verwirfst du lokal neu gebaute Abhängigkeiten, wenn du zu den veröffentlichten Archiven zurückkehrst.',
    'Keep the settings separate': 'Einstellungen getrennt halten',
    'Use `outDir` for files and `output` for the kind of build. Put C++ options on [cpp()](/reference/extension-options/cpp/), bundler arguments after `--` and runtime options in [initNative](/reference/js/init-native/).':
        'Verwende `outDir` für Dateien und `output` für die Art des Builds. C++-Optionen gehören an [cpp()](/reference/extension-options/cpp/), Bundler-Argumente hinter `--` und Laufzeitoptionen in [initNative](/reference/js/init-native/).',
};
