// The activities extension's page, its README (extensions/activities/README.md), in Indonesian, keyed by its English.
export default {
    activities: 'activities',
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'Handoff di iOS dan macOS, untuk aktivitas pengguna yang diatur dan dilanjutkan halaman.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/core-app-host`: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    Options: 'Opsi',
    "`app.activityTypes` lists the types of user activities the app sets and continues, as `['com.example.notes.edit']`. The app has this extension only where a type is listed.":
        "`app.activityTypes` mencantumkan jenis aktivitas pengguna yang diatur dan dilanjutkan aplikasi, seperti `['com.example.notes.edit']`. Aplikasi hanya memiliki ekstensi ini jika ada jenis yang dicantumkan.",
    Platforms: 'Platform',
    'iOS and macOS. Elsewhere `app.setUserActivity` rejects.':
        'iOS dan macOS. Di platform lain, panggilan `app.setUserActivity` ditolak.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "It holds the role `activities`. An extension with `replaces: 'activities'` takes it; `app: { without: ['activities'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.activityTypes` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ekstensi ini memegang peran `activities`. Ekstensi dengan `replaces: 'activities'` mengambil alih peran tersebut; `app: { without: ['activities'] }` di `crossbind.config.js` mengecualikannya. Build berhenti jika ekstensi ini dikecualikan sementara `app.activityTypes` diatur. [Panduan](/guide/extensions/#replace) menunjukkan caranya, dan [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) menjelaskan apa yang dijawab ekstensi pengganti.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) has the rules of a type.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) berisi aturan untuk sebuah jenis aktivitas.',
};
