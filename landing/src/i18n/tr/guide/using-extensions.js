// The guide's "Extensions" page (src/guide/pages/using-extensions.js) in Turkish, keyed by its English.
export default {
    'What an extension of a crossbind app is, how to add, replace, leave out or write one, what it reaches and what the contract promises.':
        'Bir crossbind uygulamasının uzantısı nedir; nasıl eklenir, değiştirilir, dışarıda bırakılır ya da yazılır; nelere ulaşır ve sözleşme neyi vaat eder.',
    "Almost everything a crossbind app does beyond running your page and native code comes from npm packages: the dialogs, the menus, the updater, the installers, the store uploads. Yours use the same contract, so you can add to an app, replace a part or take one out. [The catalog](/extensions/) lists crossbind's own.":
        "Bir crossbind uygulamasının sayfanızı ve native kodunuzu çalıştırmanın ötesinde yaptığı neredeyse her şey npm paketlerinden gelir: iletişim pencereleri, menüler, güncelleyici, yükleyiciler, mağaza yüklemeleri. Sizinkiler de aynı sözleşmeyi kullanır; böylece bir uygulamaya bir şey ekleyebilir, bir parçayı değiştirebilir ya da çıkarabilirsiniz. crossbind'ın kendi uzantılarını [katalog](/extensions/) listeler.",
    'What an extension is': 'Uzantı nedir',
    "A package with three parts: a descriptor the build reads, native code the app's host compiles in, and functions your page imports. Below is a whole one, from `examples/app-extension`.":
        "Üç parçalı bir paket: derlemenin okuduğu bir tanımlayıcı, uygulamanın host'unun içine derlediği native kod ve sayfanızın içe aktardığı fonksiyonlar. Aşağıda `examples/app-extension` içinden eksiksiz bir uzantı var.",
    'The build reads the descriptor with your config and compiles the sources into the app. A call from the page goes by name, `starter.greet`, to the function the extension registered, with JSON values and bytes either way.':
        'Derleme tanımlayıcıyı yapılandırmanızla birlikte okur ve kaynakları uygulamaya derler. Sayfadan bir çağrı, `starter.greet` adıyla, uzantının kaydettiği fonksiyona gider; iki yönde de JSON değerleri ve baytlarla.',
    'Code that is the same everywhere goes in `app:part.sources`. What one platform needs goes under `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` or `app:part.android`, in Objective-C, Swift, Java or Kotlin where that is what the platform speaks.':
        'Her yerde aynı olan kod `app:part.sources` içine yazılır. Bir platformun ihtiyacı olan ise `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` ya da `app:part.android` altına; platformun dili oysa Objective-C, Swift, Java ya da Kotlin ile yazılır.',
    Descriptor: 'Tanımlayıcı',
    'Native code': 'Native kod',
    'Page functions': 'Sayfa fonksiyonları',
    'Your config': 'Yapılandırmanız',
    'Your page': 'Sayfanız',
    'Add one': 'Ekleyin',
    '`crossbind add` installs the package with your package manager and lists it in your config. The next build compiles it in.':
        '`crossbind add`, paketi paket yöneticinizle kurar ve yapılandırmanızda listeler. Sonraki derleme onu içine derler.',
    "Only the extensions `extensions` lists are built in, with those they bring and the host's own; nothing loads at run time. An extension's options are its call's, as `shell({ openPath: ['logs'] })` gives the host's `shell` one.":
        "Yalnızca `extensions` listesindeki uzantılar, getirdikleri uzantılar ve host'un kendi uzantılarıyla birlikte içe derlenir; çalışma zamanında hiçbir şey yüklenmez. Bir uzantının seçenekleri çağrısının seçenekleridir: `shell({ openPath: ['logs'] })`, host'un `shell` uzantısına bir seçenek verir.",
    "A build checks each extension as the config loads, before anything compiles, and what they give together, as their Info.plist keys and Android manifests, as it writes each platform's project. In Docker it sees the project's workspace root, and a package linked in from outside it, as a sibling folder's, read-only.":
        "Derleme her uzantıyı, yapılandırma yüklenirken ve henüz hiçbir şey derlenmeden denetler; uzantıların birlikte verdiklerini de, örneğin Info.plist anahtarlarını ve Android manifest'lerini, her platformun projesini yazarken denetler. Docker'da projenin workspace kökünü görür; bu kökün dışından bağlanan bir paketi de, örneğin yandaki bir klasörün paketini, salt okunur olarak görür.",
    'Replace one': 'Değiştirin',
    "Each default holds roles. Take a role with `roles` and the default gives up that role alone: here `menu` keeps the menus and notifications while this extension answers `tray.set` and `tray.remove`, and the page's code stays as it is. The `page-*` extensions are roles too: a browser-like app takes `page-navigation` to decide where its pages go.":
        'Her varsayılan uzantının rolleri vardır. `roles` ile bir rolü alın; varsayılan uzantı yalnızca o rolü bırakır: burada bu uzantı `tray.set` ve `tray.remove` çağrılarını yanıtlarken `menu` menüleri ve bildirimleri tutmaya devam eder, sayfanın kodu da olduğu gibi kalır. `page-*` uzantıları da birer roldür: tarayıcı benzeri bir uygulama, sayfalarının nereye gideceğine karar vermek için `page-navigation` rolünü alır.',
    "Or give an extension the name of a default other than a `page-*` one: it takes that default's whole place, with a warning. This is how to replace a store or an installer, with an extension named `google-play`, `dmg` and so on.":
        'Ya da bir uzantıya `page-*` dışındaki bir varsayılanın adını verin: bir uyarıyla birlikte o varsayılanın yerini tamamen alır. Bir mağazayı ya da bir yükleyiciyi `google-play`, `dmg` gibi adlara sahip bir uzantıyla değiştirmenin yolu budur.',
    'Leave one out': 'Dışarıda bırakın',
    "Its native code, commands, stores and installers go with it. A setting that nothing would honor stops the build: `without: ['links']` beside `app({ urlSchemes })` is an error. Name unwanted packagers in `without` as well.":
        "Native kodu, komutları, mağazaları ve yükleyicileri de onunla gider. Hiçbir şeyin karşılamayacağı bir ayar derlemeyi durdurur: `app({ urlSchemes })` yanındaki `without: ['links']` bir hatadır. İstemediğiniz paket oluşturucuları da `without` içinde adlandırın.",
    'Write one': 'Yazın',
    'The template is the extension above, ready to rename; [Writing an extension](/guide/writing-an-extension/) takes it from a name to a publish. Publish it with the npm keyword `crossbind-extension` so others can [find it](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).':
        'Şablon, yukarıdaki uzantıdır ve yeniden adlandırılmaya hazırdır; [Uzantı yazmak](/guide/writing-an-extension/) onu bir addan yayına kadar götürür. Başkalarının [bulabilmesi](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension) için onu `crossbind-extension` npm anahtar kelimesiyle yayınlayın.',
    'On the Extensions page': 'Uzantılar sayfasında',
    'The [Extensions page](/extensions/) lists every package npm finds by the keyword `crossbind-extension` whose latest version takes `crossbind` as a peer dependency, as npm serves it when the site is built: its name, its description and its repository, none of its README and none of its code. Deprecating it on npm takes it off the page.':
        "[Uzantılar sayfası](/extensions/), npm'in `crossbind-extension` anahtar kelimesiyle bulduğu ve son sürümü `crossbind` paketini peer dependency olarak alan her paketi, site derlenirken npm'in sunduğu haliyle listeler: adını, açıklamasını ve deposunu; README'sinden ve kodundan hiçbir şeyi değil. npm'de kullanımdan kaldırılan (deprecate edilen) bir paket sayfadan çıkar.",
    'Name the heading it goes under in its `package.json`, as `crossbind.category`: `geo`, `image`, `database`, `crypto`, `network`, `text` or `compression` for a library, `system`, `links` or `webview` for what an app does, `publishing` or `installers` for how it ships, `integrations`, `languages` or `sources` for a tool. Any other goes under Other.':
        'Paketin hangi başlık altında yer alacağını `package.json` dosyasında `crossbind.category` olarak belirtin: bir kütüphane için `geo`, `image`, `database`, `crypto`, `network`, `text` ya da `compression`; bir uygulamanın yaptıkları için `system`, `links` ya da `webview`; nasıl dağıtıldığı için `publishing` ya da `installers`; bir araç için `integrations`, `languages` ya da `sources`. Bunların dışındaki her değer Diğer altına girer.',
    '**Community** marks every package crossbind did not publish, which crossbind does not review.':
        "**Topluluk**, crossbind'ın yayınlamadığı her paketi işaretler; crossbind bunları incelemez.",
    '**Provenance** marks one npm holds a provenance attestation for: a CI workflow built it from its public repository. Publishing from CI with `npm publish --provenance`, or through a trusted publisher, gives it one.':
        "**Provenance**, npm'in provenance kanıtı tuttuğu paketi işaretler: onu bir CI iş akışı herkese açık deposundan derlemiştir. CI'dan `npm publish --provenance` ile ya da bir trusted publisher üzerinden yayınlamak pakete bu kanıtı verir.",
    "**Outdated** marks one whose `crossbind` range takes neither the site's version nor the stable release it leads to.":
        '**Güncel değil**, `crossbind` aralığı ne sitenin sürümünü ne de onun vardığı kararlı sürümü kapsayan paketi işaretler.',
    'What it reaches': 'Nelere ulaşır',
    'An extension reaches what the defaults do, through the same calls. The [Extension API](/reference/extension-api/descriptor/) describes each in full.':
        "Bir uzantı, varsayılanların ulaştığı her şeye aynı çağrılarla ulaşır. [Uzantı API'si](/reference/extension-api/descriptor/) her birini eksiksiz anlatır.",
    '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, each with what it declares, as `app:part.urlSchemes`':
        '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`; her biri bildirdiği şeyle, `app:part.urlSchemes` gibi',
    '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, each with `roles` under `app:part`':
        '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`; her biri `app:part` altında `roles` ile',
    "`packager`, `publisher`, `commands`, each with an `api` in place of crossbind's own modules":
        "`packager`, `publisher`, `commands`; her biri crossbind'ın kendi modüllerinin yerine bir `api` ile",
    'The contract': 'Sözleşme',
    "An extension names the contract version it is written for, `contract: 13`, and a build stops on one it does not take: [Versions](/reference/extension-api/descriptor/#versions) lists what each one added. The contract is the [Extension API](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` and Android's `dev.crossbind.app.Extension` and `ExtensionHost`; nothing else of crossbind's is part of it.":
        "Bir uzantı, yazıldığı sözleşme sürümünü belirtir (`contract: 13`) ve derleme, kabul etmediği bir sürümde durur: [Sürümler](/reference/extension-api/descriptor/#versions) her sürümün ne eklediğini listeler. Sözleşme; [Uzantı API'si](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` ve Android'in `dev.crossbind.app.Extension` ile `ExtensionHost` arayüzleridir; crossbind'ın başka hiçbir parçası buna dahil değildir.",
    'Additions raise the newest version, and extensions written for older ones keep building. A breaking change raises the oldest version too: until crossbind 2.0.0 it may come in any release, marked as breaking in the notes; from 2.0.0 only in a major version.':
        "Eklemeler en yeni sürümü yükseltir; eski sürümler için yazılmış uzantılar derlenmeye devam eder. Geriye uyumsuz bir değişiklik en eski sürümü de yükseltir: crossbind 2.0.0'a kadar, sürüm notlarında geriye uyumsuz olarak işaretlenmiş şekilde herhangi bir sürümde gelebilir; 2.0.0'dan sonra yalnızca bir ana sürümde.",
    'Good to know': 'Bilmekte yarar var',
    '**Some enter only where asked.** Those that open the app, as `links` and `files`, stay out of a build unless the config asks for them, and the updater, the stores, quick actions and Handoff only once you add them.':
        '**Bazıları yalnızca istendiğinde girer.** `links` ve `files` gibi uygulamayı açanlar, yapılandırma onları istemedikçe derlemenin dışında kalır; güncelleyici, mağazalar, hızlı eylemler ve Handoff ise ancak siz onları eklediğinizde girer.',
    "**What stays in the host.** The windows, the app's folders, quitting, events, calls by name and handing links and files to their owners: a page imports these from `@crossbind/extension-app/page`. Extensions can use the underlying functions from `@crossbind/core-app-page`.":
        "**Host'ta kalanlar.** Pencereler, uygulamanın klasörleri, çıkış, olaylar, adla yapılan çağrılar ve bağlantılarla dosyaları sahiplerine iletmek: sayfa bunları `@crossbind/extension-app/page` paketinden içe aktarır. Uzantılar alttaki fonksiyonları `@crossbind/core-app-page` paketinden kullanabilir.",
    '**Compiled in, not loaded.** Adding or removing one takes a rebuild, and nothing loads at run time, so what an app ships is what its config listed.':
        '**Yüklenmez, içine derlenir.** Bir uzantı eklemek ya da çıkarmak yeniden derleme gerektirir ve çalışma anında hiçbir şey yüklenmez; böylece bir uygulamanın gönderdiği şey, yapılandırmasının listelediği şeydir.',
    "**Yours to vet.** An extension's native code runs in your app's process with your app's rights. crossbind has not reviewed the ones others publish under [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): read one as you would any native dependency.":
        '**İncelemek size düşer.** Bir uzantının native kodu, uygulamanızın sürecinde uygulamanızın yetkileriyle çalışır. crossbind, başkalarının [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension) altında yayınladıklarını incelemiş değildir: birini, herhangi bir native bağımlılığı okur gibi okuyun.',
    '**Leave one out for what an app exposes, not for size:** the defaults add little ([measured](/guide/performance/#size)).':
        '**Bir uzantıyı boyut için değil, uygulamanın açtığı yüzey için dışarıda bırakın:** varsayılanlar çok az şey ekler ([ölçüldü](/guide/performance/#size)).',
    '**A TypeScript page** reads the defaults\' types with `/// <reference types="@crossbind/extension-app/app" />`, as it reads `vite/client`\'s, because a bundler plugin puts `@crossbind/extension-app/page` together.':
        '**Bir TypeScript sayfası**, varsayılanların tiplerini `vite/client` tiplerini okuduğu gibi `/// <reference types="@crossbind/extension-app/app" />` ile okur, çünkü `@crossbind/extension-app/page` modülünü bir paketleyici eklentisi bir araya getirir.',
    Extensions: 'Uzantılar',
};
