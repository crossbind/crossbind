// The tutorial's "Numbers" lesson (tooling/learn/src/tutorial.js) in Arabic, keyed by its English.
export default {
    'C++': 'C++\u200e',
    Numbers: 'الأعداد',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} الدرس {number} من برنامج crossbind التعليمي.',
    'How C++ numbers, booleans and 64-bit integers cross into JavaScript.':
        'كيف تعبر أعداد C++\u200e وقيمها المنطقية وأعدادها الصحيحة ذات 64 بت إلى JavaScript.',
    '`int`, `double` and `bool` arrive as numbers and booleans. A 64-bit integer arrives as a `BigInt`, so no digit goes missing.':
        'تصل `int` و `double` و `bool` على شكل أعداد وقيم منطقية. ويصل العدد الصحيح ذو 64 بت على شكل `BigInt`، فلا يضيع أي رقم.',
    'A JavaScript `Number` is exact only up to 2^53. `fibonacci(90)` is larger, so its `int64_t` result crosses as a `BigInt`; turning it into a `Number` shows the digits a `double` would lose.':
        'قيمة `Number` في JavaScript دقيقة حتى \u200e2^53 فقط. و `fibonacci(90)` أكبر من ذلك، لذا تعبر نتيجتها من نوع `int64_t` على شكل `BigInt`؛ وتحويلها إلى `Number` يُظهر الأرقام التي كانت `double` ستفقدها.',
    'A 64-bit parameter takes a `BigInt` or a whole `Number`. An argument of the wrong type, a string for an `int` say, throws a `TypeError` instead of crossing as 0.':
        'يأخذ المُعامِل ذو 64 بت قيمة `BigInt` أو `Number` صحيحة. والوسيطة من نوع خاطئ، كسلسلة نصية مكان `int` مثلًا، ترمي `TypeError` بدلًا من أن تعبر على أنها 0.',
    'Try it': 'تمرين',
    "Print `typeof` each result, then call `isEven('ten')` inside a `try` and print the error.":
        "طباعة `typeof` كل نتيجة، ثم استدعاء `isEven('ten')` داخل `try` وطباعة الخطأ.",
    'Tutorial: {title}': 'البرنامج التعليمي: {title}',
};
