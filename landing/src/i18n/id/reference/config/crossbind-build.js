// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Indonesian, keyed by its English.
export default {
    'crossbind.build.js': 'crossbind.build.js',
    "Every export of a package's build hooks file, and when the CLI calls each.":
        'Setiap ekspor file hook build sebuah paket, dan kapan CLI memanggil masing-masing.',
    "A package author's file: how to fetch and build the upstream library a package wraps. Apps never write it. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        'File milik penulis paket: cara mengambil dan membangun pustaka upstream yang dibungkus paket. Aplikasi tidak pernah menulisnya. Build menggabungkan ekspornya ke `config.build` dari `crossbind.config.js` di sampingnya.',
    Shape: 'Bentuk',
    Source: 'Kode sumber',
    'The URL of the upstream tarball, which the CLI downloads and extracts into `state.config.paths.build`. `version` is the `nativeVersion` field of `package.json`.':
        'URL tarball upstream, yang diunduh dan diekstrak CLI ke `state.config.paths.build`. `version` adalah bidang `nativeVersion` di `package.json`.',
    'Other https URLs that serve the same tarball. When the download from `getURL` fails, or its bytes miss `sha256`, the CLI tries these in order. License and SBOM rows still name `getURL`.':
        'URL https lain yang menyajikan tarball yang sama. Jika unduhan dari `getURL` gagal, atau byte unduhan tersebut tidak cocok dengan `sha256`, CLI mencoba URL ini secara berurutan. Baris lisensi dan SBOM tetap menyebutkan `getURL`.',
    'The checksum of the tarball `getURL` returns, checked on download. License and SBOM rows and the provenance block of a `-bin` package take it from here, and a package that publishes binaries needs it.':
        'Checksum tarball yang dikembalikan `getURL`, yang diperiksa saat diunduh. Baris lisensi dan SBOM serta blok provenance paket `-bin` mengambilnya dari sini, dan paket yang menerbitkan biner memerlukannya.',
    'Build system': 'Sistem build',
    "`'cmake'` runs CMake's configure and build steps. `'configure'` runs `./configure && make`, for an autotools project, as [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl) does.":
        "`'cmake'` menjalankan langkah configure dan build CMake. `'configure'` menjalankan `./configure && make`, untuk proyek autotools, seperti yang dilakukan [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl).",
    "With `buildType: 'configure'`: the configure script to run. OpenSSL's is `./Configure`, with a capital C.":
        "Dengan `buildType: 'configure'`: skrip configure yang dijalankan. Milik OpenSSL adalah `./Configure`, dengan huruf C kapital.",
    "With `buildType: 'configure'`: the make step split into phases, where one `make` is not enough, as OpenSSL needs `make all` and then `make install`.":
        "Dengan `buildType: 'configure'`: langkah make yang dibagi menjadi beberapa fase, jika satu `make` tidak cukup, seperti OpenSSL yang memerlukan `make all` lalu `make install`.",
    'Tools and vendored copies': 'Alat dan salinan vendored',
    'In a `-bin` package alone: the map of its tools. From it the build derives the npm command shims, `.npmignore`, `crossbind-bin.json` and the multicall tool, and writes `crossbind.provenance` and the compound license into `package.json`. Its schema is in [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).':
        'Hanya di paket `-bin`: peta alat-alatnya. Dari peta tersebut, build menurunkan shim perintah npm, `.npmignore`, `crossbind-bin.json`, dan alat multicall, serta menulis `crossbind.provenance` dan lisensi gabungan ke `package.json`. Skemanya ada di [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).',
    "Third-party code the upstream compiles into the artifact, by platform, as GDAL's built-in codecs. `crossbind licenses` makes notice and SBOM rows of them, with license texts from the source tree, which the build copies to `dist/licenses/<name>/`, so a package installed from npm still has them.":
        'Kode pihak ketiga yang dikompilasi upstream ke dalam artefak, per platform, seperti codec bawaan GDAL. `crossbind licenses` membuat baris pemberitahuan dan SBOM untuknya, dengan teks lisensi dari pohon kode sumber, yang disalin build ke `dist/licenses/<name>/`, sehingga paket yang diinstal dari npm tetap memilikinya.',
    'Configure step': 'Langkah configure',
    "Extra CMake `-D` flags, or arguments of `configure`. `target` is the build target, `{ platform, arch, runtime, … }`; `depPaths` the paths of this target's dependencies, `depPaths.<libName>.header` and `.lib`; `ext` `'so'` on Android and `'a'` elsewhere; and `buildPath` the target's build folder. Branch on `target.platform`, as `'wasm'`, `'android'` or `'ios'`, and on `target.runtime`, `'st'` or `'mt'`.":
        "Flag `-D` CMake tambahan, atau argumen `configure`. `target` adalah target build, `{ platform, arch, runtime, … }`; `depPaths` adalah jalur dependensi target ini, `depPaths.<libName>.header` dan `.lib`; `ext` bernilai `'so'` di Android dan `'a'` di tempat lain; dan `buildPath` adalah folder build target. Buat percabangan berdasarkan `target.platform`, seperti `'wasm'`, `'android'`, atau `'ios'`, dan berdasarkan `target.runtime`, `'st'` atau `'mt'`.",
    'Environment variables of the build, as `CFLAGS`, `CXXFLAGS` and `LDFLAGS`, each a `NAME=value` string. Not `targetSpecs[].specs.env` of `crossbind.config.js`, which sets the environment the code runs in.':
        'Variabel lingkungan build, seperti `CFLAGS`, `CXXFLAGS`, dan `LDFLAGS`, masing-masing berupa string `NAME=value`. Bukan `targetSpecs[].specs.env` di `crossbind.config.js`, yang mengatur lingkungan tempat kode berjalan.',
    'Libraries added to the link line beyond those `dependencies` link. Rarely needed: most upstream libraries declare their own.':
        'Pustaka yang ditambahkan ke baris penautan selain yang ditautkan `dependencies`. Jarang diperlukan: sebagian besar pustaka upstream mendeklarasikan pustakanya sendiri.',
    'Changing the source': 'Mengubah kode sumber',
    "Changes the extracted source before configure: `regex` is matched against the files `paths` names, globs relative to `state.config.paths.build`, and replaced with `replacement`. GDAL's wasm build gates a CPU intrinsic this way, curl's swaps in Emscripten's Fetch API, and SQLite's Android build fixes its Makefile.":
        'Mengubah kode sumber yang diekstrak sebelum configure: `regex` dicocokkan dengan file yang disebutkan `paths`, berupa glob relatif terhadap `state.config.paths.build`, lalu diganti dengan `replacement`. Build wasm GDAL membatasi sebuah intrinsik CPU dengan cara ini, build curl menggantinya dengan Fetch API Emscripten, dan build Android SQLite memperbaiki Makefile miliknya.',
    "`replaceList` as a function, for a regex or a replacement made from the target and its dependencies' paths.":
        '`replaceList` dalam bentuk fungsi, untuk regex atau pengganti yang dibentuk dari target dan jalur dependensinya.',
    'Unified diffs against the released source, with paths relative to its root, applied once with `git apply` before `replaceList`, so git must be on the `PATH`. A patch that does not apply stops the build, and adding, changing or dropping one extracts the source again and rebuilds every target. `advisories` names what a patch fixes, so the dependency bot stops reporting those advisories against the pinned release. A patch goes once a release includes it. zlib, jpegturbo and expat carry upstream security fixes this way.':
        'Unified diff terhadap kode sumber yang dirilis, dengan jalur relatif terhadap root kode sumber tersebut, yang diterapkan sekali dengan `git apply` sebelum `replaceList`, sehingga git harus ada di `PATH`. Patch yang tidak dapat diterapkan menghentikan build, dan menambahkan, mengubah, atau menghapus patch akan mengekstrak ulang kode sumber dan membangun ulang setiap target. `advisories` menyebutkan apa yang diperbaiki sebuah patch, sehingga bot dependensi berhenti melaporkan advisory tersebut terhadap rilis yang dikunci. Patch dihapus setelah sebuah rilis menyertakannya. zlib, jpegturbo, dan expat membawa perbaikan keamanan upstream dengan cara ini.',
    'Files copied into the build folder before configure, each to the paths it lists. GDAL adds an empty `.cpp` this way, which makes the linker include object files it would miss.':
        'File yang disalin ke folder build sebelum configure, masing-masing ke jalur yang dicantumkannya. GDAL menambahkan `.cpp` kosong dengan cara ini, yang membuat linker menyertakan file objek yang jika tidak akan terlewat.',
    'Files shipped beside the built artifacts, each to the paths it lists under the output folder. OpenSSL ships its CA bundle this way.':
        'File yang disertakan di samping artefak hasil build, masing-masing ke jalur yang dicantumkannya di bawah folder keluaran. OpenSSL menyertakan bundel CA miliknya dengan cara ini.',
    Lifecycle: 'Siklus hidup',
    'Changes `state` once, after the configuration loads and before any target builds. Most packages never need it.':
        'Mengubah `state` sekali, setelah konfigurasi dimuat dan sebelum target apa pun dibangun. Sebagian besar paket tidak pernah memerlukannya.',
    "Commands run before CMake's configure step, as an autotools project regenerates its configure script after `replaceList` changes it.":
        'Perintah yang dijalankan sebelum langkah configure CMake, seperti saat proyek autotools membuat ulang skrip configure miliknya setelah `replaceList` mengubahnya.',
    'How the CLI uses these hooks': 'Cara CLI memakai hook ini',
    'For each platform package (`-wasm`, `-android`, `-ios` and the rest), the build:':
        'Untuk setiap paket platform (`-wasm`, `-android`, `-ios`, dan lainnya), build:',
    "Reads the package's `nativeVersion` from `package.json`.": 'Membaca `nativeVersion` paket dari `package.json`.',
    'Calls `getURL(version)` to populate `state.config.paths.build`, then each of `getMirrors(version)` in turn while a download fails or misses the `sha256`.':
        'Memanggil `getURL(version)` untuk mengisi `state.config.paths.build`, lalu setiap URL dari `getMirrors(version)` secara bergiliran selama unduhan gagal atau tidak cocok dengan `sha256`.',
    "Builds it: with `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; with `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.":
        "Membangunnya: dengan `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; dengan `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.",
    'Collects artifacts (`.a`, `include/`, …) into `state.config.paths.output`.':
        'Mengumpulkan artefak (`.a`, `include/`, …) ke `state.config.paths.output`.',
};
