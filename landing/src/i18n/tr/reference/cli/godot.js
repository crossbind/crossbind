// The reference's "crossbind godot" page (src/reference/pages/cli/godot.js) in Turkish, keyed by its English.
export default {
    'crossbind godot': 'crossbind godot',
    godot: 'godot',
    'Run, test and share a Godot game.': 'Bir Godot oyununu çalıştırın, sınayın ve paylaşın.',
    'Run, test and share a Godot game. Install [the Godot extension](/extensions/godot/) and run the commands in the folder of `project.godot`. [crossbind build](/reference/cli/build/) exports the game.':
        'Bir Godot oyununu çalıştırın, sınayın ve paylaşın. [Godot uzantısını](/extensions/godot/) kurun ve komutları `project.godot` dosyasının bulunduğu klasörde çalıştırın. Oyunu [crossbind build](/reference/cli/build/) dışa aktarır.',
    Commands: 'Komutlar',
    'Install the last Android build on the attached phone or headset, open it and show its log until the game ends. On a Quest the log includes the frame rate.':
        "Son Android derlemesini bağlı telefona veya gözlüğe kurar, açar ve oyun kapanana kadar günlüğünü gösterir. Quest'te günlükte kare hızı da görünür.",
    'Install a debug build on the attached phone or headset and show each edit as you save it. It needs Godot 4.4 or later. [The extension](/extensions/godot/) says which edits restart the scene or the game.':
        'Bağlı telefona veya gözlüğe bir hata ayıklama derlemesi kurar ve her değişikliği kaydettiğiniz anda gösterir. Godot 4.4 veya üzeri gerekir. Hangi değişikliklerin sahneyi veya oyunu baştan başlattığını [uzantı](/extensions/godot/) anlatır.',
    'Write the game to `dist/preview`, to [share it in crossbind Lab on a headset](/guide/virtual-reality/#share-godot). With `outDir` set, the folder is `preview` in it.':
        "Oyunu, [gözlükteki crossbind Lab'de paylaşmanız](/guide/virtual-reality/#share-godot) için `dist/preview` klasörüne yazar. `outDir` ayarlıysa klasör, onun içindeki `preview` olur.",
    "Put a `.gdignore` in `node_modules`, so that Godot's editor does not import the packages in it. A build does it too.":
        "`node_modules` klasörüne bir `.gdignore` koyar; böylece Godot'nun editörü oradaki paketleri içe aktarmaz. Bunu derleme de yapar.",
    'Open the project in Meta XR Simulator on a Mac with Apple silicon. It comes with `@crossbind/extension-openxr`. Arguments after `--` go to the game.':
        "Projeyi Apple silicon işlemcili bir Mac'te Meta XR Simulator'da açar. `@crossbind/extension-openxr` ile gelir. `--` sonrasındaki argümanlar oyuna gider.",
    Options: 'Seçenekler',
    'Choose `android`, the only platform of `godot open` and `godot dev`.':
        '`android` seçin; `godot open` ve `godot dev` yalnızca bu platformda çalışır.',
    'Choose the architecture `godot dev` builds for. The default is `arm64`.':
        '`godot dev` komutunun hangi mimari için derleyeceğini seçin. Varsayılan değer `arm64`.',
    'Play back a recording of the simulator, such as `test/walk.vrs`. The command fails if the game logs an error.':
        'Simülatörün `test/walk.vrs` gibi bir kaydını oynatır. Oyun günlüğe hata yazarsa komut başarısız olur.',
    'What a preview takes': 'Önizleme için gerekenler',
    'A project for Godot 4.8 with a main scene and an Android export preset.':
        'Ana sahnesi ve bir Android dışa aktarma ön ayarı olan, Godot 4.8 ile yapılmış bir proje.',
    'A game without C++ or other GDExtensions. Godot OpenXR Vendors is the exception, as Lab carries it. Run a game with C++ with `godot dev`.':
        "C++ veya başka GDExtension içermeyen bir oyun. Lab'in kendi içinde taşıdığı Godot OpenXR Vendors bunun istisnasıdır. C++ içeren bir oyunu `godot dev` ile çalıştırın.",
    "The controllers' actions in `openxr_action_map.tres`, in the project's folder. Lab does not read an action map from another file.":
        'Proje klasöründeki `openxr_action_map.tres` dosyasında duran kumanda eylemleri. Lab, başka bir dosyadaki eylem haritasını okumaz.',
};
