// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Polish, keyed by its English.
export default {
    'Customizing a build': 'Dostosowywanie kompilacji',
    'Start with one command, then move repeatable choices into the project.':
        'Zacznij od jednego polecenia, a potem przenieś powtarzalne wybory do projektu.',
    'Start with one command, then move repeatable choices into the project. Look at the [configuration reference](/reference/config/crossbind-config/) for the complete set of settings.':
        'Zacznij od jednego polecenia, a potem przenieś powtarzalne wybory do projektu. Pełny zestaw ustawień znajdziesz w [dokumentacji referencyjnej konfiguracji](/reference/config/crossbind-config/).',
    'Select one build': 'Wybierz jedną kompilację',
    'For a setting that varies with the target, write a function. Return the whole list for that target. A compiler can reuse an object across outputs, so select by platform or build type in `compileFlags`.':
        'Dla ustawienia, które zależy od celu, napisz funkcję. Zwróć całą listę dla tego celu. Kompilator może ponownie użyć obiektu dla różnych wyników, więc w `compileFlags` wybieraj według platformy lub typu kompilacji.',
    'Choose dependencies': 'Wybierz zależności',
    'Install a library with `crossbind add`. To choose a dependency per platform, make `extensions` a function of `{ platform }`. Use `without` to leave out a named extension brought in by another package.':
        'Zainstaluj bibliotekę poleceniem `crossbind add`. Aby wybrać zależność dla platformy, zrób z `extensions` funkcję `{ platform }`. Użyj `without`, aby pominąć nazwane rozszerzenie, które wnosi inny pakiet.',
    'Change a recipe': 'Zmień przepis',
    'Set [overrides](/reference/config/overrides/) to patch one library in this project. Rebuild after changing the recipe. Use `crossbind clean-deps` to discard locally rebuilt dependencies when you return to the published archives.':
        'Ustaw [nadpisania](/reference/config/overrides/), aby załatać jedną bibliotekę w tym projekcie. Po zmianie przepisu zbuduj projekt ponownie. Użyj `crossbind clean-deps`, aby odrzucić lokalnie przebudowane zależności, gdy wracasz do opublikowanych archiwów.',
    'Keep the settings separate': 'Trzymaj ustawienia osobno',
    'Use `outDir` for files and `output` for the kind of build. Put C++ options on [cpp()](/reference/extension-options/cpp/), bundler arguments after `--` and runtime options in [initNative](/reference/js/init-native/).':
        'Użyj `outDir` dla plików i `output` dla rodzaju kompilacji. Opcje C++ umieść w [cpp()](/reference/extension-options/cpp/), argumenty bundlera po `--`, a opcje środowiska uruchomieniowego w [initNative](/reference/js/init-native/).',
};
