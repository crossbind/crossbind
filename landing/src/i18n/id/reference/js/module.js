// The reference's "Module" page (src/reference/pages/js/module.js) in Indonesian, keyed by its English.
export default {
    Module: 'Modul',
    'The object initNative resolves with: its bound names and its helpers.':
        'Objek yang dihasilkan initNative: nama-nama yang tersedia di JavaScript dan fungsi bantunya.',
    'What `initNative()` resolves with: the bound functions and classes, and helpers to move data and files in and out.':
        'Apa yang dihasilkan `initNative()`: fungsi dan kelas yang tersedia di JavaScript, serta fungsi bantu untuk memindahkan data dan file masuk dan keluar.',
    'The promise of `initNative()` resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with these helpers. In a wasm build it is the Emscripten module.':
        'Promise dari `initNative()` menghasilkan modul: kelas, fungsi, enum, dan konstanta yang tersedia di JavaScript, yaitu nilai yang sama dengan yang diterima impor bernama, beserta fungsi bantu berikut. Dalam build wasm, modul tersebut adalah modul Emscripten.',
    Helpers: 'Fungsi bantu',
    'Returns a bound `std::vector` as an array. Every runtime.':
        'Mengembalikan `std::vector` yang tersedia di JavaScript sebagai larik (array). Semua runtime.',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        'Mengembalikan larik sebagai vector yang tersedia di JavaScript; menerima kelas atau nama kelasnya. Semua runtime.',
    'The Emscripten virtual file system, as `FS.mkdir` and `FS.writeFile`, in memory on the edge. Wasm builds only: browser, Node.js and edge. In an `st` build it does not reach `/opfs`, which C++ and the helpers below do.':
        'Sistem file virtual Emscripten, seperti `FS.mkdir` dan `FS.writeFile`, di memori pada edge. Khusus build wasm: browser, Node.js, dan edge. Di build `st`, sistem file ini tidak menjangkau `/opfs`; C++ dan fungsi bantu di bawah menjangkaunya.',
    'A file as a `Uint8Array`. Browser and Node.js wasm builds.':
        'Sebuah file sebagai `Uint8Array`. Build wasm browser dan Node.js.',
    'Every file under `start`, as `[{ path, size }]`. Browser and Node.js wasm builds.':
        'Setiap file di bawah `start`, sebagai `[{ path, size }]`. Build wasm browser dan Node.js.',
    "`'/opfs'` or `'/memfs'`, as the options say. Browser only.":
        "`'/opfs'` atau `'/memfs'`, sesuai opsi. Hanya browser.",
    'Checks a path, and moves it to `/memfs` where OPFS is not available. Browser only.':
        'Memeriksa jalur, dan memindahkannya ke `/memfs` jika OPFS tidak tersedia. Hanya browser.',
    'Makes a new folder, `<start>/<app>/automounted/<random>`, with its parents, and returns its path. Browser only.':
        'Membuat folder baru, `<start>/<app>/automounted/<random>`, beserta folder induknya, dan mengembalikan jalurnya. Hanya browser.',
    'Streams `File` objects, as an `<input type=file>` gives them, into the file system, under `parent` or else a `getRandomPath()`, and resolves with the path of each. Browser only; see [Files](/guide/files/).':
        'Mengalirkan objek `File`, seperti yang diberikan `<input type=file>`, ke dalam sistem file, di bawah `parent` atau jika tidak ada, di bawah `getRandomPath()`, dan menghasilkan jalur masing-masing. Hanya browser; lihat [File](/guide/files/).',
    Calls: 'Panggilan',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'Jika C++ menerima `std::vector`, larik biasa dikonversi pada setiap panggilan dalam mode worker. Di luar mode itu, larik hanya dikonversi untuk fungsi dan konstruktor, jadi berikan `toVector(...)` ke metode.',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/cpp/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        'Modul yang menyediakan pointer di JavaScript juga mengekspor fungsi bantu pointer (`cstring`, `allocBuffer`, `readBuffer`, dan lainnya); lihat [C++](/guide/cpp/#pointers). Setiap modul file header juga mengekspor `AllSymbols`, yaitu modul yang sudah dimulai itu sendiri; mengimpornya menyediakan setiap fungsi file header tersebut di JavaScript.',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/cpp/#exceptions).':
        'Pengecualian (exception) C++ yang dilempar oleh sebuah panggilan sampai ke JavaScript sebagai `Error`; lihat [Pengecualian](/guide/cpp/#exceptions).',
    'In [worker mode](/reference/js/init-native/#worker) the module is a proxy of the one in the worker, and so is each bound object. Every call returns a promise, even where the C++ is synchronous, and `toArray` takes a returned vector as on the page thread.':
        'Dalam [mode worker](/reference/js/init-native/#worker), modul adalah proxy dari modul di dalam worker, begitu pula setiap objek yang tersedia di JavaScript. Setiap panggilan mengembalikan promise, bahkan jika kode C++ bersifat sinkron, dan `toArray` menerima vector yang dikembalikan seperti di thread halaman.',
};
