// The tutorial's "Structs and enums" lesson (tooling/learn/src/tutorial.js) in Arabic, keyed by its English.
export default {
    'C++': 'C++\u200e',
    'Structs and enums': 'البنى والتعدادات',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} الدرس {number} من برنامج crossbind التعليمي.',
    'Structs with public fields and scoped enums, used from JavaScript.':
        'بنى ذات حقول عامة وتعدادات محددة النطاق، مستخدمةً من JavaScript.',
    'The public fields of a struct become properties, and every member of an enum is there by name.':
        'تصبح الحقول العامة للبنية (struct) خصائص، ويوجد كل عضو في التعداد (enum) باسمه.',
    '`await new Point()` makes a `Point` with both fields at zero. A field is a property: `await at.x` reads it and `at.x = 1` writes it. `step` takes the point by value, so C++ works on a copy and returns a new one.':
        'يصنع `await new Point()` قيمة `Point` حقلاها كلاهما صفر. والحقل خاصية: يقرؤه `await at.x` ويكتبه `at.x = 1`. وتأخذ `step` النقطة بالقيمة، لذا تعمل C++\u200e على نسخة وتعيد نقطة جديدة.',
    'The members of `enum class Direction` are `Direction.North`, `Direction.East` and so on, and they pass straight into C++. A field of a number, a `bool` or a `std::string` is a property; one of vector or class type needs accessor methods.':
        'أعضاء `enum class Direction` هي `Direction.North` و `Direction.East` وهكذا، وتمر مباشرة إلى C++\u200e. والحقل من نوع عددي أو `bool` أو `std::string` خاصية؛ أما الحقل من نوع متجه أو فئة فيحتاج إلى دوال وصول.',
    'Try it': 'تمرين',
    'Walk the square the other way round. There is no `turnLeft`: call `turnRight` three times.':
        'السير حول المربع في الاتجاه الآخر. ولا توجد `turnLeft`: لذا تُستدعى `turnRight` ثلاث مرات.',
    'Tutorial: {title}': 'البرنامج التعليمي: {title}',
};
