// The meta-horizon-store extension's page, its README (extensions/meta-horizon-store/README.md), in Indonesian, keyed by its English.
export default {
    'meta-horizon-store': 'meta-horizon-store',
    'Sends an Android app to a testing channel of the Meta Horizon Store, and puts what the testers have out to everyone.':
        'Mengirim aplikasi Android ke kanal pengujian Meta Horizon Store, dan merilis apa yang dimiliki penguji kepada semua orang.',
    npm: 'npm',
    Source: 'Kode sumber',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'Perintah itu menginstalnya dengan pengelola paket aplikasi dan mencantumkannya di `crossbind.config.js` aplikasi:',
    "`appId` is the App ID that Meta's dashboard shows under Development › API. `ageGroup` is `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`.":
        '`appId` adalah App ID yang ditampilkan dasbor Meta di Development › API. `ageGroup` adalah `TEENS_AND_ADULTS`, `MIXED_AGES`, atau `CHILDREN`.',
    Use: 'Penggunaan',
    "An upload builds the APK, signs it with the app's release key and puts it on a testing channel: `alpha` unless `--channel` names another. The text in `store/meta-horizon-store/release_notes.txt` goes with it as its release notes. A release copies the newest build of the testing channels to the store, with no build. Invite your own account to the testing channel in the dashboard: Meta shows its builds to members alone, and a release needs to see them.":
        'Unggahan membangun APK, menandatanganinya dengan kunci rilis aplikasi, dan menaruhnya di kanal pengujian: `alpha`, kecuali `--channel` menyebutkan yang lain. Teks di `store/meta-horizon-store/release_notes.txt` ikut dikirim sebagai catatan rilisnya. Rilis menyalin build terbaru dari kanal pengujian ke toko, tanpa build. Undang juga akun Anda sendiri ke kanal pengujian di dasbor: Meta hanya menampilkan build-nya kepada anggota, dan rilis perlu melihatnya.',
    "A new app goes to Meta's review once you press Submit for Review in the dashboard. After Meta has approved it, a release goes out to everyone at once. The app's page, its pictures and a phased release are set in the dashboard alone. [The guide](/guide/meta-horizon-store/) goes through all of it, from your organization's verification to the review.":
        'Aplikasi baru masuk ke peninjauan Meta setelah Anda menekan Submit for Review di dasbor. Setelah Meta menyetujuinya, rilis langsung sampai ke semua orang. Halaman aplikasi, gambarnya, dan rilis bertahap hanya diatur di dasbor. [Panduan](/guide/meta-horizon-store/) membahas semuanya, dari verifikasi organisasi Anda hingga peninjauan.',
    "An upload runs [Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), from the PATH or from where `crossbind config set OVR_PLATFORM_UTIL` says. On a terminal it asks for your account's token, which the dashboard makes under Account › Account settings, and keeps it in the system keychain. CI sets `CROSSBIND_META_HORIZON_STORE_TOKEN`. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Unggahan menjalankan [`ovr-platform-util` milik Meta](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), dari PATH atau dari lokasi yang disebutkan `crossbind config set OVR_PLATFORM_UTIL`. Di terminal, unggahan meminta token akun Anda, yang dibuat dasbor di Account › Account settings, dan menyimpannya di keychain sistem. CI menetapkan `CROSSBIND_META_HORIZON_STORE_TOKEN`. Program Meta menerima token di baris perintahnya, tempat pengguna lain di mesin itu dapat melihatnya selama program berjalan.',
    Platforms: 'Platform',
    'An Android app, in a window with [`quest()`](/extensions/quest/) or with a VR scene.':
        'Aplikasi Android, di dalam jendela dengan [`quest()`](/extensions/quest/) atau dengan adegan VR.',
};
