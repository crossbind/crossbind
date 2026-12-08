// The guide's "ConanCenter" page (src/guide/pages/conan.js) in Indonesian, keyed by its English.
export default {
    ConanCenter: 'ConanCenter',
    'Import a C or C++ library from ConanCenter with the conan: scheme, built from source by crossbind.':
        'Impor pustaka C atau C++ dari ConanCenter dengan skema conan:, yang dibangun crossbind dari kode sumber.',
    "Declare a ConanCenter package in `conan({ … })` in `crossbind.config.js` and import its headers with the `conan:` prefix. crossbind builds the package from source, links it statically and binds the header like a prebuilt library's.":
        'Deklarasikan paket ConanCenter di `conan({ … })` di `crossbind.config.js` dan impor file header-nya dengan awalan `conan:`. crossbind mem-build paket dari kode sumber, menautkannya secara statis, dan menyediakan file header di JavaScript seperti file header sebuah pustaka siap pakai.',
    'What you need': 'Yang Anda perlukan',
    'With the default Docker runner, web, Android, Linux and Windows builds need nothing installed: the images carry Conan. iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH`. The first build of a package needs the network.':
        'Dengan runner Docker default, build web, Android, Linux, dan Windows tidak memerlukan instalasi apa pun: image sudah berisi Conan. Paket iOS dan macOS dibangun di Mac Anda dengan Xcode pada runner apa pun, sehingga memerlukan Conan 2.19 atau yang lebih baru dan CMake di `PATH`. Build pertama sebuah paket memerlukan jaringan.',
    'Under `RUNNER=LOCAL`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`; Android, Linux and Windows packages cannot build there.':
        'Dengan `RUNNER=LOCAL`, build web memerlukan Conan 2.19 atau yang lebih baru, Emscripten, dan CMake di `PATH`; paket Android, Linux, dan Windows tidak dapat dibangun di sana.',
    'Declare the package': 'Deklarasikan paket',
    "`crossbind add @crossbind/extension-conan` installs conan and lists it; its call holds what `conan:` imports. The key is the Conan package name; the value is a version, a Conan version range, or `{ version, options }` with the recipe's options as strings, numbers or booleans.":
        '`crossbind add @crossbind/extension-conan` menginstal conan dan mencantumkannya; pemanggilannya berisi apa yang diimpor `conan:`. Kuncinya adalah nama paket Conan; nilainya berupa versi, rentang versi Conan, atau `{ version, options }` dengan opsi resep sebagai string, angka, atau boolean.',
    '`shared` cannot be set: every package links statically.':
        '`shared` tidak dapat diatur: setiap paket ditautkan secara statis.',
    'Import a header': 'Impor file header',
    "`conan:<package>/<header>` names a header in the package's include folder, subfolders included: `conan:libxml2/libxml/parser.h`. Importing a package that `conan({ … })` does not declare fails the build. A package another one requires (zlib under libpng) is built and linked either way; declare it to import it too. A library your project lists may declare packages to conan as well: each builds once, as your project declares it, or else at the highest version where the options agree.":
        '`conan:<package>/<header>` menunjuk file header di folder include paket, termasuk subfolder: `conan:libxml2/libxml/parser.h`. Mengimpor paket yang tidak dideklarasikan `conan({ … })` menggagalkan build. Paket yang dibutuhkan paket lain (zlib di bawah libpng) tetap di-build dan ditautkan; deklarasikan untuk ikut mengimpornya. Pustaka yang dicantumkan proyek Anda juga dapat mendeklarasikan paket ke conan: masing-masing di-build sekali, sesuai deklarasi proyek Anda, jika tidak ada pada versi tertinggi tempat opsinya sesuai.',
    'The header binds like any [library header](/guide/bindings/#imports). Without a bundler, Node.js resolves `conan:` imports through the hooks `crossbind build -e node` writes ([Node.js](/guide/node/)).':
        'File header tersebut tersedia di JavaScript seperti [file header pustaka (library)](/guide/bindings/#imports) lainnya. Tanpa bundler, Node.js melakukan resolusi impor `conan:` melalui hook yang ditulis `crossbind build -e node` ([Node.js](/guide/node/)).',
    'Through your own header': 'Melalui file header Anda sendiri',
    "Every package's headers are on your native include path, so your own header can use them. That is also how to reach what cannot bind directly, such as templates and header-only libraries:":
        'File header setiap paket ada di jalur include native Anda, sehingga file header Anda sendiri dapat memakainya. Ini juga cara menjangkau apa yang tidak dapat tersedia di JavaScript secara langsung, seperti templat (template) dan pustaka yang hanya berupa file header:',
    "An exception thrown inside a package, such as libfmt's `fmt::format_error`, reaches your `catch`. Your sources compile with the defines a recipe declares for its users, such as libcurl's `CURL_STATICLIB` on Windows.":
        'Pengecualian (exception) yang dilempar di dalam paket, seperti `fmt::format_error` milik libfmt, sampai ke `catch` Anda. Kode sumber Anda dikompilasi dengan definisi makro yang dideklarasikan resep untuk penggunanya, seperti `CURL_STATICLIB` milik libcurl di Windows.',
    'React Native and Node.js': 'React Native dan Node.js',
    'The same imports work in a React Native app on Android and iOS. Android packages build for API level 33: in an app with a lower `minSdkVersion`, a package that calls a newer libc function fails to link. iOS packages build for iOS 15.1, device and simulator; run `pod install` again after you change `conan({ … })`.':
        'Impor yang sama berfungsi di aplikasi React Native di Android dan iOS. Paket Android dibangun untuk API level 33: di aplikasi dengan `minSdkVersion` yang lebih rendah, paket yang memanggil fungsi libc yang lebih baru gagal ditautkan. Paket iOS dibangun untuk iOS 15.1, untuk perangkat dan simulator; jalankan `pod install` lagi setelah Anda mengubah `conan({ … })`.',
    'A [Node.js addon](/guide/node/#addon) for macOS, Linux or Windows links the packages for its target, with the system libraries their recipes ask for. Their symbols stay inside the addon, so they never clash with the zlib and OpenSSL that Node.js exports.':
        '[Addon Node.js](/guide/node/#addon) untuk macOS, Linux, atau Windows menautkan paket untuk targetnya, beserta pustaka sistem yang diminta resep paket tersebut. Simbol paket tetap berada di dalam addon, sehingga tidak pernah bentrok dengan zlib dan OpenSSL yang diekspor Node.js.',
    'What a build does': 'Apa yang dilakukan build',
    'ConanCenter publishes no binaries for these toolchains, so the first build of a package compiles it from source. Built packages stay in `~/.crossbind/cache/conan/store`, shared by every project (`~/.crossbind/cache/conan-local/store` for iOS, macOS and `RUNNER=LOCAL`). A target installs again only when the packages declared to conan, the toolchain or `conan.lock` change. A debug build links the release archives.':
        'ConanCenter tidak menerbitkan biner untuk toolchain ini, sehingga build pertama sebuah paket mengompilasinya dari kode sumber. Paket yang sudah di-build tetap berada di `~/.crossbind/cache/conan/store`, dipakai bersama oleh setiap proyek (`~/.crossbind/cache/conan-local/store` untuk iOS, macOS, dan `RUNNER=LOCAL`). Sebuah target menginstal ulang hanya saat paket yang dideklarasikan ke conan, toolchain, atau `conan.lock` berubah. Build debug menautkan arsip rilis.',
    "Each install writes Conan's whole log to `.crossbind/conan/logs/<target>.log`; a failed one also prints its end.":
        'Setiap instalasi menulis seluruh log Conan ke `.crossbind/conan/logs/<target>.log`; instalasi yang gagal juga mencetak bagian akhirnya.',
    'What a recipe can reach': 'Apa yang dapat dijangkau resep',
    "A recipe is Python that runs the package's own build system, so crossbind fences it in as far as the runner allows:":
        'Resep adalah kode Python yang menjalankan sistem build milik paket itu sendiri, sehingga crossbind membatasinya sejauh yang dimungkinkan runner:',
    'Each `conan install` gets a work directory and a Conan home of its own, deleted when it ends: plugins, hooks, remotes or settings a recipe writes never reach the next install.':
        'Setiap `conan install` mendapatkan direktori kerja dan direktori home Conan sendiri, yang dihapus saat selesai: plugin, hook, remote, atau pengaturan yang ditulis resep tidak pernah sampai ke instalasi berikutnya.',
    'In the default Docker runner the container sees the package store and that work directory, not your project, and every path it reports back is checked before anything is copied. A [remote runner](/guide/remote-builds/) sends back only the built packages.':
        'Di runner Docker default, kontainer melihat penyimpanan paket dan direktori kerja tersebut, bukan proyek Anda, dan setiap jalur yang dilaporkannya kembali diperiksa sebelum apa pun disalin. [Runner jarak jauh](/guide/remote-builds/) hanya mengirim kembali paket yang sudah dibangun.',
    'The store is shared and writable, so a recipe built for one project can change what another later takes from it. Delete `~/.crossbind/cache/conan/store` to build every package again.':
        'Penyimpanan ini dipakai bersama dan dapat ditulisi, sehingga resep yang dibangun untuk satu proyek dapat mengubah apa yang kemudian diambil proyek lain darinya. Hapus `~/.crossbind/cache/conan/store` untuk membangun ulang semua paket.',
    'Under `RUNNER=LOCAL`, and for iOS and macOS on any runner, recipes run on your machine with your permissions.':
        'Dengan `RUNNER=LOCAL`, serta untuk iOS dan macOS pada runner apa pun, resep berjalan di mesin Anda dengan izin Anda.',
    'The lockfile': 'Lockfile',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it; delete it to resolve every version again.':
        'Instalasi pertama menulis `conan.lock` di samping `crossbind.config.js`. File ini mengunci versi dan revisi resep setiap paket: commit file ini. Instalasi berikutnya mengikutinya; hapus file ini untuk menentukan ulang semua versi.',
    TypeScript: 'TypeScript',
    'Each `conan:` import is typed by a declaration in `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes; a tsconfig with its own `include` needs `.crossbind/conan/types/**/*.d.ts` in it. The types list every function of the header, but only the ones you import are compiled in.':
        'Setiap impor `conan:` diberi tipe oleh deklarasi di `.crossbind/conan/types/`, yang disertakan oleh `@crossbind/typescript-config`; tsconfig dengan `include` sendiri perlu mencantumkan `.crossbind/conan/types/**/*.d.ts`. Tipe tersebut mencantumkan setiap fungsi file header, tetapi hanya fungsi yang Anda impor yang dikompilasi ke dalam build.',
    Licenses: 'Lisensi',
    '`crossbind licenses` lists every Conan package of the build with its license, source and license texts. It reads what the last build installed, so on a fresh checkout build first ([CLI](/guide/cli/#licenses)).':
        '`crossbind licenses` mencantumkan setiap paket Conan dalam build beserta lisensi, sumber, dan teks lisensinya. Perintah ini membaca apa yang diinstal build terakhir, jadi pada checkout baru, jalankan build terlebih dahulu ([CLI](/guide/cli/#licenses)).',
    Limits: 'Batasan',
    'No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Tanpa WASI: Conan tidak memiliki target WASI, sehingga `crossbind build -p wasi` berhenti selama conan tercantum.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails with Conan's own error; its options can often switch the failing part off.":
        'Resep yang tidak dapat dibangun untuk Emscripten, NDK, iOS, macOS, sysroot Linux, atau llvm-mingw gagal dengan kesalahan dari Conan sendiri; opsi resep tersebut sering kali dapat menonaktifkan bagian yang gagal.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added.":
        'Build web dan React Native hanya menautkan arsip milik paket itu sendiri: pustaka sistem dan kerangka kerja (framework) Apple yang diminta resepnya tidak ditambahkan.',
    "A header binds as far as a prebuilt library's does: C APIs bind, variadic functions when imported by name, templates do not.":
        'File header tersedia di JavaScript sejauh file header pustaka siap pakai: API C tersedia, fungsi variadik tersedia jika diimpor berdasarkan nama, templat tidak.',
    'Packages come from ConanCenter only; another remote, or a login to one, is not supported.':
        'Paket hanya berasal dari ConanCenter; remote lain, atau masuk ke remote tersebut, tidak didukung.',
};
