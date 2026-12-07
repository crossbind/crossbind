// The app extension's page, its README (extensions/app/README.md), in Turkish, keyed by its English.
export default {
    app: 'app',
    "The app host: a project's page in the system webview and its bindings native in Hermes, as an app for macOS, Linux, Windows, iOS and Android.":
        "Uygulama host'u: bir projeyi, sayfası sistemin webview'ında ve binding'leri Hermes'te native olarak çalışan bir macOS, Linux, Windows, iOS ve Android uygulaması yapar.",
    npm: 'npm',
    Source: 'Kaynak',
    "That installs it with the app's package manager and lists `app()` in the app's `crossbind.config.js`, whose options are the app's settings; `target: { runtimeEnv: 'app' }` makes the project an app:":
        "Bu, onu uygulamanın paket yöneticisiyle kurar ve uygulamanın `crossbind.config.js` dosyasında, seçenekleri uygulamanın ayarları olan `app()` çağrısını listeler; `target: { runtimeEnv: 'app' }` projeyi bir uygulama yapar:",
    Use: 'Kullanım',
    "`crossbind app dev` opens the app on the tool's dev server, and `crossbind app build` makes it for this machine or the platform `-p` names: a macOS, Linux or Windows app, an Xcode project for iOS, or an Android APK. The page imports `crossbind/app` for the app's own functions and events.":
        "`crossbind app dev` uygulamayı aracın geliştirme sunucusunda açar; `crossbind app build` ise onu bu makine ya da `-p` ile adı verilen platform için derler: bir macOS, Linux ya da Windows uygulaması, iOS için bir Xcode projesi ya da bir Android APK'sı. Sayfa, uygulamanın kendi fonksiyonları ve olayları için `crossbind/app` modülünü içe aktarır.",
    Options: 'Seçenekler',
    "`app({ … })` takes the app's settings, each optional: its name, id, icon and window, the links and files that open it, the reasons it gives for devices, its installers and its stores. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) has each.":
        '`app({ … })` uygulamanın ayarlarını alır, hepsi isteğe bağlıdır: adı, kimliği, simgesi ve penceresi, onu açan bağlantılar ve dosyalar, cihazlar için verdiği gerekçeler, yükleyicileri ve mağazaları. Her birini [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) anlatır.',
    Platforms: 'Platformlar',
    'macOS, Linux, Windows, iOS and Android. Its own extensions, as `links` and `files`, come with it.':
        'macOS, Linux, Windows, iOS ve Android. `links` ve `files` gibi kendi uzantıları onunla birlikte gelir.',
    "It carries webview/webview (MIT), JSI's `jsi.cpp` (MIT) and the WebView2 SDK's license (BSD-3-Clause) in `third_party/`; an app links Hermes (MIT), the release React Native publishes, built from its pinned source on Linux and Windows.":
        "`third_party/` içinde webview/webview'u (MIT), JSI'ın `jsi.cpp` dosyasını (MIT) ve WebView2 SDK'sının lisansını (BSD-3-Clause) taşır; bir uygulama Hermes'i (MIT) bağlar: React Native'in yayımladığı sürümü, Linux ve Windows'ta sabitlenmiş kaynağından derlenmiş olarak.",
};
