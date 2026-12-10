// The guide's "Custom bindings" page (src/guide/pages/custom-bindings.js) in Arabic, keyed by its English.
export default {
    'Custom bindings': 'طبقات الربط المخصصة',
    'Write a SWIG interface by hand where the generated one is not enough: type mappings, a template registered by hand, a method a class lacks.':
        'كتابة واجهة SWIG يدويًا حيث لا تكفي الواجهة المولَّدة: تعيينات الأنواع، وقالب يُسجَّل يدويًا، ودالة تفتقدها الفئة.',
    'crossbind generates a SWIG `.i` interface for every header it binds. Write one by hand only when the generated one is not enough; for anything else a [C++ wrapper](/guide/cpp/#wrapper) is easier to reason about, and does not drift when SWIG changes.':
        'يولّد crossbind واجهة SWIG بصيغة `.i` لكل ملف رأس يتيحه. ولا تُكتب واجهة يدويًا إلا حين لا تكفي الواجهة المولَّدة؛ ففي غير ذلك يكون [غلاف C++\u200e](/guide/cpp/#wrapper) أسهل في الفهم، ولا ينحرف عند تغيّر SWIG.',
    'When to write one': 'متى تُكتب واجهة يدويًا',
    'Write your own `.i` for one of these:': 'يُكتب ملف `.i` خاص في إحدى هذه الحالات:',
    '**Type mappings** with `%typemap`, as turning an unusual upstream type into one JavaScript takes.':
        '**تعيينات الأنواع** باستخدام `%typemap`، مثل تحويل نوع غير مألوف من المشروع الأصلي إلى نوع تقبله JavaScript.',
    '**Some names only:** a header has 100 and you want 10, while a generated `.i` binds them all.':
        '**بعض الأسماء فقط:** في ملف الرأس 100 اسم والمطلوب 10 منها، بينما يتيح ملف `.i` المولَّد جميعها.',
    '**Renaming** with `%rename`, for a C++ name that is a reserved word in JavaScript, or a more idiomatic one.':
        '**إعادة التسمية** باستخدام `%rename`، لاسم في C++\u200e هو كلمة محجوزة في JavaScript، أو لاسم أكثر ملاءمة لأسلوب JavaScript.',
    "**Leaving members out** with `%ignore`: a declaration the library never defines, or a member you do not want bound, in a header you cannot change. For whole names, cpp's `ignoredDeclarations` does the same without a `.i` file ([cpp()](/reference/extension-options/cpp/)).":
        '**استبعاد الأعضاء** باستخدام `%ignore`: تصريح لا تعرّفه المكتبة أبدًا، أو عضو لا يُراد إتاحته، في ملف رأس لا يمكن تغييره. وللأسماء الكاملة، يؤدي الخيار `ignoredDeclarations` في cpp الأمر نفسه دون ملف `.i` ([cpp()\u200e](/reference/extension-options/cpp/))\u200e.',
    '**Directors**, for polymorphism across the two languages (rare).':
        '**الموجّهات (directors)**، لتعدد الأشكال عبر اللغتين (نادرًا).',
    '**A type the generator leaves out**, as a template instance or a container outside the [type table](/guide/cpp/#types), registered by hand ([below](#register)).':
        '**نوع يستبعده المولِّد**، مثل مثيل قالب أو حاوية خارج [جدول الأنواع](/guide/cpp/#types)، يُسجَّل يدويًا ([أدناه](#register)).',
    "**A method or a constructor the class lacks**, with `%extend`, written in the `.i` and called from JavaScript as the class's own ([below](#extend)).":
        '**دالة أو دالة إنشائية تفتقدها الفئة**، باستخدام `%extend`، تُكتب في ملف `.i` وتُستدعى من JavaScript كأنها من الفئة نفسها ([أدناه](#extend)).',
    'Where crossbind finds it': 'أين يجده crossbind',
    'crossbind uses a hand-written `.i` instead of generating one when it finds it in one of two places, in this order.':
        'يستخدم crossbind ملف `.i` المكتوب يدويًا بدلًا من توليد واحد حين يجده في أحد موضعين، بهذا الترتيب.',
    'Beside the header': 'بجوار ملف الرأس',
    'When `src/native/foo.h` has `src/native/foo.i` beside it, crossbind uses that file:':
        'حين يوجد `src/native/foo.i` بجوار `src/native/foo.h`، يستخدم crossbind ذلك الملف:',
    'In another folder': 'في مجلد آخر',
    'Point cpp at the folder that holds the `.i` files, in `crossbind.config.js`:':
        'يُوجَّه cpp إلى المجلد الذي يضم ملفات `.i`، في `crossbind.config.js`:',
    "cpp reads `paths.module`, which defaults to `paths.native`, for `.i` files, and `ext.module` names the endings it takes, `['i']` by default.":
        "يقرأ cpp المسار `paths.module`، وقيمته الافتراضية `paths.native`، بحثًا عن ملفات `.i`، ويحدد `ext.module` الامتدادات التي يقبلها، وهي `['i']` افتراضيًا.",
    'A minimal interface': 'واجهة بسيطة',
    'Name the module after the file in upper case, as generated files do, and save the file beside the header it includes.':
        'تُسمّى الوحدة باسم الملف بأحرف كبيرة، كما تفعل الملفات المولَّدة، ويُحفظ الملف بجوار ملف الرأس الذي يضمّنه.',
    'Register a type by hand': 'تسجيل نوع يدويًا',
    'A `.i` file can carry embind registrations of its own, for a type the generator leaves out: a template instantiation, or a container outside the type table. This one stands beside `box.h`, whose `Box<T>` is a template, as `src/native/boxes.i`:':
        'يمكن لملف `.i` أن يحمل تسجيلات embind خاصة به، لنوع يستبعده المولِّد: مثيل قالب، أو حاوية خارج جدول الأنواع. يقف هذا الملف بجوار `box.h`، الذي يكون فيه `Box<T>` قالبًا، باسم `src/native/boxes.i`:',
    'Import it from JavaScript, beside the header:': 'يُستورد من JavaScript، إلى جانب ملف الرأس:',
    "The module then has the classes `BoxInt` and `MapStringDouble`, and a function of `box.h` that takes or returns a `Box<int>` can be called. A template instance also binds through SWIG's own `%template`, in the `.i` beside its header after the `%include`: `%template(BoxInt) Box<int>;` binds the class `BoxInt`, and `%template(largerInt) larger<int>;` the function `largerInt`.":
        'عندها تضم الوحدة الفئتين `BoxInt` و `MapStringDouble`، ويمكن استدعاء دالة من `box.h` تأخذ `Box<int>` أو تعيده. ويُتاح مثيل القالب أيضًا عبر التوجيه `%template` في SWIG نفسه، في ملف `.i` بجوار ملف الرأس بعد `%include`: يتيح `%template(BoxInt) Box<int>;` الفئة `BoxInt`، ويتيح `%template(largerInt) larger<int>;` الدالة `largerInt`.',
    'Add a method to a class': 'إضافة دالة إلى فئة',
    "`%extend` gives a class methods its header does not have. A method's body is C++ and reaches the object as `$self`. This one stands beside `reading.h` as `src/native/reading.i`. `Reading::as<T>()` is a member template, which the generator leaves out, and the added methods call it with a type:":
        'يمنح `%extend` الفئة دوالَّ لا يحتويها ملف الرأس الخاص بها. ويُكتب جسم الدالة بلغة C++\u200e ويصل إلى الكائن باسم `$self`. يقف هذا الملف بجوار `reading.h` باسم `src/native/reading.i`. والدالة `Reading::as<T>()` قالب عضو يستبعده المولِّد، وتستدعيها الدوال المضافة مع نوع:',
    'An added method takes strings, numbers and objects as a method of the class does, may be `static`, and may overload a method the class has itself under another argument count.':
        'تأخذ الدالة المضافة السلاسل النصية والأرقام والكائنات كما تفعل دالة الفئة، ويمكن أن تكون `static`، ويمكنها التحميل الزائد لدالة تملكها الفئة نفسها بعدد وسائط مختلف.',
    'A constructor is added the same way, as a function that returns the new object: with `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` in the block, `new m.Reading(21, 6).value()` is `21.6`. Its argument count must be one that no constructor of the class has. When the class has a constructor of the same argument count, the build leaves the added one out with a line; give the class a static method that returns the object instead, as `fromFahrenheit` does.':
        'تُضاف الدالة الإنشائية بالطريقة نفسها، كدالة تعيد الكائن الجديد: فمع `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` في الكتلة، تكون قيمة `new m.Reading(21, 6).value()` هي `21.6`. ويجب أن يكون عدد وسائطها عددًا لا تملكه أي دالة إنشائية في الفئة. وحين تملك الفئة دالة إنشائية بعدد الوسائط نفسه، يستبعد البناء الدالة المضافة ويذكر ذلك في سطر؛ ويُرجى بدلًا من ذلك منح الفئة دالة ثابتة تعيد الكائن، كما تفعل `fromFahrenheit`.',
    'When a .i file is not enough': 'حين لا يكفي ملف \u200e.i',
    'Wrap the code in C++: a plain class over it, with types that bind, binds as any other ([Wrapping what does not fit](/guide/cpp/#wrapper)). How the generator writes an interface, and what it cannot do: [SWIG directives](/reference/bindings/swig/).':
        'يُغلَّف الكود بلغة C++\u200e: فالفئة البسيطة التي تعلوه، بأنواع قابلة للإتاحة، تُتاح كأي فئة أخرى ([تغليف ما لا يناسب](/guide/cpp/#wrapper)). وكيف يكتب المولِّد الواجهة، وما لا يستطيعه: [توجيهات SWIG](/reference/bindings/swig/).',
};
