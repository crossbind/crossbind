// The reference's "conan()" page (src/reference/pages/extension-options/conan.js) in Indonesian, keyed by its English.
export default {
    'conan()': 'conan()',
    'The options of conan(), what a recipe can reach, conan.lock, types, licenses and limits.':
        'Opsi conan(), apa yang dapat dijangkau resep, conan.lock, tipe, lisensi, dan batasan.',
    '`conan()` gives a project the C and C++ packages of ConanCenter. This page lists what it needs, what a recipe can reach, its lock file, the types it binds, the licenses it reports and its limits.':
        '`conan()` memberi proyek paket C dan C++ dari ConanCenter. Halaman ini mencantumkan apa yang dibutuhkannya, apa yang dapat dijangkau resep, file kunci (lock file) miliknya, tipe yang disediakannya di JavaScript, lisensi yang dilaporkannya, dan batasannya.',
    Options: 'Opsi',
    '`conan({ … })` takes the packages `conan:` imports, each by its Conan package name:':
        '`conan({ … })` menerima paket yang diimpor `conan:`, masing-masing berdasarkan nama paket Conan miliknya:',
    'A value is a version, a Conan version range, or `{ version, options, cmake }`. `options` holds options the recipe defines. `cmake` holds CMake variables for what the recipe has no option for, as in `cmake: { HDF5_ENABLE_THREADS: false }`.':
        'Nilainya berupa versi, rentang versi Conan, atau `{ version, options, cmake }`. `options` berisi opsi yang didefinisikan resep. `cmake` berisi variabel CMake untuk hal yang tidak punya opsi di resep, seperti `cmake: { HDF5_ENABLE_THREADS: false }`.',
    "Where the project links the zlib port, as `gdal()` and `tiff()` do, packages that require zlib are built against it, at the port's version.":
        'Jika proyek menautkan port zlib, seperti yang dilakukan `gdal()` dan `tiff()`, paket yang memerlukan zlib dibangun dengan port itu, pada versi port tersebut.',
    "A library or an extension the project uses may declare packages of its own the same way, as gdal's `jpeg2000` feature declares openjpeg. Each package is installed once: the project's own declaration wins, else the highest version where their options agree, which a line says; options that differ stop the build until the project declares the package.":
        'Pustaka atau ekstensi yang dipakai proyek dapat mendeklarasikan paket miliknya sendiri dengan cara yang sama, seperti fitur `jpeg2000` milik gdal yang mendeklarasikan openjpeg. Setiap paket diinstal sekali: deklarasi milik proyek sendiri yang berlaku, jika tidak ada, versi tertinggi jika opsinya sesuai, yang disebutkan dalam sebuah baris; opsi yang berbeda menghentikan build hingga proyek mendeklarasikan paket tersebut.',
    'An option the recipe does not have stops the build after `conan install`. A default option the recipe drops for a target, as zlib drops `fPIC` on Windows, is skipped there.':
        'Opsi yang tidak dimiliki resep menghentikan build setelah `conan install`. Opsi default yang dihapus resep untuk suatu target, seperti zlib yang menghapus `fPIC` di Windows, dilewati di sana.',
    "`conan:<package>/<header>` names a header under the package's include directory, subdirectories included: `conan:libxml2/libxml/parser.h`.":
        '`conan:<package>/<header>` menyebutkan file header di bawah direktori include milik paket, termasuk subdirektorinya: `conan:libxml2/libxml/parser.h`.',
    'Importing a package that `conan({ … })` does not declare fails the build. A package that another one requires, as zlib under libpng, is built and linked either way, and importable once it is declared.':
        'Mengimpor paket yang tidak dideklarasikan `conan({ … })` menggagalkan build. Paket yang dibutuhkan paket lain, seperti zlib di bawah libpng, tetap dibangun dan ditautkan, dan dapat diimpor setelah dideklarasikan.',
    'A `conan:` import in a project that does not list conan stops the build, naming `crossbind add @crossbind/extension-conan`.':
        'Impor `conan:` dalam proyek yang tidak mencantumkan conan menghentikan build, dengan menyebutkan `crossbind add @crossbind/extension-conan`.',
    '`shared` is not an option you can set: every package links statically into the module.':
        '`shared` bukan opsi yang dapat Anda atur: setiap paket ditautkan secara statis ke dalam modul.',
    Requirement: 'Persyaratan',
    'With the default Docker runner, web, Android, Linux addon and Windows addon builds need nothing installed: the toolchain images carry Conan (2.33, from image family 1.0.11). iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH` (`brew install conan`, or `pipx install conan`); a Conan release older than your Xcode still takes its clang. `crossbind doctor` says whether the `conan` on the `PATH` does. The first build of a package needs the network, for ConanCenter and the sources its recipe downloads.':
        'Dengan runner Docker default, build web, Android, addon Linux, dan addon Windows tidak memerlukan instalasi apa pun: image toolchain sudah berisi Conan (2.33, sejak keluarga image 1.0.11). Paket iOS dan macOS dibangun di Mac Anda dengan Xcode pada runner apa pun, sehingga memerlukan Conan 2.19 atau yang lebih baru dan CMake di `PATH` (`brew install conan`, atau `pipx install conan`); rilis Conan yang lebih lama daripada Xcode Anda tetap menerima clang milik Xcode tersebut. `crossbind doctor` memberi tahu apakah `conan` di `PATH` memenuhi syarat tersebut. Build pertama sebuah paket memerlukan jaringan, untuk ConanCenter dan kode sumber yang diunduh resepnya.',
    "Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`. Android, Linux and Windows packages are refused there: they need the images' NDK, sysroots and llvm-mingw.":
        'Dengan `RUNNER=local`, build web memerlukan Conan 2.19 atau yang lebih baru, Emscripten, dan CMake di `PATH`. Paket Android, Linux, dan Windows ditolak di sana: paket tersebut memerlukan NDK, sysroot, dan llvm-mingw milik image.',
    'What a recipe can reach': 'Apa yang dapat dijangkau resep',
    "A recipe is Python, and it runs the package's own build system. crossbind keeps that away from everything else:":
        'Resep adalah kode Python, dan menjalankan sistem build milik paket itu sendiri. crossbind menjauhkannya dari segala hal lain:',
    "Every `conan install` gets a work directory and a Conan home of its own, both deleted when it ends. Plugins, hooks, remotes or settings a recipe writes there never reach the next install, and no remote login carries over: packages come from ConanCenter, Conan's default remote.":
        'Setiap `conan install` mendapatkan direktori kerja dan direktori home Conan sendiri, keduanya dihapus saat selesai. Plugin, hook, remote, atau pengaturan yang ditulis resep di sana tidak pernah sampai ke instalasi berikutnya, dan tidak ada proses masuk ke remote yang terbawa: paket berasal dari ConanCenter, remote default Conan.',
    "With the default `RUNNER=docker`, the container sees the package store and that work directory, not your project. What it reports back is checked before anything is copied: names and library names must be plain names, and every path, links followed, must stay inside the package's own folder in the store.":
        'Dengan `RUNNER=docker` default, kontainer melihat penyimpanan paket dan direktori kerja tersebut, bukan proyek Anda. Apa yang dilaporkannya kembali diperiksa sebelum apa pun disalin: nama dan nama pustaka harus berupa nama biasa, dan setiap jalur, dengan tautan diikuti, harus tetap berada di dalam folder milik paket itu sendiri di penyimpanan.',
    'A define a recipe declares for the code that uses it reaches your compile as one argument, and only as a plain name with a plain value (letters, digits and `_`, and `. + - / , :` in the value); any other is left out, with a notice.':
        'Define yang dideklarasikan resep untuk kode yang memakainya sampai ke kompilasi Anda sebagai satu argumen, dan hanya sebagai nama biasa dengan nilai biasa (huruf, angka, dan `_`, serta `. + - / , :` di dalam nilai); define lainnya dihilangkan, dengan pemberitahuan.',
    "The store itself is shared and writable: a recipe built for one project can change what another project later takes from it, as a crate's build script can change cargo's registry cache. Delete `~/.crossbind/cache/conan/store` to build every package again.":
        'Penyimpanan itu sendiri dipakai bersama dan dapat ditulisi: resep yang dibangun untuk satu proyek dapat mengubah apa yang kemudian diambil proyek lain darinya, seperti skrip build milik crate yang dapat mengubah cache registry cargo. Hapus `~/.crossbind/cache/conan/store` untuk membangun ulang semua paket.',
    'With `CROSSBIND_RUNNER=docker-exec`, conan runs in the long-lived container the runner starts for the workspace.':
        'Dengan `CROSSBIND_RUNNER=docker-exec`, Conan berjalan di kontainer berumur panjang yang dimulai runner untuk workspace.',
    "With `RUNNER=remote`, conan runs on the runner of the package's image: the work directory travels, sources and build folders stay on the runner, and the built packages come back into the local store ([Remote builds](/guide/remote-builds/)).":
        'Dengan `RUNNER=remote`, conan berjalan di runner milik image paket tersebut: direktori kerja ikut dikirim, folder kode sumber dan build tetap berada di runner, dan paket yang sudah dibangun kembali ke penyimpanan lokal ([Build jarak jauh](/guide/remote-builds/)).',
    'With `RUNNER=local`, and for iOS and macOS whatever the runner, recipes run on your machine with your permissions, like any other host build.':
        'Dengan `RUNNER=local`, serta untuk iOS dan macOS pada runner apa pun, resep berjalan di mesin Anda dengan izin Anda, seperti build host lainnya.',
    'conan.lock': 'conan.lock',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it and add requirements it does not list yet; delete it to resolve every version again.':
        'Instalasi pertama menulis `conan.lock` di samping `crossbind.config.js`. File ini mengunci versi dan revisi resep setiap paket: commit file ini. Instalasi berikutnya mengikutinya dan menambahkan kebutuhan yang belum dicantumkannya; hapus file ini untuk melakukan resolusi ulang semua versi.',
    Types: 'Tipe',
    "Each `conan:` import is typed by an ambient module, `declare module 'conan:zlib/zlib.h'`, under `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes (see [TypeScript](/reference/js/typescript/)).":
        "Setiap impor `conan:` mendapatkan tipe dari modul ambient, `declare module 'conan:zlib/zlib.h'`, di bawah `.crossbind/conan/types/`, yang disertakan oleh `@crossbind/typescript-config` (lihat [TypeScript](/reference/js/typescript/)).",
    "The declarations list every bindable function of the header, even before the app imports it; only the imported ones are compiled in. A package's `ignoredDeclarations` still apply.":
        'Deklarasi tersebut mencantumkan setiap fungsi file header yang dapat disediakan di JavaScript, bahkan sebelum aplikasi mengimpornya; hanya yang diimpor yang ikut dikompilasi. `ignoredDeclarations` milik paket tetap berlaku.',
    Licenses: 'Lisensi',
    "`crossbind licenses` lists every Conan package of the build with the license its recipe declares (a recipe's list as all of them, joined with `AND`), the source URL and SHA-256 the recipe downloads, and the license texts the package ships. The SBOM names it `pkg:conan/<package>@<version>`. It reads what the last build installed, so on a fresh checkout build first; until then it stops with an error instead of leaving the packages out.":
        '`crossbind licenses` mencantumkan setiap paket Conan dalam build beserta lisensi yang dideklarasikan resepnya (daftar milik resep sebagai gabungan semuanya, digabung dengan `AND`), URL sumber dan SHA-256 yang diunduh resep, serta teks lisensi yang disertakan paket. SBOM menamainya `pkg:conan/<package>@<version>`. Perintah ini membaca apa yang diinstal build terakhir, jadi pada checkout baru, jalankan build terlebih dahulu; sebelum itu, perintah ini berhenti dengan kesalahan alih-alih menghilangkan paket tersebut.',
    Limits: 'Batasan',
    'No WASI builds: Conan has no WASI target at all, so `-p wasi` stops while conan is listed.':
        'Tanpa build WASI: Conan sama sekali tidak memiliki target WASI, sehingga `-p wasi` berhenti selama conan tercantum.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails the build with Conan's own error. The recipe's options can often switch the failing part off.":
        'Resep yang tidak dapat dibangun untuk Emscripten, NDK, iOS, macOS, sysroot Linux, atau llvm-mingw menggagalkan build dengan kesalahan dari Conan sendiri. Opsi resep tersebut sering kali dapat menonaktifkan bagian yang gagal.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added, so a package that needs one there stops the build at its symbols.":
        'Build web dan React Native hanya menautkan arsip milik paket itu sendiri: pustaka sistem dan framework Apple yang diminta resepnya tidak ditambahkan, sehingga paket yang membutuhkan salah satunya di sana menghentikan build pada simbolnya.',
    "A header binds as far as a prebuilt library's headers do ([C++ types](/reference/bindings/cpp/)): C APIs bind, and variadic functions such as `gzprintf` when imported by name; templates do not.":
        'File header tersedia di JavaScript sejauh file header pustaka siap pakai ([Tipe C++](/reference/bindings/cpp/)): API C tersedia, begitu pula fungsi variadik seperti `gzprintf` jika diimpor berdasarkan nama; templat tidak.',
    'Packages come from ConanCenter only; another remote or a login to one is not supported.':
        'Paket hanya berasal dari ConanCenter; remote lain, atau masuk ke remote tersebut, tidak didukung.',
};
