// The tutorial's "What does not bind" lesson (tooling/learn/src/tutorial.js) in Arabic, keyed by its English.
export default {
    'C++': 'C++\u200e',
    'What does not bind': 'ما لا يُتاح',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} الدرس {number} من برنامج crossbind التعليمي.',
    'The C++ that crossbind leaves out, such as templates and overloads by type, and how to wrap it.':
        'ما يستبعده crossbind من C++\u200e، مثل القوالب والتحميل الزائد حسب النوع، وكيفية تغليفه.',
    'crossbind binds a subset of C++. What falls outside is left out without an error, and a small wrapper brings it back.':
        'يربط crossbind مجموعة جزئية من C++\u200e. وما يقع خارجها يُستبعد دون خطأ، ويعيده غلاف (wrapper) صغير.',
    "A template has no single type, so `larger` does not bind; `largerInt`, a plain function over it, does. Overloads are told apart by their number of arguments: `describe(7, 'km')` works, but the `std::string` one has the same count as the `int` one and cannot be reached.":
        "ليس للقالب (template) نوع واحد، لذا لا تُربط `larger`؛ أما `largerInt`، الدالة العادية المبنية فوقه، فتُربط. وتُميَّز نسخ الدالة ذات التحميل الزائد بعدد وسائطها: يعمل `describe(7, 'km')`، لكن النسخة التي تأخذ `std::string` لها عدد الوسائط نفسه الذي للنسخة التي تأخذ `int`، فلا يمكن الوصول إليها.",
    'Also left out: private members, operators, a second base class, and array or struct fields. A function over a type it does not know, such as `std::pair`, fails when called. [C++ bindings](/guide/bindings/#rules) has the rules.':
        'ويُستبعد أيضًا: الأعضاء الخاصة، وعوامل التشغيل، والفئة الأساسية الثانية، والحقول من نوع مصفوفة أو بنية. والدالة التي تعمل على نوع لا يعرفه crossbind، مثل `std::pair`، تفشل عند استدعائها. وتجد القواعد في [طبقات الربط في C++\u200e](/guide/bindings/#rules).',
    'Try it': 'تمرين',
    "Call `describe('seven', 'km')` and read the error: which overload answered?":
        "استدعاء `describe('seven', 'km')` وقراءة الخطأ: أي نسخة من التحميل الزائد أجابت؟",
    'Tutorial: {title}': 'البرنامج التعليمي: {title}',
};
