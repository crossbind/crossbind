// The guide's "Prebuilt libraries" page (src/guide/pages/prebuilt-libraries.js) in Indonesian, keyed by its English.
export default {
    'Prebuilt libraries': 'Pustaka siap pakai',
    'Use a prebuilt C or C++ library from npm: add it, import its headers.':
        'Gunakan pustaka C atau C++ siap pakai dari npm: tambahkan, lalu impor file header-nya.',
    "18 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. `crossbind add` installs one with its package for each platform you build and lists it in `crossbind.config.js`; then import the library's own headers.":
        'Sebanyak 18 pustaka (library) native diterbitkan sebagai paket (package) npm siap pakai: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF, dan lainnya. `crossbind add` menginstal salah satunya beserta paketnya untuk setiap platform yang Anda build dan mencantumkannya di `crossbind.config.js`; lalu impor file header milik pustaka itu sendiri.',
    'Add, import': 'Tambahkan, impor',
    '`crossbind add` installs the library with its packages for the platforms the project builds, the web, Android and iOS unless `-p` names others, and lists it in `extensions`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        '`crossbind add` menginstal pustaka beserta paketnya untuk platform yang dibangun proyek, yaitu web, Android, dan iOS kecuali `-p` menyebutkan yang lain, dan mencantumkannya di `extensions`. Build Anda hanya mengompilasi binding untuk file header yang Anda impor, lalu menautkan pustaka siap pakai.',
    "The path after `@crossbind/extension-gdal/` is relative to the library's include folder: `@crossbind/extension-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/cpp/#imports).":
        'Jalur setelah `@crossbind/extension-gdal/` relatif terhadap folder include pustaka: `@crossbind/extension-gdal/gdal.h` adalah `gdal.h` milik GDAL sendiri. Hanya yang Anda impor yang tersedia di JavaScript; lihat [apa yang disediakan file header pustaka](/guide/cpp/#imports).',
    'Meta package and platform variants': 'Paket meta dan varian platform',
    'Each library is a family. The meta package, `@crossbind/extension-gdal`, holds the recipe and the license metadata, gives the name you import headers by and is what your config lists; every platform package depends on it. Each build links the platform package of its target: `-p` installs those of other platforms, and a build for a platform whose package is missing stops, naming it.':
        'Setiap pustaka adalah sebuah keluarga. Paket meta, `@crossbind/extension-gdal`, berisi resep dan metadata lisensi, memberikan nama yang Anda gunakan untuk mengimpor file header, dan merupakan apa yang dicantumkan konfigurasi Anda; setiap paket platform bergantung padanya. Setiap build menautkan paket platform target-nya: `-p` menginstal paket platform lain, dan build untuk platform yang paketnya tidak ada akan berhenti dan menyebutkannya.',
    'The recipe, the license metadata, the header name and what your config lists. Installed with every variant.':
        'Resep, metadata lisensi, nama file header, dan apa yang dicantumkan konfigurasi Anda. Diinstal bersama setiap varian.',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'Pustaka wasm32, `st` dan `mt`, untuk browser, Node.js, dan edge.',
    'arm64-v8a and x86_64 libraries, and armeabi-v7a ones for TVs, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        'Pustaka arm64-v8a dan x86_64, serta armeabi-v7a untuk TV, untuk [Aplikasi](/guide/apps/) dan [React Native](/guide/react-native/).',
    'Device and simulator libraries, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        'Pustaka perangkat dan simulator, untuk [Aplikasi](/guide/apps/) dan [React Native](/guide/react-native/).',
    'arm64 and x64 libraries, for [Apps](/guide/apps/) (all but `-linuxmusl`), [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        'Pustaka arm64 dan x64, untuk [Aplikasi](/guide/apps/) (kecuali `-linuxmusl`), [addon Node.js](/guide/node/#addon), [Electron](/guide/electron/), dan [program native](/guide/executables/#native).',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        'Pustaka `wasm32-wasip3`, untuk perintah dan komponen [WASI](/guide/executables/#wasi).',
    'Prebuilt Node-API addons: Node.js with nothing to build.':
        'Addon Node-API siap pakai: Node.js tanpa perlu membangun apa pun.',
    'The upstream command-line tools, as npm commands that run on wasmtime.':
        'Alat baris perintah upstream, sebagai perintah npm yang berjalan di wasmtime.',
    Licenses: 'Lisensi',
    "A library's npm `license` field is its upstream license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/reference/cli/licenses/)).":
        'Bidang (field) `license` npm dari sebuah pustaka adalah lisensi upstream-nya, dan setiap paket platform menyertakan teks lisensinya sebagai `LICENSE` (paket GDAL juga menyertakan lisensi pustaka yang dikompilasi ke dalamnya, di `dist/licenses/`). Paket tidak membawa file pemberitahuan atau SBOM: tulis keduanya untuk apa yang ditautkan build Anda dengan `crossbind licenses --notices --sbom`, yang juga menandai lisensi copyleft seperti LGPL milik GEOS dan libiconv ([CLI](/reference/cli/licenses/)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing-a-library/).':
        'Pustaka Anda sendiri dapat dirilis dengan cara yang sama: lihat [Menerbitkan paket](/guide/publishing-a-library/).',
    'The catalog': 'Katalog',
    "[The catalog](/extensions/#libraries) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[Katalog](/extensions/#libraries) mencantumkan setiap pustaka beserta versi upstream dan lisensinya. Halaman setiap pustaka berisi perintah instalasi untuk setiap platform dan, jika ada, aplikasi yang berjalan langsung di browser, contoh lengkap, dan alat baris perintah.',
    'Nothing to build': 'Tanpa perlu membangun',
    'Two kinds of package need no crossbind build. Every library but Apache Arrow has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} libraries, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'Dua jenis paket tidak memerlukan build crossbind. Setiap pustaka kecuali Apache Arrow memiliki paket `-standalone-napi` untuk Node.js: npm menginstal addon siap pakai untuk mesin Anda, dan paket tersebut mengekspor setiap fungsi, kelas, dan konstanta dari file header publiknya ([Node.js](/guide/node/#addon)). Untuk {count} pustaka, paket `-standalone-wasi` menerbitkan alat baris perintah upstream sebagai perintah npm (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) yang berjalan di wasmtime ([Program native](/guide/executables/#tools)). Keduanya menyertakan SBOM dan bidang `license` yang mencakup semua yang ditautkan di dalamnya.',
    'Rebuilding from source': 'Membangun ulang dari kode sumber',
    "A library's features turn on what its prebuilt leaves out, or off what it has: `gdal({ features: { jpeg2000: true, curl: false } })`. A library asked for features other than its prebuilt's, or named in `overrides` to change its version, a flag or a patch, is rebuilt from source into `.crossbind/deps/` for each platform you build, and linked instead.":
        'Feature sebuah pustaka mengaktifkan apa yang ditinggalkan versi siap pakainya, atau menonaktifkan apa yang dimilikinya: `gdal({ features: { jpeg2000: true, curl: false } })`. Pustaka yang diminta fitur selain milik versi siap pakainya, atau disebut di `overrides` untuk mengubah versinya, sebuah flag, atau patch, dibangun ulang dari kode sumber ke `.crossbind/deps/` untuk setiap platform yang Anda build, lalu ditautkan sebagai gantinya.',
    "A feature can bring a library of its own, whose platform packages your project installs: GDAL's `parquet` takes `@crossbind/extension-arrow-wasm` on the web. A build that misses one stops and names it.":
        'Sebuah feature dapat membawa pustaka tersendiri, yang paket platformnya diinstal oleh proyek Anda: `parquet` milik GDAL memerlukan `@crossbind/extension-arrow-wasm` di web. Build yang kekurangan salah satunya berhenti dan menyebutkan namanya.',
    '`without` leaves a library out wherever the graph links it. `overrides` and `without` are read in the project being built alone, and stop the publish of a library that has them. `crossbind build --rebuild-deps <names>` rebuilds once without an override. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`without` mengecualikan pustaka di mana pun graf menautkannya. `overrides` dan `without` hanya dibaca di proyek yang sedang dibangun, dan menghentikan penerbitan pustaka yang memilikinya. `crossbind build --rebuild-deps <names>` membangun ulang sekali tanpa penimpaan. iOS mengambil penimpaan saat `pod install`, jadi jalankan lagi setelah Anda mengubahnya.',
};
