// The guide's "Native functions and events" page (src/guide/pages/native-functions.js) in Turkish, keyed by its English.
export default {
    'Native functions and events': 'Native fonksiyonlar ve olaylar',
    "Call what an app's host does from its page through @crossbind/extension-app/page, add functions with extensions, and send progress and events from C++ back to the page.":
        "Bir uygulamanın host'unun yaptıklarını sayfasından @crossbind/extension-app/page üzerinden çağırın, uzantılarla fonksiyonlar ekleyin ve C++'tan sayfaya ilerleme bilgisi ve olaylar gönderin.",
    "An app's page calls what its host does for it, as its dialogs, its folders and its shell, through `@crossbind/extension-app/page`, and your C++ through the headers it imports, as a web page does. Native code answers through callbacks and events.":
        "Bir uygulamanın sayfası, host'unun onun için yaptıklarını, örneğin diyaloglarını, klasörlerini ve kabuğunu `@crossbind/extension-app/page` üzerinden; C++ kodunuzu da bir web sayfası gibi içe aktardığı başlık dosyaları üzerinden çağırır. Native kod callback'ler ve olaylarla yanıt verir.",
    'Call the host': "Host'u çağırmak",
    "Import the host's functions from `@crossbind/extension-app/page`. Each returns a promise once `initNative()` has run, and rejects on a platform that has not got it. A save dialog that hands its path to your C++, and the app's own folders:":
        "Host'un fonksiyonlarını `@crossbind/extension-app/page` modülünden içe aktarın. Her biri `initNative()` çalıştıktan sonra bir promise döndürür ve onu desteklemeyen bir platformda reddedilir. Seçilen yolu C++ kodunuza veren bir kaydetme diyaloğu ve uygulamanın kendi klasörleri:",
    "Your C++ reaches the same folders, and quitting, through `<crossbind/app.h>`, which an app's build finds, with `CROSSBIND_APP` defined:":
        'C++ kodunuz aynı klasörlere ve uygulamadan çıkmaya, bir uygulamanın derlemesinin `CROSSBIND_APP` tanımlıyken bulduğu `<crossbind/app.h>` üzerinden ulaşır:',
    'A message dialog answers the index of the button its user clicks. Put the choice that changes nothing last, where each platform puts Cancel:':
        'Bir mesaj diyaloğu, kullanıcının tıkladığı düğmenin sırasını döndürür. Hiçbir şeyi değiştirmeyen seçeneği, her platformun Cancel düğmesini koyduğu yere, sona koyun:',
    'Every function, its options and what each platform does: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).':
        'Her fonksiyon, seçenekleri ve her platformun ne yaptığı: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).',
    'More functions from extensions': 'Uzantılardan daha fazla fonksiyon',
    "An app takes more functions from extensions: `extensions` in `crossbind.config.js` lists them, and the app's host builds their native code in. `crossbind add <package>` installs one and lists it:":
        "Bir uygulama uzantılardan daha fazla fonksiyon alır: `crossbind.config.js` içindeki `extensions` onları listeler ve uygulamanın host'u onların native kodunu içe derler. `crossbind add <package>` birini kurar ve listeye ekler:",
    "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), for one, reads and writes the clipboard's text on every platform. An extension's package calls its functions by name with `invoke` from `@crossbind/extension-app/page`, as `invoke('clipboard.readText')`, and the page imports the package's own functions:":
        "Örneğin [`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md) her platformda panodaki metni okur ve yazar. Bir uzantının paketi, fonksiyonlarını `@crossbind/extension-app/page` içindeki `invoke` ile adlarıyla çağırır, örneğin `invoke('clipboard.readText')`; sayfa da paketin kendi fonksiyonlarını içe aktarır:",
    'Writing one: [Writing an extension](/guide/writing-an-extension/).':
        'Bir tane yazmak: [Uzantı yazmak](/guide/writing-an-extension/).',
    'Progress through a callback': 'Geri çağrıyla ilerleme',
    'Native code reaches the page in two ways, each one way. A function the page passes to the module, as a progress callback, runs in the page when native code calls it:':
        "Native kod sayfaya iki yoldan ulaşır ve her biri tek yönlüdür. Sayfanın modüle verdiği bir fonksiyon, örneğin bir ilerleme callback'i, native kod onu çağırdığında sayfada çalışır:",
    "Native code goes on at once and gets `undefined` for an answer, so pass a function where native code calls one whose answer it does not use, as an `emscripten::val`, a Rust `JsFunction` or a `void` callback. It calls it on the module's thread; from another thread, emit an event instead. The rules: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        "Native kod hemen devam eder ve yanıt olarak `undefined` alır; bu yüzden fonksiyonu, native kodun yanıtını kullanmadığı bir fonksiyon çağırdığı yerde verin: bir `emscripten::val`, bir Rust `JsFunction` ya da bir `void` callback'i olarak. Native kod onu modülün iş parçacığında çağırır; başka bir iş parçacığından ise bunun yerine bir olay yayınlayın. Kurallar: [Olaylar ve callback'ler](/reference/js/app/#events-and-callbacks).",
    'Events from C++': "C++'tan olaylar",
    "An event the app's C++ emits reaches every page's listeners of its name, with the value its JSON text holds. Any thread may emit one:":
        'Uygulamanın C++ kodunun yayınladığı bir olay, her sayfanın o addaki dinleyicilerine, JSON metninin taşıdığı değerle ulaşır. Herhangi bir iş parçacığı bir olay yayınlayabilir:',
    '`events.on` returns at once the function that stops it.':
        '`events.on`, dinlemeyi durduran fonksiyonu hemen döndürür.',
    'Events a page must not miss': 'Sayfanın kaçırmaması gereken olaylar',
    'An event that may come before the page listens, as one of a launch, the C++ holds with `holdEvent`. The page listens first, then asks for the ones it missed with `events.held()`:':
        'Sayfa dinlemeye başlamadan önce gelebilecek bir olayı, örneğin bir açılışa ait olanı, C++ `holdEvent` ile tutar. Sayfa önce dinler, sonra kaçırdıklarını `events.held()` ile ister:',
    "Each held event reaches one page once. How long the host keeps them, and which page each of the host's own events reaches, as `suspend`, `resume`, `active`, `inactive` and `drop`: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        "Tutulan her olay bir sayfaya bir kez ulaşır. Host'un onları ne kadar süre tuttuğu ve host'un kendi olaylarının (`suspend`, `resume`, `active`, `inactive` ve `drop`) her birinin hangi sayfaya ulaştığı: [Olaylar ve callback'ler](/reference/js/app/#events-and-callbacks).",
};
