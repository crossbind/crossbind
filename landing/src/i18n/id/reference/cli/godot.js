// The reference's "crossbind godot" page (src/reference/pages/cli/godot.js) in Indonesian, keyed by its English.
export default {
    'crossbind godot': 'crossbind godot',
    godot: 'godot',
    'Run, test and share a Godot game.': 'Jalankan, uji, dan bagikan game Godot.',
    'Run, test and share a Godot game. Install [the Godot extension](/extensions/godot/) and run the commands in the folder of `project.godot`. [crossbind build](/reference/cli/build/) exports the game.':
        'Jalankan, uji, dan bagikan game Godot. Instal [ekstensi Godot](/extensions/godot/) dan jalankan perintah di folder tempat `project.godot` berada. [crossbind build](/reference/cli/build/) mengekspor game.',
    Commands: 'Perintah',
    'Install the last Android build on the attached phone or headset, open it and show its log until the game ends. On a Quest the log includes the frame rate.':
        'Memasang build Android terakhir di ponsel atau headset yang terhubung, membukanya, dan menampilkan log-nya sampai game berakhir. Pada Quest, log juga memuat laju frame.',
    'Install a debug build on the attached phone or headset and show each edit as you save it. It needs Godot 4.4 or later. [The extension](/extensions/godot/) says which edits restart the scene or the game.':
        'Memasang build debug di ponsel atau headset yang terhubung dan menampilkan setiap perubahan begitu Anda menyimpannya. Memerlukan Godot 4.4 atau yang lebih baru. [Ekstensi ini](/extensions/godot/) menjelaskan perubahan mana yang memulai ulang scene atau game.',
    'Write the game to `dist/preview`, to [share it in crossbind Lab on a headset](/guide/virtual-reality/#share-godot). With `outDir` set, the folder is `preview` in it.':
        'Menulis game ke `dist/preview`, untuk [membagikannya di crossbind Lab pada headset](/guide/virtual-reality/#share-godot). Jika `outDir` disetel, foldernya adalah `preview` di dalamnya.',
    "Put a `.gdignore` in `node_modules`, so that Godot's editor does not import the packages in it. A build does it too.":
        'Menaruh `.gdignore` di `node_modules` agar editor Godot tidak mengimpor paket di dalamnya. Build juga melakukannya.',
    'Open the project in Meta XR Simulator on a Mac with Apple silicon. It comes with `@crossbind/extension-openxr`. Arguments after `--` go to the game.':
        'Membuka proyek di Meta XR Simulator pada Mac dengan Apple silicon. Perintah ini disediakan oleh `@crossbind/extension-openxr`. Argumen setelah `--` diteruskan ke game.',
    Options: 'Opsi',
    'Choose `android`, the only platform of `godot open` and `godot dev`.':
        'Pilih `android`, satu-satunya platform untuk `godot open` dan `godot dev`.',
    'Choose the architecture `godot dev` builds for. The default is `arm64`.':
        'Pilih arsitektur tujuan build `godot dev`. Nilai default-nya `arm64`.',
    'Play back a recording of the simulator, such as `test/walk.vrs`. The command fails if the game logs an error.':
        'Memutar ulang rekaman simulator, seperti `test/walk.vrs`. Perintah ini gagal jika game mencatat error.',
    'What a preview takes': 'Yang diperlukan pratinjau',
    'A project for Godot 4.8 with a main scene and an Android export preset.':
        'Proyek untuk Godot 4.8 dengan scene utama dan preset ekspor Android.',
    'A game without C++ or other GDExtensions. Godot OpenXR Vendors is the exception, as Lab carries it. Run a game with C++ with `godot dev`.':
        'Game tanpa C++ atau GDExtension lain. Pengecualiannya adalah Godot OpenXR Vendors, yang sudah ada di dalam Lab. Jalankan game dengan C++ memakai `godot dev`.',
    "The controllers' actions in `openxr_action_map.tres`, in the project's folder. Lab does not read an action map from another file.":
        'Aksi pengontrol di `openxr_action_map.tres`, di folder proyek. Lab tidak membaca peta aksi dari file lain.',
};
