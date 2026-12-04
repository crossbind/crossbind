// The updater extension's page, its README (extensions/updater/README.md), in Indonesian, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.":
        'Pembaruan mandiri aplikasi desktop, masing-masing diperiksa dengan tanda tangan Ed25519.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/core-app-host`: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` mengunduh versi yang ditemukan `updater.check`, menginstalnya setelah tanda tangannya valid, lalu menutup aplikasi dan membuka versi yang baru.',
    Options: 'Opsi',
    "`app.updater` turns it on: `{ url, publicKey }`, the address of the manifest an update is listed in and the Ed25519 public key that checks it. `npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`app.updater` mengaktifkannya: `{ url, publicKey }`, alamat manifes tempat pembaruan dicantumkan dan kunci umum Ed25519 yang memeriksanya. `npx crossbind app key updater` membuat pasangan kunci; build dengan kunci privat di `CROSSBIND_UPDATER_PRIVATE_KEY` menulis pembaruan setiap platform beserta manifesnya yang bertanda tangan di samping aplikasi.',
    Platforms: 'Platform',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS, Linux, dan Windows. Aplikasi Linux memperbarui dirinya dari hasil `tar-gz`, dan aplikasi Windows dari hasil `nsis`. Aplikasi iOS atau Android diperbarui melalui tokonya, dan aplikasi Windows yang diinstal dari paket (package) MSIX melalui Windows: di sana, `updater.check()` ditolak.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "It holds the role `updater`. An extension with `replaces: 'updater'` takes it; `app: { without: ['updater'] }` in `crossbind.config.js` leaves it out. Its update goes with it. Leaving it out while `app.updater` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ekstensi ini memegang peran `updater`. Ekstensi dengan `replaces: 'updater'` mengambil alih peran tersebut; `app: { without: ['updater'] }` di `crossbind.config.js` mengecualikannya. Pembaruan yang dihasilkannya ikut hilang bersamanya. Build berhenti jika ekstensi ini dikecualikan sementara `app.updater` diatur. [Panduan](/guide/extensions/#replace) menunjukkan caranya, dan [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) menjelaskan apa yang dijawab ekstensi pengganti.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) menjelaskan manifes dan tempat menaruhnya.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'Ekstensi ini menyertakan Monocypher 4.0.3 (BSD-2-Clause atau CC0-1.0), yang Ed25519 dan SHA-512 miliknya memeriksa pembaruan, di `native/monocypher/`; asal-usulnya ada di README folder tersebut.',
};
