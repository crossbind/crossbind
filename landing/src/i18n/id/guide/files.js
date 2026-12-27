// The guide's "Files" page (src/guide/pages/files.js) in Indonesian, keyed by its English.
export default {
    'Where files live per runtime (OPFS, memory, the host disk) and how to open the files a user picks.':
        'Tempat file disimpan di setiap runtime (OPFS, memori, disk host) dan cara membuka file yang dipilih pengguna.',
    "C++ wants paths. What a path means depends on where the module runs: the real disk in Node.js, an origin-private store or memory in the browser, and the isolate's memory on the edge.":
        'C++ memerlukan jalur. Arti sebuah jalur bergantung pada tempat modul berjalan: disk sungguhan di Node.js, penyimpanan privat milik origin atau memori di browser, dan memori isolate di edge.',
    'The two browser roots': 'Dua folder akar di browser',
    'The Origin Private File System: files survive a reload. It needs `fs.opfs` on (the default in `mt` builds), the module in a worker, and a browser that supports it. An `st` build also needs [`-sJSPI`](/reference/bindings/cpp/#jspi).':
        'Origin Private File System: file tetap ada setelah halaman dimuat ulang. Sistem ini memerlukan `fs.opfs` dalam keadaan aktif (default di build `mt`), modul di dalam worker, dan browser yang mendukungnya. Build `st` juga memerlukan [`-sJSPI`](/reference/bindings/cpp/#jspi).',
    "Memory: files last for the tab's session. Always there.":
        'Memori: file bertahan selama sesi tab berlangsung. Selalu tersedia.',
    '`<app>` is `name` from `crossbind.config.js`. Browsers give OPFS its synchronous file access only in workers, so:':
        '`<app>` adalah `name` dari `crossbind.config.js`. Browser hanya memberikan akses file sinkron OPFS di dalam worker, sehingga:',
    'OPFS requires useWorker: true': 'OPFS memerlukan useWorker: true',
    'Mounting `/opfs/...` on the page thread throws. Where the browser has no OPFS, blocks it, or lacks the JSPI an `st` build needs, the path falls back to `/memfs/` and the reason is logged: writes keep working but no longer persist.':
        'Memasang `/opfs/...` di thread halaman akan melempar kesalahan. Jika browser tidak memiliki OPFS, memblokirnya, atau tidak memiliki JSPI yang diperlukan build `st`, jalur tersebut beralih ke `/memfs/` dan alasannya dicatat di log: penulisan tetap berfungsi, tetapi tidak lagi disimpan secara permanen.',
    'Module helpers': 'Fungsi bantu modul',
    'The virtual filesystem: `mkdirTree`, `writeFile`, `readFile` and the rest.':
        'Sistem file virtual: `mkdirTree`, `writeFile`, `readFile`, dan lainnya.',
    'Returns `/opfs` or `/memfs`, for the current configuration.':
        'Mengembalikan `/opfs` atau `/memfs`, sesuai konfigurasi saat ini.',
    'Checks a path, falling back when OPFS is unavailable.':
        'Memeriksa sebuah jalur dan menggantinya dengan jalur cadangan jika OPFS tidak tersedia.',
    'Creates `<start>/<app>/automounted/<random>` and returns it.':
        'Membuat `<start>/<app>/automounted/<random>` lalu mengembalikannya.',
    'Streams `File[]` into the filesystem and returns their paths.':
        'Menulis `File[]` ke sistem file secara streaming dan mengembalikan jalur file-file tersebut.',
    "A file's contents as a `Uint8Array`.": 'Isi sebuah file sebagai `Uint8Array`.',
    'A recursive listing as `[{ path, size }]`.': 'Daftar rekursif sebagai `[{ path, size }]`.',
    'm.FS exists only after init': 'm.FS baru ada setelah inisialisasi',
    'Use it after `initNative()` resolves, or in `onRuntimeInitialized`.':
        'Gunakan setelah `initNative()` selesai, atau di `onRuntimeInitialized`.',
    'Files the user picked': 'File yang dipilih pengguna',
    'A `File` from an `<input type=file>` has no path your C++ can open. `autoMountFiles` streams it in and returns paths that work, with no size limit beyond storage.':
        '`File` dari `<input type=file>` tidak memiliki jalur yang dapat dibuka kode C++ Anda. `autoMountFiles` memasukkannya secara streaming dan mengembalikan jalur yang berfungsi, tanpa batas ukuran selain kapasitas penyimpanan.',
    "Pass a second argument to mount into a known folder instead of a random one: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.":
        "Berikan argumen kedua untuk memasang ke folder tertentu, alih-alih folder acak: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.",
    'Getting results back to JavaScript': 'Mengembalikan hasil ke JavaScript',
    'C++ writes to a path; JavaScript reads the bytes back:':
        'C++ menulis ke sebuah jalur; JavaScript membaca kembali byte tersebut:',
    'Per-runtime cheat sheet': 'Referensi cepat per runtime',
    "`/opfs` throws; `/memfs` lasts for the tab's session.":
        '`/opfs` melempar kesalahan; `/memfs` bertahan selama sesi tab berlangsung.',
    "`/opfs` persists in `mt` builds and in `st` ones with `-sJSPI`, or falls back to `/memfs`; `/memfs` lasts for the tab's session.":
        '`/opfs` tersimpan secara permanen di build `mt` dan di build `st` dengan `-sJSPI`, atau beralih ke `/memfs`; `/memfs` bertahan selama sesi tab berlangsung.',
    '`m.FS` reads and writes the real disk; `/memfs` is a folder in memory. `fsync` on a file of the disk returns once the system has the data, without forcing it to disk.':
        '`m.FS` membaca dan menulis disk sungguhan; `/memfs` adalah folder di memori. `fsync` pada file di disk kembali setelah sistem menerima datanya, tanpa memaksa data ditulis ke disk.',
    '`m.FS` lives in memory and is gone with the isolate; there is no `/opfs`.':
        '`m.FS` berada di memori dan hilang bersama isolate; tidak ada `/opfs`.',
    "C++ opens real files in the app's sandbox; there is no `m.FS`.":
        'C++ membuka file sungguhan di sandbox aplikasi; tidak ada `m.FS`.',
    Pitfalls: 'Jebakan',
    '**No worker, no OPFS.** Mounting `/opfs` on the page thread throws: keep the worker on (the browser default), or write under `/memfs/`.':
        '**Tanpa worker, tanpa OPFS.** Memasang `/opfs` di thread halaman akan melempar kesalahan: biarkan worker tetap aktif (default di browser), atau tulis di bawah `/memfs/`.',
    '**OPFS off.** An `/opfs/...` path throws too while OPFS is off, the default in `st` builds or with `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`':
        '**OPFS nonaktif.** Jalur `/opfs/...` juga melempar kesalahan selama OPFS nonaktif, yang merupakan default di build `st`, atau dengan `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`',
    '**A path outside the app folder.** Writes to `/memfs/foo` work but sit outside `/memfs/<app>/`, which is cleaned up on terminate.':
        '**Jalur di luar folder aplikasi.** Penulisan ke `/memfs/foo` berhasil, tetapi berada di luar `/memfs/<app>/`, yang dibersihkan saat modul dihentikan.',
    '**Expecting OPFS to cross origins.** It does not: files written by one origin are invisible to another.':
        '**Mengira OPFS berlaku lintas origin.** Tidak demikian: file yang ditulis oleh satu origin tidak terlihat oleh origin lain.',
    Files: 'File',
};
