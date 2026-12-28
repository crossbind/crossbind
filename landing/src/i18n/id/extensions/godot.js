// The godot extension's page, its README (extensions/godot/README.md), in Indonesian, keyed by its English.
export default {
    godot: 'godot',
    "A Godot project's app, with its C++ as a GDExtension: Godot's editor exports it with the project's export preset, and crossbind hands it to its installers and stores.":
        'Aplikasi dari proyek Godot, beserta C++-nya sebagai GDExtension: editor Godot mengekspornya dengan preset ekspor proyek, dan crossbind menyerahkannya ke penginstal dan toko aplikasinya.',
    npm: 'npm',
    Source: 'Kode sumber',
    Install: 'Menginstal',
    "After each install it puts a `.gdignore` in `node_modules`, so that Godot's editor, opened before the first build, does not import the packages' files or load a GDExtension it finds there. A build writes it too.":
        'Setelah setiap instalasi, ia menaruh `.gdignore` di `node_modules`, sehingga editor Godot yang dibuka sebelum build pertama tidak mengimpor file paket dan tidak memuat GDExtension yang ditemukannya di sana. Build juga menulisnya.',
    Use: 'Penggunaan',
    "The build exports with Godot's editor of this machine, of the project's Godot version and with its export templates: the one `crossbind config set GODOT /path/to/Godot.app` names, else `godot` on the PATH, else `/Applications/Godot.app`. It exports with the platform's only export preset; `godot({ presets: { macos: 'Name' } })` names one where there are more. Where nothing changed, nothing is exported again.":
        "Build mengekspor dengan editor Godot di mesin ini, dengan versi Godot proyek dan templat (template) ekspornya: editor yang disebut oleh `crossbind config set GODOT /path/to/Godot.app`, jika tidak ada maka `godot` di PATH, jika tidak ada juga maka `/Applications/Godot.app`. Build mengekspor dengan satu-satunya preset ekspor platform; jika ada lebih dari satu, `godot({ presets: { macos: 'Name' } })` menyebut salah satunya. Jika tidak ada yang berubah, tidak ada yang diekspor ulang.",
    "`npx crossbind godot open -p android` installs the last build on the connected phone or headset, opens it and shows its log until the game ends. Ctrl+C ends the game too.":
        "`npx crossbind godot open -p android` memasang build terakhir di ponsel atau headset yang terhubung, membukanya, dan menampilkan log-nya sampai game berakhir. Ctrl+C juga menutup game.",
    "Before it exports, the build writes the project's `addons/crossbind`: crossbind's plugin and, for a game with C++, its libraries in `bin/`, which a `.gitignore` there keeps out of git. What crossbind sets over the preset, a build number and what a store asks of the app, the plugin gives Godot: commit its files and enable crossbind in Godot's Project > Project Settings > Plugins. Godot's editor turns off an enabled plugin that a clone lacks.":
        'Sebelum mengekspor, build menulis folder `addons/crossbind` milik proyek: plugin crossbind dan, untuk game dengan C++, pustakanya di `bin/`, yang dijauhkan dari git oleh `.gitignore` di sana. Apa yang diatur crossbind di atas preset, yaitu nomor build dan apa yang diminta toko aplikasi dari aplikasi, diberikan plugin itu kepada Godot: commit file-filenya dan aktifkan crossbind di Project > Project Settings > Plugins milik Godot. Editor Godot menonaktifkan plugin aktif yang tidak ada di sebuah klon.',
    'C++': 'C++',
    "The project's C++ in `src/native`, or the folders `nativeDir` names, becomes a GDExtension, with godot-cpp of this package and the crossbind packages the project depends on. crossbind's entry calls the project's two functions at each level from `SCENE` up:":
        'C++ proyek di `src/native`, atau di folder yang disebut `nativeDir`, menjadi GDExtension, bersama godot-cpp dari paket ini dan paket crossbind yang menjadi dependensi proyek. Titik masuk crossbind memanggil dua fungsi proyek di setiap level mulai dari `SCENE`:',
    "`godot({ buildProfile: 'profile.json' })` compiles only the engine classes the project's C++ uses, with those they need, instead of all of them. The path is from the project's folder, and the file names the classes:":
        "`godot({ buildProfile: 'profile.json' })` hanya mengompilasi kelas engine yang dipakai C++ proyek, beserta kelas yang dibutuhkannya, bukan semuanya. Jalurnya dihitung dari folder proyek, dan berkas itu menyebutkan kelas-kelasnya:",
    "A Mac build compiles with this machine's CMake and Xcode, and godot-cpp generates its bindings with Python 3.4 or later. The project's Godot is 4.3 or later. While Godot's editor is open, a debug build reloads the library in it.":
        'Build Mac menggunakan CMake dan Xcode di mesin ini, dan godot-cpp membuat binding-nya dengan Python 3.4 atau yang lebih baru. Proyek ditujukan untuk Godot 4.3 atau yang lebih baru. Selama editor Godot terbuka, build debug memuat ulang pustaka di dalamnya.',
    Platforms: 'Platform',
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'Lihat [opsi ekspor Godot](/reference/config/crossbind-config/#godot).',
};
