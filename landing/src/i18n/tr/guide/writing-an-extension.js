// The guide's "Writing an extension" page (src/guide/pages/writing-an-extension.js) in Turkish, keyed by its English.
export default {
    'Process bytes on a worker':
        'Baytları bir işçi iş parçacığında işle',
    'Set the shared limits in the app config, then rebuild. The extension checks for cancellation between blocks.':
        'Ortak sınırları uygulama ayarlarında belirleyip yeniden derle. Uzantı her bloktan sonra iptal isteğini denetler.',
    '[Native jobs](/reference/extension-api/host/#native-jobs)':
        '[Yerel işler](/reference/extension-api/host/#native-jobs)',
    'Writing an extension': 'Uzantı yazmak',
    'Give an app a native function its host lacks, as a package any crossbind app lists: its shape, its steps and its checks.':
        "Bir uygulamaya, host'unda olmayan native bir fonksiyonu, herhangi bir crossbind uygulamasının listeleyebileceği bir paket olarak verin: biçimi, adımları ve denetimleri.",
    "An extension adds functions to an app's host, which its page calls by name on every platform the extension takes. Write one when an app needs something of the device, as the clipboard, a sensor or a system dialog, that the web's own API cannot do in the system webview, or does worse.":
        "Bir uzantı, bir uygulamanın host'una, sayfasının uzantının desteklediği her platformda adıyla çağırdığı fonksiyonlar ekler. Bir uygulama cihazdan, web'in kendi API'sinin sistem webview'ında yapamadığı ya da daha kötü yaptığı bir şeye, örneğin panoya, bir sensöre ya da bir sistem diyaloğuna ihtiyaç duyduğunda bir uzantı yazın.",
    'What it is, and when': 'Ne olduğu ve ne zaman',
    'An extension is a package that:': 'Bir uzantı şu özelliklere sahip bir pakettir:',
    "adds functions to an app's host, which its page calls by name, on every platform it takes;":
        "bir uygulamanın host'una, sayfasının desteklediği her platformda adıyla çağırdığı fonksiyonlar ekler;",
    'builds from sources it carries, with no download;': 'hiçbir şey indirmeden, taşıdığı kaynaklardan derlenir;',
    'checks every option the page gives, and rejects what it refuses with what mends it;':
        'sayfanın verdiği her seçeneği denetler ve kabul etmediğini, nasıl düzeltileceğini söyleyerek reddeder;',
    'has page-side checks that pass in an app on each of its platforms.':
        'her platformunda, bir uygulamada geçen sayfa tarafı denetimlerine sahiptir.',
    "For C or C++ the page calls as a library, with no host of its own, publish the library instead ([Publishing a library](/guide/publishing-a-library/)). For code of one app alone, keep the extension in the app's repository and list it in its `crossbind.config.js` with `root` its folder, as a package would give. For the packages of another package manager, which a project declares and imports as it does Conan's, write a package source, which needs no app ([Package sources](/reference/extension-api/libraries/#package-sources)).":
        "Sayfanın, kendine ait bir host olmadan bir kütüphane olarak çağırdığı C ya da C++ için bunun yerine kütüphaneyi yayınlayın ([Kütüphane yayınlamak](/guide/publishing-a-library/)). Yalnızca tek bir uygulamaya ait kod için uzantıyı uygulamanın deposunda tutun ve onu, bir paketin vereceği gibi, `root` değeri kendi klasörü olacak şekilde uygulamanın `crossbind.config.js` dosyasında listeleyin. Bir projenin Conan'ınkiler gibi bildirip içe aktardığı başka bir paket yöneticisinin paketleri için, uygulama gerektirmeyen bir paket kaynağı yazın ([Paket kaynakları](/reference/extension-api/libraries/#package-sources)).",
    'The package': 'Paket',
    "`{create} -- <name> Extension` makes a start: `crossbind-extension-<name>`, with one function every platform compiles from `native/<name>.cpp`, the page's module and types, and a README, named after the project.":
        '`{create} -- <name> Extension` bir başlangıç yapar: her platformun `native/<name>.cpp` dosyasından derlediği bir fonksiyon, sayfanın modülü ve türleri ve bir README ile, projenin adını taşıyan `crossbind-extension-<name>`.',
    "Compare it with crossbind's [clipboard extension](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard):":
        "Onu crossbind'ın [clipboard uzantısıyla](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard) karşılaştırın:",
    "Put shared sources in `gives['app:part'].sources` and platform code under the platform name, for example `macos: { sources: ['native/darwin.mm'] }`. On platforms where the part has no sources, the host omits it and calls from the page reject. List the supported platforms in the README.":
        "Ortak kaynak dosyalarını `gives['app:part'].sources` içine, platforma özgü kodu da platformun adı altına yazın, örneğin `macos: { sources: ['native/darwin.mm'] }`. Parçanın kaynak dosyası olmayan platformlarda host onu dışarıda bırakır ve sayfadan gelen çağrılar reddedilir. Desteklenen platformları README'de listeleyin.",
    Steps: 'Adımlar',
    'The [Extension API](/reference/extension-api/descriptor/) is the contract in full; the steps are the order of the work:':
        "[Uzantı API'si](/reference/extension-api/descriptor/) sözleşmenin tamamıdır; adımlar işin sırasıdır:",
    "**Name it.** Lowercase letters and digits, from a letter, dashes between. Look on npm for the keyword `crossbind-extension` first, so two extensions do not take one name, which stops an app that lists both: crossbind keeps `app`, `events`, `windows`, `crossbind` and those that start with `page-`, one named as a role of the host's stops the build, and one named as an extension of the host's takes its place. Give it `contract: 13`, the version of the contract it is written for, and `roles` for each role of the host's it takes.":
        "**Adlandırın.** Bir harfle başlayan, aralarında tire olabilen küçük harfler ve rakamlar. Önce npm'de `crossbind-extension` anahtar kelimesine bakın, böylece iki uzantı aynı adı almaz; bu, ikisini de listeleyen bir uygulamayı durdurur: crossbind `app`, `events`, `windows`, `crossbind` adlarını ve `page-` ile başlayanları kendine ayırır; host'un bir rolüyle aynı adı taşıyan bir uzantı derlemeyi durdurur, host'un bir uzantısıyla aynı adı taşıyan ise onun yerini alır. Ona yazıldığı sözleşmenin sürümü olan `contract: 13` değerini ve host'tan üstlendiği her rol için `roles` verin.",
    "**Write the shared C++.** The entry registers each function as `<name>.<function>`, which the app checks as it starts, checks the options, and hands the call to the platform's code. A function that waits, as one that reads a file, goes `inBackground()`; one that calls the platform's UI goes `onMainThread()`, which runs it after what waits there, or through the Java on Android. What the extension starts as the app runs it starts in `onStart`, and what it keeps for a page it lets go of in `onPage`.":
        "**Ortak C++ kodunu yazın.** Giriş dosyası her fonksiyonu, uygulamanın başlarken denetlediği `<name>.<function>` adıyla kaydeder, seçenekleri denetler ve çağrıyı platformun koduna verir. Bekleyen bir fonksiyon, örneğin bir dosya okuyan, `inBackground()` ile çalışır; platformun arayüzünü çağıran bir fonksiyon ise `onMainThread()` ile, yani orada bekleyenlerden sonra, ya da Android'de Java üzerinden çalışır. Uzantı, uygulama çalışırken başlattıklarını `onStart` içinde başlatır; bir sayfa için tuttuklarını da `onPage` içinde bırakır.",
    '**Write each platform.** Each answers the call once, from any thread. A failure rejects with `crossbind: ` and what happened; a function never does nothing.':
        '**Her platformu yazın.** Her biri çağrıyı herhangi bir iş parçacığından bir kez yanıtlar. Bir hata `crossbind: ` ve olanla reddeder; bir fonksiyon hiçbir zaman hiçbir şey yapmadan kalmaz.',
    "**Declare platform requirements.** In `crossbind.extension.js`, put include folders, defines and platform settings in `gives['app:part']`. Under `ios`, declare frameworks, entitlements, usage descriptions, privacy reasons and any separate targets such as widgets. Under `android`, list permissions, manifest entries and resources. The build generates the native projects from these settings.":
        "**Platform gereksinimlerini bildirin.** `crossbind.extension.js` içinde include klasörlerini, define'ları ve platform ayarlarını `gives['app:part']` içine yazın. `ios` altında framework'leri, entitlement'ları, kullanım açıklamalarını, gizlilik gerekçelerini ve widget gibi ayrı hedefleri bildirin. `android` altında izinleri, manifest girdilerini ve kaynakları listeleyin. Derleme, native projeleri bu ayarlardan üretir.",
    "**Write the page's module and types.** Each function checks its arguments before it calls `invoke`, so a wrong type fails at once, with the extension's name.":
        '**Sayfanın modülünü ve türlerini yazın.** Her fonksiyon `invoke` çağırmadan önce argümanlarını denetler, böylece yanlış bir tür, uzantının adıyla birlikte hemen başarısız olur.',
    '**Try it in an app.** Run `npm pack` in the extension folder. From the app, run `crossbind add ./crossbind-extension-greeter-0.1.0.tgz -p macos` with the path to your tarball, then `crossbind build -o app -p macos`. Repeat for each platform you support. If you link the extension during development, keep both packages in the same workspace.':
        "**Bir uygulamada deneyin.** Uzantı klasöründe `npm pack` çalıştırın. Uygulamanın klasöründe, tarball'unuzun yoluyla `crossbind add ./crossbind-extension-greeter-0.1.0.tgz -p macos`, ardından `crossbind build -o app -p macos` çalıştırın. Desteklediğiniz her platform için tekrarlayın. Geliştirme sırasında uzantıyı bağlarsanız iki paketi de aynı workspace'te tutun.",
    "**Check it.** The app's page calls each function and checks its answer, on each platform: on the desktop with `crossbind app dev`, on iOS in the Simulator and on Android in the emulator. crossbind's own extensions have their checks in `e2e/desktop-app/src/main.js`, as `checkClipboard`. How crossbind checks its own: [Testing](/reference/extension-api/packaging/#testing).":
        "**Denetleyin.** Uygulamanın sayfası her fonksiyonu çağırır ve yanıtını her platformda denetler: masaüstünde `crossbind app dev` ile, iOS'ta Simulator'da ve Android'de emülatörde. crossbind'ın kendi uzantılarının denetimleri `e2e/desktop-app/src/main.js` içindedir, örneğin `checkClipboard`. crossbind'ın kendi uzantılarını nasıl denetlediği: [Test](/reference/extension-api/packaging/#testing).",
    "**Publish.** `npm publish` with the package's license as its SPDX expression, the keyword `crossbind-extension`, `crossbind` as a peer dependency of the versions it was checked with, and `crossbind.category` naming the heading crossbind.dev's Extensions page lists it under: `geo`, `image`, `database`, `crypto`, `network`, `text`, `compression`, `system`, `links`, `webview`, `publishing`, `installers`, `integrations`, `languages` or `sources`. Publish from CI with `npm publish --provenance`, or through a trusted publisher, for the page's Provenance mark.":
        "**Yayınlayın.** `npm publish` ile; paketin lisansı SPDX ifadesi olarak, `crossbind-extension` anahtar kelimesi, denetlendiği sürümlerle `crossbind` bir peer dependency olarak ve crossbind.dev'in Uzantılar sayfasının onu altında listelediği başlığı adlandıran `crossbind.category` ile: `geo`, `image`, `database`, `crypto`, `network`, `text`, `compression`, `system`, `links`, `webview`, `publishing`, `installers`, `integrations`, `languages` ya da `sources`. Sayfadaki Provenance işareti için CI'dan `npm publish --provenance` ile ya da bir trusted publisher üzerinden yayınlayın.",
    'Beyond functions': 'Fonksiyonların ötesinde',
    'An extension takes more than calls, through the same registry, each with its section in the Extension API:':
        "Bir uzantı, aynı kayıt defteri (registry) üzerinden çağrılardan fazlasını üstlenir; her birinin Uzantı API'sinde kendi bölümü vardır:",
    'URLs the page loads, as `<img>` and `<video>` do: `registry.route()`, [Routes](/reference/extension-api/routes/#routes).':
        "Sayfanın `<img>` ve `<video>` gibi yüklediği URL'ler: `registry.route()`, [Rotalar](/reference/extension-api/routes/#routes).",
    "Progress before an answer, and the page's cancel: `call.send()`, `call.onCancel()`, [Messages, cancels and bytes](/reference/extension-api/messages/).":
        'Yanıttan önce ilerleme ve sayfanın iptali: `call.send()`, `call.onCancel()`, [Mesajlar, iptaller ve baytlar](/reference/extension-api/messages/).',
    "What it starts as the app runs, the app's windows, pages, state before its user, quit and reopening: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [The native side](/reference/extension-api/native/).":
        'Uygulama çalışırken başlattıkları, uygulamanın pencereleri, sayfaları, kullanıcının önünde olup olmadığı, çıkış ve yeniden açılma: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [Native taraf](/reference/extension-api/native/).',
    'Events the page listens for: `registry.events()`, [The native side](/reference/extension-api/native/).':
        'Sayfanın dinlediği olaylar: `registry.events()`, [Native taraf](/reference/extension-api/native/).',
    'Launches, and the links, files, user activities and quick actions the system opens the app with: `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, with what the descriptor declares, [Launches and links](/reference/extension-api/links/#launches-and-links).':
        'Açılışlar ve sistemin uygulamayı açtığı bağlantılar, dosyalar, kullanıcı etkinlikleri ve hızlı eylemler: tanımlayıcının bildirdikleriyle birlikte `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, [Açılışlar ve bağlantılar](/reference/extension-api/links/#launches-and-links).',
    'Notifications and push on iOS and macOS: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [Notifications and push](/reference/extension-api/links/#notifications-and-push).':
        "iOS ve macOS'ta bildirimler ve push: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [Bildirimler ve push](/reference/extension-api/links/#notifications-and-push).",
    "The page's navigations, downloads, drops, dialogs, permissions and file inputs: the hooks of the role of each, which an extension takes from the host's with `roles`, [The page's requests](/reference/extension-api/page/#the-page-s-requests).":
        "Sayfanın gezinmeleri, indirmeleri, bırakmaları (drop), diyalogları, izinleri ve dosya girdileri: her birinin rolünün hook'ları; bir uzantı bunları `roles` ile host'unkilerden devralır, [Sayfanın istekleri](/reference/extension-api/page/#the-page-s-requests).",
    "What one of the host's own does, as its tray: `roles`, [The host's own extensions](/reference/extension-api/host/#the-host-s-own-extensions).":
        "Host'un kendi uzantılarından birinin yaptığı, örneğin tepsi simgesi: `roles`, [Host'un kendi uzantıları](/reference/extension-api/host/#the-host-s-own-extensions).",
    'Files the app carries for it, as models: `app:part.files`, `registry.files()`, [What an extension is](/reference/extension-api/descriptor/#what-an-extension-is).':
        'Uygulamanın onun için taşıdığı dosyalar, örneğin modeller: `app:part.files`, `registry.files()`, [Uzantı nedir](/reference/extension-api/descriptor/#what-an-extension-is).',
    'A store the app is published to, or what installs a desktop app: `publisher`, `installer`, [Publishers](/reference/extension-api/publishers/#publishers), [Installers](/reference/extension-api/publishers/#installers).':
        'Uygulamanın yayınlandığı bir mağaza ya da bir masaüstü uygulamasını kuran şey: `publisher`, `installer`, [Yayıncılar](/reference/extension-api/publishers/#publishers), [Yükleyiciler](/reference/extension-api/publishers/#installers).',
    'A command of `crossbind app`: `commands`, [Commands](/reference/extension-api/publishers/#commands).':
        'Bir `crossbind app` komutu: `commands`, [Komutlar](/reference/extension-api/publishers/#commands).',
    'A widget, a share extension or a notification service of an iOS app, and the App Group it shares with the app: `ios.targets`, [iOS app extensions](/reference/extension-api/mobile/#ios-app-extensions).':
        "Bir iOS uygulamasının widget'ı, paylaşım uzantısı ya da bildirim servisi ve uygulamayla paylaştığı App Group: `ios.targets`, [iOS uygulama uzantıları](/reference/extension-api/mobile/#ios-app-extensions).",
    "What the system hands an app at launch reaches the owner the descriptor names: a scheme, a file type, a site, a user activity's type or a quick action has one owner, the app or one extension, and an extension that declares one calls its hook. What the host keeps for itself, [What the host keeps](/reference/extension-api/limits/#what-the-host-keeps) lists.":
        "Sistemin açılışta bir uygulamaya verdiği şey, tanımlayıcının adlandırdığı sahibine ulaşır: bir şemanın, bir dosya türünün, bir sitenin, bir kullanıcı etkinliği türünün ya da bir hızlı eylemin tek bir sahibi vardır, uygulama ya da tek bir uzantı; birini bildiren bir uzantının hook'u çağrılır. Host'un kendine ayırdıklarını [Host'un kendine ayırdıkları](/reference/extension-api/limits/#what-the-host-keeps) listeler.",
    'Before you publish': 'Yayınlamadan önce',
    "Every option the page gives is checked in C++, and in the page's module.":
        "Sayfanın verdiği her seçenek C++'ta ve sayfanın modülünde denetlenir.",
    'Each call is answered once on every path, a failure as well.':
        'Her çağrı, her yolda, hata durumunda da bir kez yanıtlanır.',
    "Nothing holds up the module's thread.": 'Hiçbir şey modülün iş parçacığını bekletmez.',
    "Nothing reaches beyond what the page could do itself without the app's opt-in in the extension's options.":
        'Uygulama uzantının seçeneklerinde açıkça izin vermedikçe hiçbir şey sayfanın kendi başına yapabileceğinin ötesine geçmez.',
    'Each platform the README names has passed its page-side checks.':
        "README'nin adlandırdığı her platform sayfa tarafı denetimlerinden geçmiştir.",
    'The package carries its sources. The `bundled` field of `app:part` lists third-party code shipped with the part.':
        'Paket kaynak dosyalarını kendisi taşır. `app:part` içindeki `bundled` alanı, parçayla birlikte gönderilen üçüncü taraf kodu listeler.',
    "The extension gives the `contract` it is written for, and `roles` for each role of the host's it takes.":
        "Uzantı, yazıldığı `contract` değerini ve host'tan üstlendiği her rol için `roles` değerini verir.",
    "Each hook does its work on the thread its section names, and hands what the page should hear of on through `registry.events()`, with `hold()` where it may come before the page listens, as a launch's does.":
        'Her hook işini bölümünün adlandırdığı iş parçacığında yapar ve sayfanın duyması gerekenleri `registry.events()` üzerinden iletir; sayfa dinlemeden önce gelebilecekleri, örneğin bir açılışınkileri, `hold()` ile.',
    'Each scheme, file type, site, user activity type and quick action the extension owns is in its descriptor, and the hook that gets them is called on each platform the system hands them over on.':
        'Uzantının sahip olduğu her şema, dosya türü, site, kullanıcı etkinliği türü ve hızlı eylem tanımlayıcısında bulunur; onları alan hook da sistemin onları verdiği her platformda çağrılır.',
    'The files it carries are its own, inside its folder, with no link.':
        'Taşıdığı dosyalar kendisine aittir, kendi klasörünün içindedir ve hiçbiri bağlantı değildir.',
};
