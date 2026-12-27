// The snap extension's page, its README (extensions/snap/README.md), in Indonesian, keyed by its English.
export default {
    snap: 'snap',
    "A Linux app's snap, strictly confined, for the Snap Store.":
        'Snap aplikasi Linux, dengan isolasi ketat, untuk Snap Store.',
    npm: 'npm',
    Source: 'Kode sumber',
    Use: 'Penggunaan',
    "A Linux build then writes a `.snap` named after the app and its architecture beside the app's folder. It holds the app alone: WebKitGTK and GTK come from the GNOME runtime snap, which snapd installs with it.":
        'Build Linux lalu menulis `.snap` yang dinamai menurut aplikasi dan arsitekturnya di samping folder aplikasi. Isinya hanya aplikasi: WebKitGTK dan GTK berasal dari snap runtime GNOME, yang diinstal snapd bersamanya.',
    'Try it on a Linux machine with `sudo snap install --dangerous ./my-app-linux-x64.snap`, then send it to the Snap Store with [`snapStore()`](/guide/snap-store/).':
        'Coba di komputer Linux dengan `sudo snap install --dangerous ./my-app-linux-x64.snap`, lalu kirim ke Snap Store dengan [`snapStore()`](/guide/snap-store/).',
    'The Store updates the app. It keeps a prerelease, such as `1.2.3-beta.1`, to its `edge` and `beta` channels.':
        'Store memperbarui aplikasi. Versi prarilis, seperti `1.2.3-beta.1`, hanya masuk ke kanal `edge` dan `beta`.',
    Permissions: 'Izin',
    "A snap reaches only what its plugs name. The app gets its windows, sound, network, sign-in and the user's files without asking. `plugs` adds others by [snapd's names](https://snapcraft.io/docs/supported-interfaces), as `camera` and `audio-record`. The user turns those two on, in the system's settings or with `sudo snap connect my-app:camera`, and opens the app again.":
        'Snap hanya menjangkau apa yang disebut plug-nya. Aplikasi mendapat jendela, suara, jaringan, proses masuk, dan file pengguna tanpa bertanya. `plugs` menambahkan yang lain dengan [namanya di snapd](https://snapcraft.io/docs/supported-interfaces), seperti `camera` dan `audio-record`. Pengguna mengaktifkan keduanya di pengaturan sistem atau dengan `sudo snap connect my-app:camera`, lalu membuka lagi aplikasinya.',
    Platforms: 'Platform',
    'Linux, x64 and arm64.': 'Linux, untuk x64 dan arm64.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "An extension named `snap` with an installer takes its place, and `without: ['snap']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Ekstensi bernama `snap` yang menyediakan penginstal menggantikan ekstensi ini, dan `without: ['snap']` di `crossbind.config.js` mengecualikannya. [Referensi](/reference/extension-api/publishers/#installers) menjelaskan apa yang disediakan sebuah penginstal.",
};
