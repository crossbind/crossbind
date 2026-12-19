// The guide's "Native functions and events" page (src/guide/pages/native-functions.js) in Indonesian, keyed by its English.
export default {
    'Native functions and events': 'Fungsi native dan kejadian',
    "Call what an app's host does from its page through @crossbind/extension-app/page, add functions with extensions, and send progress and events from C++ back to the page.":
        'Panggil apa yang dilakukan host aplikasi dari halamannya melalui @crossbind/extension-app/page, tambahkan fungsi dengan ekstensi, dan kirim progres dan kejadian dari C++ kembali ke halaman.',
    "An app's page calls what its host does for it, as its dialogs, its folders and its shell, through `@crossbind/extension-app/page`, and your C++ through the headers it imports, as a web page does. Native code answers through callbacks and events.":
        'Halaman aplikasi memanggil apa yang dilakukan host untuknya, seperti dialog, folder, dan shell, melalui `@crossbind/extension-app/page`, serta kode C++ Anda melalui file header yang diimpornya, seperti halaman web. Kode native menjawab melalui callback dan kejadian.',
    'Call the host': 'Memanggil host',
    "Import the host's functions from `@crossbind/extension-app/page`. Each returns a promise once `initNative()` has run, and rejects on a platform that has not got it. A save dialog that hands its path to your C++, and the app's own folders:":
        'Impor fungsi host dari `@crossbind/extension-app/page`. Masing-masing mengembalikan promise setelah `initNative()` dijalankan, dan ditolak di platform yang tidak memilikinya. Dialog simpan yang menyerahkan jalurnya ke kode C++ Anda, dan folder milik aplikasi itu sendiri:',
    "Your C++ reaches the same folders, and quitting, through `<crossbind/app.h>`, which an app's build finds, with `CROSSBIND_APP` defined:":
        'Kode C++ Anda menjangkau folder yang sama, serta keluar dari aplikasi, melalui `<crossbind/app.h>`, yang ditemukan build aplikasi, dengan `CROSSBIND_APP` terdefinisi:',
    'A message dialog answers the index of the button its user clicks. Put the choice that changes nothing last, where each platform puts Cancel:':
        'Dialog pesan menjawab dengan indeks tombol yang diklik pengguna. Tempatkan pilihan yang tidak mengubah apa pun di urutan terakhir, tempat setiap platform meletakkan tombol “Batal”:',
    'Every function, its options and what each platform does: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).':
        'Setiap fungsi, opsinya, dan apa yang dilakukan setiap platform: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).',
    'More functions from extensions': 'Fungsi tambahan dari ekstensi',
    "An app takes more functions from extensions: `extensions` in `crossbind.config.js` lists them, and the app's host builds their native code in. `crossbind add <package>` installs one and lists it:":
        'Aplikasi mendapatkan fungsi tambahan dari ekstensi: `extensions` di `crossbind.config.js` mencantumkannya, dan host aplikasi membangun kode native ekstensi tersebut ke dalam aplikasi. `crossbind add <package>` menginstal ekstensi dan mencantumkannya:',
    "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), for one, reads and writes the clipboard's text on every platform. An extension's package calls its functions by name with `invoke` from `@crossbind/extension-app/page`, as `invoke('clipboard.readText')`, and the page imports the package's own functions:":
        "Sebagai contoh, [`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md) membaca dan menulis teks clipboard di setiap platform. Paket ekstensi memanggil fungsinya berdasarkan nama dengan `invoke` dari `@crossbind/extension-app/page`, seperti `invoke('clipboard.readText')`, dan halaman mengimpor fungsi milik paket itu sendiri:",
    'Writing one: [Writing an extension](/guide/writing-an-extension/).':
        'Cara menulisnya: [Menulis ekstensi](/guide/writing-an-extension/).',
    'Progress through a callback': 'Progres melalui callback',
    'Native code reaches the page in two ways, each one way. A function the page passes to the module, as a progress callback, runs in the page when native code calls it:':
        'Kode native menjangkau halaman dengan dua cara, masing-masing satu arah. Fungsi yang diteruskan halaman ke modul, seperti callback progres, berjalan di halaman saat kode native memanggilnya:',
    "Native code goes on at once and gets `undefined` for an answer, so pass a function where native code calls one whose answer it does not use, as an `emscripten::val`, a Rust `JsFunction` or a `void` callback. It calls it on the module's thread; from another thread, emit an event instead. The rules: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'Kode native langsung berlanjut dan mendapatkan `undefined` sebagai jawaban, jadi teruskan fungsi di tempat kode native memanggil fungsi yang jawabannya tidak dipakainya, seperti `emscripten::val`, `JsFunction` Rust, atau callback `void`. Kode native memanggilnya di thread modul; dari thread lain, pancarkan kejadian sebagai gantinya. Aturannya: [Kejadian dan callback](/reference/js/app/#events-and-callbacks).',
    'Events from C++': 'Kejadian dari C++',
    "An event the app's C++ emits reaches every page's listeners of its name, with the value its JSON text holds. Any thread may emit one:":
        'Kejadian yang dipancarkan kode C++ aplikasi sampai ke setiap pendengar dengan nama tersebut di setiap halaman, dengan nilai yang dimuat teks JSON kejadian tersebut. Thread mana pun dapat memancarkannya:',
    '`events.on` returns at once the function that stops it.':
        '`events.on` langsung mengembalikan fungsi yang menghentikan pendengar tersebut.',
    'Events a page must not miss': 'Kejadian yang tidak boleh terlewat oleh halaman',
    'An event that may come before the page listens, as one of a launch, the C++ holds with `holdEvent`. The page listens first, then asks for the ones it missed with `events.held()`:':
        'Kejadian yang mungkin datang sebelum halaman mendengarkan, seperti kejadian peluncuran, ditahan oleh kode C++ dengan `holdEvent`. Halaman mendengarkan terlebih dahulu, lalu meminta kejadian yang terlewat dengan `events.held()`:',
    "Each held event reaches one page once. How long the host keeps them, and which page each of the host's own events reaches, as `suspend`, `resume`, `active`, `inactive` and `drop`: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'Setiap kejadian yang ditahan sampai ke satu halaman satu kali. Berapa lama host menyimpannya, dan halaman mana yang dijangkau setiap kejadian milik host sendiri, seperti `suspend`, `resume`, `active`, `inactive`, dan `drop`: [Kejadian dan callback](/reference/js/app/#events-and-callbacks).',
};
