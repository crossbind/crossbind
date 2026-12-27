// The guide's "Troubleshooting" page (src/guide/pages/troubleshooting.js) in Indonesian, keyed by its English.
export default {
    Troubleshooting: 'Pemecahan masalah',
    'The errors people actually hit, and the standard fix for each.':
        'Kesalahan yang benar-benar sering dialami, dan perbaikan standar untuk masing-masing.',
    'Most failures have a standard fix that does not touch generated files. Read the error, find its layer (build, link, binding, runtime or hosting) and apply the smallest fix that layer offers.':
        'Sebagian besar kegagalan memiliki perbaikan standar yang tidak menyentuh file yang dihasilkan. Baca pesan kesalahannya, temukan lapisannya (build, penautan, binding, runtime, atau hosting), lalu terapkan perbaikan terkecil yang ditawarkan lapisan tersebut.',
    'Build errors': 'Kesalahan build',
    'ENOENT: no such file or directory … /dist/…': 'ENOENT: no such file or directory … /dist/…',
    'A dependency is not built yet. Build the whole graph (`npm install && npm run build`), or that dependency first: a filtered build of one package skips its dependencies.':
        'Sebuah dependensi belum dibangun. Bangun seluruh grafik dependensi (`npm install && npm run build`), atau dependensi tersebut terlebih dahulu: build terfilter untuk satu paket (package) melewati dependensinya.',
    'undefined symbol: <name>': 'undefined symbol: <name>',
    '**A missing library.** No library in `extensions` provides the symbol, or its package for this platform is not installed: `crossbind add` it, with `-p` for a platform the project does not build by default.':
        '**Pustaka yang tidak ada.** Tidak ada pustaka di `extensions` yang menyediakan simbol tersebut, atau paketnya untuk platform ini tidak terinstal: tambahkan dengan `crossbind add`, dengan `-p` untuk platform yang tidak dibangun proyek secara default.',
    '**A symbol clash.** When two libraries export the same name, use an `edits` entry in the recipe to rename one set, or change the libraries selected for that platform.':
        '**Bentrokan simbol.** Jika dua pustaka mengekspor nama yang sama, gunakan entri `edits` di resep untuk mengganti nama simbol salah satunya, atau ubah pustaka yang dipilih untuk platform tersebut.',
    'cannot find -l<libname>': 'cannot find -l<libname>',
    'The dependency built, but produced a different `.a` name than expected. Check `export.libName` in that package and confirm the file exists under its `dist/.../lib/`.':
        'Dependensi berhasil dibangun, tetapi menghasilkan nama `.a` yang berbeda dari yang diharapkan. Periksa `export.libName` di paket tersebut dan pastikan file itu ada di bawah `dist/.../lib/` milik paket tersebut.',
    'CPU intrinsics that will not compile': 'Intrinsik CPU yang tidak dapat dikompilasi',
    'Upstream code using `__asm__`, `CPL_CPUID` or `<immintrin.h>` has no wasm equivalent. Gate it behind `#ifdef __wasm__` through a `edits` entry:':
        'Kode upstream yang memakai `__asm__`, `CPL_CPUID`, atau `<immintrin.h>` tidak memiliki padanan di wasm. Lindungi kode tersebut dengan `#ifdef __wasm__` melalui entri `edits`:',
    'shared-memory is disallowed … not compiled with atomics':
        'shared-memory is disallowed … not compiled with atomics',
    "A multithreaded link pulled in a Rust archive built without atomics, almost always an old prebuilt of a Rust package. Rebuild that package's wasm output (after `rustup toolchain install nightly --component rust-src`), or update to a version whose `mt` prebuilt has them.":
        'Penautan multithread menarik arsip Rust yang dibangun tanpa atomics, hampir selalu build siap pakai lama dari sebuah paket Rust. Bangun ulang keluaran wasm paket tersebut (setelah `rustup toolchain install nightly --component rust-src`), atau tingkatkan versi ke rilis yang menyertakan build siap pakai `mt` dengan atomics.',
    'RuntimeError: index out of bounds during the build': 'RuntimeError: index out of bounds saat build',
    "Emscripten itself ran out of memory while linking. Raise it with `linkFlags: ['-sINITIAL_MEMORY=512MB']`.":
        "Emscripten sendiri kehabisan memori saat menautkan. Naikkan memorinya dengan `linkFlags: ['-sINITIAL_MEMORY=512MB']`.",
    'configure: error: cannot find … (an autotools library)': 'configure: error: cannot find … (pustaka autotools)',
    "A `configure` build of a package cannot find a dependency's header or library. List the dependency, and pass its folders from `getBuildParams`, as `--with-x=${depPaths.x.header}`. Check that the key is the dependency's short name: with a wrong one CMake and configure fall back to the system's headers without a word.":
        'Build `configure` sebuah paket tidak dapat menemukan file header atau pustaka dependensi. Cantumkan dependensi tersebut, dan teruskan foldernya dari `getBuildParams`, seperti `--with-x=${depPaths.x.header}`. Periksa bahwa kuncinya adalah nama pendek dependensi: dengan kunci yang salah, CMake dan configure beralih ke file header sistem tanpa pemberitahuan apa pun.',
    'Code signing fails on a build utility (iOS)': 'Penandatanganan kode gagal pada utilitas build (iOS)',
    "An upstream project builds and signs a tool of its own, and there is no developer certificate. For iOS targets, return `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` and `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` from the recipe's `getBuildParams`, as libjpeg-turbo's does for its SIMD coverage tool.":
        'Proyek upstream membangun dan menandatangani alatnya sendiri, dan tidak ada sertifikat pengembang. Untuk target iOS, kembalikan `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` dan `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` dari `getBuildParams` milik resep, seperti yang dilakukan resep libjpeg-turbo untuk alat cakupan SIMD miliknya.',
    'Binding errors': 'Kesalahan binding',
    'Cannot call … due to unbound types': 'Cannot call … due to unbound types',
    'The function binds, but its signature names a type the bridge does not know, so the call throws. The [binding rules](/guide/cpp/#rules) have the details:':
        'Fungsi tersebut tersedia di JavaScript, tetapi signature fungsi itu menyebut tipe yang tidak dikenal bridge, sehingga panggilan melempar kesalahan. [Aturan binding](/guide/cpp/#rules) menjelaskan detailnya:',
    'A template instantiation such as `Buffer<int>`: put a plain class over it.':
        'Instansiasi templat (template) seperti `Buffer<int>`: bungkus dengan kelas biasa.',
    '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` or `std::variant`: return a struct, or one of the [vectors and maps](/guide/cpp/#containers) that bind.':
        '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, atau `std::variant`: kembalikan struct, atau salah satu [vector dan map](/guide/cpp/#containers) yang dapat tersedia di JavaScript.',
    'A vector of a class by value: return `std::vector<std::shared_ptr<MyClass>>`.':
        'Vector berisi nilai kelas: kembalikan `std::vector<std::shared_ptr<MyClass>>`.',
    '… is not a function': '… is not a function',
    'The name is missing from the object or from the module:': 'Nama tersebut tidak ada di objek atau di modul:',
    'A method of a second base class: a class binds with its first base only.':
        'Metode dari kelas dasar kedua: sebuah kelas tersedia di JavaScript hanya dengan kelas dasar pertamanya.',
    'A template, or a method inherited from one.': 'Templat, atau metode yang diwarisi dari templat.',
    'A private member or an operator.': 'Anggota private atau operator.',
    'A function or class declared only in the `.cpp` or in an anonymous namespace: the public surface has to be in the header.':
        'Fungsi atau kelas yang hanya dideklarasikan di `.cpp` atau di namespace anonim: semua yang publik harus berada di file header.',
    'A function of a library header that the app does not import by name: see [what a library header binds](/guide/cpp/#imports).':
        'Fungsi dari file header pustaka yang tidak diimpor aplikasi berdasarkan nama: lihat [apa yang disediakan file header pustaka](/guide/cpp/#imports).',
    'An overload answers with an argument error': 'Overload menghasilkan kesalahan argumen',
    'Overloads are told apart by their number of arguments, so of two with the same number only the first one declared binds, and a call meant for the other throws a `TypeError` such as `int takes a number, got "…"`. The build names each overload it left out: give it another name.':
        'Overload dibedakan berdasarkan jumlah argumennya, sehingga dari dua overload dengan jumlah argumen yang sama, hanya yang dideklarasikan pertama yang tersedia di JavaScript, dan panggilan yang ditujukan untuk yang lain melempar `TypeError` seperti `int takes a number, got "…"`. Build menyebutkan setiap overload yang dilewatinya: beri overload tersebut nama lain.',
    "BindingError: Cannot register public name '<Name>' twice":
        "BindingError: Cannot register public name '<Name>' twice",
    'Two registrations share one name in JavaScript. Every language registers into one namespace, so a C++ `class Counter` in one header and a Rust `pub struct Counter` in a `.rs` import collide, and the page stops as it starts. Rename one side. The other registration is often not where you expect: search every imported header, `.rs` file and `cargo:` crate for the name in the message.':
        'Dua registrasi memakai satu nama yang sama di JavaScript. Setiap bahasa mendaftar ke satu namespace, sehingga `class Counter` C++ di satu file header dan `pub struct Counter` Rust di impor `.rs` saling bertabrakan, dan halaman berhenti saat dimulai. Ganti nama salah satunya. Registrasi yang lain sering kali tidak berada di tempat yang Anda duga: cari nama dalam pesan tersebut di setiap file header yang diimpor, file `.rs`, dan crate `cargo:`.',
    'SWIG fails to generate a binding': 'SWIG gagal menghasilkan binding',
    'A `%feature` error or `Unable to find …` means the generated interface does not fit the header: write the `.i` file yourself, as [Custom bindings](/guide/custom-bindings/) shows.':
        'Kesalahan `%feature` atau `Unable to find …` berarti antarmuka yang dihasilkan tidak cocok dengan file header: tulis sendiri file `.i`, seperti yang ditunjukkan [Binding kustom](/guide/custom-bindings/).',
    'Runtime errors': 'Kesalahan runtime',
    'A multithreaded build on a host that does not send the isolation headers. Add COOP/COEP; see [Threads and workers](/guide/threads/#coop-coep).':
        'Build multithread di server yang tidak mengirim header isolasi. Tambahkan COOP/COEP; lihat [Thread dan worker](/guide/threads/#coop-coep).',
    'Mounting `/opfs/...` on the page thread. Use `initNative({ useWorker: true })`.':
        'Memasang `/opfs/...` di thread halaman. Gunakan `initNative({ useWorker: true })`.',
    'OPFS is off: the default in `st` builds, or `fs: { opfs: false }`. Turn it on with `fs: { opfs: true }`, or write under `/memfs/...`.':
        'OPFS nonaktif: default di build `st`, atau karena `fs: { opfs: false }`. Aktifkan dengan `fs: { opfs: true }`, atau tulis di bawah `/memfs/...`.',
    'The C++ needed the network, a file under `/opfs`, a timer or a promise where it cannot wait: in a property, in `m.FS`, or in C++ that other C++ calls through JavaScript. Move that work into a function or a method that you `await`; see [C++ that waits](/reference/bindings/cpp/#jspi).':
        'C++ memerlukan jaringan, file di bawah `/opfs`, timer, atau promise di tempat ia tidak dapat menunggu: dalam properti, dalam `m.FS`, atau dalam C++ yang dipanggil C++ lain melalui JavaScript. Pindahkan pekerjaan itu ke fungsi atau metode yang Anda panggil dengan `await`; lihat [C++ yang menunggu](/reference/bindings/cpp/#jspi).',
    'They were written under `/memfs/`, which lasts for the session. Write them under `/opfs/<app>/` to keep them, in a worker with OPFS on; see [Files](/guide/files/).':
        'File tersebut ditulis di bawah `/memfs/`, yang hanya bertahan selama sesi. Tulis di bawah `/opfs/<app>/` untuk menyimpannya, di worker dengan OPFS aktif; lihat [File](/guide/files/).',
    'The wasm heap hit its ceiling. Raise `-sINITIAL_MEMORY` or `-sMAXIMUM_MEMORY`, or stream the input instead of holding it all. Memory grows by default, so this usually means the design holds too much at once.':
        'Heap wasm mencapai batas atasnya. Naikkan `-sINITIAL_MEMORY` atau `-sMAXIMUM_MEMORY`, atau proses input secara streaming alih-alih menyimpan semuanya. Memori bertambah secara default, jadi hal ini biasanya berarti rancangan aplikasi menyimpan terlalu banyak data sekaligus.',
    'A [binding rule](/guide/cpp/#rules) is broken, or the call came before `initNative()` resolved. Check the rules first, then the order.':
        'Sebuah [aturan binding](/guide/cpp/#rules) dilanggar, atau panggilan terjadi sebelum `initNative()` selesai. Periksa aturannya terlebih dahulu, lalu urutannya.',
    "In worker mode, construction returned a promise. Write `const c = await new X(...)`, and set `dts: 'promise'`. A module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) needs the `await` everywhere.":
        "Dalam mode worker, pembuatan objek mengembalikan promise. Tulis `const c = await new X(...)`, dan atur `dts: 'promise'`. Modul yang ditautkan dengan [`-sJSPI`](/reference/bindings/cpp/#jspi) memerlukan `await` di mana-mana.",
    'Calls hang forever with useWorker: true': 'Panggilan tidak pernah selesai dengan useWorker: true',
    'Either the worker never started (check the Network tab for the worker script), or the C++ in it is stuck in a loop (the Sources tab shows the worker).':
        'Worker tidak pernah dimulai (periksa skrip worker di tab “Network”), atau kode C++ di dalamnya terjebak dalam perulangan (tab “Sources” menampilkan worker tersebut).',
    'Cross-cutting symptoms': 'Gejala lintas lapisan',
    '**The streaming compile fails.** `wasm streaming compile failed` means either the host serves `.wasm` as `application/octet-stream` instead of `application/wasm`, or `mt` and `st` builds got mixed: clean and rebuild after switching.':
        '**Kompilasi streaming gagal.** `wasm streaming compile failed` berarti server menyajikan `.wasm` sebagai `application/octet-stream`, bukan `application/wasm`, atau build `mt` dan `st` tercampur: bersihkan dan bangun ulang setelah beralih.',
    '**The build succeeds but produces nothing.** Check that `platforms` and `output` select a compatible target and that the command line selects it too.':
        '**Build berhasil tetapi tidak menghasilkan apa pun.** Periksa bahwa `platforms` dan `output` memilih target yang kompatibel dan baris perintah juga memilihnya.',
    '**Hot reload ignores a C++ change.** Restart the dev server, then check where `nativeDir` points: the plugins watch exactly those files.':
        '**Hot reload mengabaikan perubahan C++.** Mulai ulang server pengembangan, lalu periksa ke mana `nativeDir` mengarah: plugin memantau tepat file-file tersebut.',
    'When nothing above matches': 'Jika tidak ada yang cocok di atas',
    'Check the [prerequisites](/guide/quick-start/#prerequisites): most odd build failures are a missing tool.':
        'Periksa [prasyarat](/guide/quick-start/#prerequisites): sebagian besar kegagalan build yang aneh disebabkan oleh alat yang belum terinstal.',
    'Rerun the `crossbind` command with `DEBUG=1`: a failure prints its full error, stack and cause chain, which usually names the failing step.':
        'Jalankan ulang perintah `crossbind` dengan `DEBUG=1`: kegagalan akan mencetak kesalahan lengkap, stack trace, dan rantai penyebabnya, yang biasanya menyebutkan langkah yang gagal.',
    'Reduce to the smallest reproducer: a fresh project with only the failing dependency.':
        'Sederhanakan menjadi reproduksi terkecil: proyek baru yang hanya berisi dependensi yang gagal.',
    'Search the error text in the source - error messages are unique enough to find where they are thrown.':
        'Cari teks kesalahan di kode sumber: pesan kesalahan cukup unik untuk menemukan tempat kesalahan itu dilempar.',
    'File an issue when the error comes from the toolchain itself rather than from your configuration or the upstream library.':
        'Buka issue jika kesalahan berasal dari toolchain itu sendiri, bukan dari konfigurasi Anda atau pustaka upstream.',
};
