// The menu extension's page, its README (extensions/menu/README.md), in Indonesian, keyed by its English.
export default {
    menu: 'menu',
    "The app's menus and context menus, the tray icon and system notifications.":
        'Menu dan menu konteks aplikasi, ikon baki sistem, dan pemberitahuan sistem.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/extension-app`: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    "A click of an item with an id is the event `menu`; `menu.popup` opens a context menu at the page's point.":
        'Klik pada item yang memiliki id menjadi kejadian `menu`; `menu.popup` membuka menu konteks di suatu titik halaman.',
    Platforms: 'Platform',
    "macOS, Linux and Windows; `menu.setDock` is macOS's alone. On a phone each call rejects. A Linux tray and its notifications go over D-Bus, and a Windows notification shows as a balloon of the tray's icon.":
        'macOS, Linux, dan Windows; `menu.setDock` hanya ada di macOS. Di ponsel, setiap panggilan ditolak. Baki sistem Linux dan pemberitahuannya berjalan melalui D-Bus, dan pemberitahuan Windows tampil sebagai balon dari ikon baki sistem.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "It holds the roles `menu`, `notification` and `tray`. An extension with `replaces: 'menu'` takes that role alone, and this one keeps the rest; `without: ['menu']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Ekstensi ini memegang peran `menu`, `notification`, dan `tray`. Ekstensi dengan `replaces: 'menu'` hanya mengambil alih peran itu, dan ekstensi ini tetap memegang sisanya; `without: ['menu']` di `crossbind.config.js` mengecualikannya. [Panduan](/guide/using-extensions/#replace) menunjukkan caranya, dan [referensi](/reference/extension-api/host/#the-host-s-own-extensions) menjelaskan apa yang dijawab ekstensi pengganti.",
    "[The reference](/reference/js/app/#menus) has the menus' items, and [Tray and notifications](/reference/js/app/#tray-and-notifications) the rest.":
        '[Referensi](/reference/js/app/#menus) berisi item menu, dan [Baki dan pemberitahuan](/reference/js/app/#tray-and-notifications) berisi sisanya.',
};
