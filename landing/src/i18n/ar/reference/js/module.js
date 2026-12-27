// The reference's "Module" page (src/reference/pages/js/module.js) in Arabic, keyed by its English.
export default {
    Module: 'الوحدة',
    'The object initNative resolves with: its bound names and its helpers.':
        'الكائن الذي يُحَل به initNative: أسماؤه المربوطة ودواله المساعدة.',
    'What `initNative()` resolves with: the bound functions and classes, and helpers to move data and files in and out.':
        'ما يُحَل به `initNative()`: الدوال والفئات المربوطة، ودوال مساعدة لنقل البيانات والملفات إلى الداخل والخارج.',
    'The promise of `initNative()` resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with these helpers. In a wasm build it is the Emscripten module.':
        'يُحَل الوعد (promise) الذي يعيده `initNative()` بالوحدة: الفئات والدوال والتعدادات (enum) والثوابت المربوطة، وهي القيم نفسها التي تحصل عليها الاستيرادات المسمّاة، مع هذه الدوال المساعدة. وفي بناء wasm تكون هي وحدة Emscripten.',
    Helpers: 'الدوال المساعدة',
    'Returns a bound `std::vector` as an array. Every runtime.':
        'تعيد `std::vector` متاحًا كمصفوفة. في كل أوقات التشغيل.',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        'تعيد مصفوفة كمتجه متاح؛ وتقبل الفئة أو اسمها. في كل أوقات التشغيل.',
    'The Emscripten virtual file system, as `FS.mkdir` and `FS.writeFile`, in memory on the edge. Wasm builds only: browser, Node.js and edge. In an `st` build it does not reach `/opfs`, which C++ and the helpers below do.':
        'نظام الملفات الافتراضي في Emscripten، مثل `FS.mkdir` و `FS.writeFile`، وهو في الذاكرة على الحافة. في عمليات بناء wasm فقط: المتصفح و Node.js والحافة. وفي بناء `st` لا يصل إلى `/opfs`، بينما يصل إليه كود C++\u200e والدوال المساعدة أدناه.',
    'A file as a `Uint8Array`. Browser and Node.js wasm builds.':
        'ملف على شكل `Uint8Array`. في عمليات بناء wasm للمتصفح و Node.js.',
    'Every file under `start`, as `[{ path, size }]`. Browser and Node.js wasm builds.':
        'كل ملف تحت `start`، بصيغة `[{ path, size }]`. في عمليات بناء wasm للمتصفح و Node.js.',
    "`'/opfs'` or `'/memfs'`, as the options say. Browser only.":
        "`'/opfs'` أو `'/memfs'`، بحسب الخيارات. في المتصفح فقط.",
    'Checks a path, and moves it to `/memfs` where OPFS is not available. Browser only.':
        'يتحقق من مسار، وينقله إلى `/memfs` حيث لا يتوفر OPFS. في المتصفح فقط.',
    'Makes a new folder, `<start>/<app>/automounted/<random>`, with its parents, and returns its path. Browser only.':
        'يُنشئ مجلدًا جديدًا، `<start>/<app>/automounted/<random>`، مع المجلدات الأم، ويعيد مساره. في المتصفح فقط.',
    'Streams `File` objects, as an `<input type=file>` gives them, into the file system, under `parent` or else a `getRandomPath()`, and resolves with the path of each. Browser only; see [Files](/guide/files/).':
        'ينقل كائنات `File`، كما يعطيها `<input type=file>`، إلى نظام الملفات على شكل دفق، تحت `parent` وإلا فتحت مسار من `getRandomPath()`، ويُحَل بمسار كل منها. في المتصفح فقط؛ والتفاصيل في [الملفات](/guide/files/).',
    Calls: 'الاستدعاءات',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'حيث يأخذ C++\u200e مُعامِلًا من نوع `std::vector`، تتحول المصفوفة العادية في كل استدعاء في وضع العامل. وفي غيره لا تتحول إلا للدوال والدوال الإنشائية، لذا يُمرَّر `toVector(...)` إلى الدالة العضو.',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/cpp/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        'والوحدة التي تتيح مؤشرًا تصدّر أيضًا الدوال المساعدة للمؤشرات (`cstring` و `allocBuffer` و `readBuffer` وغيرها)؛ والتفاصيل في [C++\u200e](/guide/cpp/#pointers). وتصدّر كل وحدة ملف رأس أيضًا `AllSymbols`، أي الوحدة المبدوءة نفسها؛ واستيراده يتيح كل دالة في ملف الرأس ذاك.',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/cpp/#exceptions).':
        'يصل استثناء C++\u200e الذي يرميه استدعاء ما إلى JavaScript كخطأ `Error`؛ والتفاصيل في [الاستثناءات](/guide/cpp/#exceptions).',
    'In [worker mode](/reference/js/init-native/#worker) the module is a proxy of the one in the worker, and so is each bound object. Every call returns a promise, even where the C++ is synchronous, and `toArray` takes a returned vector as on the page thread.':
        'في [وضع العامل](/reference/js/init-native/#worker) تكون الوحدة وكيلًا (proxy) للوحدة الموجودة في العامل، وكذلك كل كائن مربوط. ويعيد كل استدعاء وعدًا، حتى حيث يكون كود C++\u200e متزامنًا، ويأخذ `toArray` المتجه المُعاد كما على سلسلة تنفيذ الصفحة.',
};
