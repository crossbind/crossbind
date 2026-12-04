// The guide's "crossbind ports" page (src/guide/pages/libraries.js) in Indonesian, keyed by its English.
export default {
    'crossbind ports': 'Port crossbind',
    'Use a prebuilt C or C++ library from npm: install it per platform, list it, import its headers.':
        'Gunakan pustaka C atau C++ siap pakai dari npm: instal per platform, cantumkan, impor file header pustaka tersebut.',
    "16 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. Install the package for each platform you target, list it in `crossbind.config.js` and import the library's own headers.":
        'Sebanyak 16 pustaka (library) native diterbitkan sebagai paket (package) npm siap pakai: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF, dan lainnya. Instal paket untuk setiap platform yang Anda targetkan, cantumkan di `crossbind.config.js`, lalu impor file header milik pustaka itu sendiri.',
    'Install, list, import': 'Instal, cantumkan, impor',
    'Install the package for your platform and list its config in `dependencies`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        'Instal paket untuk platform Anda dan cantumkan konfigurasinya di `dependencies`. Build Anda hanya mengompilasi binding untuk file header yang Anda impor, lalu menautkan pustaka siap pakai.',
    "The path after `@crossbind/port-gdal/` is relative to the library's include folder: `@crossbind/port-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/bindings/#imports).":
        'Jalur setelah `@crossbind/port-gdal/` relatif terhadap folder include pustaka: `@crossbind/port-gdal/gdal.h` adalah `gdal.h` milik GDAL sendiri. Hanya yang Anda impor yang tersedia di JavaScript; lihat [apa yang disediakan file header pustaka](/guide/bindings/#imports).',
    'Meta package and platform variants': 'Paket meta dan varian platform',
    'Each library is a family. The meta package, `@crossbind/port-gdal`, holds the recipe and the license metadata and gives the name you import headers by; every platform package depends on it. Install and list the platform packages you build for: each build links the one for its target. A React Native app lists two:':
        'Setiap pustaka merupakan satu keluarga paket. Paket meta, `@crossbind/port-gdal`, berisi resep dan metadata lisensi, serta memberikan nama yang Anda pakai untuk mengimpor file header; setiap paket platform bergantung padanya. Instal dan cantumkan paket platform untuk setiap platform yang Anda bangun: setiap build menautkan paket yang sesuai dengan targetnya. Aplikasi React Native mencantumkan dua:',
    'The recipe, the license metadata and the header name. Installed with every variant.':
        'Resep, metadata lisensi, dan nama file header. Terinstal bersama setiap varian.',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'Pustaka wasm32, `st` dan `mt`, untuk browser, Node.js, dan edge.',
    'arm64-v8a and x86_64 libraries, for [React Native](/guide/react-native/).':
        'Pustaka arm64-v8a dan x86_64, untuk [React Native](/guide/react-native/).',
    'Device and simulator libraries as an xcframework, for [React Native](/guide/react-native/).':
        'Pustaka perangkat dan simulator dalam bentuk xcframework, untuk [React Native](/guide/react-native/).',
    'arm64 and x64 libraries, for [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        'Pustaka arm64 dan x64, untuk [addon Node.js](/guide/node/#addon), [Electron](/guide/electron/), dan [program native](/guide/executables/#native).',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        'Pustaka `wasm32-wasip3`, untuk perintah dan komponen [WASI](/guide/executables/#wasi).',
    'Prebuilt Node-API addons: Node.js with nothing to build.':
        'Addon Node-API siap pakai: Node.js tanpa perlu membangun apa pun.',
    'The upstream command-line tools, as npm commands that run on wasmtime.':
        'Alat baris perintah upstream, sebagai perintah npm yang berjalan di wasmtime.',
    Licenses: 'Lisensi',
    "A port's npm `license` field is the wrapped library's license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/guide/cli/#licenses)).":
        'Bidang (field) `license` npm dari sebuah port adalah lisensi pustaka yang dibungkusnya, dan setiap paket platform menyertakan teks lisensinya sebagai `LICENSE` (paket GDAL juga menyertakan lisensi pustaka yang dikompilasi ke dalamnya, di `dist/licenses/`). Paket tidak membawa file pemberitahuan atau SBOM: tulis keduanya untuk apa yang ditautkan build Anda dengan `crossbind licenses --notices --sbom`, yang juga menandai lisensi copyleft seperti LGPL milik GEOS dan libiconv ([CLI](/guide/cli/#licenses)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing/).':
        'Pustaka Anda sendiri dapat dirilis dengan cara yang sama: lihat [Menerbitkan paket](/guide/publishing/).',
    'The catalog': 'Katalog',
    "[The catalog](/ports/) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[Katalog](/ports/) mencantumkan setiap pustaka beserta versi upstream dan lisensinya. Halaman setiap pustaka berisi perintah instalasi untuk setiap platform dan, jika ada, aplikasi yang berjalan langsung di browser, contoh lengkap, dan alat baris perintah.',
    'Nothing to build': 'Tanpa perlu membangun',
    'Two kinds of package need no crossbind build. Every port has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} ports, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'Dua jenis paket tidak memerlukan build crossbind. Setiap port memiliki paket `-standalone-napi` untuk Node.js: npm menginstal addon siap pakai untuk mesin Anda, dan paket tersebut mengekspor setiap fungsi, kelas, dan konstanta dari file header publiknya ([Node.js](/guide/node/#addon)). Untuk {count} port, paket `-standalone-wasi` menerbitkan alat baris perintah upstream sebagai perintah npm (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) yang berjalan di wasmtime ([Program native](/guide/executables/#tools)). Keduanya menyertakan SBOM dan bidang `license` yang mencakup semua yang ditautkan di dalamnya.',
    'Rebuilding from source': 'Membangun ulang dari kode sumber',
    "To change a port's version, a flag or a patch, add `crossbind.overrides.js` next to your config. crossbind then rebuilds that dependency from source into `.crossbind/deps/` for each platform you build, and links it instead.":
        'Untuk mengubah versi, flag, atau patch sebuah port, tambahkan `crossbind.overrides.js` di samping konfigurasi Anda. crossbind lalu membangun ulang dependensi tersebut dari kode sumber ke `.crossbind/deps/` untuk setiap platform yang Anda bangun, dan menautkan hasilnya sebagai gantinya.',
    '`crossbind build --rebuild-deps <names>` rebuilds once without the file. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`crossbind build --rebuild-deps <names>` membangun ulang sekali tanpa file tersebut. iOS menerapkan override saat `pod install`, jadi jalankan perintah itu lagi setelah Anda mengubahnya.',
};
