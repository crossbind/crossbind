// The app extension's page, its README (extensions/app/README.md), in Indonesian, keyed by its English.
export default {
    app: 'app',
    "The app host: a project's page in the system webview and its bindings native in Hermes, as an app for macOS, Linux, Windows, iOS and Android.":
        'Host aplikasi: halaman sebuah proyek di webview sistem dan binding-nya berjalan native di Hermes, sebagai aplikasi untuk macOS, Linux, Windows, iOS, dan Android.',
    npm: 'npm',
    Source: 'Kode sumber',
    "That installs it with the app's package manager and lists `app()` in the app's `crossbind.config.js`, whose options are the app's settings; `target: { runtimeEnv: 'app' }` makes the project an app:":
        "Itu memasangnya dengan manajer paket aplikasi dan mencantumkan `app()` di `crossbind.config.js` aplikasi, yang opsinya adalah pengaturan aplikasi; `target: { runtimeEnv: 'app' }` menjadikan proyek sebuah aplikasi:",
    Use: 'Penggunaan',
    "`crossbind app dev` opens the app on the tool's dev server, and `crossbind app build` makes it for this machine or the platform `-p` names: a macOS, Linux or Windows app, an Xcode project for iOS, or an Android APK. The page imports `crossbind/app` for the app's own functions and events.":
        '`crossbind app dev` membuka aplikasi di dev server milik tool, dan `crossbind app build` membangunnya untuk mesin ini atau platform yang disebut `-p`: aplikasi macOS, Linux, atau Windows, proyek Xcode untuk iOS, atau APK Android. Halaman mengimpor `crossbind/app` untuk fungsi dan event milik aplikasi sendiri.',
    Options: 'Opsi',
    "`app({ … })` takes the app's settings, each optional: its name, id, icon and window, the links and files that open it, the reasons it gives for devices, its installers and its stores. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) has each.":
        '`app({ … })` menerima pengaturan aplikasi, semuanya opsional: nama, id, ikon, dan jendelanya, tautan dan file yang membukanya, alasan yang diberikannya untuk perangkat, installer, dan store-nya. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) menjelaskan masing-masing.',
    Platforms: 'Platform',
    'macOS, Linux, Windows, iOS and Android. Its own extensions, as `links` and `files`, come with it.':
        'macOS, Linux, Windows, iOS, dan Android. Ekstensi miliknya sendiri, seperti `links` dan `files`, ikut bersamanya.',
    "It carries webview/webview (MIT), JSI's `jsi.cpp` (MIT) and the WebView2 SDK's license (BSD-3-Clause) in `third_party/`; an app links Hermes (MIT), the release React Native publishes, built from its pinned source on Linux and Windows.":
        'Ia membawa webview/webview (MIT), `jsi.cpp` dari JSI (MIT), dan lisensi WebView2 SDK (BSD-3-Clause) di `third_party/`; aplikasi menautkan Hermes (MIT), rilis yang diterbitkan React Native, yang di Linux dan Windows dibangun dari sumbernya yang dipatok.',
};
