// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Indonesian, keyed by its English.
export default {
    'Changing a build': 'Mengubah build',
    'Use a command option for a single build, a project setting for a repeatable choice and a library override for a dependency.':
        'Gunakan opsi perintah untuk satu build, pengaturan proyek untuk pilihan yang berulang, dan penimpaan pustaka untuk dependensi.',
    'Select targets': 'Memilih target',
    'Measure performance with `-b release`. Debug builds use `-O0` and skip optimization. Explicit selections must have a job to run. A default list can cover several platforms and outputs. See [configuration](/reference/config/crossbind-config/#target).':
        'Ukur performa dengan `-b release`. Build debug menggunakan `-O0` dan melewati optimisasi. Pilihan eksplisit harus memiliki job untuk dijalankan. Daftar default dapat mencakup beberapa platform dan keluaran. Lihat [konfigurasi](/reference/config/crossbind-config/#target).',
    'Choose flags per target': 'Memilih flag per target',
    'Change a dependency': 'Mengubah dependensi',
    'Each key of `overrides` names an extension. Write the field directly under that key, even for a [recipe](/reference/config/crossbind-build/) field. A function receives the original value in `own` together with the recipe context.':
        'Setiap kunci `overrides` menyebutkan sebuah ekstensi. Tulis field langsung di bawah kunci tersebut, bahkan untuk field [resep](/reference/config/crossbind-build/). Fungsi menerima nilai asli di `own` bersama dengan konteks resep.',
    'Changing a recipe, version, native folder, archive type or dependencies requests a source build. Relative override paths start in the project. Relative paths from the original recipe stay relative to its package.':
        'Mengubah resep, versi, folder native, jenis arsip, atau dependensi memerlukan build dari kode sumber. Jalur relatif penimpaan dimulai dari proyek. Jalur relatif dari resep asli tetap relatif terhadap paketnya.',
    Defaults: 'Default',
    'Omit a setting to keep the extension’s default. In a function setting, return `null` to leave the target unchanged. Use [crossbind config](/reference/cli/config/) to set the runner for this machine.':
        'Hilangkan pengaturan untuk mempertahankan default ekstensi. Dalam pengaturan berupa fungsi, kembalikan `null` agar target tidak berubah. Gunakan [crossbind config](/reference/cli/config/) untuk mengatur runner bagi mesin ini.',
    Source: 'Kode sumber',
};
