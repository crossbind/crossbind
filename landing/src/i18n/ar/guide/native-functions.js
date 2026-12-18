// The guide's "Native functions and events" page (src/guide/pages/native-functions.js) in Arabic, keyed by its English.
export default {
    'Native functions and events': 'الدوال الأصلية والأحداث',
    "Call what an app's host does from its page through @crossbind/extension-app/page, add functions with extensions, and send progress and events from C++ back to the page.":
        'استدعاء ما يقدّمه مضيف التطبيق من صفحته عبر \u200e@crossbind/extension-app/page، وإضافة دوال عبر الملحقات، وإرسال التقدم والأحداث من C++\u200e إلى الصفحة.',
    "An app's page calls what its host does for it, as its dialogs, its folders and its shell, through `@crossbind/extension-app/page`, and your C++ through the headers it imports, as a web page does. Native code answers through callbacks and events.":
        'تستدعي صفحة التطبيق ما يؤديه مضيفها لها، مثل مربعات الحوار والمجلدات وواجهة النظام (shell)، عبر `@crossbind/extension-app/page`، وتستدعي كود C++\u200e الخاص بك عبر ملفات الرأس التي تستوردها، كما تفعل صفحة الويب. ويُجيب الكود الأصلي عبر دوال رد النداء (callbacks) والأحداث.',
    'Call the host': 'استدعاء المضيف',
    "Import the host's functions from `@crossbind/extension-app/page`. Each returns a promise once `initNative()` has run, and rejects on a platform that has not got it. A save dialog that hands its path to your C++, and the app's own folders:":
        'تُستورد دوال المضيف من `@crossbind/extension-app/page`. وتعيد كلٌّ منها وعدًا بعد تشغيل `initNative()`، ويُرفض هذا الوعد على منصة لا تتوفر فيها الدالة. وهذا مربع حوار حفظ يسلّم مساره إلى كود C++\u200e الخاص بك، ومجلدات التطبيق نفسه:',
    "Your C++ reaches the same folders, and quitting, through `<crossbind/app.h>`, which an app's build finds, with `CROSSBIND_APP` defined:":
        'ويصل كود C++\u200e الخاص بك إلى المجلدات نفسها، وإلى إنهاء التطبيق، عبر `<crossbind/app.h>`، الذي يجده بناء التطبيق، مع تعريف `CROSSBIND_APP`:',
    'A message dialog answers the index of the button its user clicks. Put the choice that changes nothing last, where each platform puts Cancel:':
        'يُجيب مربع حوار الرسالة بفهرس الزر الذي ينقر عليه المستخدم. ويوضع الخيار الذي لا يغيّر شيئًا في الأخير، حيث تضع كل منصة زر الإلغاء:',
    'Every function, its options and what each platform does: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).':
        'كل دالة وخياراتها وما تفعله كل منصة: \u200e[@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).',
    'More functions from extensions': 'مزيد من الدوال عبر الملحقات',
    "An app takes more functions from extensions: `extensions` in `crossbind.config.js` lists them, and the app's host builds their native code in. `crossbind add <package>` installs one and lists it:":
        'يأخذ التطبيق مزيدًا من الدوال من الملحقات: إذ يسردها `extensions` في `crossbind.config.js`، ويبني مضيف التطبيق كودها الأصلي ضمنه. ويثبّت `crossbind add <package>` ملحقًا ويدرجه:',
    "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), for one, reads and writes the clipboard's text on every platform. An extension's package calls its functions by name with `invoke` from `@crossbind/extension-app/page`, as `invoke('clipboard.readText')`, and the page imports the package's own functions:":
        "فالملحق [`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md)، مثلًا، يقرأ نص الحافظة ويكتبه على كل منصة. وتستدعي حزمة الملحق دوالها بأسمائها عبر `invoke` من `@crossbind/extension-app/page`، مثل `invoke('clipboard.readText')`، وتستورد الصفحة دوال الحزمة نفسها:",
    'Writing one: [Writing an extension](/guide/writing-an-extension/).':
        'ولكتابة ملحق: [كتابة ملحق](/guide/writing-an-extension/).',
    'Progress through a callback': 'التقدم عبر دالة رد النداء',
    'Native code reaches the page in two ways, each one way. A function the page passes to the module, as a progress callback, runs in the page when native code calls it:':
        'يصل الكود الأصلي إلى الصفحة بطريقتين، كلٌّ منهما في اتجاه واحد. فالدالة التي تمررها الصفحة إلى الوحدة، مثل دالة رد نداء للتقدم، تعمل في الصفحة حين يستدعيها الكود الأصلي:',
    "Native code goes on at once and gets `undefined` for an answer, so pass a function where native code calls one whose answer it does not use, as an `emscripten::val`, a Rust `JsFunction` or a `void` callback. It calls it on the module's thread; from another thread, emit an event instead. The rules: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'يتابع الكود الأصلي فورًا ويتلقى `undefined` كإجابة، لذا تُمرَّر الدالة حيث يستدعي الكود الأصلي دالة لا يستخدم إجابتها، مثل `emscripten::val`، أو `JsFunction` في Rust، أو دالة رد نداء `void`. ويستدعيها على سلسلة تنفيذ الوحدة؛ أما من سلسلة تنفيذ أخرى، فيُطلَق حدث بدلًا من ذلك. والقواعد: [الأحداث ودوال رد النداء](/reference/js/app/#events-and-callbacks).',
    'Events from C++': 'أحداث من C++\u200e',
    "An event the app's C++ emits reaches every page's listeners of its name, with the value its JSON text holds. Any thread may emit one:":
        'يصل الحدث الذي يطلقه كود C++\u200e في التطبيق إلى المستمعين لاسمه في كل صفحة، مع القيمة التي يحملها نص JSON الخاص به. ويمكن لأي سلسلة تنفيذ إطلاقه:',
    '`events.on` returns at once the function that stops it.': 'يعيد `events.on` فورًا الدالة التي توقف الاستماع.',
    'Events a page must not miss': 'أحداث يجب ألّا تفوت الصفحة',
    'An event that may come before the page listens, as one of a launch, the C++ holds with `holdEvent`. The page listens first, then asks for the ones it missed with `events.held()`:':
        'الحدث الذي قد يصل قبل أن تستمع الصفحة، مثل حدث بدء التشغيل، يحتفظ به كود C++\u200e عبر `holdEvent`. فتستمع الصفحة أولًا، ثم تطلب الأحداث التي فاتتها عبر `events.held()`:',
    "Each held event reaches one page once. How long the host keeps them, and which page each of the host's own events reaches, as `suspend`, `resume`, `active`, `inactive` and `drop`: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'يصل كل حدث محتفَظ به إلى صفحة واحدة مرة واحدة. وكم من الوقت يحتفظ بها المضيف، وإلى أي صفحة يصل كل حدث من أحداث المضيف نفسه، مثل `suspend` و `resume` و `active` و `inactive` و `drop`: [الأحداث ودوال رد النداء](/reference/js/app/#events-and-callbacks).',
};
