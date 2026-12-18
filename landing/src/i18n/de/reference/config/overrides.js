// The reference's "Override points" page (src/reference/pages/config/overrides.js) in German, keyed by its English.
export default {
    'Changing a build': 'Einen Build ändern',
    'Use a command option for a single build, a project setting for a repeatable choice and a library override for a dependency.':
        'Verwende eine Befehlsoption für einen einzelnen Build, eine Projekteinstellung für eine wiederkehrende Wahl und eine Bibliotheksüberschreibung für eine Abhängigkeit.',
    'Select targets': 'Ziele wählen',
    'Measure performance with `-b release`. Debug builds use `-O0` and skip optimization. Explicit selections must have a job to run. A default list can cover several platforms and outputs. See [configuration](/reference/config/crossbind-config/#target).':
        'Miss die Leistung mit `-b release`. Debug-Builds nutzen `-O0` und überspringen die Optimierung. Eine ausdrückliche Auswahl muss einen Job zum Ausführen haben. Eine Standardliste kann mehrere Plattformen und Ausgaben abdecken. Siehe [Konfiguration](/reference/config/crossbind-config/#target).',
    'Choose flags per target': 'Flags je Ziel wählen',
    'Change a dependency': 'Eine Abhängigkeit ändern',
    'Each key of `overrides` names an extension. Write the field directly under that key, even for a [recipe](/reference/config/crossbind-build/) field. A function receives the original value in `own` together with the recipe context.':
        'Jeder Schlüssel von `overrides` nennt eine Erweiterung. Schreibe das Feld direkt unter diesen Schlüssel, auch für ein Feld des [Rezepts](/reference/config/crossbind-build/). Eine Funktion erhält den ursprünglichen Wert in `own` zusammen mit dem Rezeptkontext.',
    'Changing a recipe, version, native folder, archive type or dependencies requests a source build. Relative override paths start in the project. Relative paths from the original recipe stay relative to its package.':
        'Eine Änderung an Rezept, Version, nativem Ordner, Archivtyp oder Abhängigkeiten fordert einen Build aus dem Quellcode an. Relative Pfade einer Überschreibung beginnen im Projekt. Relative Pfade aus dem ursprünglichen Rezept bleiben relativ zu dessen Paket.',
    Defaults: 'Standardwerte',
    'Omit a setting to keep the extension’s default. In a function setting, return `null` to leave the target unchanged. Use [crossbind config](/reference/cli/config/) to set the runner for this machine.':
        'Lass eine Einstellung weg, um den Standardwert der Erweiterung zu behalten. Gib in einer Funktionseinstellung `null` zurück, um das Ziel unverändert zu lassen. Mit [crossbind config](/reference/cli/config/) legst du den Runner für diesen Rechner fest.',
    Source: 'Quelle',
};
