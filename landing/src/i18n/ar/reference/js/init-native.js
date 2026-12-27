// The reference's "Runtime API" page (src/reference/pages/js/init-native.js) in Arabic, keyed by its English.
export default {
    'initNative()': 'initNative()\u200e',
    'initNative(opts) in full: where it comes from, every option it takes, and the module it resolves to.':
        'initNative(opts)\u200e بالتفصيل: من أين يأتي، وكل خيار يقبله، والوحدة التي يعيدها عند اكتماله.',
    "`initNative()` starts the native runtime and resolves to the module. Every generated module exports it, and one call serves every native import of the app. Its options are runtime choices: `crossbind.config.js` does not reach it, apart from the build's `env`.":
        'يبدأ `initNative()` وقت التشغيل الأصلي ويعيد الوحدة عند اكتماله. وتصدّره كل وحدة مولَّدة، ويخدم استدعاء واحد كل عمليات الاستيراد الأصلية في التطبيق. وخياراته اختيارات وقت التشغيل: لا يصل إليها `crossbind.config.js`، باستثناء `env` الخاص بالبناء.',
    'The 30-second model': 'الفكرة في 30 ثانية',
    'At build time, `crossbind build` (or your bundler plugin) compiles the native code as `crossbind.config.js` says. At run time, your app calls `initNative()` once; when it resolves, every binding is ready.':
        'وقت البناء، يحوّل `crossbind build` (أو المكوّن الإضافي لأداة التجميع لديك) الكود الأصلي برمجيًا كما يحدد `crossbind.config.js`. ووقت التشغيل، يستدعي تطبيقك `initNative()` مرة واحدة؛ وحين يكتمل، تصبح كل طبقات الربط جاهزة.',
    'Named imports are `null` until the promise resolves. A module imported after the runtime started is bound as soon as it loads.':
        'تكون عمليات الاستيراد المسمّاة `null` حتى يُحَل الوعد (promise). والوحدة المستوردة بعد بدء وقت التشغيل تُتاح بمجرد تحميلها.',
    'Where it comes from': 'من أين يأتي',
    'With a bundler plugin, import it from any header, `.rs` file, `cargo:` crate or `conan:` header you already import: they all export the same function. The first call starts the runtime and binds every imported module. Later calls resolve to the same module and ignore their options.':
        'مع مكوّن إضافي لأداة تجميع، يُستورد من أي ملف رأس، أو ملف `.rs`، أو حزمة crate عبر `cargo:`، أو ملف رأس `conan:` مستورد بالفعل: فكلها تصدّر الدالة نفسها. ويبدأ الاستدعاء الأول وقت التشغيل ويتيح كل وحدة مستوردة. أما الاستدعاءات اللاحقة فتعيد الوحدة نفسها وتتجاهل خياراتها.',
    'Without a bundler, import the built loader from the output folder (`outDir`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.':
        'دون أداة تجميع، تُستورد أداة التحميل المبنية من مجلد الناتج (`outDir`، وهو `dist` هنا) ويُستدعى تصديرها الافتراضي. وتكتب عمليات بناء Node.js والحافة أيضًا وحدة ES لكل وقت تشغيل تصدّر `initNative` وكل اسم متاح: `node/wasm.mjs` و `node/napi.mjs` و `edge/wasm.mjs`. وفي صفحة عادية، يعرّف وسم `<script>` مع أداة تحميل المتصفح `initNative` عامًا.',
    'A package publishes them under paths of its own, and a standalone package as its root:':
        'وتنشر الحزمة هذه الوحدات تحت مسارات خاصة بها، وتنشرها الحزمة المستقلة كجذر لها:',
    Options: 'الخيارات',
    'The wasm runtimes (browser, Node.js and edge) take the same options with different defaults. A runtime ignores an option it has no use for.':
        'تقبل أوقات تشغيل wasm (المتصفح و Node.js والحافة) الخيارات نفسها بقيم افتراضية مختلفة. ويتجاهل وقت التشغيل الخيار الذي لا يحتاج إليه.',
    'Browser: runs the module in a Web Worker, so every call returns a promise ([worker mode](#worker)). OPFS needs it.':
        'المتصفح: يشغّل الوحدة في Web Worker، لذا يعيد كل استدعاء وعدًا ([وضع العامل](#worker)). ويحتاج إليه OPFS.',
    '`true` where `Worker` exists, as in every browser': '`true` حيث يوجد `Worker`، كما في كل متصفح',
    'Browser, worker mode: the script the worker starts from.':
        'المتصفح، وضع العامل: النص البرمجي الذي يبدأ منه العامل.',
    'the loader script': 'النص البرمجي لأداة التحميل',
    'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/files/). It works in Chrome 86, Firefox 111 and Safari 15.2 and later. An `st` build needs [`-sJSPI`](/reference/bindings/cpp/#jspi) for it.':
        'المتصفح: يركّب نظام الملفات الخاص بالأصل في `/opfs`، داخل العامل فقط. والتفاصيل في [الملفات](/guide/files/). ويعمل في Chrome 86 و Firefox 111 و Safari 15.2 والإصدارات الأحدث. ويحتاج بناء `st` إلى [`-sJSPI`](/reference/bindings/cpp/#jspi) لذلك.',
    '`true` in an `mt` browser build, `false` in an `st` one': '`true` في بناء متصفح `mt`، و `false` في بناء `st`',
    "Environment variables of the native process, merged over the build's. `_CROSSBIND_DATA_PATH_` in a value becomes the data folder.":
        'متغيرات البيئة للعملية الأصلية، مدموجة فوق متغيرات البناء. ويصبح `_CROSSBIND_DATA_PATH_` في القيمة مجلد البيانات.',
    "the build's `env`": '`env` الخاص بالبناء',
    'Receives each line the C++ writes to stdout.': 'يتلقى كل سطر يكتبه C++\u200e في stdout.',
    '`console.debug` with a `wasm stdout:` prefix': '`console.debug` مع البادئة `wasm stdout:`',
    'Receives each line written to stderr.': 'يتلقى كل سطر يُكتب في stderr.',
    '`console.error` with a `wasm stderr:` prefix': '`console.error` مع البادئة `wasm stderr:`',
    'Runs once the runtime is ready, before the promise resolves.': 'يعمل بمجرد جاهزية وقت التشغيل، قبل اكتمال الوعد.',
    'Instantiates a module you already hold instead of fetching the `.wasm`. Edge runtimes need it; `dist/edge/wasm.mjs` passes it for you.':
        'ينشئ مثيلًا من وحدة موجودة لديك بالفعل بدلًا من جلب ملف `.wasm`. وتحتاج إليه بيئات تشغيل الحافة؛ ويمرره `dist/edge/wasm.mjs` تلقائيًا.',
    'Where the loader finds its `.wasm`, data and worker files: a URL, a root path or a path relative to the page.':
        'المكان الذي تجد فيه أداة التحميل ملفات `.wasm` والبيانات والعامل: عنوان URL، أو مسار من الجذر، أو مسار نسبي إلى الصفحة.',
    "the bundler's base; `/` on a plain page; the loader's folder in Node.js":
        'المسار الأساسي لأداة التجميع؛ و `/` في صفحة عادية؛ ومجلد أداة التحميل في Node.js',
    'File names under `path`. A bundler plugin sets them itself and ignores yours. A full address, `https:` or `blob:`, or a root path is used as it is, so a file can come from another host or from `URL.createObjectURL()`.':
        'أسماء الملفات تحت `path`. ويعيّنها المكوّن الإضافي لأداة التجميع بنفسه ويتجاهل ما يُمرَّر. والعنوان الكامل، `https:` أو `blob:`، أو المسار من الجذر، يُستخدم كما هو، لذا يمكن أن يأتي الملف من مضيف آخر أو من `URL.createObjectURL()`.',
    "the build's file names": 'أسماء ملفات البناء',
    'Function options do not cross into a worker': 'خيارات الدوال لا تعبر إلى العامل',
    'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.':
        'مع `useWorker: true`، يُتجاهل `logHandler` و `errorHandler` و `onRuntimeInitialized` و `getWasmFunction`: فلا يمكن إرسال دالة إلى عامل، لذا يسجّل العامل بالبادئات الافتراضية. ويُمرَّر `useWorker: false` عند الحاجة إليها.',
    'A Node-API addon (`-o node-addon` on a desktop platform) takes three options:':
        'تقبل إضافة Node-API (`-o node-addon` على منصة سطح مكتب) ثلاثة خيارات:',
    "Environment variables. A value passed here replaces the process's own; a value from the build never does.":
        'متغيرات البيئة. القيمة الممرَّرة هنا تحل محل قيمة العملية نفسها؛ أما القيمة القادمة من البناء فلا تفعل ذلك أبدًا.',
    'Where the addon is.': 'مكان الإضافة.',
    'next to the loader, or in its platform package': 'بجوار أداة التحميل، أو في حزمة المنصة الخاصة بها',
    'The data folder. It cannot change once the addon has started.': 'مجلد البيانات. ولا يمكن تغييره بعد بدء الإضافة.',
    '`data/` next to the loader': '`data/` بجوار أداة التحميل',
    'It has no Emscripten runtime: no worker, virtual file system or log redirection. Its module holds the bound classes and functions, with `toArray` and `toVector`.':
        'ليس فيها وقت تشغيل Emscripten: فلا عامل، ولا نظام ملفات افتراضي، ولا إعادة توجيه للسجلات. وتحمل وحدتها الفئات والدوال المربوطة، مع `toArray` و `toVector`.',
    "On React Native, `initNative()` takes no options; the build's `env` applies.":
        'على React Native، لا يقبل `initNative()` أي خيارات؛ ويُطبَّق `env` الخاص بالبناء.',
    'The module': 'الوحدة',
    'The promise resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with the helpers of [Module](/reference/js/module/).':
        'يُحَل الوعد بالوحدة: الفئات والدوال والتعدادات (enum) والثوابت المربوطة، وهي القيم نفسها التي تحصل عليها الاستيرادات المسمّاة، مع الدوال المساعدة الواردة في صفحة [الوحدة](/reference/js/module/).',
    'Worker mode': 'وضع العامل',
    'In a browser the module runs in a Web Worker unless you pass `useWorker: false`. Every call, every `new` and every value you read, constants and fields included, then returns a promise:':
        'في المتصفح تعمل الوحدة في Web Worker ما لم يُمرَّر `useWorker: false`. وعندها يعيد كل استدعاء، وكل `new`، وكل قيمة تُقرأ، بما فيها الثوابت والحقول، وعدًا:',
    'useWorker: false': 'useWorker: false',
    'useWorker: true': 'useWorker: true',
    'A call returns': 'يعيد الاستدعاء',
    'the value': 'القيمة',
    'a promise of it': 'وعدًا بها',
    '`new X(...)` returns': 'يعيد `new X(...)`',
    'the instance': 'المثيل',
    'a promise: write `await new X(...)`': 'وعدًا: ويُكتب `await new X(...)`',
    'A returned `std::vector`': 'المتجه `std::vector` المُعاد',
    'a vector object': 'كائن متجه',
    'a plain array': 'مصفوفة عادية',
    'A JavaScript function passed to C++': 'دالة JavaScript الممرَّرة إلى C++\u200e',
    works: 'تعمل',
    'cannot cross into the worker': 'لا تستطيع العبور إلى العامل',
    'Function options of `initNative`': 'خيارات الدوال في `initNative`',
    apply: 'تُطبَّق',
    ignored: 'تُتجاهل',
    'A path under `/opfs`': 'مسار تحت `/opfs`',
    throws: 'يرمي خطأً',
    'works while `fs.opfs` is on and the browser supports OPFS': 'يعمل ما دام `fs.opfs` مفعّلًا والمتصفح يدعم OPFS',
    "Set `dts: 'promise'` in `crossbind.config.js` so the generated types return promises too. With [`-sJSPI`](/reference/bindings/cpp/#jspi), every call returns a promise without a worker as well, and the types say so by themselves.":
        "يُعيَّن `dts: 'promise'` في `crossbind.config.js` لتعيد الأنواع المولَّدة وعودًا أيضًا. ومع [`-sJSPI`](/reference/bindings/cpp/#jspi) يعيد كل استدعاء وعدًا دون عامل أيضًا، وتدل الأنواع على ذلك تلقائيًا.",
    'Stopping the module': 'إيقاف الوحدة',
    'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.':
        'في عمليات بناء wasm للمتصفح و Node.js، يتخلص `initNative.terminate()` من الوحدة (ويوقف العامل في وضع العامل)، فيبدأ `initNative()` التالي وحدة جديدة. أما إضافة Node-API فلا يمكن إلغاء تحميلها: إذ يعيد الاستدعاء التالي الوحدة نفسها، بحالتها الأصلية سليمة.',
    'In worker mode it stops the worker. Every call the worker has not answered rejects with an `AbortError`, and so does an `initNative()` that is still starting; a call made later on the old module, or on an object it handed out, rejects the same way. That is how a page stops a call that is still running. Nothing of the old worker carries over: open the data again.':
        'في وضع العامل يوقف العامل. فكل استدعاء لم يجب عنه العامل يُرفض بالخطأ `AbortError`، وكذلك `initNative()` الذي لا يزال قيد البدء؛ والاستدعاء الذي يُجرى لاحقًا على الوحدة القديمة، أو على كائن سلّمته، يُرفض بالطريقة نفسها. وهكذا توقف الصفحة استدعاءً لا يزال قيد التشغيل. ولا ينتقل شيء من العامل القديم: لذا تُفتح البيانات من جديد.',
    "The browser decides when the worker's code stops. Chromium lets the call the worker is in run for about two seconds more, so a shorter job still finishes and writes its output, although its call has rejected. What the stopped call wrote stays in the file system, a half-written output included: remove it before the job runs again.":
        'يقرر المتصفح متى يتوقف كود العامل. إذ يترك Chromium الاستدعاء الذي يعمل فيه العامل يستمر نحو ثانيتين إضافيتين، لذا تنتهي المهمة الأقصر مع ذلك وتكتب مخرجاتها، رغم أن استدعاءها قد رُفض. ويبقى ما كتبه الاستدعاء المتوقف في نظام الملفات، بما في ذلك المخرجات المكتوبة جزئيًا: لذا تُحذف قبل تشغيل المهمة من جديد.',
    'Without a worker there is nothing to stop: a call holds the thread it was made on until it returns, on the page thread and in a Node-API addon alike.':
        'دون عامل لا يوجد ما يُوقَف: إذ يشغل الاستدعاء سلسلة التنفيذ التي أُجري عليها حتى يعود، على سلسلة تنفيذ الصفحة وفي إضافة Node-API على حد سواء.',
    'Logging and environment': 'التسجيل والبيئة',
    'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:':
        'افتراضيًا، تذهب أسطر stdout إلى `console.debug` وأسطر stderr إلى `console.error`، مع البادئتين `wasm stdout:` و `wasm stderr:`. ولإرسالها إلى أداة التسجيل الخاصة بك، تُبقى الوحدة على سلسلة تنفيذ الصفحة:',
    'Runtime `env` values are strings, merged over the `env` the build declares in `data` ([Data files](/guide/data-files/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.':
        'قيم `env` وقت التشغيل سلاسل نصية، تُدمج فوق `env` الذي يعلنه البناء في `data` ([ملفات البيانات](/guide/data-files/#env)). ويصبح `_CROSSBIND_DATA_PATH_` في القيمة مجلد البيانات: `/crossbind` في المتصفح وعلى الحافة، و `data/` بجوار أداة التحميل في Node.js.',
    'Object lifetime': 'مدة بقاء الكائن',
    'When the objects a module hands out are freed, and when to call `.delete()`: see [Object lifetime](/guide/object-lifetime/).':
        'متى تُحرَّر الكائنات التي تسلّمها الوحدة، ومتى يُستدعى `.delete()`: والتفاصيل في [مدة بقاء الكائن](/guide/object-lifetime/).',
    TypeScript: 'TypeScript',
    'crossbind writes a `.d.ts` for every native import: see [TypeScript](/reference/js/typescript/).':
        'يكتب crossbind ملف `.d.ts` لكل استيراد أصلي: والتفاصيل في [TypeScript](/reference/js/typescript/).',
    'Common pitfalls': 'المزالق الشائعة',
    '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.':
        'لا يفعل `useWorker: true` في `crossbind.config.js` شيئًا: فخيارات وقت التشغيل تذهب إلى `initNative()`.',
    '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.':
        'الخطأ `x.method is not a function` في المتصفح يعني عادةً `new X()` لم يُنتظر وعده (await).',
    "`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency's header you reach only through the module needs a named import too; see [What a library header binds](/guide/cpp/#imports).":
        'الخطأ `m.GDALVersionInfo is not a function` (أو `crossbind: GDALVersionInfo is not bound in the native module` في عامل): الدالة من ملف رأس تبعية التي لا يُوصل إليها إلا عبر الوحدة تحتاج أيضًا إلى استيراد مسمّى؛ والتفاصيل في [ما يتيحه ملف رأس المكتبة](/guide/cpp/#imports).',
    'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.':
        'تركيب `/opfs/...` من سلسلة تنفيذ الصفحة يرمي خطأً، وكذلك أي مسار `/opfs` ما دام `fs.opfs` معطّلًا.',
    "`threading: 'mt'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threads/).":
        "يعمل `threading: 'mt'` في خادم التطوير لكنه يفشل في بيئة الإنتاج حين لا يرسل الخادم ترويسات COOP/COEP؛ والتفاصيل في [سلاسل التنفيذ والعاملون](/guide/threads/).",
    'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.':
        'لا توجد Web Workers في بيئات تشغيل الحافة: فلا `useWorker`، ولا OPFS، ولا `mt`.',
};
