// The guide's "Troubleshooting" page (src/guide/pages/troubleshooting.js) in Arabic, keyed by its English.
export default {
    Troubleshooting: 'استكشاف الأخطاء وإصلاحها',
    'The errors people actually hit, and the standard fix for each.':
        'الأخطاء التي يواجهها المستخدمون فعلًا، والإصلاح المعتاد لكل منها.',
    'Most failures have a standard fix that does not touch generated files. Read the error, find its layer (build, link, binding, runtime or hosting) and apply the smallest fix that layer offers.':
        'لمعظم حالات الفشل إصلاح معتاد لا يمس الملفات المولَّدة. يُقرأ الخطأ، وتُحدد طبقته (البناء، أو الربط النهائي، أو طبقة الربط، أو وقت التشغيل، أو الاستضافة)، ويُطبَّق أصغر إصلاح تتيحه تلك الطبقة.',
    'Build errors': 'أخطاء البناء',
    'ENOENT: no such file or directory … /dist/…': 'ENOENT: no such file or directory … \u200e/dist/\u200e…',
    'A dependency is not built yet. Build the whole graph (`npm install && npm run build`), or that dependency first: a filtered build of one package skips its dependencies.':
        'لم تُبنَ إحدى التبعيات بعد. يُبنى المخطط كاملًا (`npm install && npm run build`)، أو تلك التبعية أولًا: فالبناء المصفّى لحزمة واحدة يتخطى تبعياتها.',
    'undefined symbol: <name>': 'undefined symbol: <name>',
    '**A missing library.** No library in `extensions` provides the symbol, or its package for this platform is not installed: `crossbind add` it, with `-p` for a platform the project does not build by default.':
        '**مكتبة مفقودة.** لا توفّر أي مكتبة في `extensions` الرمز، أو حزمتها لهذه المنصة غير مثبّتة: فتُضاف عبر `crossbind add`، مع `-p` لمنصة لا يبنيها المشروع افتراضيًا.',
    '**A symbol clash.** When two libraries export the same name, use an `edits` entry in the recipe to rename one set, or change the libraries selected for that platform.':
        '**تعارض الرموز.** حين تصدّر مكتبتان الاسم نفسه، يُستخدم إدخال `edits` في الوصفة لإعادة تسمية إحدى المجموعتين، أو تُغيَّر المكتبات المختارة لتلك المنصة.',
    'cannot find -l<libname>': 'cannot find \u200e-l<libname>',
    'The dependency built, but produced a different `.a` name than expected. Check `export.libName` in that package and confirm the file exists under its `dist/.../lib/`.':
        'بُنيت التبعية، لكنها أنتجت ملف `.a` باسم غير المتوقع. يُراجع `export.libName` في تلك الحزمة، ويُتأكد من وجود الملف تحت `dist/.../lib/` الخاص بها.',
    'CPU intrinsics that will not compile': 'تعليمات المعالج الخاصة (intrinsics) التي لا تُحوَّل برمجيًا',
    'Upstream code using `__asm__`, `CPL_CPUID` or `<immintrin.h>` has no wasm equivalent. Gate it behind `#ifdef __wasm__` through a `edits` entry:':
        'كود المشروع الأصلي الذي يستخدم `__asm__` أو `CPL_CPUID` أو `<immintrin.h>` لا مقابل له في wasm. ويُحصر خلف `#ifdef __wasm__` عبر إدخال `edits`:',
    'shared-memory is disallowed … not compiled with atomics':
        'shared-memory is disallowed … not compiled with atomics',
    "A multithreaded link pulled in a Rust archive built without atomics, almost always an old prebuilt of a Rust package. Rebuild that package's wasm output (after `rustup toolchain install nightly --component rust-src`), or update to a version whose `mt` prebuilt has them.":
        'جلب ربط متعدد سلاسل التنفيذ أرشيف Rust مبنيًا دون العمليات الذرية (atomics)، وهو في أغلب الأحيان نسخة قديمة مبنية مسبقًا من حزمة Rust. يُعاد بناء ناتج wasm لتلك الحزمة (بعد `rustup toolchain install nightly --component rust-src`)، أو يُحدَّث إلى إصدار تتضمنها نسخته المبنية مسبقًا من نوع `mt`.',
    'RuntimeError: index out of bounds during the build': 'RuntimeError: index out of bounds أثناء البناء',
    "Emscripten itself ran out of memory while linking. Raise it with `linkFlags: ['-sINITIAL_MEMORY=512MB']`.":
        "نفدت ذاكرة Emscripten نفسها أثناء الربط. وتُرفع باستخدام `linkFlags: ['-sINITIAL_MEMORY=512MB']`.",
    'configure: error: cannot find … (an autotools library)': 'configure: error: cannot find … (مكتبة autotools)',
    "A `configure` build of a package cannot find a dependency's header or library. List the dependency, and pass its folders from `getBuildParams`, as `--with-x=${depPaths.x.header}`. Check that the key is the dependency's short name: with a wrong one CMake and configure fall back to the system's headers without a word.":
        'لا يجد بناء `configure` لحزمة ما ملفَ رأس تبعية أو مكتبتها. تُدرج التبعية، وتُمرَّر مجلداتها من `getBuildParams`، مثل `--with-x=${depPaths.x.header}`. ويُتحقق من أن المفتاح هو الاسم المختصر للتبعية: فمع مفتاح خاطئ يعود CMake و configure إلى ملفات رأس النظام دون أي تنبيه.',
    'Code signing fails on a build utility (iOS)': 'فشل توقيع الكود على أداة بناء مساعدة (iOS)',
    "An upstream project builds and signs a tool of its own, and there is no developer certificate. For iOS targets, return `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` and `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` from the recipe's `getBuildParams`, as libjpeg-turbo's does for its SIMD coverage tool.":
        'يبني المشروع الأصلي أداة خاصة به ويوقّعها، ولا توجد شهادة مطوّر. ولأهداف iOS، يُعاد `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` و `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` من `getBuildParams` في الوصفة، كما تفعل وصفة libjpeg-turbo لأداة تغطية SIMD الخاصة بها.',
    'Binding errors': 'أخطاء طبقة الربط',
    'Cannot call … due to unbound types': 'Cannot call … due to unbound types',
    'The function binds, but its signature names a type the bridge does not know, so the call throws. The [binding rules](/guide/cpp/#rules) have the details:':
        'تُتاح الدالة، لكن توقيعها يذكر نوعًا لا يعرفه الجسر، فيرمي الاستدعاء خطأً. والتفاصيل في [قواعد الربط](/guide/cpp/#rules):',
    'A template instantiation such as `Buffer<int>`: put a plain class over it.':
        'نسخة قالب مثل `Buffer<int>`: توضع فوقها فئة عادية.',
    '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` or `std::variant`: return a struct, or one of the [vectors and maps](/guide/cpp/#containers) that bind.':
        '`std::pair` أو `std::tuple` أو `std::array` أو `std::set` أو `std::unordered_map` أو `std::variant`: تُعاد بنية، أو أحد [المتجهات والخرائط](/guide/cpp/#containers) التي تُتاح.',
    'A vector of a class by value: return `std::vector<std::shared_ptr<MyClass>>`.':
        'متجه من فئة بالقيمة: يُعاد `std::vector<std::shared_ptr<MyClass>>`.',
    '… is not a function': '… is not a function',
    'The name is missing from the object or from the module:': 'الاسم غائب عن الكائن أو عن الوحدة:',
    'A method of a second base class: a class binds with its first base only.':
        'دالة عضو من فئة أساسية ثانية: فالفئة تُتاح مع أول فئة أساسية لها فقط.',
    'A template, or a method inherited from one.': 'قالب، أو دالة عضو موروثة من قالب.',
    'A private member or an operator.': 'عضو خاص أو عامل (operator).',
    'A function or class declared only in the `.cpp` or in an anonymous namespace: the public surface has to be in the header.':
        'دالة أو فئة معلنة في `.cpp` وحده أو في مساحة اسم مجهولة: فالواجهة العامة يجب أن تكون في ملف الرأس.',
    'A function of a library header that the app does not import by name: see [what a library header binds](/guide/cpp/#imports).':
        'دالة من ملف رأس مكتبة لا يستوردها التطبيق بالاسم: والتفاصيل في [ما يتيحه ملف رأس المكتبة](/guide/cpp/#imports).',
    'An overload answers with an argument error': 'نسخة محمّلة تجيب بخطأ في الوسائط',
    'Overloads are told apart by their number of arguments, so of two with the same number only the first one declared binds, and a call meant for the other throws a `TypeError` such as `int takes a number, got "…"`. The build names each overload it left out: give it another name.':
        'تتميز النسخ المحمّلة بعدد وسائطها، لذا من نسختين بالعدد نفسه لا تُتاح إلا الأولى المعلنة، ويرمي الاستدعاء المقصود للأخرى `TypeError` مثل `int takes a number, got "…"`. ويسمّي البناء كل نسخة محمّلة استبعدها: ويمكن إعطاؤها اسمًا آخر.',
    "BindingError: Cannot register public name '<Name>' twice":
        "BindingError: Cannot register public name '<Name>' twice",
    'Two registrations share one name in JavaScript. Every language registers into one namespace, so a C++ `class Counter` in one header and a Rust `pub struct Counter` in a `.rs` import collide, and the page stops as it starts. Rename one side. The other registration is often not where you expect: search every imported header, `.rs` file and `cargo:` crate for the name in the message.':
        'يتشارك تسجيلان اسمًا واحدًا في JavaScript. فكل اللغات تسجّل في فضاء أسماء واحد، لذا يتعارض `class Counter` في C++\u200e من ملف رأس مع `pub struct Counter` في Rust من استيراد `.rs`، وتتوقف الصفحة عند بدئها. تُعاد تسمية أحد الطرفين. وكثيرًا ما يكون التسجيل الآخر في غير المكان المتوقع: يُبحث عن الاسم الوارد في الرسالة في كل ملف رأس مستورد، وكل ملف `.rs`، وكل حزمة crate من `cargo:`.',
    'SWIG fails to generate a binding': 'فشل SWIG في توليد طبقة ربط',
    'A `%feature` error or `Unable to find …` means the generated interface does not fit the header: write the `.i` file yourself, as [Custom bindings](/guide/custom-bindings/) shows.':
        'يعني خطأ `%feature` أو `Unable to find …` أن الواجهة المولَّدة لا تناسب ملف الرأس: يُكتب ملف `.i` يدويًا، كما تبيّن [طبقات الربط المخصصة](/guide/custom-bindings/).',
    'Runtime errors': 'أخطاء وقت التشغيل',
    'A multithreaded build on a host that does not send the isolation headers. Add COOP/COEP; see [Threads and workers](/guide/threads/#coop-coep).':
        'بناء متعدد سلاسل التنفيذ على خادم لا يرسل ترويسات العزل. تُضاف COOP/COEP؛ والتفاصيل في [سلاسل التنفيذ والعاملون](/guide/threads/#coop-coep).',
    'Mounting `/opfs/...` on the page thread. Use `initNative({ useWorker: true })`.':
        'تركيب `/opfs/...` على سلسلة تنفيذ الصفحة. ويُستخدم `initNative({ useWorker: true })`.',
    'OPFS is off: the default in `st` builds, or `fs: { opfs: false }`. Turn it on with `fs: { opfs: true }`, or write under `/memfs/...`.':
        'OPFS معطّل: وهو الافتراضي في عمليات بناء `st`، أو مع `fs: { opfs: false }`. ويُفعَّل باستخدام `fs: { opfs: true }`، أو تُكتب الملفات تحت `/memfs/...`.',
    'The C++ needed the network, a file under `/opfs`, a timer or a promise where it cannot wait: in a property, in `m.FS`, or in C++ that other C++ calls through JavaScript. Move that work into a function or a method that you `await`; see [C++ that waits](/reference/bindings/cpp/#jspi).':
        'احتاج كود C++\u200e إلى الشبكة أو إلى ملف تحت `/opfs` أو إلى مؤقّت أو إلى وعد حيث لا يمكنه الانتظار: في خاصية، أو في `m.FS`، أو في كود C++\u200e يستدعيه كود C++\u200e آخر عبر JavaScript. والحل نقل هذا العمل إلى دالة أو دالة عضو تُستدعى مع `await`؛ والتفاصيل في [كود C++\u200e الذي ينتظر](/reference/bindings/cpp/#jspi).',
    'They were written under `/memfs/`, which lasts for the session. Write them under `/opfs/<app>/` to keep them, in a worker with OPFS on; see [Files](/guide/files/).':
        'كُتبت تحت `/memfs/`، الذي يدوم طوال الجلسة فقط. وللاحتفاظ بها، تُكتب تحت `/opfs/<app>/`، في عامل مع تفعيل OPFS؛ والتفاصيل في [الملفات](/guide/files/).',
    'The wasm heap hit its ceiling. Raise `-sINITIAL_MEMORY` or `-sMAXIMUM_MEMORY`, or stream the input instead of holding it all. Memory grows by default, so this usually means the design holds too much at once.':
        'بلغت كومة (heap) ذاكرة wasm حدها الأقصى. يُرفع `-sINITIAL_MEMORY` أو `-sMAXIMUM_MEMORY`، أو يُقرأ الإدخال على شكل دفق بدلًا من الاحتفاظ به كله. والذاكرة تنمو افتراضيًا، لذا يعني هذا عادةً أن التصميم يحتفظ بالكثير دفعة واحدة.',
    'A [binding rule](/guide/cpp/#rules) is broken, or the call came before `initNative()` resolved. Check the rules first, then the order.':
        'خُرقت إحدى [قواعد الربط](/guide/cpp/#rules)، أو جاء الاستدعاء قبل اكتمال `initNative()`. تُراجع القواعد أولًا، ثم الترتيب.',
    "In worker mode, construction returned a promise. Write `const c = await new X(...)`, and set `dts: 'promise'`. A module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) needs the `await` everywhere.":
        "في وضع العامل، أعاد الإنشاء وعدًا. ويُكتب `const c = await new X(...)`، ويُعيَّن `dts: 'promise'`. والوحدة المربوطة بعلامة [`-sJSPI`](/reference/bindings/cpp/#jspi) تحتاج إلى `await` في كل مكان.",
    'Calls hang forever with useWorker: true': 'الاستدعاءات تتوقف إلى الأبد مع useWorker: true',
    'Either the worker never started (check the Network tab for the worker script), or the C++ in it is stuck in a loop (the Sources tab shows the worker).':
        'إما أن العامل لم يبدأ قط (يُتحقق من النص البرمجي للعامل في علامة التبويب «Network»)، أو أن كود C++\u200e داخله عالق في حلقة (تعرض علامة التبويب «Sources» العامل).',
    'Cross-cutting symptoms': 'أعراض مشتركة',
    '**The streaming compile fails.** `wasm streaming compile failed` means either the host serves `.wasm` as `application/octet-stream` instead of `application/wasm`, or `mt` and `st` builds got mixed: clean and rebuild after switching.':
        '**يفشل التحويل البرمجي المتدفق.** يعني `wasm streaming compile failed` إما أن الخادم يقدّم `.wasm` بالنوع `application/octet-stream` بدلًا من `application/wasm`، أو أن عمليات بناء `mt` و `st` اختلطت: يُنظَّف المشروع ويُعاد بناؤه بعد التبديل.',
    '**The build succeeds but produces nothing.** Check that `platforms` and `output` select a compatible target and that the command line selects it too.':
        '**ينجح البناء لكنه لا ينتج شيئًا.** يُتحقق من أن `platforms` و `output` يختاران هدفًا متوافقًا، وأن سطر الأوامر يختاره أيضًا.',
    '**Hot reload ignores a C++ change.** Restart the dev server, then check where `nativeDir` points: the plugins watch exactly those files.':
        '**إعادة التحميل الفوري (hot reload) تتجاهل تغييرًا في C++\u200e.** يُعاد تشغيل خادم التطوير، ثم يُتحقق من المكان الذي يشير إليه `nativeDir`: فالمكوّنات الإضافية تراقب تلك الملفات تحديدًا.',
    'When nothing above matches': 'حين لا يطابق شيء مما سبق',
    'Check the [prerequisites](/guide/quick-start/#prerequisites): most odd build failures are a missing tool.':
        'تُراجع [المتطلبات المسبقة](/guide/quick-start/#prerequisites): فمعظم حالات فشل البناء الغريبة سببها أداة مفقودة.',
    'Rerun the `crossbind` command with `DEBUG=1`: a failure prints its full error, stack and cause chain, which usually names the failing step.':
        'يُعاد تشغيل أمر `crossbind` مع `DEBUG=1`: فيطبع الفشل خطأه الكامل ومكدّسه وسلسلة أسبابه، التي تسمّي عادةً الخطوة الفاشلة.',
    'Reduce to the smallest reproducer: a fresh project with only the failing dependency.':
        'يُختصر إلى أصغر مثال يعيد إنتاج المشكلة: مشروع جديد لا يضم إلا التبعية الفاشلة.',
    'Search the error text in the source - error messages are unique enough to find where they are thrown.':
        'يُبحث عن نص الخطأ في المصدر، فرسائل الخطأ فريدة بما يكفي للعثور على مكان رميها.',
    'File an issue when the error comes from the toolchain itself rather than from your configuration or the upstream library.':
        'تُفتح مشكلة (issue) حين يأتي الخطأ من سلسلة الأدوات نفسها لا من إعداداتك أو من المكتبة الأصلية.',
};
