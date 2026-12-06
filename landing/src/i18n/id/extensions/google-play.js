// The google-play extension's page, its README (extensions/google-play/README.md), in Indonesian, keyed by its English.
export default {
    'google-play': 'google-play',
    "Sends an Android bundle to a Google Play testing track, puts what the testers have out on production, at a staged rollout's share, and sends the app's listing alone.":
        'Mengirim bundel Android ke jalur pengujian Google Play, merilis apa yang dimiliki penguji ke jalur produksi, dengan persentase peluncuran bertahap, dan mengirim listingan aplikasi secara terpisah.',
    npm: 'npm',
    Source: 'Kode sumber',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'Perintah itu menginstalnya dengan pengelola paket aplikasi dan mencantumkannya di `crossbind.config.js` aplikasi:',
    Use: 'Penggunaan',
    "An upload builds the Android app with the next versionCode Google Play takes and puts its bundle out to the testers of a testing track: `internal` unless `--track` names another. `crossbind app upload -p android` with no store name uses it. A release puts the newest release the testing tracks have out on production, with no build, and `--rollout` gives it to a percent of the users first. The listing in `store/google-play`, its texts, images and settings, goes with a release, or alone with `crossbind app store google-play --send`; an upload sends the release's notes.":
        'Unggahan membangun aplikasi Android dengan versionCode berikutnya yang diterima Google Play dan merilis bundelnya kepada penguji di sebuah jalur pengujian: `internal`, kecuali `--track` menyebutkan jalur lain. `crossbind app upload -p android` tanpa nama toko menggunakan ekstensi ini. Rilis menerbitkan rilis terbaru yang ada di jalur pengujian ke jalur produksi, tanpa build, dan `--rollout` memberikannya kepada persentase pengguna tertentu terlebih dahulu. Listingan di `store/google-play`, yaitu teks, gambar, dan pengaturannya, dikirim bersama rilis, atau secara terpisah dengan `crossbind app store google-play --send`; unggahan mengirim catatan rilis.',
    Platforms: 'Platform',
    'An Android app.': 'Aplikasi Android.',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) has what it needs before the build, and how it asks for what is missing.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) menjelaskan apa yang diperlukannya sebelum build, dan cara ekstensi ini meminta yang belum ada.',
};
