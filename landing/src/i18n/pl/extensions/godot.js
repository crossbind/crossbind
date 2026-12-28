// The godot extension's page, its README (extensions/godot/README.md), in Polish, keyed by its English.
export default {
    godot: 'godot',
    "A Godot project's app, with its C++ as a GDExtension: Godot's editor exports it with the project's export preset, and crossbind hands it to its installers and stores.":
        'Aplikacja projektu Godot wraz z jego C++ jako GDExtension: edytor Godota eksportuje ją z ustawieniem wstępnym eksportu projektu, a crossbind przekazuje ją swoim instalatorom i sklepom.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    Install: 'Instalacja',
    "After each install it puts a `.gdignore` in `node_modules`, so that Godot's editor, opened before the first build, does not import the packages' files or load a GDExtension it finds there. A build writes it too.":
        'Po każdej instalacji umieszcza plik `.gdignore` w `node_modules`, aby edytor Godota otwarty przed pierwszą kompilacją nie importował plików pakietów ani nie ładował znalezionej tam GDExtension. Kompilacja też go zapisuje.',
    Use: 'Użycie',
    "The build exports with Godot's editor of this machine, of the project's Godot version and with its export templates: the one `crossbind config set GODOT /path/to/Godot.app` names, else `godot` on the PATH, else `/Applications/Godot.app`. It exports with the platform's only export preset; `godot({ presets: { macos: 'Name' } })` names one where there are more. Where nothing changed, nothing is exported again.":
        "Kompilacja eksportuje edytorem Godota z tego komputera, w wersji Godota projektu i z jej szablonami eksportu: tym, który wskazuje `crossbind config set GODOT /path/to/Godot.app`, w przeciwnym razie `godot` z PATH, a w przeciwnym razie `/Applications/Godot.app`. Eksportuje z jedynym ustawieniem wstępnym eksportu platformy; `godot({ presets: { macos: 'Name' } })` wskazuje jedno, gdy jest ich więcej. Gdy nic się nie zmieniło, nic nie jest eksportowane ponownie.",
    "`npx crossbind godot open -p android` installs the last build on the connected phone or headset, opens it and shows its log until the game ends. Ctrl+C ends the game too.":
        "`npx crossbind godot open -p android` instaluje ostatnią kompilację na podłączonym telefonie lub goglach, otwiera ją i pokazuje jej log do zakończenia gry. Ctrl+C zamyka też grę.",
    "Before it exports, the build writes the project's `addons/crossbind`: crossbind's plugin and, for a game with C++, its libraries in `bin/`, which a `.gitignore` there keeps out of git. What crossbind sets over the preset, a build number and what a store asks of the app, the plugin gives Godot: commit its files and enable crossbind in Godot's Project > Project Settings > Plugins. Godot's editor turns off an enabled plugin that a clone lacks.":
        'Przed eksportem kompilacja zapisuje folder projektu `addons/crossbind`: wtyczkę crossbind, a w grze z C++ także jej biblioteki w `bin/`, które `.gitignore` w tym miejscu trzyma poza git. To, co crossbind ustawia ponad ustawieniem wstępnym, czyli numer kompilacji i to, czego sklep wymaga od aplikacji, przekazuje Godotowi wtyczka: zatwierdź jej pliki w repozytorium i włącz crossbind w Project > Project Settings > Plugins Godota. Edytor Godota wyłącza włączoną wtyczkę, której brakuje w klonie.',
    'C++': 'C++',
    "The project's C++ in `src/native`, or the folders `nativeDir` names, becomes a GDExtension, with godot-cpp of this package and the crossbind packages the project depends on. crossbind's entry calls the project's two functions at each level from `SCENE` up:":
        'C++ projektu w `src/native` lub w folderach, które wskazuje `nativeDir`, staje się GDExtension, razem z godot-cpp z tego pakietu i pakietami crossbind, od których zależy projekt. Punkt wejścia crossbind wywołuje dwie funkcje projektu na każdym poziomie, począwszy od `SCENE`:',
    "`godot({ buildProfile: 'profile.json' })` compiles only the engine classes the project's C++ uses, with those they need, instead of all of them. The path is from the project's folder, and the file names the classes:":
        "`godot({ buildProfile: 'profile.json' })` kompiluje tylko te klasy silnika, których używa C++ projektu, wraz z tymi, których one potrzebują, zamiast wszystkich. Ścieżka liczy się od folderu projektu, a plik wymienia klasy:",
    "A Mac build compiles with this machine's CMake and Xcode, and godot-cpp generates its bindings with Python 3.4 or later. The project's Godot is 4.3 or later. While Godot's editor is open, a debug build reloads the library in it.":
        'Kompilacja dla Maca używa CMake i Xcode z tego komputera, a godot-cpp generuje swoje bindingi za pomocą Pythona 3.4 lub nowszego. Projekt jest przeznaczony dla Godota 4.3 lub nowszego. Gdy edytor Godota jest otwarty, kompilacja debug ponownie ładuje w nim bibliotekę.',
    Platforms: 'Platformy',
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'Zobacz [opcje eksportu Godot](/reference/config/crossbind-config/#godot).',
};
