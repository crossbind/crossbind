// The guide's "Executables" page (src/guide/pages/executables.js) in Indonesian, keyed by its English.
export default {
    Executables: 'Program native',
    'Native executables, WASI commands, prebuilt command-line tools, and library archives in your own build.':
        'Program native, perintah WASI, alat baris perintah siap pakai, dan arsip pustaka di build Anda sendiri.',
    "For programs with no JavaScript host, crossbind links your `main()` and the libraries it uses into a native executable for macOS, Linux and Windows, or a WASI command for wasmtime. You can also run the command-line tools of {count} libraries straight from npm, or link the libraries' archives into a build of your own.":
        'Untuk program tanpa host JavaScript, crossbind menautkan `main()` Anda beserta pustaka yang digunakannya menjadi program native untuk macOS, Linux, dan Windows, atau perintah WASI untuk wasmtime. Anda juga dapat menjalankan alat baris perintah dari {count} pustaka langsung dari npm, atau menautkan arsip pustaka ke build Anda sendiri.',
    '`-o executable` links the `main(int, char**)` in `src/native` into an executable. A library joins through its desktop packages, which `crossbind add -p` installs for the platforms you build:':
        '`-o executable` menautkan `main(int, char**)` di `src/native` menjadi file yang dapat dieksekusi. Pustaka ikut melalui paket desktop-nya, yang diinstal `crossbind add -p` untuk platform yang Anda build:',
    'Writes `dist/<name>.linux-<arch>`. Runs on glibc 2.28 or later and needs only libc, libm, libdl, libpthread and libgcc_s.':
        'Menghasilkan `dist/<name>.linux-<arch>`. Berjalan di glibc 2.28 atau yang lebih baru dan hanya memerlukan libc, libm, libdl, libpthread, dan libgcc_s.',
    'Writes `dist/<name>.linuxmusl-<arch>`, fully static: it runs on any Linux, musl or glibc.':
        'Menghasilkan `dist/<name>.linuxmusl-<arch>`, sepenuhnya statis: berjalan di Linux apa pun, baik musl maupun glibc.',
    'Writes `dist/<name>.darwin-<arch>`. Runs on macOS 11 or later.':
        'Menghasilkan `dist/<name>.darwin-<arch>`. Berjalan di macOS 11 atau yang lebih baru.',
    'Writes `dist/<name>.win32-<arch>.exe`, with the C++ runtime linked in. Runs on Windows 10 or later.':
        'Menghasilkan `dist/<name>.win32-<arch>.exe`, dengan runtime C++ yang ditautkan ke dalamnya. Berjalan di Windows 10 atau yang lebih baru.',
    "`<arch>` is `arm64` or `x64`; a debug build adds `.debug` before the extension. `-p host` builds this machine's platform for both; `-p linux,linuxmusl,macos,windows` builds all four. Linux and Windows executables build in Docker, macOS ones only on a Mac with Xcode's command line tools.":
        '`<arch>` adalah `arm64` atau `x64`; build debug menambahkan `.debug` sebelum ekstensi file. `-p host` membangun platform mesin ini untuk keduanya; `-p linux,linuxmusl,macos,windows` membangun keempatnya. Program Linux dan Windows dibangun di Docker, sedangkan program macOS hanya di Mac dengan alat baris perintah Xcode.',
    "Your own archive links whole; a library's archive keeps only what `main` reaches.":
        'Arsip Anda sendiri ditautkan seluruhnya; dari arsip pustaka, hanya bagian yang dijangkau `main` yang disertakan.',
    "A library's data, such as `GDAL_DATA` and `proj.db`, is copied to `dist/data`, but nothing points the executable at it: set `GDAL_DATA` and `PROJ_DATA` before running it.":
        'Data pustaka, seperti `GDAL_DATA` dan `proj.db`, disalin ke `dist/data`, tetapi tidak ada yang mengarahkan program ke data tersebut: atur `GDAL_DATA` dan `PROJ_DATA` sebelum menjalankannya.',
    '`-o node-addon,executable` makes the addon and the executable from the same archives. A Rust package (`rust({ crate })`) makes no executable.':
        '`-o node-addon,executable` membuat addon dan program native dari arsip yang sama. Paket Rust (`rust({ crate })`) tidak menghasilkan program native.',
    "An executable also carries toolchain code: LLVM's C++ runtime on Linux and Windows, parts of the mingw-w64 runtime on Windows and musl's C library in the musl build. `npx crossbind licenses --platform <platform> -o executable --notices` writes their notices with the packages'.":
        'Program juga membawa kode toolchain: runtime C++ milik LLVM di Linux dan Windows, sebagian runtime mingw-w64 di Windows, dan pustaka (library) C milik musl di build musl. `npx crossbind licenses --platform <platform> -o executable --notices` menulis pemberitahuan untuk kode tersebut bersama pemberitahuan milik paket.',
    'WASI commands': 'Perintah WASI',
    '`-p wasi -o wasi-cli` builds the same kind of program into a `wasm32-wasip3` command, with no JavaScript. It runs on a WASI 0.3 runtime with Wasm 3.0 exceptions, such as wasmtime 47 or newer. Libraries link from their `-wasi` packages, which `crossbind add -p wasi` installs; the `-wasm` ones do not link here.':
        '`-p wasi -o wasi-cli` membangun jenis program yang sama menjadi perintah `wasm32-wasip3`, tanpa JavaScript. Program ini berjalan di runtime WASI 0.3 dengan exception Wasm 3.0, seperti wasmtime 47 atau yang lebih baru. Pustaka ditautkan dari paket `-wasi` miliknya, yang diinstal `crossbind add -p wasi`; paket `-wasm` tidak ditautkan di sini.',
    "The command and its dependencies' `data/` folder land in `outDir`. The program sees only the folders you preopen with `--dir` and the variables you pass with `--env`; sockets work once granted with `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [PROJ's page](/extensions/proj/#wasi-program) has the whole program, and every library page ends with one like it.":
        'Perintah tersebut beserta folder `data/` milik dependensinya ditempatkan di `outDir`. Program hanya melihat folder yang Anda buka terlebih dahulu (preopen) dengan `--dir` dan variabel yang Anda teruskan dengan `--env`; soket berfungsi setelah diizinkan dengan `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [Halaman PROJ](/extensions/proj/#wasi-program) memuat program lengkapnya, dan setiap halaman pustaka diakhiri dengan program serupa.',
    "curl's `-wasi` package speaks the protocols of the other platforms over `wasi:sockets`, with TLS from OpenSSL's and no CA path built in: pass `CURLOPT_CAINFO`. OpenSSL's package ships one, `ssl/certs/cacert.pem`.":
        'Paket `-wasi` milik curl mendukung protokol yang sama dengan platform lain melalui `wasi:sockets`, dengan TLS dari paket OpenSSL dan tanpa jalur CA bawaan: teruskan `CURLOPT_CAINFO`. Paket OpenSSL menyertakan satu, `ssl/certs/cacert.pem`.',
    'The build runs in the `web` Docker image, which ships the wasi-sdk. To build on the host instead, point crossbind at a wasi-sdk 34 or newer with the `wasm32-wasip3` sysroot:':
        'Build berjalan di image Docker `web`, yang menyertakan wasi-sdk. Untuk membangun di host, arahkan crossbind ke wasi-sdk 34 atau yang lebih baru dengan sysroot `wasm32-wasip3`:',
    'Single-threaded: the WASI threads ABI is still in flux.': 'Single-thread: ABI thread WASI masih terus berubah.',
    'No processes and no dynamic loading. What crossbind stubs out, such as the `dlopen` family, fails at run time instead of at instantiation.':
        'Tanpa proses dan tanpa pemuatan dinamis. Yang diganti crossbind dengan stub, seperti keluarga `dlopen`, gagal saat runtime, bukan saat instansiasi.',
    'No Rust: there is no `wasm32-wasip3` Rust target yet.': 'Tanpa Rust: belum ada target Rust `wasm32-wasip3`.',
    'Prebuilt tools on npm': 'Alat siap pakai di npm',
    'Where an upstream project ships command-line tools, a `-standalone-wasi` package carries them prebuilt for `wasm32-wasip3`. Nothing compiles; wasmtime 47 or newer has to be on `PATH`:':
        'Jika proyek upstream merilis alat baris perintah, paket `-standalone-wasi` membawa alat tersebut dalam bentuk siap pakai untuk `wasm32-wasip3`. Tidak ada yang dikompilasi; wasmtime 47 atau yang lebih baru harus ada di `PATH`:',
    "Each tool installs as `<tool>-wasi`, so it never shadows a native one. It sees only the current folder, so paths must be inside it. The data a package needs (such as GDAL's and PROJ's data and OpenSSL's CA bundle) and network access come set up. To run a tool without installing it: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.":
        'Setiap alat diinstal sebagai `<tool>-wasi`, sehingga tidak pernah membayangi alat native. Alat hanya melihat folder saat ini, jadi jalur harus berada di dalamnya. Data yang diperlukan paket (seperti data GDAL dan PROJ serta bundel CA OpenSSL) dan akses jaringan sudah disiapkan. Untuk menjalankan alat tanpa menginstalnya: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.',
    Library: 'Pustaka',
    Commands: 'Perintah',
    "A package's npm `license` field covers everything linked into it, and the package ships the license texts, an SBOM and a provenance record of its build.":
        'Bidang `license` npm milik paket mencakup semua yang ditautkan ke dalamnya, dan paket menyertakan teks lisensi, SBOM, serta catatan asal-usul (provenance) dari build paket tersebut.',
    'Your own command on npm': 'Perintah Anda sendiri di npm',
    'Install crossbind and the libraries as development dependencies. Build a WASI command and ship the module with a small executable launcher. This example needs Node.js and Wasmtime on PATH.':
        'Instal crossbind dan pustaka sebagai dependensi pengembangan. Bangun perintah WASI dan kirimkan modul dengan peluncur kecil yang dapat dieksekusi. Contoh ini memerlukan Node.js dan Wasmtime di PATH.',
    'Run `npm run build` before `npm pack`. Install the tarball in an empty directory and run the command there. A custom launcher controls its own Wasmtime options. The launchers generated for a library’s programs forward the names in `passEnv`.':
        'Jalankan `npm run build` sebelum `npm pack`. Instal tarball di direktori kosong dan jalankan perintahnya di sana. Peluncur kustom mengatur sendiri opsi Wasmtime miliknya. Peluncur yang dihasilkan untuk program pustaka meneruskan nama di `passEnv`.',
    'Prebuilt archives in your own build': 'Arsip siap pakai di build Anda sendiri',
    'Each desktop package, `@crossbind/extension-<name>-<platform>` for `darwin`, `linux`, `linuxmusl` and `win32`, ships one install tree per architecture that a C or C++ build of your own can link:':
        'Setiap paket desktop, `@crossbind/extension-<name>-<platform>` untuk `darwin`, `linux`, `linuxmusl`, dan `win32`, menyertakan satu pohon instalasi per arsitektur yang dapat ditautkan oleh build C atau C++ Anda sendiri:',
    'Built with': 'Dibangun dengan',
    'Runs on': 'Berjalan di',
    'clang 19 and a static libc++ 19, against Debian 10 packages':
        'clang 19 dan libc++ 19 statis, berbasis paket Debian 10',
    'glibc 2.28 or later': 'glibc 2.28 atau yang lebih baru',
    'clang 19 and a static libc++ 19, against Alpine packages': 'clang 19 dan libc++ 19 statis, berbasis paket Alpine',
    'musl 1.2.5 or later': 'musl 1.2.5 atau yang lebih baru',
    "Xcode's clang and the system libc++": 'clang dari Xcode dan libc++ sistem',
    'macOS 11 or later': 'macOS 11 atau yang lebih baru',
    'llvm-mingw': 'llvm-mingw',
    'Windows 10 or later, through the Universal C Runtime':
        'Windows 10 atau yang lebih baru, melalui Universal C Runtime',
    "**pkg-config and CMake.** The pkg-config files work wherever the tree lands, but a package names its dependencies by library name only (`-lproj`), so put every dependency's `lib/pkgconfig` on `PKG_CONFIG_PATH` too. Where upstream installs CMake configs, point `CMAKE_PREFIX_PATH` at the tree.":
        '**pkg-config dan CMake.** File pkg-config berfungsi di mana pun pohon tersebut ditempatkan, tetapi paket menyebut dependensinya hanya dengan nama pustaka (`-lproj`), jadi tambahkan juga `lib/pkgconfig` setiap dependensi ke `PKG_CONFIG_PATH`. Jika upstream menginstal konfigurasi CMake, arahkan `CMAKE_PREFIX_PATH` ke pohon tersebut.',
    '**C++ means libc++.** A package with C++ code, or one that links such a package, needs clang with `-stdlib=libc++`, and libc++ 19 or later on Linux: GEOS, PROJ and Lerc, and what links them, such as libtiff, libgeotiff, SpatiaLite and GDAL. C packages such as zlib, zstd, SQLite and Expat link with any compiler.':
        '**C++ berarti libc++.** Paket dengan kode C++, atau paket yang menautkan paket semacam itu, memerlukan clang dengan `-stdlib=libc++`, dan libc++ 19 atau yang lebih baru di Linux: GEOS, PROJ, dan Lerc, serta paket yang menautkannya, seperti libtiff, libgeotiff, SpatiaLite, dan GDAL. Paket C seperti zlib, zstd, SQLite, dan Expat dapat ditautkan dengan kompiler apa pun.',
    '**Data has to be pointed at.** Set `GDAL_DATA` and `PROJ_DATA` to the `share/gdal` and `share/proj` directories of their packages; the path compiled into the archives belongs to the machine that built them.':
        '**Lokasi data harus ditunjukkan.** Atur `GDAL_DATA` dan `PROJ_DATA` ke direktori `share/gdal` dan `share/proj` dari paket masing-masing; jalur yang dikompilasi ke dalam arsip adalah milik mesin yang membangunnya.',
    '[examples/native-executable]({repo}/tree/main/examples/native-executable) is a complete program, a `main()` with a library linked in for every desktop platform, and `{create} -- my-tool Native Executable` scaffolds it.':
        '[examples/native-executable]({repo}/tree/main/examples/native-executable) adalah program lengkap, sebuah `main()` dengan pustaka yang ditautkan untuk setiap platform desktop, dan `{create} -- my-tool Native Executable` membuat proyek tersebut.',
    '[{name}]({href})': '[{name}]({href})',
    '{count} commands': '{count} perintah',
    'Native executables': 'Program native',
    Package: 'Paket',
    Platform: 'Platform',
};
