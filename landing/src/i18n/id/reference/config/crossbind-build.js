// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Indonesian, keyed by its English.
export default {
    'Library recipes': 'Resep pustaka',
    'Describe how to build a library under library.recipe in the extension descriptor.':
        'Jelaskan cara membangun pustaka di library.recipe pada deskriptor ekstensi.',
    'Describe how to build a library under `library.recipe` in the extension descriptor. Its paths start at the package root.':
        'Jelaskan cara membangun pustaka di `library.recipe` pada deskriptor ekstensi. Jalurnya dimulai dari akar paket.',
    'A local CMake library': 'Pustaka CMake lokal',
    'Source trees': 'Pohon kode sumber',
    'A local directory or a download URL. A function can choose a source for a version or platform.':
        'Direktori lokal atau URL unduhan. Fungsi dapat memilih sumber untuk versi atau platform.',
    'Required for a download. Pin the source version and verify the digest when updating it.':
        'Wajib untuk unduhan. Sematkan versi kode sumber dan verifikasi digest saat memperbaruinya.',
    'A local copy skips `.git`, `node_modules`, `.crossbind`, a `dist` next to a package.json, build, cache and output folders, the library’s own `outDir` and separate projects inside the package. A nested project has its own package.json and crossbind config. This also applies when the package is a subfolder of the source.':
        'Salinan lokal melewati `.git`, `node_modules`, `.crossbind`, `dist` di samping package.json, folder build, cache, dan keluaran, `outDir` milik pustaka itu sendiri, serta proyek terpisah di dalam paket. Proyek bersarang memiliki package.json dan konfigurasi crossbind sendiri. Hal ini juga berlaku jika paket adalah subfolder dari kode sumber.',
    'Prepare a copy': 'Menyiapkan salinan',
    'Patch files applied to the prepared source.': 'File patch yang diterapkan ke kode sumber yang disiapkan.',
    'Text changes, each with `files`, `find` and a string `replace`.':
        'Perubahan teks, masing-masing dengan `files`, `find`, dan string `replace`.',
    'Map files from the package to paths inside the prepared source.':
        'Memetakan file dari paket ke jalur di dalam kode sumber yang disiapkan.',
    'Map files to destinations in the package.': 'Memetakan file ke tujuannya di dalam paket.',
    'Build the archive': 'Membangun arsip',
    'Arguments for the build system. A function can inspect the platform and the paths in `deps`.':
        'Argumen untuk sistem build. Fungsi dapat memeriksa platform dan jalur di `deps`.',
    'Environment for the build tools.': 'Lingkungan untuk alat build.',
    'Use `cmake`, `configure` or `make` from `crossbind/kit`, or supply your own build function.':
        'Gunakan `cmake`, `configure`, atau `make` dari `crossbind/kit`, atau berikan fungsi build Anda sendiri.',
    'The kit also provides `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` and `iconPng`.':
        'Kit ini juga menyediakan `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco`, dan `iconPng`.',
    'For page outputs, import `localPage` from `crossbind/kit`. Set `name` and `files`. Supply a `source` directory or let the project build the page. Use `prepare(directory, context)` to edit the staged copy.':
        'Untuk menghasilkan halaman, impor `localPage` dari `crossbind/kit`. Tetapkan `name` dan `files`. Tentukan direktori di `source` atau biarkan proyek membangun halaman. Gunakan `prepare(directory, context)` untuk menyunting salinan yang disiapkan untuk pengemasan.',
    '`checkProgram(source, { target, machine, loader })` checks an ELF64 executable from a file path or a `Buffer`. Optional settings include `abi`, `libraries` and `allowStatic`.':
        '`checkProgram(source, { target, machine, loader })` memeriksa berkas eksekusi ELF64 dari jalur berkas atau `Buffer`. Pengaturan opsional mencakup `abi`, `libraries`, dan `allowStatic`.',
    '`checkFiles(page, files)` rejects duplicate paths and symbolic links. `copyPage(page, directory, files)` checks and copies the listed files into a new or empty directory. `await embedWasm(file, bytes)` replaces one `/* crossbind.wasm */` marker with the validated Wasm bytes as a list of decimal numbers.':
        '`checkFiles(page, files)` menolak jalur duplikat dan tautan simbolis. `copyPage(page, directory, files)` memeriksa dan menyalin file yang tercantum ke direktori baru atau kosong. `await embedWasm(file, bytes)` mengganti satu penanda `/* crossbind.wasm */` dengan byte Wasm yang telah divalidasi dalam bentuk daftar bilangan desimal.',
    'Use `args` for project-specific configuration flags. Resolve dependency paths from `deps`, including packages supplied by package sources.':
        'Gunakan `args` untuk flag konfigurasi khusus proyek. Selesaikan jalur dependensi dari `deps`, termasuk paket yang disediakan oleh sumber paket.',
    Reuse: 'Penggunaan kembali',
    'Several targets may share one prepared tree. Changes to source or edits create a new tree. Once no target uses the old tree, the build can discard it.':
        'Beberapa target dapat berbagi satu pohon yang disiapkan. Perubahan pada kode sumber atau perubahan teks membuat pohon baru. Setelah tidak ada target yang menggunakan pohon lama, build dapat membuangnya.',
    'Consumer builds': 'Build proyek yang menggunakan pustaka',
    '[Override a recipe](/reference/config/overrides/#dependencies) to try a patch before publishing a new version.':
        '[Timpa resep](/reference/config/overrides/#dependencies) untuk mencoba patch sebelum menerbitkan versi baru.',
    Source: 'Kode sumber',
};
