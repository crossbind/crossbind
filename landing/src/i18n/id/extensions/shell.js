// The shell extension's page, its README (extensions/shell/README.md), in Indonesian, keyed by its English.
export default {
    shell: 'shell',
    'Opens addresses and files outside the app, shows them in the file manager, moves them to the trash.':
        'Membuka alamat dan file di luar aplikasi, menampilkannya di manajer file, memindahkannya ke keranjang sampah.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/core-app-host`: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    Options: 'Opsi',
    "`app.openPath` lists where `shell.openPath` may open files: `data`, `cache`, `logs` and `picked`. Without it, nowhere, since opening a program runs it. `shell.revealInFolder` and `shell.trash` reach the app's own folders and what a dialog picked during this run. The app's native code, calling these by name with `invoke()`, reaches any path. A page of the role `project`, of an origin an extension serves, reaches `shell.openExternal` alone, for an http, https or mailto address as any page.":
        '`app.openPath` mencantumkan tempat `shell.openPath` boleh membuka file: `data`, `cache`, `logs`, dan `picked`. Tanpa opsi ini, tidak di mana pun, karena membuka program berarti menjalankannya. `shell.revealInFolder` dan `shell.trash` menjangkau folder milik aplikasi dan apa yang dipilih lewat dialog selama aplikasi berjalan kali ini. Kode native aplikasi, yang memanggil fungsi-fungsi ini berdasarkan nama dengan `invoke()`, dapat menjangkau jalur mana pun. Halaman dengan peran `project`, dari origin yang dilayani sebuah ekstensi, hanya dapat menjangkau `shell.openExternal`, untuk alamat http, https, atau mailto, seperti halaman lain.',
    Platforms: 'Platform',
    '`shell.openExternal` on macOS, Linux, Windows and iOS; the others on the desktop alone.':
        '`shell.openExternal` di macOS, Linux, Windows, dan iOS; fungsi lainnya hanya di desktop.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "It holds the role `shell`. An extension with `replaces: 'shell'` takes it; `app: { without: ['shell'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.openPath` lists a place stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ekstensi ini memegang peran `shell`. Ekstensi dengan `replaces: 'shell'` mengambil alih peran tersebut; `app: { without: ['shell'] }` di `crossbind.config.js` mengecualikannya. Build berhenti jika ekstensi ini dikecualikan sementara `app.openPath` mencantumkan suatu tempat. [Panduan](/guide/extensions/#replace) menunjukkan caranya, dan [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) menjelaskan apa yang dijawab ekstensi pengganti.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has each function.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) berisi setiap fungsi.',
};
