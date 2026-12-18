// The guide's "Native functions and events" page (src/guide/pages/native-functions.js) in Chinese (China), keyed by its English.
export default {
    'Native functions and events': '原生函数与事件',
    "Call what an app's host does from its page through @crossbind/extension-app/page, add functions with extensions, and send progress and events from C++ back to the page.":
        '通过 @crossbind/extension-app/page 从页面调用应用宿主的功能，用扩展添加函数，并从 C++ 把进度和事件发回页面。',
    "An app's page calls what its host does for it, as its dialogs, its folders and its shell, through `@crossbind/extension-app/page`, and your C++ through the headers it imports, as a web page does. Native code answers through callbacks and events.":
        '应用的页面通过 `@crossbind/extension-app/page` 调用宿主为它提供的功能（例如对话框、文件夹和 shell），并像网页一样通过导入的头文件调用你的 C++。原生代码通过回调和事件作出响应。',
    'Call the host': '调用宿主',
    "Import the host's functions from `@crossbind/extension-app/page`. Each returns a promise once `initNative()` has run, and rejects on a platform that has not got it. A save dialog that hands its path to your C++, and the app's own folders:":
        '从 `@crossbind/extension-app/page` 导入宿主的函数。`initNative()` 运行之后，每个函数都会返回一个 Promise，在不支持该函数的平台上则会被拒绝。下面是一个把路径交给你的 C++ 的保存对话框，以及应用自己的文件夹：',
    "Your C++ reaches the same folders, and quitting, through `<crossbind/app.h>`, which an app's build finds, with `CROSSBIND_APP` defined:":
        '你的 C++ 可以通过 `<crossbind/app.h>` 访问同样的文件夹以及退出功能，应用的构建能找到这个头文件，并定义了 `CROSSBIND_APP`：',
    'A message dialog answers the index of the button its user clicks. Put the choice that changes nothing last, where each platform puts Cancel:':
        '消息对话框会返回用户点击的按钮的索引。请把不做任何更改的选项放在最后，也就是各平台放置取消按钮的位置：',
    'Every function, its options and what each platform does: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).':
        '每个函数、它的选项以及各平台的行为：[@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions)。',
    'More functions from extensions': '来自扩展的更多函数',
    "An app takes more functions from extensions: `extensions` in `crossbind.config.js` lists them, and the app's host builds their native code in. `crossbind add <package>` installs one and lists it:":
        '应用可以从扩展获得更多函数：`crossbind.config.js` 中的 `extensions` 列出这些扩展，应用的宿主会把它们的原生代码构建进去。`crossbind add <package>` 会安装一个扩展并把它列进去：',
    "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), for one, reads and writes the clipboard's text on every platform. An extension's package calls its functions by name with `invoke` from `@crossbind/extension-app/page`, as `invoke('clipboard.readText')`, and the page imports the package's own functions:":
        "例如，[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md) 可以在每个平台上读写剪贴板中的文本。扩展的包通过 `@crossbind/extension-app/page` 的 `invoke` 按名称调用它的函数，例如 `invoke('clipboard.readText')`，而页面导入的是包自己的函数：",
    'Writing one: [Writing an extension](/guide/writing-an-extension/).':
        '自己编写一个：[编写扩展](/guide/writing-an-extension/)。',
    'Progress through a callback': '通过回调报告进度',
    'Native code reaches the page in two ways, each one way. A function the page passes to the module, as a progress callback, runs in the page when native code calls it:':
        '原生代码有两种方式访问页面，两者都是单向的。页面传给模块的函数（例如进度回调）会在原生代码调用它时在页面中运行：',
    "Native code goes on at once and gets `undefined` for an answer, so pass a function where native code calls one whose answer it does not use, as an `emscripten::val`, a Rust `JsFunction` or a `void` callback. It calls it on the module's thread; from another thread, emit an event instead. The rules: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        '原生代码会立即继续执行，并得到 `undefined` 作为返回值，因此只在原生代码不使用其返回值的地方传入函数，例如 `emscripten::val`、Rust 的 `JsFunction` 或 `void` 回调。原生代码要在模块的线程上调用它；在其他线程上，请改为发出事件。规则：[事件与回调](/reference/js/app/#events-and-callbacks)。',
    'Events from C++': '来自 C++ 的事件',
    "An event the app's C++ emits reaches every page's listeners of its name, with the value its JSON text holds. Any thread may emit one:":
        '应用的 C++ 发出的事件会到达每个页面中监听该事件名的监听器，并带有其 JSON 文本所表示的值。任何线程都可以发出事件：',
    '`events.on` returns at once the function that stops it.': '`events.on` 会立即返回用于停止监听的函数。',
    'Events a page must not miss': '页面不能错过的事件',
    'An event that may come before the page listens, as one of a launch, the C++ holds with `holdEvent`. The page listens first, then asks for the ones it missed with `events.held()`:':
        '可能在页面开始监听之前到来的事件（例如启动时的事件），由 C++ 用 `holdEvent` 保留。页面先开始监听，再用 `events.held()` 获取它错过的事件：',
    "Each held event reaches one page once. How long the host keeps them, and which page each of the host's own events reaches, as `suspend`, `resume`, `active`, `inactive` and `drop`: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        '每个被保留的事件只会到达一个页面一次。宿主会保留它们多久，以及宿主自己的各个事件（例如 `suspend`、`resume`、`active`、`inactive` 和 `drop`）会到达哪个页面：[事件与回调](/reference/js/app/#events-and-callbacks)。',
};
