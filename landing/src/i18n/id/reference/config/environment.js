// The reference's "Environment variables" page (src/reference/pages/config/environment.js) in Indonesian, keyed by its English.
export default {
    'Environment variables': 'Variabel lingkungan',
    'The environment variables crossbind reads, at build time and in the app.':
        'Variabel lingkungan yang dibaca crossbind, saat build dan di aplikasi.',
    'The environment variables crossbind and the apps it builds read.':
        'Variabel lingkungan yang dibaca crossbind dan aplikasi yang dibangunnya.',
    'Opens this page instead of `crossbind://app/`, in a debug build only; the Vite plugin sets it to the dev server.':
        'Membuka halaman ini alih-alih `crossbind://app/`, hanya di build debug; plugin Vite mengaturnya ke server pengembangan.',
    "In a debug build on an iPhone or iPad, the dev server's address and port, as `192.168.1.6:5173` or `[2001:db8::5]:5173`: the app listens on the device's `localhost` at the port of `CROSSBIND_APP_URL` and carries every connection there to it. `crossbind app dev -p ios -a device` sets it, and `CROSSBIND_APP_URL` to `http://localhost:<port>/`.":
        'Di build debug pada iPhone atau iPad, alamat dan port server pengembangan, seperti `192.168.1.6:5173` atau `[2001:db8::5]:5173`: aplikasi mendengarkan di `localhost` perangkat pada port `CROSSBIND_APP_URL` dan meneruskan setiap koneksi di sana ke alamat tersebut. `crossbind app dev -p ios -a device` mengaturnya, dan mengatur `CROSSBIND_APP_URL` ke `http://localhost:<port>/`.',
    "Writes the page's console and uncaught errors to the app's output; on during development. A Windows app has no console of its own, so it writes only to an output that is redirected, as a development session's is. With it, an app that cannot start says why in its output alone, without a message box.":
        'Menulis konsol halaman dan kesalahan yang tidak tertangkap ke keluaran aplikasi; aktif selama pengembangan. Aplikasi Windows tidak memiliki konsol sendiri, sehingga hanya menulis ke keluaran yang dialihkan, seperti keluaran sesi pengembangan. Dengan variabel ini, aplikasi yang tidak dapat dimulai hanya menyebutkan alasannya di keluarannya, tanpa kotak pesan.',
    "An Android app takes them as its activity's string extras (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) and writes to logcat, under the tag `Crossbind`: the URL only on `localhost`, and the console only in a debuggable app.":
        'Aplikasi Android menerimanya sebagai string extra milik activity aplikasi (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) dan menulis ke logcat, dengan tag `Crossbind`: URL hanya di `localhost`, dan konsol hanya di aplikasi yang mengizinkan debugging.',
};
