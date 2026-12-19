// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Polish, keyed by its English.
export default {
    'Changing a build': 'Zmiana budowania',
    'Use a command option for a single build, a project setting for a repeatable choice and a library override for a dependency.':
        'Użyj opcji polecenia dla jednego budowania, ustawienia projektu dla powtarzającego się wyboru i nadpisania biblioteki dla zależności.',
    'Select targets': 'Wybieranie celów',
    'Measure performance with `-b release`. Debug builds use `-O0` and skip optimization. Explicit selections must have a job to run. A default list can cover several platforms and outputs. See [configuration](/reference/config/crossbind-config/#target).':
        'Wydajność mierz z `-b release`. Kompilacje debugowania używają `-O0` i pomijają optymalizację. Jawny wybór musi zawierać zadanie do uruchomienia. Domyślna lista może obejmować wiele platform i wyników. Zobacz [konfigurację](/reference/config/crossbind-config/#target).',
    'Choose flags per target': 'Wybieranie flag dla celu',
    'Change a dependency': 'Zmiana zależności',
    'Each key of `overrides` names an extension. Write the field directly under that key, even for a [recipe](/reference/config/crossbind-build/) field. A function receives the original value in `own` together with the recipe context.':
        'Każdy klucz `overrides` wskazuje rozszerzenie. Pole zapisz bezpośrednio pod tym kluczem, nawet pole [przepisu](/reference/config/crossbind-build/). Funkcja otrzymuje pierwotną wartość jako `own` razem z kontekstem przepisu.',
    'Changing a recipe, version, native folder, archive type or dependencies requests a source build. Relative override paths start in the project. Relative paths from the original recipe stay relative to its package.':
        'Zmiana przepisu, wersji, folderu natywnego, rodzaju archiwum lub zależności wymaga budowania ze źródeł. Ścieżki względne w nadpisaniu zaczynają się od projektu. Ścieżki względne w pierwotnym przepisie pozostają względne wobec jego pakietu.',
    Defaults: 'Wartości domyślne',
    'Omit a setting to keep the extension’s default. In a function setting, return `null` to leave the target unchanged. Use [crossbind config](/reference/cli/config/) to set the runner for this machine.':
        'Pomiń ustawienie, aby zachować wartość domyślną rozszerzenia. W ustawieniu funkcji zwróć `null`, aby zostawić cel bez zmian. Użyj [crossbind config](/reference/cli/config/), aby ustawić runnera tej maszyny.',
    Source: 'Kod źródłowy',
};
