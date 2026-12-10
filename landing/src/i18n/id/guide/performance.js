// The guide's "Performance and size" page (src/guide/pages/performance.js) in Indonesian, keyed by its English.
export default {
    'Performance and size': 'Performa dan ukuran',
    'What ships in a crossbind binary, the build defaults, the flags safe to change, and how to measure speed.':
        'Apa yang disertakan dalam biner crossbind, nilai default build, flag yang aman diubah, dan cara mengukur kecepatan.',
    'Every build links only what your imports reach and compiles with production flags. Most apps need none of the settings below, and native code is faster only where a measurement says so.':
        'Setiap build hanya menautkan apa yang dijangkau impor Anda dan dikompilasi dengan flag produksi. Sebagian besar aplikasi tidak memerlukan satu pun pengaturan di bawah ini, dan kode native hanya lebih cepat jika pengukuran membuktikannya.',
    'What ends up in the binary': 'Apa yang masuk ke biner',
    'Libraries link statically, so only the parts your bindings reach ship. Release builds compile with `-O3`; dev servers serve debug builds, so measure size and speed on a production build.':
        'Pustaka (library) ditautkan secara statis, sehingga hanya bagian yang dijangkau binding Anda yang disertakan. Build rilis dikompilasi dengan `-O3`; server pengembangan menyajikan build debug, jadi ukur ukuran dan kecepatan pada build produksi.',
    "The bindings decide what is reachable. From a dependency's header only what you import binds ([C++](/guide/cpp/#imports)), and library code that nothing you import reaches stays out:":
        'Binding menentukan apa yang dapat dijangkau. Dari file header dependensi, hanya yang Anda impor yang tersedia di JavaScript ([C++](/guide/cpp/#imports)), dan kode pustaka yang tidak dijangkau oleh apa pun yang Anda impor tidak ikut disertakan:',
    "`import * as`, `import()`, `require` and a bare `import 'x.h'` bind the whole header. On this site's library demos (2.0.0-beta.63), binding only the imported functions shrank the wasm by 47% for GEOS, 40% for OpenSSL, 11% for zlib and 4% for GDAL.":
        "`import * as`, `import()`, `require`, dan `import 'x.h'` polos menyediakan seluruh isi file header di JavaScript. Pada demo pustaka di situs ini (2.0.0-beta.63), menyediakan hanya fungsi yang diimpor di JavaScript memperkecil wasm sebesar 47% untuk GEOS, 40% untuk OpenSSL, 11% untuk zlib, dan 4% untuk GDAL.",
    'Android ships libraries whole': 'Android menyertakan pustaka secara utuh',
    'crossbind builds Android libraries as shared libraries (`.so`), which keep everything they export: on Android, importing fewer functions trims the bindings, not the libraries.':
        'crossbind membangun pustaka Android sebagai pustaka bersama (`.so`), yang mempertahankan semua yang diekspornya: di Android, mengimpor lebih sedikit fungsi hanya memangkas binding, bukan pustakanya.',
    'Two more things add to what ships: the [data files](/guide/data-files/) you declare, and `export.wholeArchive: true`, which links every archive whole (for libraries whose members register themselves from static initializers).':
        'Dua hal lain menambah apa yang disertakan: [file data](/guide/data-files/) yang Anda deklarasikan, dan `export.wholeArchive: true`, yang menautkan setiap arsip secara utuh (untuk pustaka yang anggotanya mendaftarkan diri dari penginisialisasi statis).',
    'An [app](/guide/apps/) ships no browser engine. The sample app is 6.7 MB on an arm64 Mac, 1.8 MB zipped, 6 MB of it Hermes, the JavaScript engine the bindings run in; it shows its first native result 0.34 s after launch on an M-series Mac. Its Windows executable is 4.6 MB on x64, its iOS app 4.7 MB, and its Android release APK 14.8 MB with both ABIs, of which Google Play delivers one. Leaving out every default extension a plain app has saved 0.22 MB of 12.82 MB on macOS and 0.23 MB of 5.20 MB on Linux.':
        '[Aplikasi](/guide/apps/) tidak menyertakan mesin browser. Aplikasi contoh berukuran 6,7 MB di Mac arm64, 1,8 MB dalam bentuk zip, dan 6 MB di antaranya adalah Hermes, mesin JavaScript tempat binding berjalan; aplikasi ini menampilkan hasil native pertamanya 0,34 s setelah dibuka di Mac seri M. File program Windows aplikasi ini berukuran 4,6 MB di x64, aplikasi iOS 4,7 MB, dan APK rilis Android 14,8 MB berisi kedua ABI, sedangkan Google Play hanya mengirimkan salah satunya. Menghilangkan semua ekstensi default yang dimiliki aplikasi biasa menghemat 0,22 MB dari 12,82 MB di macOS dan 0,23 MB dari 5,20 MB di Linux.',
    'Speed: measure, do not assume': 'Kecepatan: ukur, jangan berasumsi',
    'Native code is not automatically faster than JavaScript. Every call converts its arguments and results, and for a small function that can cost more than the work. What a call costs depends on what crosses. Measured in Node.js on an M-series Mac:':
        'Kode native tidak otomatis lebih cepat daripada JavaScript. Setiap panggilan mengonversi argumen dan hasilnya, dan untuk fungsi kecil, konversi itu dapat lebih mahal daripada pekerjaannya sendiri. Biaya sebuah panggilan bergantung pada apa yang melintas. Diukur di Node.js pada Mac seri M:',
    Call: 'Panggilan',
    wasm: 'wasm',
    'Node-API addon': 'Addon Node-API',
    'returns a short `std::string`': 'mengembalikan `std::string` pendek',
    'about 160 ns': 'sekitar 160 ns',
    'about 70 ns': 'sekitar 70 ns',
    'takes a short `std::string`': 'menerima `std::string` pendek',
    'about 155 ns': 'sekitar 155 ns',
    'about 85 ns': 'sekitar 85 ns',
    'takes a `const char*`': 'menerima `const char*`',
    'about 0.33 µs': 'sekitar 0,33 µs',
    'about 1.2 µs': 'sekitar 1,2 µs',
    'calls back into JavaScript': 'memanggil callback JavaScript',
    'about 0.5 µs': 'sekitar 0,5 µs',
    'about 2.1 µs': 'sekitar 2,1 µs',
    'Compute-bound runs went either way. Before moving work to native code:':
        'Untuk pekerjaan yang berat komputasi, hasil pengukurannya dapat lebih cepat maupun lebih lambat. Sebelum memindahkan pekerjaan ke kode native:',
    '**Benchmark the real workload** against the JavaScript you would otherwise ship, with representative inputs, on a production build.':
        '**Ukur beban kerja yang sebenarnya** dan bandingkan dengan JavaScript yang akan Anda rilis sebagai gantinya, dengan input yang representatif, pada build produksi.',
    '**Keep loops on the native side.** One call that runs a whole pipeline crosses the boundary once; a call per element crosses it every time.':
        '**Pertahankan perulangan di sisi native.** Satu panggilan yang menjalankan seluruh pipeline melintasi batas sekali; satu panggilan per elemen melintasinya setiap kali.',
    "**Count the worker hop.** In a browser `useWorker` is on by default, so every call is also a message to the module's worker and back ([Runtime API](/reference/js/init-native/#worker)).":
        '**Perhitungkan perjalanan bolak-balik ke worker.** Di browser, `useWorker` aktif secara default, sehingga setiap panggilan juga berupa pesan ke worker modul dan kembali lagi ([Runtime API](/reference/js/init-native/#worker)).',
    "**Profile with the browser's tools:** the Performance tab for time spent in JavaScript and wasm, the Memory tab for the heap, and Lighthouse for the download, which counts toward the page's load metrics.":
        '**Buat profil performa dengan alat browser:** tab “Performance” untuk waktu yang dihabiskan di JavaScript dan wasm, tab “Memory” untuk heap, dan Lighthouse untuk unduhan, yang ikut dihitung dalam metrik pemuatan halaman.',
    "To see where the time goes, the browser's Performance tab splits a run between JavaScript and wasm, and its Memory tab shows how the heap allocates. Lighthouse counts the wasm's download in the page's first paints.":
        'Untuk melihat ke mana waktu habis, tab “Performance” di browser membagi satu eksekusi antara JavaScript dan wasm, dan tab “Memory” menunjukkan cara heap mengalokasikan. Lighthouse menghitung unduhan wasm dalam paint pertama halaman.',
    'The defaults': 'Nilai default',
    'Every wasm build gets these. If the app works, leave them.':
        'Setiap build wasm mendapatkan nilai berikut. Jika aplikasi berjalan dengan baik, biarkan saja.',
    'An `-O` flag of your own comes later and replaces it.':
        'Flag `-O` milik Anda ditempatkan sesudahnya dan menggantikannya.',
    '`-O3` in release builds, none in debug': '`-O3` di build rilis, tidak ada di build debug',
    'On in every wasm build.': 'Aktif di setiap build wasm.',
    'A C++ throw reaches JavaScript as an `Error`.':
        'Pengecualian (exception) yang dilempar C++ sampai ke JavaScript sebagai `Error`.',
    "Starts at Emscripten's initial size and grows on demand.":
        'Dimulai dari ukuran awal Emscripten dan bertambah sesuai kebutuhan.',
    'A fixed size with no guard page.': 'Ukuran tetap tanpa halaman penjaga (guard page).',
    '64 KB, or 1 MB when the link includes Rust': '64 KB, atau 1 MB jika penautan menyertakan Rust',
    'At most two pthread workers; asking for more aborts.':
        'Paling banyak dua worker pthread; meminta lebih dari itu akan membatalkan program (abort).',
    '`-pthread`, a pool of `Math.min(navigator.hardwareConcurrency || 1, 2)` workers, `PTHREAD_POOL_SIZE_STRICT=2`':
        '`-pthread`, pool berisi `Math.min(navigator.hardwareConcurrency || 1, 2)` worker, `PTHREAD_POOL_SIZE_STRICT=2`',
    'Raise it on `Cannot enlarge function table`.': 'Naikkan jika muncul `Cannot enlarge function table`.',
    '`m.FS`, OPFS and data files rely on them.': '`m.FS`, OPFS, dan file data bergantung padanya.',
    '`FORCE_FILESYSTEM=1` in every build, `WASMFS` in browser and Node.js builds':
        '`FORCE_FILESYSTEM=1` di setiap build, `WASMFS` di build browser dan Node.js',
    'The module runs under a strict Content Security Policy.':
        'Modul tetap berjalan di bawah Content Security Policy yang ketat.',
    'Strings crossing the boundary need it in Firefox and WebKit.':
        'String yang melintasi batas memerlukannya di Firefox dan WebKit.',
    'Safe overrides': 'Override yang aman',
    'Emscripten flags go in `binary.emccFlags` of a `targetSpecs` entry. Filter the entry by `platform`, `arch`, `runtime`, `buildType` or `runtimeEnv` so a flag reaches only the builds that need it.':
        'Flag Emscripten ditulis di `binary.emccFlags` milik entri `targetSpecs`. Saring entri tersebut berdasarkan `platform`, `arch`, `runtime`, `buildType`, atau `runtimeEnv` agar sebuah flag hanya sampai ke build yang membutuhkannya.',
    'Flags worth changing, and when:': 'Flag yang layak diubah, dan kapan:',
    'Startup allocates a lot, such as a model or a large dataset, and you see pauses while the heap grows.':
        'Saat dimulai, aplikasi mengalokasikan banyak memori, seperti model atau himpunan data besar, dan Anda melihat jeda saat heap bertambah.',
    'The C++ uses large local arrays or deep recursion. An overflow is silent in a release build: later, unrelated calls fail with `unreachable` or `memory access out of bounds`. Add `-sSTACK_OVERFLOW_CHECK=2` to find the function.':
        'Kode C++ memakai larik lokal yang besar atau rekursi yang dalam. Luapan stack (stack overflow) tidak menampilkan pesan apa pun di build rilis: panggilan berikutnya yang tidak terkait gagal dengan `unreachable` atau `memory access out of bounds`. Tambahkan `-sSTACK_OVERFLOW_CHECK=2` untuk menemukan fungsinya.',
    'An `mt` build measurably scales past two threads. Strict mode 1 warns and grows the pool instead of aborting.':
        'Pengukuran menunjukkan build `mt` masih bertambah cepat dengan lebih dari dua thread. Mode ketat 1 memberi peringatan dan memperbesar pool alih-alih membatalkan program.',
    'A run fails with `Cannot enlarge function table`.': 'Program gagal dengan `Cannot enlarge function table`.',
    "A wasm32 heap cannot pass 4 GB. For more, build `wasm64`: `crossbind build -a wasm64` (a plain build skips it), or `target: { arch: 'wasm64' }` with a bundler plugin. Every flag crossbind sets is in [Override points](/reference/config/overrides/#defaults-reference).":
        "Heap wasm32 tidak dapat melebihi 4 GB. Untuk lebih dari itu, bangun `wasm64`: `crossbind build -a wasm64` (build biasa melewatinya), atau `target: { arch: 'wasm64' }` dengan plugin bundler. Setiap flag yang diatur crossbind tercantum di [Titik penimpaan](/reference/config/overrides/#defaults-reference).",
    'What to leave alone': 'Yang sebaiknya dibiarkan',
    '`-Os` or `-Oz` for a smaller file: an `-O` flag in `emccFlags` comes after the default `-O3` and replaces it, trading speed for size. Measure both on your own binary before keeping it: on the GDAL demo `-Oz` took 1.5% off the wasm and 0.1% off what brotli sends, since the libraries come compiled and the flag reaches only the link.':
        '`-Os` atau `-Oz` untuk file yang lebih kecil: flag `-O` di `emccFlags` ditempatkan sesudah `-O3` default dan menggantikannya, sehingga kecepatan dikorbankan demi ukuran. Ukur keduanya pada biner Anda sendiri sebelum mempertahankannya: pada demo GDAL, `-Oz` mengurangi wasm sebesar 1,5% dan yang dikirim brotli sebesar 0,1%, karena pustaka sudah dikompilasi dan flag tersebut hanya menjangkau tahap penautan.',
    'Turning off `ALLOW_MEMORY_GROWTH` for predictable allocation: the first allocation past the initial heap then fails with out of memory instead of growing.':
        'Menonaktifkan `ALLOW_MEMORY_GROWTH` demi alokasi yang dapat diprediksi: alokasi pertama yang melebihi heap awal akan gagal karena kehabisan memori, alih-alih heap bertambah.',
    'A pool of 32 pthreads for parallelism: each pthread is a Web Worker with its own startup, runtime and stack (only the heap is shared), so raise the pool only as far as a measurement shows the work scales.':
        'Pool berisi 32 pthread demi paralelisme: setiap pthread adalah Web Worker dengan proses mulai, runtime, dan stack masing-masing (hanya heap yang dibagi), jadi perbesar pool hanya sejauh pengukuran menunjukkan pekerjaan tersebut makin cepat.',
    'Flags that fight the defaults: the loader, `m.FS`, OPFS and data files depend on `MODULARIZE`, `WASMFS` and `FORCE_FILESYSTEM`; strict-CSP pages on `DYNAMIC_EXECUTION=0`; and C++ errors in JavaScript on `-fwasm-exceptions` (the standard library throws even when your own code does not).':
        'Flag yang bertentangan dengan nilai default: pemuat (loader), `m.FS`, OPFS, dan file data bergantung pada `MODULARIZE`, `WASMFS`, dan `FORCE_FILESYSTEM`; halaman dengan CSP ketat bergantung pada `DYNAMIC_EXECUTION=0`; dan kesalahan C++ di JavaScript bergantung pada `-fwasm-exceptions` (pustaka standar tetap melempar pengecualian meskipun kode Anda sendiri tidak).',
    Apps: 'Aplikasi',
};
