// The reference's "Libraries and package sources" page (src/reference/pages/extension-api/libraries.js) in Indonesian, keyed by its English.
export default {
    'Libraries and package sources': 'Pustaka dan sumber paket',
    'A library extension describes the native archive, the files consumed with it and how to build it.':
        'Ekstensi pustaka menjelaskan arsip native, file yang digunakan bersamanya, dan cara membangunnya.',
    'A library extension describes the native archive, the files consumed with it and how to build it. A project lists the library once in `extensions`.':
        'Ekstensi pustaka menjelaskan arsip native, file yang digunakan bersamanya, dan cara membangunnya. Proyek mencantumkan pustaka sekali di `extensions`.',
    'Map platform names to the packages that supply their archives. A single package can serve all of its own platforms.':
        'Memetakan nama platform ke paket yang menyediakan arsipnya. Satu paket dapat melayani semua platformnya sendiri.',
    'Use `false` to compile from source in the consuming project.':
        'Gunakan `false` untuk mengompilasi dari kode sumber di proyek yang menggunakan pustaka.',
    'A source directory or list of directories. Mutually exclusive with `recipe`.':
        'Direktori kode sumber atau daftar direktori. Tidak dapat digunakan bersama `recipe`.',
    '[Prepare and build a source tree](/reference/config/crossbind-build/).':
        '[Menyiapkan dan membangun pohon kode sumber](/reference/config/crossbind-build/).',
    'The library’s output folder, relative to its package.': 'Folder keluaran pustaka, relatif terhadap paketnya.',
    'Library name or names in link order. A function can choose them per target.':
        'Nama pustaka dalam urutan penautan. Fungsi dapat memilihnya per target.',
    'Choose `static` or `shared` where supported.': 'Pilih `static` atau `shared` jika didukung.',
    'Require a threading mode, for example `mt`.': 'Mewajibkan mode threading, misalnya `mt`.',
    'Compiler arguments required by consumers.': 'Argumen kompiler yang diperlukan proyek yang menggunakan pustaka.',
    'Linker arguments required by consumers.': 'Argumen linker yang diperlukan proyek yang menggunakan pustaka.',
    'Default environment for consumers.': 'Lingkungan default untuk proyek yang menggunakan pustaka.',
    'Data files from the library’s built files.': 'File data dari file pustaka yang sudah dibangun.',
    'The library’s own environment names or prefixes. A library cannot request every variable with `*`.':
        'Nama atau prefiks lingkungan milik pustaka itu sendiri. Pustaka tidak dapat meminta setiap variabel dengan `*`.',
    'Commands the recipe can build from the library’s source.':
        'Perintah yang dapat dibangun resep dari kode sumber pustaka.',
    'License information for code bundled with the library.':
        'Informasi lisensi untuk kode yang dibundel dengan pustaka.',
    'Dependency graph': 'Grafik dependensi',
    'List other libraries in `extensions` and declare their packages in package.json. Use `features` for optional components. The recipe’s `deps` includes the dependencies it uses. A project can [override fields](/reference/config/overrides/) without editing an installed library.':
        'Cantumkan pustaka lain di `extensions` dan deklarasikan paketnya di package.json. Gunakan `features` untuk komponen opsional. `deps` resep mencakup dependensi yang digunakannya. Proyek dapat [menimpa field](/reference/config/overrides/) tanpa mengedit pustaka yang terinstal.',
    "A Rust library declares `rust({ crate: '.' })` in its descriptor’s `extensions`. A consumer then sees the crate’s bindings while retaining its own language and build options.":
        "Pustaka Rust mendeklarasikan `rust({ crate: '.' })` di `extensions` pada deskriptornya. Proyek yang menggunakannya kemudian melihat binding crate tersebut sambil mempertahankan bahasa dan opsi build-nya sendiri.",
    'Package sources': 'Sumber paket',
    'Choose one source for each library in a link. The rule includes indirect dependencies. For example, `gdal()` brings the expat port. Conan’s `libkml` also brings expat, even when you omit `expat` from `conan({ … })`. zlib is the exception: Conan’s packages [use the port](/reference/extension-options/conan/#options).':
        'Pilih satu sumber untuk setiap pustaka dalam satu penautan. Aturan ini mencakup dependensi tidak langsung. Misalnya, `gdal()` membawa port expat. `libkml` dari Conan juga membawa expat, meskipun Anda menghilangkan `expat` dari `conan({ … })`. zlib adalah pengecualian: paket Conan [memakai port itu](/reference/extension-options/conan/#options).',
    'Crossbind checks declared names first. After resolving packages, it checks the package and library names for each target before compiling your code. For example, `tiff()` and Conan’s `libtiff` both provide `tiff`. The error names both sources. Keep the port or get the libraries that need to share a dependency from the same package manager. Changing their order cannot select a version.':
        'crossbind memeriksa nama yang dideklarasikan terlebih dahulu. Setelah menyelesaikan paket, crossbind memeriksa nama paket dan pustaka untuk setiap target sebelum mengompilasi kode Anda. Misalnya, `tiff()` dan `libtiff` dari Conan sama-sama menyediakan `tiff`. Kesalahan tersebut menyebutkan kedua sumber. Pertahankan port atau ambil pustaka yang perlu berbagi dependensi dari pengelola paket yang sama. Mengubah urutannya tidak dapat memilih versi.',
    'A package source resolves named packages from another package manager. For example, [Conan](/reference/extension-options/conan/) supplies C and C++ libraries. List the source in `extensions` where it is needed. Its package names also appear in the recipe’s `deps`.':
        'Sumber paket menyelesaikan paket bernama dari pengelola paket lain. Misalnya, [Conan](/reference/extension-options/conan/) menyediakan pustaka C dan C++. Cantumkan sumber tersebut di `extensions` di tempat yang diperlukan. Nama paketnya juga muncul di `deps` resep.',
};
