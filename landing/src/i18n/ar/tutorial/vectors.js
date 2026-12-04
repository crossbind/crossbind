// The tutorial's "Vectors and maps" lesson (tooling/learn/src/tutorial.js) in Arabic, keyed by its English.
export default {
    'C++': 'C++\u200e',
    'Vectors and maps': 'المتجهات والخرائط',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} الدرس {number} من برنامج crossbind التعليمي.',
    'Pass arrays to C++ vectors and read the vectors and maps C++ returns.':
        'تمرير المصفوفات إلى متجهات C++\u200e وقراءة المتجهات والخرائط التي تعيدها C++\u200e.',
    'A `std::vector` parameter takes a plain array. A vector or a map that C++ returns arrives as an object with methods of its own.':
        'يأخذ المُعامِل من نوع `std::vector` مصفوفة عادية. أما المتجه أو الخريطة (map) التي تعيدها C++\u200e فتصل على شكل كائن له دواله الخاصة.',
    '`mean` takes a `std::vector<double>` and `main.js` hands it an array. `split` returns a `std::vector<std::string>`, which `m.toArray` turns into an array; `m` is the module `initNative()` resolves to.':
        'تأخذ `mean` قيمة `std::vector<double>` ويسلّمها `main.js` مصفوفة. وتعيد `split` قيمة `std::vector<std::string>`، تحوّلها `m.toArray` إلى مصفوفة؛ و `m` هي الوحدة التي يعيدها `initNative()` عند اكتماله.',
    '`countWords` returns a `std::map<std::string, int>`, read with `get(key)` and `size()`. In a Web Worker a returned vector is a plain array already; `toArray` takes both, so the same line works there.':
        'تعيد `countWords` قيمة `std::map<std::string, int>`، تُقرأ باستخدام `get(key)` و `size()`. وفي Web Worker يكون المتجه المُعاد مصفوفة عادية أصلًا؛ و `toArray` تقبل الحالتين، لذا يعمل السطر نفسه هناك.',
    'Try it': 'تمرين',
    'Split a sentence on its spaces, and look up a word that is not in `counts`.':
        'تقسيم جملة عند مسافاتها، والبحث عن كلمة ليست في `counts`.',
    'Tutorial: {title}': 'البرنامج التعليمي: {title}',
};
