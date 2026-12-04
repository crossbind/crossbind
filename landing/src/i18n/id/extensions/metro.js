// The metro extension's page, its README (extensions/metro/README.md), in Indonesian, keyed by its English.
export default {
    metro: 'metro',
    "`crossbind(config)` around Metro's config, for React Native and Expo apps and Expo's web.":
        '`crossbind(config)` yang membungkus konfigurasi Metro, untuk aplikasi React Native dan Expo serta web Expo.',
    npm: 'npm',
    Source: 'Kode sumber',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'Ekstensi ini sudah menjadi dependensi crossbind: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    '`crossbind(config)` gives Metro a Promise of the config, which Metro and Expo wait for, so it wraps the others: a wrapper that adds to the config, as one for styles does, goes inside it.':
        '`crossbind(config)` memberi Metro sebuah Promise berisi konfigurasi, yang ditunggu oleh Metro dan Expo, sehingga fungsi ini membungkus pembungkus (wrapper) lainnya: pembungkus yang menambahkan sesuatu ke konfigurasi, seperti pembungkus untuk gaya, ditempatkan di dalamnya.',
    "Expo's web": 'Web Expo',
    "`expo start --web` and `expo export --platform web` run as they are. In an app with `react-native-web`, the config stages the web build's dependencies before Metro starts, the dev server serves the glue the page asks for, and an export puts `crossbind.js` and `crossbind.wasm` beside the page.":
        '`expo start --web` dan `expo export --platform web` berjalan seperti biasa. Di aplikasi yang memakai `react-native-web`, konfigurasi ini menyiapkan dependensi build web sebelum Metro dimulai, server pengembangan menyajikan kode perekat (glue code) yang diminta halaman, dan ekspor menaruh `crossbind.js` dan `crossbind.wasm` di samping halaman.',
    Replace: 'Mengganti',
    'An extension named `metro` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Ekstensi bernama `metro` yang dicantumkan di `crossbind.config.js`, dengan integrasinya sendiri, menggantikan ekstensi ini.',
};
