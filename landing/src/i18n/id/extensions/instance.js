// The instance extension's page, its README (extensions/instance/README.md), in Indonesian, keyed by its English.
export default {
    instance: 'instance',
    'Keeps a desktop app to one instance, handing later launches to the one running.':
        'Membatasi aplikasi desktop pada satu instans, dan meneruskan peluncuran berikutnya ke instans yang sedang berjalan.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/core-app-host`: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    "A later launch brings the running app's window to the front and hands it its arguments.":
        'Peluncuran berikutnya membawa jendela aplikasi yang sedang berjalan ke depan dan meneruskan argumennya ke aplikasi tersebut.',
    Options: 'Opsi',
    '`app.singleInstance: true` keeps the app to one instance. On Windows and Linux an app with URL schemes or file types has it without asking, as a link or a file starts the app again there; `false` turns that off.':
        '`app.singleInstance: true` membatasi aplikasi pada satu instans. Di Windows dan Linux, aplikasi yang memiliki skema URL atau jenis file mendapatkannya tanpa perlu diminta, karena di sana tautan atau file memulai aplikasi lagi; `false` menonaktifkannya.',
    Platforms: 'Platform',
    'macOS, Linux and Windows. A phone keeps every app to one instance itself.':
        'macOS, Linux, dan Windows. Ponsel sendiri sudah membatasi setiap aplikasi pada satu instans.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "It holds the role `instance`. An extension with `replaces: 'instance'` takes it; `app: { without: ['instance'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.singleInstance` is true stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ekstensi ini memegang peran `instance`. Ekstensi dengan `replaces: 'instance'` mengambil alih peran tersebut; `app: { without: ['instance'] }` di `crossbind.config.js` mengecualikannya. Build berhenti jika ekstensi ini dikecualikan sementara `app.singleInstance` bernilai true. [Panduan](/guide/extensions/#replace) menunjukkan caranya, dan [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) menjelaskan apa yang dijawab ekstensi pengganti.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) has how a launch is handed over.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) menjelaskan cara peluncuran diteruskan.',
};
