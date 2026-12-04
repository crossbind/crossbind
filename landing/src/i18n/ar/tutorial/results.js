// The tutorial's "Option and Result" lesson (tooling/learn/src/tutorial.js) in Arabic, keyed by its English.
export default {
    Rust: 'Rust',
    'Option and Result': 'Option و Result',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} الدرس {number} من برنامج crossbind التعليمي.',
    "Rust's Option and Result as null and thrown errors in JavaScript.":
        'قيمتا Option و Result في Rust على شكل null وأخطاء مرمية في JavaScript.',
    '`None` arrives as `null`, and an `Err` as a thrown `Error`.':
        'تصل `None` على شكل `null`، وتصل `Err` على شكل `Error` مرميّ.',
    '`first_long_word` returns an `Option<String>`: the word, or `null` for `None`. An `Option` parameter works the other way round, taking `null` or `undefined` as `None`.':
        'تعيد `first_long_word` قيمة `Option<String>`: الكلمة، أو `null` مقابل `None`. ويعمل المُعامِل من نوع `Option` بالعكس، إذ يأخذ `null` أو `undefined` على أنها `None`.',
    "`parse_score` returns a `Result`. An `Ok` crosses as its value, and an `Err` is thrown as an `Error` whose message is the error's text. A panic arrives as an `Error` too, but the module is unusable after it: treat one as a crash.":
        'تعيد `parse_score` قيمة `Result`. وتعبر `Ok` على شكل قيمتها، وتُرمى `Err` على شكل `Error` رسالته نص الخطأ. وتصل حالة panic أيضًا على شكل `Error`، لكن الوحدة تصبح غير قابلة للاستخدام بعدها: لذا تُعامَل على أنها انهيار.',
    'Try it': 'تمرين',
    "Ask for a word of at least 2 letters, and add `'100'` and `'-1'` to the list.":
        "طلب كلمة من حرفين على الأقل، وإضافة `'100'` و `'-1'` إلى القائمة.",
    'Tutorial: {title}': 'البرنامج التعليمي: {title}',
};
