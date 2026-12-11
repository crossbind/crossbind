// The guide's "Apps" page (src/guide/pages/apps.js) in Turkish, keyed by its English.
export default {
    Overview: 'Genel bakış',
    'Build a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code, and with no Node.js and no browser engine inside.':
        'Bir sayfayı, native kod içersin ya da içermesin, içinde Node.js ve tarayıcı motoru olmadan, macOS, Linux, Windows, iOS ve Android için bir uygulamaya derleyin.',
    "crossbind builds a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code. The page runs in the system webview; any C++ or Rust it imports runs natively in the app's own process, with no Node.js and no browser engine of its own.":
        "crossbind bir sayfayı, native kod içersin ya da içermesin, macOS, Linux, Windows, iOS ve Android için bir uygulamaya derler. Sayfa sistemin webview'ında çalışır; içe aktardığı C++ ya da Rust ise Node.js ve kendine ait bir tarayıcı motoru olmadan, uygulamanın kendi sürecinde native olarak çalışır.",
    Setup: 'Kurulum',
    'Start from the template:': 'Şablondan başlayın:',
    'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:':
        "Ya da mevcut bir projede uygulama host'unu kurun, `extensions` içinde `app()` olarak listeleyin ve çalışma ortamını `app` olarak belirleyin:",
    "The tool's config has [`crossbind()`](/reference/extension-options/tools/), as for the browser, and `crossbind app` runs that tool: Vite, Rsbuild, Rspack, webpack, Next.js (its static export), Rollup or Rolldown. An esbuild or Bun script, which no config file shows, runs as `app({ build })` in `crossbind.config.js` names it. C++ goes in `src/native`, and the page imports its headers as a web page does:":
        "Aracın yapılandırmasında, tarayıcıda olduğu gibi [`crossbind()`](/reference/extension-options/tools/) bulunur; `crossbind app` de o aracı çalıştırır: Vite, Rsbuild, Rspack, webpack, Next.js (statik dışa aktarımıyla), Rollup ya da Rolldown. Hiçbir yapılandırma dosyasında görünmeyen bir esbuild ya da Bun betiği ise `crossbind.config.js` içinde `app({ build })`'in verdiği komutla çalışır. C++ kodu `src/native` içine yazılır; sayfa başlık dosyalarını (header) bir web sayfası gibi içe aktarır:",
    "Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threads/). An object lives in the app's process while the page holds its handle, and an error keeps its own fields, such as `code`.":
        "Her çağrı, `new` ve özellik okuması, bir tarayıcı [worker'ında](/guide/threads/) olduğu gibi bir promise döndürür. Sayfa handle'ını tuttuğu sürece bir nesne uygulamanın sürecinde yaşar; bir hata da `code` gibi kendi alanlarını korur.",
    'Develop and build': 'Geliştirin ve derleyin',
    "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and an `app({ build })` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.":
        "Bu makinenin uygulamasını aracın geliştirme sunucusunda açar; geliştirme sunucusu olmayan Rollup, Rolldown ve `app({ build })` komutu için crossbind'ın kendi sunucusunda. Sayfayı düzenlemek onu yeniden yükler; native kodu düzenlemek uygulamayı yeniden derler ve tekrar açar. Sayfanın konsolu terminalde görünür.",
    'Writes the app and what installs it: `dist/<name>.app`, signed ad hoc or with a [Developer ID](/reference/app/installers/#signing-a-macos-app), and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.':
        "Uygulamayı ve onu kuranı yazar: macOS'ta ad hoc ya da bir [Developer ID](/reference/app/installers/#signing-a-macos-app) ile imzalanmış `dist/<name>.app` ve onun `.dmg` dosyası; Linux'ta bir klasör, onun `.tar.gz` arşivi ve `.deb` paketi.",
    'The Linux app for x64 and arm64, from a Mac too.': "x64 ve arm64 için Linux uygulaması; bir Mac'ten de.",
    'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.':
        "x64 ve arm64 için, her biri `.zip` ve `-setup.exe` dosyasıyla Windows uygulaması; bir Mac'ten ya da Linux'tan da.",
    'Opens the app in the iOS Simulator on the dev server: the one booted, else an iPhone of the newest iOS.':
        "Uygulamayı iOS Simulator'da geliştirme sunucusu üzerinde açar: açık olan simülatörde, yoksa en yeni iOS'lu bir iPhone'da.",
    "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). With several connected, `--device <name>` picks one by its name or UDID. The phone reaches the dev server through its cable, or over the local network when it is paired that way.":
        "Uygulamayı bağlı iPhone ya da iPad'de, uygulamanın ekibi için Xcode tarafından imzalanmış olarak açar (ücretsiz bir Personal Team de olur). Birden fazla cihaz bağlıysa `--device <name>` adına ya da UDID'sine göre birini seçer. Telefon geliştirme sunucusuna kablosu üzerinden, o şekilde eşleştirildiyse yerel ağ üzerinden ulaşır.",
    "Writes the app's Xcode project, `dist/<name>-ios/`.": 'Uygulamanın Xcode projesini yazar: `dist/<name>-ios/`.',
    'Installs the app on the attached Android device or emulator and opens it on the dev server. crossbind starts no emulator: start one, or connect a phone with USB debugging on; with several attached, set `ANDROID_SERIAL`. On an Apple silicon Mac its amd64 build image runs emulated, so the app takes a while to reopen after an edit to native code.':
        "Uygulamayı bağlı Android cihaza ya da emülatöre kurar ve geliştirme sunucusu üzerinde açar. crossbind emülatör başlatmaz: bir tane başlatın ya da USB hata ayıklaması açık bir telefon bağlayın; birden fazla bağlıysa `ANDROID_SERIAL` ayarlayın. Apple silicon bir Mac'te amd64 derleme imajı emülasyonla çalışır, bu yüzden native koddaki bir düzenlemeden sonra uygulamanın yeniden açılması biraz zaman alır.",
    "Writes the app's Gradle project and its release `.apk`, for arm64-v8a and x86_64, and an `.aab` with an upload key.":
        'Uygulamanın Gradle projesini ve arm64-v8a ile x86_64 için release `.apk` dosyasını, bir yükleme anahtarıyla da bir `.aab` dosyasını yazar.',
    "The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode's command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind's Docker images on this machine, under the default runner or `RUNNER=DOCKER_EXEC`; a [remote](/guide/remote-builds/) or local runner cannot build them.":
        'Şablonda her biri için bir npm betiği vardır: `npm run dev`, `npm run build:windows`, `npm run dev:android` ve diğerleri. macOS uygulamaları Xcode komut satırı araçlarıyla, iOS uygulamaları Xcode ile derlenir. Linux, Windows ve Android uygulamaları, varsayılan çalıştırıcıda (runner) ya da `RUNNER=DOCKER_EXEC` altında bu makinedeki crossbind Docker imajlarında derlenir; bir [uzak](/guide/remote-builds/) ya da yerel çalıştırıcı onları derleyemez.',
    "An Android app reaches the device through this machine's `adb`, which crossbind does not install: `brew install --cask android-platform-tools` on macOS, `sudo apt install adb` on Debian and Ubuntu, or Android Studio's. An app the device already has under another key, such as the one Google Play installed, cannot be updated: crossbind names the `adb uninstall` that removes it, with its data, and leaves running it to you.":
        "Bir Android uygulaması cihaza bu makinenin `adb` aracı üzerinden ulaşır; crossbind onu kurmaz: macOS'ta `brew install --cask android-platform-tools`, Debian ve Ubuntu'da `sudo apt install adb` ya da Android Studio'nunki. Cihazda başka bir anahtarla bulunan bir uygulama, örneğin Google Play'in kurduğu, güncellenemez: crossbind onu verileriyle birlikte kaldıran `adb uninstall` komutunu adlandırır ve çalıştırmayı size bırakır.",
    "One project can also be a web page. Leave `target.runtimeEnv` out of `crossbind.config.js` and list a WebAssembly build of each dependency: `crossbind app build` then makes the app, and the tool's own build, as `vite build`, makes the web page. `process.env.CROSSBIND_APP_PLATFORM` tells them apart: it is undefined on the web, so the web build leaves out the apps' code. `crossbind/app` still resolves there, so code the two share bundles, but its calls reject and `device` throws. The native code compiles without `CROSSBIND_APP`, and cannot include `<crossbind/app.h>`.":
        "Bir proje aynı zamanda bir web sayfası da olabilir. `crossbind.config.js` dosyasında `target.runtimeEnv` değerini dışarıda bırakın ve her bağımlılığın bir WebAssembly derlemesini listeleyin: `crossbind app build` bu durumda uygulamayı, aracın kendi derlemesi, örneğin `vite build`, de web sayfasını yapar. `process.env.CROSSBIND_APP_PLATFORM` ikisini birbirinden ayırır: web'de tanımsızdır, bu yüzden web derlemesi uygulamaların kodunu dışarıda bırakır. `crossbind/app` orada da çözülür, böylece ikisinin paylaştığı kod paketlenir, ama çağrıları reddedilir ve `device` hata fırlatır. Native kod `CROSSBIND_APP` olmadan derlenir ve `<crossbind/app.h>` dosyasını içeremez.",
    'What the app does for the page': 'Uygulama sayfa için neler yapar',
    "The page imports the app's own functions from `crossbind/app`, and the app's C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:":
        'Sayfa, uygulamanın kendi fonksiyonlarını `crossbind/app` modülünden içe aktarır; uygulamanın C++ kodu da onlara `<crossbind/extension.h>` içindeki `invoke()` ile adlarıyla ulaşır:',
    "**Files:** open and message dialogs everywhere, save dialogs on the desktop, the paths of the files dropped on a desktop window, as the event `drop`, and the app's own data, cache and log folders.":
        '**Dosyalar:** her yerde açma ve mesaj pencereleri, masaüstünde kaydetme pencereleri, masaüstünde bir pencereye bırakılan dosyaların `drop` olayıyla gelen yolları ve uygulamanın kendi veri, önbellek ve günlük klasörleri.',
    "**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet or a desktop (`device.formFactor`), and the system's version, as the page starts.":
        '**Nerede çalıştığı:** Sayfa başlarken `device`, sayfaya platformunu, mimarisini, cihazın telefon, tablet ya da masaüstü olup olmadığını (`device.formFactor`) ve sistemin sürümünü söyler.',
    '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.':
        '**Kabuk:** bir bağlantıyı varsayılan tarayıcıda açmak, `shell({ openPath })` izin veriyorsa bir dosyayı varsayılan uygulamasında açmak, bir dosyayı klasöründe göstermek, çöp kutusuna taşımak.',
    "**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app's C++ emits.":
        'Masaüstünde **menüler, bir tepsi simgesi ve bildirimler**. Bunlara yapılan tıklamalar sayfaya olay olarak ulaşır; uygulamanın C++ kodunun yaydığı olaylar da öyle.',
    '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.':
        '**Bağlantılar ve tek örnek:** `app({ urlSchemes })` uygulamayı kendi bağlantılarından açar; `instance({ single: true })` ise ikinci bir açılışı çalışan uygulamaya devreder.',
    "**Devices:** the camera, the microphone and the location reach the page through the web's own APIs, once `app({ permissions })` gives the reason for each.":
        "**Cihazlar:** `app({ permissions })` her biri için gerekçeyi verdikten sonra kamera, mikrofon ve konum sayfaya webin kendi API'leri üzerinden ulaşır.",
    'The [reference](/reference/js/app/#the-app-s-functions) lists which platform has which.':
        'Hangi platformda hangisinin olduğunu [referans](/reference/js/app/#the-app-s-functions) listeler.',
    "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.":
        "Uzantı, sayfaya uygulamanın daha fazla fonksiyonunu veren bir pakettir. `crossbind add <package>` bir uzantı kurar ve `crossbind.config.js` içinde listeler; uygulamanın host'u da onun native kodunu içine derler.",
    "Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/using-extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.":
        "crossbind'ın kendi uzantıları dahil her uzantı npm'de [crossbind-extension]({search}) anahtar kelimesini taşır; crossbind başkalarının yayınladıklarını incelemiş değildir. `{create} -- my-extension Extension` kendi uzantınızı başlatır. Bir uzantıyı nasıl kullanacağınızı ve yazacağınızı [Uzantılar](/guide/using-extensions/) gösterir; crossbind'ın kendi uzantılarını [katalog]({catalog}) listeler.",
    Configuration: 'Yapılandırma',
    'The options of `app()` in `crossbind.config.js` describe the app. Every one is optional:':
        '`crossbind.config.js` içindeki `app()` çağrısının seçenekleri uygulamayı tanımlar. Her seçenek isteğe bağlıdır:',
    "The name the app shows: its window's title, its menus, the label under its icon.":
        'Uygulamanın gösterdiği ad: penceresinin başlığı, menüleri, simgesinin altındaki etiket.',
    'The bundle id on Apple platforms, the application id on Android.':
        "Apple platformlarında bundle id, Android'de application id.",
    "A square PNG, best at 1024 × 1024, made into each platform's icon.":
        'Her platformun simgesine dönüştürülen kare bir PNG; en iyisi 1024 × 1024.',
    "The first desktop window's size and limits, `resizable`, `fullscreen` and `titleBar` (which lays a macOS page under the title bar's buttons), and every window's `backgroundColor`.":
        "İlk masaüstü penceresinin boyutu ve sınırları, `resizable`, `fullscreen` ve `titleBar` (macOS'ta sayfayı başlık çubuğunun düğmelerinin altına yerleştirir) ile her pencerenin `backgroundColor` değeri.",
    'The category macOS and Linux menus list the app under, and the line its About panel shows.':
        'macOS ve Linux menülerinin uygulamayı listelediği kategori ve Hakkında panelinin gösterdiği satır.',
    'The schemes whose links open the app.': 'Bağlantıları uygulamayı açan şemalar.',
    'The reason the app gives for the camera, the microphone and the location.':
        'Uygulamanın kamera, mikrofon ve konum için verdiği gerekçe.',
    'The Apple team that signs an iOS app.': 'Bir iOS uygulamasını imzalayan Apple ekibi.',
    "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.":
        "Bir uzantının seçenekleri `extensions` içindeki çağrısına yazılır: `instance({ single: true })` bir masaüstü uygulamasını tek örnekte tutar, `shell({ openPath: ['data', 'picked'] })` sayfanın `shell.openPath` fonksiyonunun dosyaları nerede açabileceğini, `updater({ url, publicKey })` de bir masaüstü uygulamasının güncellemelerini nerede bulacağını söyler.",
    Distribute: 'Dağıtım',
    "`crossbind app build` writes what installs a desktop app beside it, and `crossbind app upload <store>` builds the app and sends it to a store's testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app's installers and update to a draft GitHub release; `crossbind app release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:":
        "`crossbind app build`, bir masaüstü uygulamasını kuracak dosyaları onun yanına yazar; `crossbind app upload <store>` ise uygulamayı derler ve bir mağazanın test kullanıcılarına gönderir: `app-store` App Store Connect ve TestFlight'a, `google-play` bir Google Play test kanalına, `github` de bir masaüstü uygulamasının yükleyicilerini ve güncellemesini taslak bir GitHub release'ine. Ardından `crossbind app release <store>` onu herkese açar. `crossbind add @crossbind/extension-<store>` uygulamaya bir mağaza ekler. Her birinin kendi sayfası var:",
    '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.':
        '[Yükleyiciler ve imzalama](/guide/installers/): disk imajı, Debian paketi ve kurulum programı ile bir macOS ya da Windows uygulamasını imzalayan anahtarlar.',
    '[Updates](/guide/updates/): a desktop app that updates itself, with updates only your key signs.':
        '[Güncellemeler](/guide/updates/): yalnızca sizin anahtarınızın imzaladığı güncellemelerle kendini güncelleyen bir masaüstü uygulaması.',
    '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.':
        "[App Store](/guide/app-store/), [Google Play](/guide/google-play/) ve [GitHub Releases](/guide/github-releases/): her biri için tek komut, makinenizden ya da CI'dan.",
    '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.':
        "[winget ve Microsoft Store](/guide/winget-microsoft-store/): ikisi de Windows kurulum programını bir GitHub release'inden alır.",
    "Each store is a publisher that an [extension](/guide/using-extensions/) adds; an extension of yours with the same name replaces crossbind's.":
        "Her mağaza, bir [uzantının](/guide/using-extensions/) eklediği bir yayıncıdır; aynı ada sahip sizin bir uzantınız crossbind'ınkinin yerini alır.",
    Size: 'Boyut',
    "No browser engine ships inside, so an app stays small: see [the sample app's sizes](/guide/performance/#size).":
        'İçinde bir tarayıcı motoru gelmediği için uygulama küçük kalır: [örnek uygulamanın boyutlarına](/guide/performance/#size) bakın.',
    Limits: 'Sınırlar',
    "**A page from a build tool:** Vite, Rsbuild, Rspack, webpack, Next.js's static export, Rollup, Rolldown, esbuild or Bun. The app carries its page and runs no server, so a page rendered at each request, as Next.js's dynamic routes, cannot be it: make it client-rendered, with its data from an API. To show a deployed site as it is, add `@crossbind/extension-page-navigation`, list the site's origin in `pageNavigation({ load })` and open it with `location.href`; it reaches none of the app's functions, and a store may turn down an app that only shows a website ([Security](/reference/app/security/)).":
        "**Bir derleme aracından bir sayfa:** Vite, Rsbuild, Rspack, webpack, Next.js'in statik dışa aktarımı, Rollup, Rolldown, esbuild ya da Bun. Uygulama sayfasını taşır ve sunucu çalıştırmaz; bu yüzden Next.js'in dinamik rotaları gibi her istekte oluşturulan bir sayfa olamaz: onu, verisini bir API'den alan, istemcide oluşturulan bir sayfa yapın. Yayındaki bir siteyi olduğu gibi göstermek için `@crossbind/extension-page-navigation` ekleyin, sitenin kaynağını (origin) `pageNavigation({ load })` içinde listeleyin ve onu `location.href` ile açın; site uygulamanın fonksiyonlarının hiçbirine ulaşmaz ve bir mağaza yalnızca bir web sitesi gösteren bir uygulamayı reddedebilir ([Güvenlik](/reference/app/security/)).",
    '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later.':
        "**macOS 11, iOS 15.1 ve Android 13** ya da sonrası: iOS yalnızca arm64'te, Android ise Android System WebView 116 ya da sonrasıyla arm64-v8a ve x86_64'te.",
    '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.':
        "**Linux** için WebKitGTK 4.1'in 2.40 ya da sonraki bir sürümü kurulu, glibc tabanlı bir sistem gerekir. **Windows** için Windows 11'de zaten bulunan WebView2 Runtime gerekir.",
    '**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](/reference/app/limits/) lists what is still unchecked on each platform.':
        "**Henüz her şey her yerde doğrulanmadı:** gerçek bir Developer ID ile imzalama ve notarize etme, bir bulut anahtar servisiyle Windows imzalama, bir Windows makinesinde derleme ve Linux ile Windows'ta birkaç masaüstü fonksiyonu. Her platformda hâlâ doğrulanmamış olanları [referans](/reference/app/limits/) listeler.",
    '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [Identity and window](/reference/app/window/) and the pages after it.':
        '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) şablondur: bir sayfa, C++ ve hazır bir kütüphane, her platform için bir betikle. Tam referans: [Kimlik ve pencere](/reference/app/window/) ve ondan sonraki sayfalar.',
    Apps: 'Uygulamalar',
    Extensions: 'Uzantılar',
    '[{name}](https://www.npmjs.com/package/{name}): {summary}':
        '[{name}](https://www.npmjs.com/package/{name}): {summary}',
};
