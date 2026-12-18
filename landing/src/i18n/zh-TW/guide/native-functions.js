// The guide's "Native functions and events" page (src/guide/pages/native-functions.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Native functions and events': '原生函式與事件',
    "Call what an app's host does from its page through @crossbind/extension-app/page, add functions with extensions, and send progress and events from C++ back to the page.":
        '透過 @crossbind/extension-app/page 從頁面呼叫應用程式宿主的功能，用擴充功能加入函式，並從 C++ 把進度和事件傳回頁面。',
    "An app's page calls what its host does for it, as its dialogs, its folders and its shell, through `@crossbind/extension-app/page`, and your C++ through the headers it imports, as a web page does. Native code answers through callbacks and events.":
        '應用程式的頁面透過 `@crossbind/extension-app/page` 呼叫宿主為它提供的功能（例如對話框、資料夾和 shell），並像網頁一樣透過匯入的標頭檔呼叫你的 C++。原生程式碼則透過回呼和事件來回應。',
    'Call the host': '呼叫宿主',
    "Import the host's functions from `@crossbind/extension-app/page`. Each returns a promise once `initNative()` has run, and rejects on a platform that has not got it. A save dialog that hands its path to your C++, and the app's own folders:":
        '從 `@crossbind/extension-app/page` 匯入宿主的函式。`initNative()` 執行之後，每個函式都會回傳 Promise，在不支援該函式的平台上則會被拒絕。下面是一個把路徑交給你的 C++ 的儲存對話框，以及應用程式自己的資料夾：',
    "Your C++ reaches the same folders, and quitting, through `<crossbind/app.h>`, which an app's build finds, with `CROSSBIND_APP` defined:":
        '你的 C++ 可以透過 `<crossbind/app.h>` 存取同樣的資料夾以及結束功能，應用程式的建置能找到這個標頭檔，並定義了 `CROSSBIND_APP`：',
    'A message dialog answers the index of the button its user clicks. Put the choice that changes nothing last, where each platform puts Cancel:':
        '訊息對話框會回傳使用者點按的按鈕索引。請把不做任何變更的選項放在最後，也就是各平台放置「取消」按鈕的位置：',
    'Every function, its options and what each platform does: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).':
        '每個函式、它的選項以及各平台的行為：[@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions)。',
    'More functions from extensions': '來自擴充功能的更多函式',
    "An app takes more functions from extensions: `extensions` in `crossbind.config.js` lists them, and the app's host builds their native code in. `crossbind add <package>` installs one and lists it:":
        '應用程式可以從擴充功能取得更多函式：`crossbind.config.js` 中的 `extensions` 列出這些擴充功能，應用程式的宿主會把它們的原生程式碼建置進去。`crossbind add <package>` 會安裝一個擴充功能並把它列進去：',
    "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), for one, reads and writes the clipboard's text on every platform. An extension's package calls its functions by name with `invoke` from `@crossbind/extension-app/page`, as `invoke('clipboard.readText')`, and the page imports the package's own functions:":
        "例如，[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md) 可以在每個平台上讀寫剪貼簿中的文字。擴充功能的套件透過 `@crossbind/extension-app/page` 的 `invoke` 依名稱呼叫它的函式，例如 `invoke('clipboard.readText')`，而頁面匯入的是套件自己的函式：",
    'Writing one: [Writing an extension](/guide/writing-an-extension/).':
        '自己撰寫一個：[撰寫擴充功能](/guide/writing-an-extension/)。',
    'Progress through a callback': '透過回呼回報進度',
    'Native code reaches the page in two ways, each one way. A function the page passes to the module, as a progress callback, runs in the page when native code calls it:':
        '原生程式碼有兩種方式到達頁面，兩者都是單向的。頁面傳給模組的函式（例如進度回呼）會在原生程式碼呼叫它時在頁面中執行：',
    "Native code goes on at once and gets `undefined` for an answer, so pass a function where native code calls one whose answer it does not use, as an `emscripten::val`, a Rust `JsFunction` or a `void` callback. It calls it on the module's thread; from another thread, emit an event instead. The rules: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        '原生程式碼會立即繼續執行，並得到 `undefined` 作為回傳值，因此只在原生程式碼不使用其回傳值的地方傳入函式，例如 `emscripten::val`、Rust 的 `JsFunction` 或 `void` 回呼。原生程式碼要在模組的執行緒上呼叫它；在其他執行緒上，請改為發出事件。規則：[事件與回呼](/reference/js/app/#events-and-callbacks)。',
    'Events from C++': '來自 C++ 的事件',
    "An event the app's C++ emits reaches every page's listeners of its name, with the value its JSON text holds. Any thread may emit one:":
        '應用程式的 C++ 發出的事件會到達每個頁面中監聽該事件名稱的監聽器，並帶有其 JSON 文字所表示的值。任何執行緒都可以發出事件：',
    '`events.on` returns at once the function that stops it.': '`events.on` 會立即回傳用來停止監聽的函式。',
    'Events a page must not miss': '頁面不能錯過的事件',
    'An event that may come before the page listens, as one of a launch, the C++ holds with `holdEvent`. The page listens first, then asks for the ones it missed with `events.held()`:':
        '可能在頁面開始監聽之前就到來的事件（例如啟動時的事件），由 C++ 用 `holdEvent` 保留。頁面先開始監聽，再用 `events.held()` 取得它錯過的事件：',
    "Each held event reaches one page once. How long the host keeps them, and which page each of the host's own events reaches, as `suspend`, `resume`, `active`, `inactive` and `drop`: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        '每個被保留的事件只會到達一個頁面一次。宿主會保留它們多久，以及宿主自己的各個事件（例如 `suspend`、`resume`、`active`、`inactive` 和 `drop`）會到達哪個頁面：[事件與回呼](/reference/js/app/#events-and-callbacks)。',
};
