// The dialog extension's page, its README (extensions/dialog/README.md), in Indonesian, keyed by its English.
export default {
    dialog: 'dialog',
    'Open and message dialogs everywhere, save dialogs on the desktop.':
        'Dialog buka dan dialog pesan di semua platform, dialog simpan di desktop.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/core-app-host`: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    "`dialog.open` and `dialog.save` resolve with what the user picked, or `null` when they cancel; `dialog.message` with the index of the button clicked. A file a dialog picked is one the page's `shell` functions may reach during this run. One dialog shows at a time, and another rejects while it does, but one asked while a message dialog whose call was cancelled is still closing waits for it, then shows.":
        '`dialog.open` dan `dialog.save` memberikan apa yang dipilih pengguna, atau `null` jika pengguna membatalkan; `dialog.message` memberikan indeks tombol yang diklik. File yang dipilih lewat dialog dapat dijangkau fungsi `shell` halaman selama aplikasi berjalan kali ini. Hanya satu dialog yang tampil pada satu waktu, dan dialog lain ditolak selama dialog itu tampil, tetapi dialog yang diminta saat dialog pesan yang panggilannya dibatalkan masih dalam proses menutup akan menunggunya, lalu tampil.',
    Platforms: 'Platform',
    '`dialog.open` and `dialog.message` on macOS, Linux, Windows, iOS and Android; `dialog.save` on macOS, Linux and Windows.':
        '`dialog.open` dan `dialog.message` di macOS, Linux, Windows, iOS, dan Android; `dialog.save` di macOS, Linux, dan Windows.',
    "On a phone, `dialog.open` shows the system's document picker, without a title, and gives copies of the picked files in a temporary folder the system may empty. With `directory: true` an iOS app gets the folder itself, which it reaches while it runs; Android picks files only. Android filters by type where it knows an extension's type, and offers any file otherwise. A phone saves the page's files as downloads: the export sheet on iOS, the save picker on Android.":
        'Di ponsel, `dialog.open` menampilkan pemilih dokumen sistem, tanpa judul, dan memberikan salinan file yang dipilih di folder sementara yang dapat dikosongkan sistem. Dengan `directory: true`, aplikasi iOS mendapatkan folder itu sendiri, yang dapat dijangkaunya selama aplikasi berjalan; Android hanya dapat memilih file. Android memfilter berdasarkan jenis jika mengetahui jenis suatu ekstensi nama file, dan menawarkan file apa pun jika tidak. Ponsel menyimpan file halaman sebagai unduhan: melalui lembar ekspor di iOS, dan pemilih penyimpanan di Android.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "It holds the role `dialog`. An extension with `replaces: 'dialog'` takes it; `app: { without: ['dialog'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ekstensi ini memegang peran `dialog`. Ekstensi dengan `replaces: 'dialog'` mengambil alih peran tersebut; `app: { without: ['dialog'] }` di `crossbind.config.js` mengecualikannya. [Panduan](/guide/extensions/#replace) menunjukkan caranya, dan [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) menjelaskan apa yang dijawab ekstensi pengganti.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has every option.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) berisi semua opsi.',
};
