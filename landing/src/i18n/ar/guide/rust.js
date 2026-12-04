// The guide's "Rust" page (src/guide/pages/rust.js) in Arabic, keyed by its English.
export default {
    Rust: 'Rust',
    'Write Rust next to your C++ and import a .rs file from JavaScript, the way you import a header.':
        'يمكنك كتابة Rust بجوار كود C++\u200e واستيراد ملف \u200e.rs من JavaScript، كما يُستورد ملف الرأس.',
    'Rust binds the way a C++ header does: `struct`s, `impl` blocks and `pub fn`s become classes and functions, with no macros or glue to write. Write the file next to your other native sources and import it.':
        'يُتاح Rust في JavaScript كما يُتاح ملف رأس C++\u200e: تصبح `struct` وكتل `impl` و `pub fn` فئاتٍ ودوالّ، دون ماكروهات ولا كود لاصق يُكتب. ويُكتب الملف بجوار مصادرك الأصلية الأخرى ويُستورد.',
    Setup: 'الإعداد',
    'With the default Docker runner, builds for the web, Android, Linux and Windows need no Rust on your machine: cargo runs in the toolchain image. iOS and macOS builds run cargo on your Mac, as every build does under `RUNNER=LOCAL`, so those need `cargo` and the platform targets. Unchanged code does not rebuild.':
        'مع مشغّل Docker الافتراضي، لا تحتاج عمليات البناء للويب و Android و Linux و Windows إلى Rust على جهازك: إذ يعمل cargo داخل صورة سلسلة الأدوات. أما عمليات بناء iOS و macOS فتشغّل cargo على جهاز Mac لديك، كما يفعل كل بناء مع `RUNNER=LOCAL`، لذا تحتاج إلى `cargo` وأهداف المنصات. ولا يُعاد بناء الكود الذي لم يتغير.',
    'The binding layer is one dev dependency. The Vite, Rollup, Webpack and React Native plugins already bring it, so most projects have it:':
        'طبقة الربط تبعية تطوير واحدة. وتجلبها المكوّنات الإضافية لأدوات Vite و Rollup و Webpack و React Native بالفعل، لذا تتوفر في معظم المشروعات:',
    'Two limits': 'قيدان',
    "`platform: 'wasi'` skips Rust: there is no `wasm32-wasip3` Rust target yet. And under `RUNNER=LOCAL`, the wasm `mt` runtime needs a std built with atomics: with the pinned `rustc`, crossbind downloads one; with any other, it rebuilds std on nightly, which needs `rustup toolchain install nightly --component rust-src` once.":
        "يتخطى `platform: 'wasi'` لغة Rust: إذ لا يوجد هدف Rust باسم `wasm32-wasip3` بعد. ومع `RUNNER=LOCAL`، يحتاج وقت تشغيل wasm من نوع `mt` إلى مكتبة std مبنية مع العمليات الذرية (atomics): ومع `rustc` المثبَّت الإصدار، ينزّل crossbind واحدة؛ ومع أي إصدار آخر، يعيد بناء std على nightly، وهو ما يتطلب تشغيل `rustup toolchain install nightly --component rust-src` مرة واحدة.",
    'Import a .rs file': 'استيراد ملف \u200e.rs',
    'Write Rust next to your C++ in `src/native` and import the file like a header:':
        'يُكتب Rust بجوار كود C++\u200e في `src/native`، ويُستورد الملف كما يُستورد ملف الرأس:',
    "The bridge reads that file's public items. Crates the file uses go in `packages.cargo` in `crossbind.config.js`, the same map that lets you import a crate directly ([crates.io](/guide/crates-io/)):":
        'يقرأ الجسر العناصر العامة في ذلك الملف. وتوضع حزم crate التي يستخدمها الملف في `packages.cargo` ضمن `crossbind.config.js`، وهي الخريطة نفسها التي تتيح استيراد حزمة crate مباشرةً ([crates.io](/guide/crates-io/)):',
    'What plain Rust maps to': 'ما يقابله كود Rust العادي',
    JavaScript: 'JavaScript',
    '`struct` + `impl` methods': '`struct` + دوال `impl`',
    'class with methods (`Type::new` becomes the constructor)': 'فئة بدوالها (يصبح `Type::new` الدالة الإنشائية)',
    '`&str` / `&String` parameters, `String` returns': 'مُعامِلات `&str` / `&String`، وإرجاع `String`',
    strings: 'سلاسل نصية',
    '`i32` / `f64` / `bool`': '`i32` / `f64` / `bool`',
    'number / boolean': 'عدد / قيمة منطقية',
    '`i64` / `u64`': '`i64` / `u64`',
    '`BigInt`, both directions': '`BigInt`، في الاتجاهين',
    '`null` / `undefined` ↔ `None`': '`null` / `undefined` ↔ `None`',
    '`Result<T, E>` returns': 'إرجاع `Result<T, E>`',
    'throws an `Error` on `Err`': 'يرمي `Error` عند `Err`',
    'free `pub fn`': '`pub fn` حرة',
    'plain exported function': 'دالة مصدَّرة عادية',
    '`&OtherClass` parameters': 'مُعامِلات `&OtherClass`',
    "pass the other class's instance": 'يُمرَّر مثيل الفئة الأخرى',
    'real JS values, deep-copied at the boundary': 'قيم JS حقيقية، تُنسخ نسخًا عميقًا عند الحد الفاصل',
    'shared ownership across several JS handles': 'ملكية مشتركة بين عدة مقابض JS',
    '`embind_rs::JsValue` / `JsFunction`': '`embind_rs::JsValue` / `JsFunction`',
    'live JS values by identity, and callbacks into JS': 'قيم JS حية بهويتها، ودوال رد نداء إلى JS',
    'Slices, collections, serde types and `std::io` streams are in the [full table](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). A function the bridge cannot carry, such as one with more than six parameters (seven for `new`), is left out.':
        'أما slice والمجموعات وأنواع serde ودفقات `std::io` ففي [الجدول الكامل](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). والدالة التي لا يستطيع الجسر حملها، كتلك التي لها أكثر من ستة مُعامِلات (أو سبعة في حالة `new`)، تُستبعد.',
    'JsValue and JsFunction need a synchronous runtime': 'يحتاج JsValue و JsFunction إلى وقت تشغيل متزامن',
    'They work on React Native, in a Node.js addon, and in wasm `st` on the page thread (`useWorker: false` in a browser). Behind a worker, the browser default, use `serde_json::Value`: functions cannot cross and identity is lost.':
        'يعملان على React Native، وفي إضافة Node.js، وفي wasm من نوع `st` على سلسلة تنفيذ الصفحة (`useWorker: false` في المتصفح). وخلف عامل، وهو الافتراضي في المتصفح، يُستخدم `serde_json::Value`: إذ لا تستطيع الدوال العبور، وتضيع الهوية.',
    "A panic reaches JavaScript as an `Error` with the panic message. Treat it as a crash: on wasm the instance is unusable afterwards, so start a fresh module. A wasm build that links Rust gets a 1 MiB stack instead of Emscripten's 64 KiB; for more, set `-sSTACK_SIZE` in `targetSpecs` `binary.emccFlags`.":
        'يصل الذعر (panic) إلى JavaScript كخطأ `Error` يحمل رسالة الذعر. ويُعامَل كتعطل: فعلى wasm يصبح المثيل غير قابل للاستخدام بعده، لذا تُبدأ وحدة جديدة. ويحصل بناء wasm الذي يربط Rust على مكدّس بحجم 1\u00a0MiB بدلًا من 64\u00a0KiB في Emscripten؛ ولحجم أكبر، يُعيَّن `-sSTACK_SIZE` في `binary.emccFlags` ضمن `targetSpecs`.',
    'To ship Rust for other projects to install, publish the crate as a package: see [Publishing packages](/guide/publishing/#rust).':
        'ولتوفير Rust لمشروعات أخرى تثبّته، تُنشر حزمة crate كحزمة: والتفاصيل في [نشر الحزم](/guide/publishing/#rust).',
    TypeScript: 'TypeScript',
    'A `.rs` import is typed like a header, through `@crossbind/typescript-config`; set it up as in [Runtime API](/guide/runtime-api/#types).':
        'يحصل استيراد `.rs` على أنواعه كما يحصل ملف الرأس، عبر `@crossbind/typescript-config`؛ ويُعدّ كما في [Runtime API](/guide/runtime-api/#types).',
};
