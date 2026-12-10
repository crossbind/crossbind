// The guide's "Object lifetime" page (src/guide/pages/object-lifetime.js) in Arabic, keyed by its English.
export default {
    'Object lifetime': 'مدة بقاء الكائن',
    'When the C++ and Rust objects JavaScript holds are freed, when to free one yourself, and what stays for C++ to free.':
        'متى تُحرَّر كائنات C++\u200e و Rust التي تحملها JavaScript، ومتى يُحرَّر أحدها يدويًا، وما يبقى على C++\u200e تحريره.',
    "An object crossbind hands to JavaScript is freed when the garbage collector reclaims its last handle, and `.delete()` frees it at once. Most objects need nothing more: call `.delete()` for the few that hold a lot of memory or a resource, and free what a library returns through a raw pointer with the library's own function.":
        'يُحرَّر الكائن الذي يسلّمه crossbind إلى JavaScript حين يستعيد جامع المهملات آخر مقبض (handle) له، ويحرّره `.delete()` فورًا. ومعظم الكائنات لا تحتاج إلى أكثر من ذلك: يُستدعى `.delete()` للقليل منها الذي يحمل قدرًا كبيرًا من الذاكرة أو موردًا، ويُحرَّر ما تعيده المكتبة عبر مؤشر (pointer) خام بالدالة الخاصة بالمكتبة نفسها.',
    'What the collector frees': 'ما يحرّره جامع المهملات',
    'Where the runtime has `FinalizationRegistry` (browsers, on the page thread and in a worker; Node.js, in wasm and Node-API builds; React Native 0.88 and later), the collector frees:':
        'حيث تتوفر `FinalizationRegistry` في بيئة التشغيل (المتصفحات، على سلسلة تنفيذ الصفحة وفي العامل؛ و Node.js، في عمليات بناء wasm و Node-API؛ و React Native 0.88 وما بعده)، يحرّر جامع المهملات:',
    'an instance of a C++ class made with `new`, which C++ holds through a `std::shared_ptr`;':
        'مثيل فئة C++\u200e المُنشأ باستخدام `new`، الذي يحمله C++\u200e عبر `std::shared_ptr`؛',
    'a value a function or a method returns, a struct, a class or a `std::vector`, which crosses as a copy;':
        'القيمة التي تعيدها دالة عادية أو دالة فئة، سواء كانت بنية (struct) أو فئة أو `std::vector`، والتي تعبر كنسخة؛',
    'a vector `toVector` builds, and an instance of a Rust struct made with `new`;':
        'المتجه الذي يبنيه `toVector`، ومثيل بنية Rust المُنشأ باستخدام `new`؛',
    "in worker mode, the worker's object behind each handle the main thread lets go of. A vector the worker returns arrives as a plain array, and its C++ copy is freed as it crosses.":
        'في وضع العامل، كائن العامل الذي يقف خلف كل مقبض تتخلى عنه سلسلة التنفيذ الرئيسية. ويصل المتجه الذي يعيده العامل كمصفوفة عادية، وتُحرَّر نسخة C++\u200e منه أثناء عبوره.',
    "The collector runs when it chooses, and it weighs only a handle's small JavaScript object, not the C++ memory behind it. Call `.delete()` on an object that holds a lot of memory or a resource, and on objects made in a loop; the handle cannot be used after it. On React Native before 0.88, whose Hermes engine has no `FinalizationRegistry`, `.delete()` is the only way to free an object.":
        'يعمل جامع المهملات متى شاء، ولا يحسب إلا كائن JavaScript الصغير الخاص بالمقبض، لا ذاكرة C++\u200e التي خلفه. يُستدعى `.delete()` على الكائن الذي يحمل قدرًا كبيرًا من الذاكرة أو موردًا، وعلى الكائنات المنشأة داخل حلقة؛ ولا يمكن استخدام المقبض بعده. وفي React Native قبل 0.88، الذي لا يملك محرك Hermes فيه `FinalizationRegistry`، يكون `.delete()` الطريقة الوحيدة لتحرير كائن.',
    'What stays with C++': 'ما يبقى على عاتق C++\u200e',
    "An object a function returns through a raw pointer (`T *`): the instance points at it and frees nothing, and nor does a `NativePointer` handle for memory a library returns ([rule 1](/reference/bindings/cpp/#1-pointers-cross-as-handles-const-char-as-strings)). Free that memory with the library's own function. A handle does free what crossbind allocated for it (`allocBuffer`, `allocPointer`, `allocString`, `cstring`).":
        'الكائن الذي تعيده دالة عبر مؤشر خام (`T *`): يشير إليه المثيل ولا يحرّر شيئًا، وكذلك مقبض `NativePointer` لذاكرة تعيدها مكتبة ([القاعدة 1](/reference/bindings/cpp/#1-pointers-cross-as-handles-const-char-as-strings)). تُحرَّر تلك الذاكرة بالدالة الخاصة بالمكتبة نفسها. أما ما خصصه crossbind للمقبض فيحرّره المقبض فعلًا (`allocBuffer` و `allocPointer` و `allocString` و `cstring`).',
    'An object C++ keeps: a C++ function that stores an object it gets from JavaScript takes it as a `std::shared_ptr`, or the object goes when JavaScript lets go of it.':
        'الكائن الذي يحتفظ به C++\u200e: دالة C++\u200e التي تخزّن كائنًا تتلقاه من JavaScript تأخذه على شكل `std::shared_ptr`، وإلا فيزول الكائن حين تتخلى عنه JavaScript.',
    'The handle a mutable global arrives as ([rule 10](/reference/bindings/cpp/#10-macros-variadic-functions-and-mutable-globals-bind-when-the-app-imports-them-by-name)): the module keeps it while it runs, so letting go of it frees nothing.':
        'المقبض الذي يصل على شكله المتغير العام القابل للتغيير ([القاعدة 10](/reference/bindings/cpp/#10-macros-variadic-functions-and-mutable-globals-bind-when-the-app-imports-them-by-name)): تحتفظ به الوحدة ما دامت تعمل، لذا لا يحرّر التخلي عنه شيئًا.',
    'Pointers into an object': 'المؤشرات إلى داخل الكائن',
    "A pointer a method or a field hands out can point into the object it came from: a raw pointer or a reference to an object that cannot be copied, a member behind a `std::unique_ptr`, the object itself from a fluent call, or a `NativePointer` into its memory. The pointer's handle keeps that object alive, so the object goes once nothing reaches either handle, and `.delete()` on the object's own handle frees it only after the pointer's handle goes too:":
        'المؤشر الذي تسلّمه دالة أو حقل قد يشير إلى داخل الكائن الذي جاء منه: مؤشر خام أو مرجع إلى كائن لا يمكن نسخه، أو عضو خلف `std::unique_ptr`، أو الكائن نفسه من استدعاء متسلسل (fluent)، أو `NativePointer` إلى ذاكرته. ويُبقي مقبض المؤشر ذلك الكائن حيًا، لذا يزول الكائن حين لا يصل شيء إلى أيٍّ من المقبضين، ولا يحرّره `.delete()` على مقبض الكائن نفسه إلا بعد زوال مقبض المؤشر أيضًا:',
    'A pointer a free function or a static method returns keeps nothing alive: hold the object it points into for as long as you use the pointer.':
        'المؤشر الذي تعيده دالة حرة أو دالة ثابتة (static) لا يُبقي شيئًا حيًا: يُرجى الاحتفاظ بالكائن الذي يشير إليه طوال مدة استخدام المؤشر.',
    'Files, sockets and other resources': 'الملفات والمقابس والموارد الأخرى',
    'A C++ class that wraps a file, a GPU buffer or a socket releases it in its destructor (RAII), so `.delete()` closes it at once:':
        'فئة C++\u200e التي تغلّف ملفًا أو مخزنًا مؤقتًا في GPU أو مقبسًا تحرّره في دالتها الهادمة (RAII)، لذا يغلقه `.delete()` فورًا:',
    'Reference cycles': 'الدورات المرجعية',
    "Handles follow JavaScript's rules. A handle of a C++ `shared_ptr` held by a closure that the same object keeps makes a cycle the collector does not break: capture no such handle in a long-lived closure, or break the cycle when you are done. The full rules of pointers and handles: [C++ types](/reference/bindings/cpp/).":
        'تتبع المقابض قواعد JavaScript. فمقبض `shared_ptr` في C++\u200e يحمله إغلاق (closure) يحتفظ به الكائن نفسه يصنع دورة لا يكسرها جامع المهملات: يُرجى عدم التقاط مقبض كهذا في إغلاق طويل العمر، أو كسر الدورة عند الانتهاء. والقواعد الكاملة للمؤشرات والمقابض: [أنواع C++\u200e](/reference/bindings/cpp/).',
};
