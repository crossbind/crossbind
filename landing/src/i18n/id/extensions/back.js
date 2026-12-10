// The back extension's page, its README (extensions/back/README.md), in Indonesian, keyed by its English.
export default {
    back: 'back',
    "Android's Back, which a page takes while it shows what Back closes.":
        'Tombol Kembali Android, yang ditangani halaman selama halaman menampilkan sesuatu yang ditutup tombol Kembali.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/extension-app`: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    "`back.take(listener)` resolves once the app holds Back for the page, with the function that lets go of it. While it is taken, each Back calls `listener` and does nothing else: the page's history stays where it is, and the app stays in front. Of several takers the newest alone hears a Back, and once it lets go, the one before it hears the next. While the keyboard shows, Back is the keyboard's, as it is with none taken: it takes the keyboard down, and no listener hears it; the next Back is the newest taker's. With none, Back is the app's own: back in the page's history first, and out of the app with none, by the system's own back, whose animation of leaving shows.":
        '`back.take(listener)` selesai setelah aplikasi memegang tombol Kembali untuk halaman, dan memberikan fungsi untuk melepaskannya. Selama tombol Kembali ditangani, setiap penekanan Kembali memanggil `listener` dan tidak melakukan hal lain: riwayat halaman tetap di posisinya, dan aplikasi tetap di depan. Dari beberapa penangan, hanya yang terbaru yang menerima penekanan Kembali, dan setelah penangan itu melepaskannya, penangan sebelumnya menerima penekanan berikutnya. Selama keyboard tampil, tombol Kembali menjadi milik keyboard, sama seperti saat tidak ada yang menanganinya: tombol itu menutup keyboard, dan tidak ada listener yang menerimanya; penekanan Kembali berikutnya menjadi milik penangan terbaru. Jika tidak ada penangan, tombol Kembali menjadi milik aplikasi sendiri: mundur di riwayat halaman terlebih dahulu, lalu keluar dari aplikasi jika riwayat sudah habis, melalui navigasi kembali bawaan sistem, yang menampilkan animasi keluar aplikasi.',
    "The function that lets go returns nothing and may be called again. A page that goes, by a reload or another page, lets go of all it took. A `listener` that throws leaves Back taken, and its error is the page's, as any uncaught one.":
        'Fungsi pelepas itu tidak mengembalikan apa pun dan boleh dipanggil lagi. Halaman yang ditinggalkan, karena dimuat ulang atau diganti halaman lain, melepaskan semua yang ditanganinya. `listener` yang melempar kesalahan membiarkan tombol Kembali tetap ditangani, dan kesalahannya menjadi kesalahan halaman, seperti kesalahan lain yang tidak tertangkap.',
    Platforms: 'Platform',
    "Android, for pages of the role `app`: a page of another role, as a project's in the crossbind app, is refused in the host's words for a role. macOS, iOS, Linux and Windows have no Back: there `back.take` resolves with a function that does nothing, asks the app for nothing, and never calls `listener`.":
        'Android, untuk halaman dengan peran `app`: halaman dengan peran lain, seperti halaman proyek di aplikasi crossbind, ditolak dengan pesan host tentang peran. macOS, iOS, Linux, dan Windows tidak memiliki tombol Kembali: di sana `back.take` memberikan fungsi yang tidak melakukan apa pun, tidak meminta apa pun dari aplikasi, dan tidak pernah memanggil `listener`.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "It holds the role `back`. An extension with `replaces: 'back'` takes it; `without: ['back']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Ekstensi ini memegang peran `back`. Ekstensi dengan `replaces: 'back'` mengambil alih peran tersebut; `without: ['back']` di `crossbind.config.js` mengecualikannya. [Panduan](/guide/using-extensions/#replace) menunjukkan caranya, dan [referensi](/reference/extension-api/host/#the-host-s-own-extensions) menjelaskan apa yang dijawab ekstensi pengganti.",
    "[The reference](/reference/js/app/#the-app-s-functions) has the app's other functions.":
        '[Referensi](/reference/js/app/#the-app-s-functions) berisi fungsi aplikasi lainnya.',
};
