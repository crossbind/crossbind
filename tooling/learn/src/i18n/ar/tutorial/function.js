// The tutorial's "A function" lesson (tooling/learn/src/tutorial.js) in Arabic, keyed by its English.
export default {
    Start: 'البداية',
    'A function': 'دالة',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} الدرس {number} من برنامج crossbind التعليمي.',
    'Declare a function in a C++ header and call it from JavaScript.':
        'التصريح عن دالة في ملف رأس C++\u200e واستدعاؤها من JavaScript.',
    'crossbind reads your C++ header and binds what it declares: no glue code and no binding file.':
        'يقرأ crossbind ملف رأس C++\u200e الخاص بك ويربط ما يصرّح عنه: دون كود لاصق (glue code) ودون ملف ربط.',
    '`native.h` declares two functions and `native.cpp` defines them. `main.js` imports them from the header like any module, and `await initNative()` loads the native code once.':
        'يصرّح `native.h` عن دالتين ويعرّفهما `native.cpp`. ويستوردهما `main.js` من ملف الرأس مثل أي وحدة، ويحمّل `await initNative()` الكود الأصلي مرة واحدة.',
    "Each call has an `await`: a browser app runs the module in a Web Worker by default, where every call returns a promise. On the playground's page thread the `await` changes nothing, so the same code runs in both.":
        'لكل استدعاء `await`: إذ يشغّل تطبيق المتصفح الوحدة افتراضيًا في Web Worker، حيث يعيد كل استدعاء وعدًا (promise). أما على سلسلة تنفيذ صفحة حقل التجارب فلا يغيّر `await` شيئًا، لذا يعمل الكود نفسه في الحالتين.',
    'Try it': 'تمرين',
    'Greet someone else and add two other numbers. A change below the imports of `main.js` runs at once; a change to the C++ or the imports compiles first.':
        'إلقاء التحية على شخص آخر وجمع عددين آخرين. والتغيير أسفل عبارات الاستيراد في `main.js` يعمل فورًا؛ أما التغيير في C++\u200e أو في عبارات الاستيراد فيمر بالتحويل البرمجي أولًا.',
    'Tutorial: {title}': 'البرنامج التعليمي: {title}',
};
