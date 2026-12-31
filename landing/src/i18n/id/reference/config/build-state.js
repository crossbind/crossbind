// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Indonesian, keyed by its English.
export default {
    'Targets and build state': 'Target dan status build',
    'A platform defines the machines available to a build.': 'Platform mendefinisikan mesin yang tersedia untuk build.',
    'A platform defines the machines available to a build. An output specifies which of those machines it can use. Crossbind selects their compatible combinations before invoking a tool.':
        'Platform mendefinisikan mesin yang tersedia untuk build. Keluaran menentukan mesin mana yang dapat digunakannya. crossbind memilih kombinasi yang kompatibel sebelum memanggil alat.',
    'One target': 'Satu target',
    'The public platform name, such as `macos`.': 'Nama publik platform, seperti `macos`.',
    'The architecture or device choice for the platform.': 'Pilihan arsitektur atau perangkat untuk platform.',
    '`st` or `mt`.': '`st` atau `mt`.',
    '`release` by default, or `debug`.': '`release` secara default, atau `debug`.',
    'The selected output. A compiler can share an archive across outputs, so `compileFlags` is evaluated without an output.':
        'Keluaran yang dipilih. Kompiler dapat berbagi arsip di antara keluaran, sehingga `compileFlags` dievaluasi tanpa keluaran.',
    'Machine information provided by the platform.': 'Informasi mesin yang disediakan oleh platform.',
    'Choosing targets': 'Memilih target',
    'A project can choose several outputs and platforms. Use `crossbind build -p host` to select the current machine’s platform. Request a single architecture with `-a`.':
        'Proyek dapat memilih beberapa keluaran dan platform. Gunakan `crossbind build -p host` untuk memilih platform mesin saat ini. Minta satu arsitektur dengan `-a`.',
    'Browser, edge and Node outputs use `wasm`. The default is wasm32 and single-threaded. A multithreaded browser build needs cross-origin isolation.':
        'Keluaran browser, edge, dan Node menggunakan `wasm`. Default-nya wasm32 dan single-thread. Build browser multithread memerlukan isolasi lintas origin (cross-origin isolation).',
    Memory64: 'Memory64',
    'Choose `-a wasm64` explicitly when supported by the output and runtime.':
        'Pilih `-a wasm64` secara eksplisit jika didukung oleh keluaran dan runtime.',
    WASI: 'WASI',
    'Choose `wasi-cli` for a command or `wasi-http` for an HTTP component on `wasi`.':
        'Pilih `wasi-cli` untuk perintah atau `wasi-http` untuk komponen HTTP di `wasi`.',
    Android: 'Android',
    'The machines are `arm64`, `x64` and the 32-bit `arm`, which a TV may run alone. A library’s own package builds all three. An app builds `arm` in its package for TVs, and no other output does unless you name it. React Native requests its native module from Gradle.':
        'Mesinnya adalah `arm64`, `x64`, dan `arm` 32-bit, yang mungkin satu-satunya yang dijalankan sebuah TV. Paket milik pustaka sendiri membangun ketiganya. Aplikasi membangun `arm` dalam paketnya untuk TV, dan tidak ada keluaran lain yang melakukannya kecuali Anda menyebutkannya. React Native meminta modul native-nya dari Gradle.',
    'Extension context': 'Konteks ekstensi',
    'Read the arguments of your extension callback. The [descriptor](/reference/extension-api/descriptor/) determines which callbacks crossbind calls.':
        'Baca argumen callback ekstensi Anda. [Deskriptor](/reference/extension-api/descriptor/) menentukan callback mana yang dipanggil crossbind.',
    '[Project settings](/reference/config/crossbind-config/) apply to the selected target. Extensions receive their own options.':
        '[Pengaturan proyek](/reference/config/crossbind-config/) berlaku untuk target yang dipilih. Ekstensi menerima opsinya sendiri.',
    Reuse: 'Penggunaan kembali',
    'The project’s `.crossbind` folder holds intermediate files. New lists of bound headers can create separate bridge directories. An unchanged header list reuses the same directory.':
        'Folder `.crossbind` proyek menyimpan file perantara. Daftar baru file header yang disediakan di JavaScript dapat membuat direktori bridge terpisah. Daftar file header yang tidak berubah menggunakan kembali direktori yang sama.',
    'Machine settings': 'Pengaturan mesin',
    '[Machine settings](/reference/cli/config/) belong to the extensions that declare them.':
        '[Pengaturan mesin](/reference/cli/config/) dimiliki oleh ekstensi yang mendeklarasikannya.',
    'Target-specific settings': 'Pengaturan khusus target',
    'Use [functions of the target](/reference/config/crossbind-config/#target-specs) for flags, environment and data.':
        'Gunakan [fungsi dari target](/reference/config/crossbind-config/#target-specs) untuk flag, lingkungan, dan data.',
    'Build tools': 'Alat build',
    'Use [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) for recipe helpers.':
        'Gunakan [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) untuk fungsi bantuan resep.',
    iOS: 'iOS',
    'Use `device` or `simulator` to distinguish the SDKs.': 'Gunakan `device` atau `simulator` untuk membedakan SDK.',
};
