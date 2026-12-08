// The guide's "Electron" page (src/guide/pages/electron.js) in Indonesian, keyed by its English.
export default {
    Electron: 'Electron',
    "Load a Node-API addon in Electron's main process, call it from the window, and package the app.":
        'Muat addon Node-API di proses utama Electron, panggil dari jendela, lalu kemas aplikasinya.',
    "Electron's main process is Node.js, so it loads the same Node-API addon crossbind builds for [Node.js](/guide/node/#addon). The window has no Node.js: a preload script exposes the calls it needs, and the main process answers them over IPC.":
        'Proses utama Electron adalah Node.js, sehingga proses ini memuat addon Node-API yang sama yang dibangun crossbind untuk [Node.js](/guide/node/#addon). Jendela tidak memiliki Node.js: skrip preload menyediakan panggilan yang dibutuhkan jendela, dan proses utama menjawabnya melalui IPC.',
    Setup: 'Penyiapan',
    'Start from the template:': 'Mulai dari templat:',
    'Or, in an existing app, add this config and build the addon:':
        'Atau, di aplikasi yang sudah ada, tambahkan konfigurasi ini lalu bangun addon:',
    "C++ goes in `src/native`. The build writes this machine's addons, one per architecture, as `dist/my-app.<platform>-<arch>.node`, and the loader `dist/my-app.native.cjs`, which picks one at run time. `-p darwin,linux,win32` builds all three desktop platforms.":
        'C++ ditempatkan di `src/native`. Build menulis addon untuk mesin ini, satu per arsitektur, sebagai `dist/my-app.<platform>-<arch>.node`, serta pemuat (loader) `dist/my-app.native.cjs`, yang memilih salah satunya saat runtime. `-p darwin,linux,win32` membangun ketiga platform desktop.',
    'The addon in the main process': 'Addon di proses utama',
    'Load the addon in the main process and answer the window over IPC:':
        'Muat addon di proses utama dan jawab jendela melalui IPC:',
    "The page calls `await window.native.sample()` and keeps Electron's sandbox. A prebuilt library works the same way: install its `-standalone-napi` package and import it in the main process, as on [Node.js](/guide/node/#addon).":
        'Halaman memanggil `await window.native.sample()` dan tetap mempertahankan sandbox Electron. Pustaka siap pakai bekerja dengan cara yang sama: instal paket (package) `-standalone-napi` miliknya dan impor di proses utama, seperti di [Node.js](/guide/node/#addon).',
    'Nothing is rebuilt per Electron version: Node-API is ABI-stable, so the same addon loads in Node.js and in Electron, on Windows too, and `electron-rebuild` is not needed.':
        'Tidak ada yang dibangun ulang per versi Electron: Node-API stabil secara ABI, sehingga addon yang sama dapat dimuat di Node.js dan di Electron, termasuk di Windows, dan `electron-rebuild` tidak diperlukan.',
    Packaging: 'Pengemasan',
    "Keep crossbind's output outside the asar archive: a library's native code reads its data, such as `proj.db`, with file APIs that cannot open a file inside the archive. With electron-builder:":
        'Simpan hasil build crossbind di luar arsip asar: kode native pustaka (library) membaca datanya, seperti `proj.db`, dengan API file yang tidak dapat membuka file di dalam arsip. Dengan electron-builder:',
    "`directories.output` moves electron-builder's output out of `dist`, where crossbind writes, and `dist/prebuilt` (the static archives the addon was linked from) stays out of the app. Package each platform with its addons in `dist`; the loader picks the one for the machine.":
        '`directories.output` memindahkan keluaran electron-builder ke luar `dist`, tempat crossbind menulis, dan `dist/prebuilt` (arsip statis yang ditautkan ke dalam addon) tetap berada di luar aplikasi. Kemas setiap platform beserta addon miliknya di `dist`; pemuat memilih addon untuk mesin tersebut.',
    "A library's `-standalone-napi` package keeps its data in its own `dist/data`, so unpack `node_modules/@crossbind/**` as well. Electron Forge takes `packagerConfig.asar.unpackDir: 'dist'`, and under pnpm it also wants `node-linker=hoisted`.":
        "Paket `-standalone-napi` milik sebuah pustaka menyimpan datanya di `dist/data` miliknya sendiri, jadi keluarkan juga `node_modules/@crossbind/**` dari arsip. Electron Forge menerima `packagerConfig.asar.unpackDir: 'dist'`, dan dengan pnpm juga memerlukan `node-linker=hoisted`.",
    Limits: 'Batasan',
    "**macOS addons build only on a Mac** with Xcode's command line tools. Linux and Windows addons build in Docker on any host, a Mac included.":
        '**Addon macOS hanya dapat dibangun di Mac** dengan alat baris perintah Xcode. Addon Linux dan Windows dibangun di Docker pada mesin apa pun, termasuk Mac.',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker of the main process; `initNative()` there rejects with an error.':
        '**Satu lingkungan Node per proses.** Addon tidak dapat dimuat lagi di worker `worker_threads` dari proses utama; di sana, `initNative()` ditolak dengan kesalahan.',
    '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) is a complete app with electron-builder packaging, and a test that CI runs on macOS, Linux and Windows.':
        '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) adalah aplikasi lengkap dengan pengemasan electron-builder, serta pengujian yang dijalankan CI di macOS, Linux, dan Windows.',
};
