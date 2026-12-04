// The tutorial's "A Conan package" lesson (tooling/learn/src/tutorial.js) in Arabic, keyed by its English.
export default {
    Libraries: 'المكتبات',
    'A Conan package': 'حزمة Conan',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} الدرس {number} من برنامج crossbind التعليمي.',
    'Use a C or C++ library from ConanCenter by naming it in the config.':
        'استخدام مكتبة C أو C++\u200e من ConanCenter بذكر اسمها في الإعدادات.',
    "ConanCenter's C and C++ libraries are a line of config away: `conan:zlib/zlib.h` is zlib's header from its Conan package.":
        'مكتبات C و C++\u200e في ConanCenter على بُعد سطر واحد من الإعدادات: و `conan:zlib/zlib.h` هو ملف رأس zlib من حزمة Conan الخاصة بها.',
    "`crossbind.config.js` names the package and its version, and crossbind has Conan build it for the platform. `main.js` imports from the header with `conan:` before the package's name, and the functions it names are bound.":
        'يذكر `crossbind.config.js` الحزمة وإصدارها، ويكلّف crossbind أداة Conan ببنائها للمنصة. ويستورد `main.js` من ملف الرأس مع `conan:` قبل اسم الحزمة، وتُربط الدوال التي يذكرها.',
    'That suits a package with a C API. A C++ library that is all templates binds nothing by itself: include it from your own C++, as [A library in your C++](/tutorial/zstd/) does. [ConanCenter](/guide/conan/) covers both.':
        'يناسب ذلك حزمة ذات واجهة برمجية بلغة C. أما مكتبة C++\u200e المكوّنة كلها من قوالب (templates) فلا تربط شيئًا بنفسها: إذ تُضمَّن في كود C++\u200e الخاص بك، كما يفعل درس [مكتبة في كود C++\u200e الخاص بك](/tutorial/zstd/). ويغطي [ConanCenter](/guide/conan/) الحالتين.',
    'Try it': 'تمرين',
    'Ask `compressBound` about 10 bytes and about a million, and see how little the overhead grows.':
        'سؤال `compressBound` عن 10 بايت وعن مليون، وملاحظة ضآلة نمو الحمل الإضافي.',
    'Tutorial: {title}': 'البرنامج التعليمي: {title}',
};
