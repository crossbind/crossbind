// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Indonesian, keyed by its English.
export default {
    'Customizing a build': 'Menyesuaikan build',
    'Start with one command, then move repeatable choices into the project.':
        'Mulailah dengan satu perintah, lalu pindahkan pilihan yang berulang ke proyek.',
    'Start with one command, then move repeatable choices into the project. Look at the [configuration reference](/reference/config/crossbind-config/) for the complete set of settings.':
        'Mulailah dengan satu perintah, lalu pindahkan pilihan yang berulang ke proyek. Lihat [referensi konfigurasi](/reference/config/crossbind-config/) untuk kumpulan pengaturan yang lengkap.',
    'Select one build': 'Memilih satu build',
    'For a setting that varies with the target, write a function. Return the whole list for that target. A compiler can reuse an object across outputs, so select by platform or build type in `compileFlags`.':
        'Untuk pengaturan yang bergantung pada target, tulis sebuah fungsi. Kembalikan seluruh daftar untuk target tersebut. Kompiler dapat menggunakan kembali objek untuk beberapa keluaran, jadi pilihlah berdasarkan platform atau jenis build di `compileFlags`.',
    'Choose dependencies': 'Memilih dependensi',
    'Install a library with `crossbind add`. To choose a dependency per platform, make `extensions` a function of `{ platform }`. Use `without` to leave out a named extension brought in by another package.':
        'Instal pustaka dengan `crossbind add`. Untuk memilih dependensi per platform, jadikan `extensions` sebuah fungsi dari `{ platform }`. Gunakan `without` untuk mengecualikan ekstensi bernama yang dibawa oleh paket lain.',
    'Change a recipe': 'Mengubah resep',
    'Set [overrides](/reference/config/overrides/) to patch one library in this project. Rebuild after changing the recipe. Use `crossbind clean-deps` to discard locally rebuilt dependencies when you return to the published archives.':
        'Atur [penimpaan](/reference/config/overrides/) untuk menambal satu pustaka di proyek ini. Bangun ulang setelah mengubah resep. Gunakan `crossbind clean-deps` untuk membuang dependensi yang dibangun ulang secara lokal saat Anda kembali ke arsip yang diterbitkan.',
    'Keep the settings separate': 'Memisahkan pengaturan',
    'Use `outDir` for files and `output` for the kind of build. Put C++ options on [cpp()](/reference/extension-options/cpp/), bundler arguments after `--` and runtime options in [initNative](/reference/js/init-native/).':
        'Gunakan `outDir` untuk file dan `output` untuk jenis build. Letakkan opsi C++ di [cpp()](/reference/extension-options/cpp/), argumen bundler setelah `--`, dan opsi runtime di [initNative](/reference/js/init-native/).',
};
