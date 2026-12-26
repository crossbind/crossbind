// The tutorial's "Optional values and exceptions" lesson (tooling/learn/src/tutorial.js) in Arabic, keyed by its English.
export default {
    'C++': 'C++\u200e',
    'Optional values and exceptions': 'القيم الاختيارية والاستثناءات',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} الدرس {number} من برنامج crossbind التعليمي.',
    'An empty std::optional and a thrown C++ exception, as JavaScript sees them.':
        'قيمة std::optional فارغة واستثناء C++\u200e مرميّ، كما تراهما JavaScript.',
    'An empty `std::optional` arrives as no value, and a C++ exception as an `Error`.':
        'تصل قيمة `std::optional` الفارغة على أنها لا قيمة، ويصل استثناء C++\u200e على شكل `Error`.',
    '`indexOf` returns a `std::optional<int>`: the index when the letter is there, and no value when the optional is empty, which `??` replaces with a default. Its `char` parameter takes a one-letter string.':
        'تعيد `indexOf` قيمة `std::optional<int>`: الفهرس عند وجود الحرف، ولا قيمة عندما تكون القيمة الاختيارية فارغة، فيستبدل بها `??` قيمة افتراضية. ويأخذ مُعامِلها من نوع `char` سلسلة نصية من حرف واحد.',
    "`parsePercent` throws a `std::out_of_range`, and `main.js` catches it as an `Error`. On the web its message is the exception's type followed by its text.":
        'ترمي `parsePercent` استثناء `std::out_of_range`، ويلتقطه `main.js` على شكل `Error`. وعلى الويب، تكون رسالته نوع الاستثناء متبوعًا بنصه.',
    'Try it': 'تمرين',
    "Add `'abc'` to the list: `std::stoi` throws an exception of its own. Then look for a letter that occurs twice.":
        "إضافة `'abc'` إلى القائمة: إذ ترمي `std::stoi` استثناءً خاصًا بها. ثم البحث عن حرف يتكرر مرتين.",
    'Tutorial: {title}': 'البرنامج التعليمي: {title}',
};
