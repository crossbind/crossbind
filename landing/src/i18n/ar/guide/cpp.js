// The guide's "C++" page (src/guide/pages/cpp.js) in Arabic, keyed by its English.
export default {
    'C++': 'C++\u200e',
    'The subset of C++ that binds automatically, the type table, and how to wrap the rest.':
        'الجزء من C++\u200e الذي يُتاح في JavaScript تلقائيًا، وجدول الأنواع، وكيف يُغلَّف الباقي.',
    'There are no binding macros to write: the generator reads your header and writes the bridge. It handles a subset of C++. Inside it everything binds; outside it, wrap the API in something that does.':
        'لا توجد ماكروهات ربط يلزم كتابتها: يقرأ المولِّد ملف الرأس لديك ويكتب الجسر. ويتعامل مع جزء من C++\u200e. فكل ما بداخله يُتاح في JavaScript؛ وما خارجه، تُغلَّف واجهة API الخاصة به في شيء يُتاح.',
    'The rules': 'القواعد',
    'The public surface belongs in the header': 'الواجهة العامة مكانها ملف الرأس',
    'The binder reads only headers: a class defined only in the `.cpp`, an anonymous namespace around the API or a file-scope `static` function is invisible to it. Public members bind; private ones do not.':
        'لا تقرأ أداة الربط إلا ملفات الرأس: فالفئة المعرّفة في `.cpp` وحده، أو مساحة الاسم المجهولة حول واجهة API، أو الدالة `static` على مستوى الملف، لا تراها. وتُتاح الأعضاء العامة في JavaScript؛ أما الخاصة فلا.',
    'A class binds with its first base': 'تُتاح الفئة مع أول فئة أساسية لها',
    'Single-base inheritance works, `virtual` methods included. A class with several bases still binds, but with its first base only: the members of the others are missing in JavaScript, and the object is not accepted where another base is expected. For such a member, give the class a method of its own that calls it, or use composition.':
        'تعمل الوراثة من فئة أساسية واحدة، بما في ذلك الدوال `virtual`. والفئة ذات الفئات الأساسية المتعددة تُتاح رغم ذلك، لكن مع أول فئة أساسية فقط: فأعضاء الفئات الأخرى غائبة في JavaScript، ولا يُقبل الكائن حيث تُتوقع فئة أساسية أخرى. ولمثل هذا العضو، يمكن إعطاء الفئة دالة خاصة بها تستدعيه، أو استخدام التركيب (composition).',
    'Templates bind through a plain class or function': 'تُتاح القوالب عبر فئة أو دالة عادية',
    'A template does not bind, and an explicit instantiation or an alias does not change that. Put a plain class or function over the instantiation you want in JavaScript:':
        'لا يُتاح القالب (template) في JavaScript، ولا يغيّر ذلك إنشاء نسخة صريح (explicit instantiation) أو اسم مستعار. ويمكن وضع فئة أو دالة عادية فوق النسخة المطلوبة في JavaScript:',
    'To bind `Buffer<int>` itself under a name, register it by hand: [the escape hatch](#escape).':
        'ولإتاحة `Buffer<int>` نفسه في JavaScript باسم ما، يُسجَّل يدويًا: [المخرج الاحتياطي](#escape).',
    'Overloads differ by argument count': 'يتميز التحميل الزائد بعدد الوسائط',
    'A call reaches the overload that takes as many arguments as it passes. Of two overloads with the same count the first one declared binds, and the build prints `embind cannot bind another overload of …, ignored.` for the other: give it another name.':
        'يصل الاستدعاء إلى النسخة المحمّلة التي تأخذ عدد الوسائط نفسه الذي يمرره. ومن نسختين بالعدد نفسه تُتاح الأولى المعلنة، ويطبع البناء `embind cannot bind another overload of …, ignored.` للأخرى: ويمكن إعطاؤها اسمًا آخر.',
    'Fields are properties': 'الحقول خصائص',
    'Public fields of numbers, `bool` and `std::string`, in a class or a C struct, read and write as properties. Fields of vector, `shared_ptr` or class type need accessor methods, and arrays are not bound.':
        'تُقرأ الحقول العامة من الأعداد و `bool` و `std::string`، في فئة أو بنية C، وتُكتب كخصائص. أما حقول المتجهات أو `shared_ptr` أو أنواع الفئات فتحتاج إلى دوال وصول، ولا تُتاح المصفوفات.',
    'Three static names are taken': 'ثلاثة أسماء ثابتة محجوزة',
    'A JavaScript class is a function, which already has `length`, `name` and `prototype`. A static method with one of those names is skipped, and the build says so: `Static method length cannot become a property of a JavaScript class, skipped.` Give it another name in a wrapper.':
        'الفئة في JavaScript دالة، ولها أصلًا `length` و `name` و `prototype`. لذا تُتخطى الدالة الثابتة (static) التي تحمل أحد هذه الأسماء، ويذكر البناء ذلك: `Static method length cannot become a property of a JavaScript class, skipped.` ويُرجى منحها اسمًا آخر في غلاف.',
    'unique_ptr parameters': 'مُعامِلات unique_ptr',
    'A function may return a `std::unique_ptr`: JavaScript gets the object and owns it. A function, method or constructor that takes one is left out, and the build prints a line for it: the call would destroy the object the JavaScript handle still holds. Take a reference, or a `std::shared_ptr` when C++ keeps the object.':
        'يمكن للدالة أن تعيد `std::unique_ptr`: فيحصل JavaScript على الكائن ويملكه. أما الدالة أو الدالة العضو أو الدالة الإنشائية التي تأخذه فتُستبعد، ويطبع البناء سطرًا عنها: لأن الاستدعاء سيدمّر الكائن الذي لا يزال مقبض JavaScript يحمله. ويمكن أخذ مرجع (reference) بدلًا من ذلك، أو `std::shared_ptr` حين يحتفظ C++\u200e بالكائن.',
    'Primitive types': 'الأنواع الأولية',
    JavaScript: 'JavaScript',
    '`true` / `false`': '`true` / `false`',
    '`char`, `short`, `int` and unsigned forms': '`char` و `short` و `int` وصيغها غير الموقّعة',
    'a `char` parameter also takes a one-character string': 'يقبل مُعامِل `char` أيضًا سلسلة نصية من حرف واحد',
    'takes a `BigInt` or a safe-integer `Number`': 'يقبل `BigInt` أو `Number` ضمن نطاق الأعداد الصحيحة الآمنة',
    '`Number` on wasm32, `BigInt` on React Native': '`Number` على wasm32، و `BigInt` على React Native',
    'see [pointers](#pointers)': 'التفاصيل في [المؤشرات](#pointers)',
    'the value, or `null` when empty; a parameter also takes `undefined`':
        'القيمة، أو `null` إذا كانت فارغة؛ ويقبل المُعامِل أيضًا `undefined`',
    "C++17; may be left out as a function's last argument. `T` is a type a [vector](#containers) holds":
        'C++17؛ ويمكن حذفه إذا كان آخر وسيط للدالة. و `T` نوع يحمله [المتجه](#containers)',
    anything: 'أي شيء',
    'the untyped escape hatch': 'المخرج الاحتياطي غير محدد النوع',
    'An argument of the wrong type throws a `TypeError` instead of crossing as 0. An enum parameter takes a member of the enum or its number.':
        'الوسيط من نوع خاطئ يرمي `TypeError` بدلًا من أن يعبر كقيمة 0. ويقبل مُعامِل التعداد عضوًا من التعداد أو رقمه.',
    'Vectors, maps and enums': 'المتجهات والخرائط والتعدادات',
    'Vectors bind under generated names: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` and `VectorString`. A vector of objects is a `std::vector<std::shared_ptr<MyClass>>`, which becomes `VectorMyClass`; a vector of a class by value does not bind.':
        'تُتاح المتجهات بأسماء مولَّدة: `VectorChar` و `VectorUChar` و `VectorShort` و `VectorInt` و `VectorInt64` و `VectorFloat` و `VectorDouble` و `VectorString`. ومتجه الكائنات هو `std::vector<std::shared_ptr<MyClass>>`، الذي يصبح `VectorMyClass`؛ أما متجه فئة بالقيمة فلا يُتاح.',
    'To work with plain arrays, convert with two module helpers:':
        'وللعمل بمصفوفات عادية، يكون التحويل بدالتين مساعدتين في الوحدة:',
    'Maps bind the same way (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Enums, `enum` and `enum class` alike, arrive as objects keyed by their member names.':
        'وتُتاح الخرائط بالطريقة نفسها (`MapIntInt` و `MapStringString` و `MapStringInt` و `MapIntString`). وتصل التعدادات، `enum` و `enum class` على السواء، ككائنات مفاتيحها أسماء أعضائها.',
    'A function over another type (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, a vector of `bool` or of vectors) still binds, and throws when called: `Cannot call … due to unbound types`. Return a struct or one of the containers above, or register the type [by hand](#escape).':
        'الدالة التي تتعامل مع نوع آخر (`std::pair` أو `std::tuple` أو `std::array` أو `std::set` أو `std::unordered_map` أو `std::variant`، أو متجه من `bool` أو من متجهات) تُتاح رغم ذلك، وترمي خطأً عند استدعائها: `Cannot call … due to unbound types`. ويمكن إعادة بنية أو إحدى الحاويات أعلاه، أو تسجيل النوع [يدويًا](#escape).',
    'Worker mode returns arrays': 'وضع العامل يعيد مصفوفات',
    'In worker mode a returned `std::vector` arrives as a plain array instead of a vector. `m.toArray()` takes both, so code that uses it works either way.':
        'في وضع العامل يصل `std::vector` المُعاد كمصفوفة عادية بدلًا من متجه. ويقبل `m.toArray()` الاثنين، فيعمل الكود الذي يستخدمه في الحالتين.',
    Pointers: 'المؤشرات',
    'Raw pointers bind. What cannot become an object crosses as a handle: an opaque `NativePointer` that holds the address and owns what crossbind allocated for it.':
        'تُتاح المؤشرات الخام. وما لا يمكن أن يصبح كائنًا يعبر كمقبض (handle): `NativePointer` معتم يحمل العنوان ويملك ما خصصه crossbind له.',
    '`const char *` parameter': 'مُعامِل `const char *`',
    'a string, a handle or `null`': 'سلسلة نصية أو مقبض أو `null`',
    '`const char *` return': 'إرجاع `const char *`',
    'a string or `null`': 'سلسلة نصية أو `null`',
    '`char *`, `void *`, `T **`, pointers to numbers': '`char *` و `void *` و `T **`، والمؤشرات إلى الأعداد',
    'a handle': 'مقبض',
    '`T *` to a class or struct the header binds': '`T *` إلى فئة أو بنية يتيحها ملف الرأس',
    'an instance': 'مثيل',
    '`T *` to a type the header only declares (`sqlite3`, `PJ`)':
        '`T *` إلى نوع يعلنه ملف الرأس فقط (`sqlite3` و `PJ`)',
    '`int &`, `double &`, `std::string &` out-parameters': 'مُعامِلات الإخراج `int &` و `double &` و `std::string &`',
    'a handle from `allocPointer` or `allocString`, read back afterwards':
        'مقبض من `allocPointer` أو `allocString`، يُقرأ بعد ذلك',
    'function pointer': 'مؤشر دالة',
    'a JavaScript function, a handle or `null`': 'دالة JavaScript أو مقبض أو `null`',
    'Every module that binds a pointer also exports helpers to make and read handles: `cstring` and `readCString`, `allocBuffer` and `allocPointer` (zero-filled), `allocString` and `readString`, `readNumberAt` and `writeNumberAt`, `readPointerAt` and `writePointerAt`, `readBuffer` (a `Uint8Array` copy) and `writeBuffer`, and `releaseCallback`.':
        'وكل وحدة تتيح مؤشرًا تصدّر أيضًا دوال مساعدة لصنع المقابض وقراءتها: `cstring` و `readCString`، و `allocBuffer` و `allocPointer` (مملوءة بالأصفار)، و `allocString` و `readString`، و `readNumberAt` و `writeNumberAt`، و `readPointerAt` و `writePointerAt`، و `readBuffer` (نسخة `Uint8Array`) و `writeBuffer`، و `releaseCallback`.',
    "Only `const char *` converts to a string. A `char *` result is memory the library hands over: it stays a handle you read and then free the library's way. A string passed for a `const char *` lives only for the call; if C keeps the pointer, pass a `cstring` handle and keep it until C is done.":
        'لا يتحول إلى سلسلة نصية إلا `const char *`. أما نتيجة `char *` فذاكرة تسلّمها المكتبة: وتبقى مقبضًا يُقرأ ثم يُحرَّر بطريقة المكتبة. والسلسلة النصية الممرَّرة مكان `const char *` لا تعيش إلا طوال الاستدعاء؛ وإذا احتفظ C بالمؤشر، يُمرَّر مقبض `cstring` ويُحتفظ به حتى ينتهي C منه.',
    'A JavaScript function passed for a function pointer holds a slot in the module until `releaseCallback(fn)` frees it. With `useWorker: true`, handles are proxies and JavaScript functions cannot cross into the worker.':
        'دالة JavaScript الممرَّرة مكان مؤشر دالة تشغل خانة في الوحدة حتى يحررها `releaseCallback(fn)`. ومع `useWorker: true`، تكون المقابض وكلاء (proxies)، ولا تستطيع دوال JavaScript العبور إلى العامل.',
    'Constants and macros': 'الثوابت والماكروهات',
    'A `#define` with a number, character, string or boolean value, and a `const` or `constexpr` global of those types, bind as module constants. Only the names you import bind, so thousands of macros cost nothing until you use one:':
        'يُتاح `#define` ذو القيمة العددية أو الحرفية أو النصية أو المنطقية، والمتغير العام `const` أو `constexpr` من هذه الأنواع، كثوابت في الوحدة. ولا تُتاح إلا الأسماء المستوردة، فلا تكلّف آلاف الماكروهات شيئًا حتى يُستخدم أحدها:',
    'A function-like macro that calls one bound function, a macro that renames one, a variadic function and a mutable global bind as well, but only when you name them in an `import { ... }`; `import * as` reaches none of them. Details: [C++ types](/reference/bindings/cpp/).':
        'ويُتاح أيضًا الماكرو الشبيه بالدالة الذي يستدعي دالة واحدة متاحة، والماكرو الذي يعيد تسمية دالة، والدالة متغيّرة عدد الوسائط، والمتغير العام القابل للتغيير، لكن فقط حين تُذكر أسماؤها في `import { ... }`؛ ولا يصل `import * as` إلى أي منها. التفاصيل: [أنواع C++\u200e](/reference/bindings/cpp/).',
    'What a library header binds': 'ما يتيحه ملف رأس المكتبة',
    "Your own headers bind every function and class. A dependency's header (one of crossbind's [libraries](/guide/prebuilt-libraries/) or a [ConanCenter](/guide/conan/) package) binds its enums, the functions you import and the classes they reach, with their bases. What nothing you import reaches is left out, and so is the library code only it uses.":
        'تتيح ملفات الرأس الخاصة بك كل دالة وكل فئة. أما ملف رأس التبعية (إحدى [مكتبات crossbind](/guide/prebuilt-libraries/) أو حزمة من [ConanCenter](/guide/conan/)) فيتيح تعداداته، والدوال المستوردة، والفئات التي تصل إليها، مع فئاتها الأساسية. وما لا يصل إليه أي شيء مستورد يُستبعد، وكذلك كود المكتبة الذي لا يستخدمه إلا هو.',
    "`import * as`, `import()`, `require`, a bare `import 'x.h'` and an import of `initNative` alone bind the whole header. Otherwise a function you call through the module object (`m.GDALVersionInfo()`) still needs a named import; without one the call fails with `m.GDALVersionInfo is not a function`. Dev servers bind a newly imported function when you save the file.":
        "تتيح `import * as` و `import()` و `require`، و `import 'x.h'` المجرد، واستيراد `initNative` وحده، ملف الرأس كاملًا. وفي غير ذلك تحتاج الدالة التي تُستدعى عبر كائن الوحدة (`m.GDALVersionInfo()`) إلى استيراد مسمّى؛ ودونه يفشل الاستدعاء بالخطأ `m.GDALVersionInfo is not a function`. وتتيح خوادم التطوير الدالة المستوردة حديثًا عند حفظ الملف.",
    Exceptions: 'الاستثناءات',
    'Report a failure by throwing in C++ and catching in JavaScript, rather than with status codes or out-parameters.':
        'يُبلَّغ عن الفشل برمي استثناء في C++\u200e والتقاطه في JavaScript، بدلًا من رموز الحالة أو مُعامِلات الإخراج.',
    'On wasm the message is `"<type>: <what()>"`, with the halves also available as `e.cppType` and `e.cppMessage`. On React Native (JSI) and in a Node-API addon it is the plain `what()` text.':
        'على wasm تكون الرسالة `"<type>: <what()>"`، ويتاح نصفاها أيضًا في `e.cppType` و `e.cppMessage`. وعلى React Native (JSI)\u200e وفي إضافة Node-API تكون نص `what()` وحده.',
    Memory: 'الذاكرة',
    'A handle frees only what crossbind allocated for it. When objects are freed, and when to call `.delete()`: [Object lifetime](/guide/object-lifetime/).':
        'لا يحرر المقبض إلا ما خصصه crossbind له. ومتى تُحرَّر الكائنات، ومتى يُستدعى `.delete()`: [مدة بقاء الكائن](/guide/object-lifetime/).',
    'Wrapping what does not fit': 'تغليف ما لا يناسب',
    'For a library full of templates, multiple inheritance or pointer-heavy calls, put a clean class in front of it. The wrapper binds; the upstream type stays inside it.':
        'للمكتبة المليئة بالقوالب أو الوراثة المتعددة أو الاستدعاءات كثيرة المؤشرات، يمكن وضع فئة نظيفة أمامها. فيُتاح الغلاف في JavaScript، ويبقى نوع المشروع الأصلي داخله.',
    'An app keeps its wrappers in `src/native`. A published package carries its own, so everyone who installs it gets them.':
        'يحتفظ التطبيق بأغلفته في `src/native`. وتحمل الحزمة المنشورة أغلفتها الخاصة، فيحصل عليها كل من يثبّتها.',
    TypeScript: 'TypeScript',
    "Types for every header and Rust import are generated under `.crossbind/`. Setting them up, and `dts: 'promise'` for worker mode: [Runtime API](/reference/js/init-native/#types).":
        "تُولَّد الأنواع لكل ملف رأس وكل استيراد Rust في `.crossbind/`. وطريقة إعدادها، و `dts: 'promise'` لوضع العامل: [Runtime API](/reference/js/init-native/#types).",
    'The escape hatch': 'المخرج الاحتياطي',
    'When neither the rules nor a wrapper fit, hand-write a SWIG interface file next to the header. It binds a template instance under a name, registers a container the generator does not cover, or adds a method a class lacks: see [Custom bindings](/guide/custom-bindings/).':
        'حين لا تناسب القواعد ولا الغلاف، يُكتب ملف واجهة SWIG يدويًا بجوار ملف الرأس. فهو يتيح مثيل قالب باسم ما، أو يسجّل حاوية لا يغطيها المولِّد، أو يضيف دالة تفتقدها الفئة: والتفاصيل في [طبقات الربط المخصصة](/guide/custom-bindings/).',
    Note: 'ملاحظة',
};
