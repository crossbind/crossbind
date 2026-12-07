// The instance extension's page, its README (extensions/instance/README.md), in Indonesian, keyed by its English.
export default {
    instance: 'instance',
    'Keeps a desktop app to one instance, handing later launches to the one running.':
        'Membatasi aplikasi desktop pada satu instans, dan meneruskan peluncuran berikutnya ke instans yang sedang berjalan.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/extension-app`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        'Ekstensi ini disertakan bersama `@crossbind/extension-app`, yang memilikinya di setiap aplikasi. Aplikasi yang menetapkan opsinya menginstalnya dan mencantumkannya beserta opsi tersebut di `crossbind.config.js`:',
    Use: 'Penggunaan',
    "A later launch brings the running app's window to the front and hands it its arguments.":
        'Peluncuran berikutnya membawa jendela aplikasi yang sedang berjalan ke depan dan meneruskan argumennya ke aplikasi tersebut.',
    Options: 'Opsi',
    '`single: true` keeps the app to one instance. On Windows and Linux an app with URL schemes or file types has it without asking, as a link or a file starts the app again there; `single: false` turns that off.':
        '`single: true` membatasi aplikasi pada satu instans. Di Windows dan Linux, aplikasi yang memiliki skema URL atau jenis file mendapatkannya tanpa perlu diminta, karena di sana tautan atau file memulai aplikasi lagi; `single: false` menonaktifkannya.',
    Platforms: 'Platform',
    'macOS, Linux and Windows. A phone keeps every app to one instance itself.':
        'macOS, Linux, dan Windows. Ponsel sendiri sudah membatasi setiap aplikasi pada satu instans.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "It holds the role `instance`. An extension with `replaces: 'instance'` takes it; `without: ['instance']` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ekstensi ini memegang peran `instance`. Ekstensi dengan `replaces: 'instance'` mengambil alih peran tersebut; `without: ['instance']` di `crossbind.config.js` mengecualikannya. [Panduan](/guide/extensions/#replace) menunjukkan caranya, dan [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) menjelaskan apa yang dijawab ekstensi pengganti.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) has how a launch is handed over.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) menjelaskan cara peluncuran diteruskan.',
};
