// The reference's "crossbind godot" page (src/reference/pages/cli/godot.js) in Polish, keyed by its English.
export default {
    'crossbind godot': 'crossbind godot',
    godot: 'godot',
    'Run, test and share a Godot game.': 'Uruchamiaj, testuj i udostępniaj grę na silniku Godot.',
    'Run, test and share a Godot game. Install [the Godot extension](/extensions/godot/) and run the commands in the folder of `project.godot`. [crossbind build](/reference/cli/build/) exports the game.':
        'Uruchamiaj, testuj i udostępniaj grę na silniku Godot. Zainstaluj [rozszerzenie Godot](/extensions/godot/) i uruchamiaj polecenia w folderze z plikiem `project.godot`. Grę eksportuje [crossbind build](/reference/cli/build/).',
    Commands: 'Polecenia',
    'Install the last Android build on the attached phone or headset, open it and show its log until the game ends. On a Quest the log includes the frame rate.':
        'Instaluje ostatnią kompilację dla Androida na podłączonym telefonie lub goglach, otwiera ją i pokazuje jej log do zakończenia gry. Na Quest log podaje też liczbę klatek na sekundę.',
    'Install a debug build on the attached phone or headset and show each edit as you save it. It needs Godot 4.4 or later. [The extension](/extensions/godot/) says which edits restart the scene or the game.':
        'Instaluje kompilację debugową na podłączonym telefonie lub goglach i pokazuje każdą zmianę zaraz po zapisaniu. Wymaga Godota 4.4 lub nowszego. [Rozszerzenie](/extensions/godot/) opisuje, które zmiany uruchamiają od nowa scenę lub grę.',
    'Write the game to `dist/preview`, to [share it in crossbind Lab on a headset](/guide/virtual-reality/#share-godot). With `outDir` set, the folder is `preview` in it.':
        'Zapisuje grę w `dist/preview`, aby [udostępnić ją w crossbind Lab na goglach](/guide/virtual-reality/#share-godot). Jeśli ustawiono `outDir`, jest to folder `preview` w jego wnętrzu.',
    "Put a `.gdignore` in `node_modules`, so that Godot's editor does not import the packages in it. A build does it too.":
        'Umieszcza plik `.gdignore` w `node_modules`, dzięki czemu edytor Godota nie importuje znajdujących się tam pakietów. Robi to także budowanie.',
    'Open the project in Meta XR Simulator on a Mac with Apple silicon. It comes with `@crossbind/extension-openxr`. Arguments after `--` go to the game.':
        'Otwiera projekt w Meta XR Simulator na Macu z układem Apple silicon. Polecenie pochodzi z `@crossbind/extension-openxr`. Argumenty po `--` trafiają do gry.',
    Options: 'Opcje',
    'Choose `android`, the only platform of `godot open` and `godot dev`.':
        'Wybierz `android`, jedyną platformę poleceń `godot open` i `godot dev`.',
    'Choose the architecture `godot dev` builds for. The default is `arm64`.':
        'Wybierz architekturę, dla której buduje `godot dev`. Domyślnie jest to `arm64`.',
    'Play back a recording of the simulator, such as `test/walk.vrs`. The command fails if the game logs an error.':
        'Odtwarza nagranie z symulatora, na przykład `test/walk.vrs`. Polecenie kończy się niepowodzeniem, jeśli gra zapisze w logu błąd.',
    'What a preview takes': 'Czego wymaga podgląd',
    'A project for Godot 4.8 with a main scene and an Android export preset.':
        'Projekt dla Godota 4.8 ze sceną główną i ustawieniem wstępnym eksportu dla Androida.',
    'A game without C++ or other GDExtensions. Godot OpenXR Vendors is the exception, as Lab carries it. Run a game with C++ with `godot dev`.':
        'Gra bez C++ i innych rozszerzeń GDExtension. Wyjątkiem jest Godot OpenXR Vendors, które Lab ma w sobie. Grę z C++ uruchamiaj przez `godot dev`.',
    "The controllers' actions in `openxr_action_map.tres`, in the project's folder. Lab does not read an action map from another file.":
        'Akcje kontrolerów w pliku `openxr_action_map.tres` w folderze projektu. Lab nie odczytuje mapy akcji z innego pliku.',
};
