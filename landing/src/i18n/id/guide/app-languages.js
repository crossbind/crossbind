// The guide's "App languages" page (src/guide/pages/app-languages.js) in Indonesian, keyed by its English.
export default {
    'App languages': 'Bahasa aplikasi',
    "Show a crossbind app in its user's language, and let them choose another in the app.":
        'Tampilkan aplikasi crossbind dalam bahasa penggunanya, dan biarkan mereka memilih bahasa lain di aplikasi.',
    "List the languages your page has. The app opens in the one its user's system prefers, and your page can offer the others.":
        'Cantumkan bahasa yang dimiliki halaman Anda. Aplikasi terbuka dalam bahasa yang diutamakan sistem penggunanya, dan halaman Anda dapat menawarkan bahasa lainnya.',
    'List the languages': 'Mencantumkan bahasa',
    "Add `languages` to `app()`, the default first. Give each device's reason in every one of them.":
        'Tambahkan `languages` ke `app()`, dengan bahasa default di urutan pertama. Berikan alasan setiap perangkat dalam semua bahasa tersebut.',
    "The system now lists these languages for your app, and shows its own dialogs and a macOS app's menus in the one in use.":
        'Kini sistem mencantumkan bahasa-bahasa ini untuk aplikasi Anda, serta menampilkan dialognya sendiri dan menu aplikasi macOS dalam bahasa yang dipakai.',
    'Show the page in it': 'Menampilkan halaman dalam bahasa itu',
    "`language.read()` answers the language to show. Your page's words are your own: load them with any i18n library, or from a file for each language.":
        '`language.read()` memberikan bahasa yang harus ditampilkan. Teks halaman adalah milik Anda: muat dengan pustaka i18n apa pun, atau dari satu file untuk setiap bahasa.',
    "The event `active` comes as the app returns to the front, where its user may have changed the language in the system's settings meanwhile.":
        'Kejadian `active` datang saat aplikasi kembali ke depan, ketika penggunanya mungkin sudah mengubah bahasa di pengaturan sistem.',
    'Let the user choose': 'Membiarkan pengguna memilih',
    '`language.choose()` keeps a language for this app, and `null` follows the system again. It answers as `read()` does, so the page changes at once.':
        '`language.choose()` menyimpan bahasa untuk aplikasi ini, dan `null` kembali mengikuti sistem. Jawabannya sama seperti `read()`, sehingga halaman langsung berubah.',
    "On iOS, macOS and Android 13 or later the choice is the system's own setting for the app, so the app and the system's settings always agree. Android 12, Windows and Linux have no such setting, and the app keeps the choice itself.":
        'Di iOS, macOS, dan Android 13 atau yang lebih baru, pilihan ini adalah pengaturan sistem sendiri untuk aplikasi tersebut, sehingga aplikasi dan pengaturan sistem selalu sama. Android 12, Windows, dan Linux tidak memiliki pengaturan seperti itu, jadi aplikasi menyimpan pilihannya sendiri.',
    "What the system draws, such as a macOS app's menus, takes the new language when the app next starts. See [the functions](/reference/js/app/#language) and [the settings](/reference/app/window/#settings).":
        'Yang digambar oleh sistem, seperti menu aplikasi macOS, memakai bahasa baru saat aplikasi berikutnya dibuka. Lihat [fungsi-fungsinya](/reference/js/app/#language) dan [pengaturannya](/reference/app/window/#settings).',
    'Right-to-left languages': 'Bahasa dari kanan ke kiri',
    'Set `dir="rtl"` on the page for Arabic, Hebrew or Persian, and write your styles with logical properties, such as `margin-inline-start`.':
        'Atur `dir="rtl"` pada halaman untuk bahasa Arab, Ibrani, atau Persia, dan tulis gaya Anda dengan properti logis, seperti `margin-inline-start`.',
};
