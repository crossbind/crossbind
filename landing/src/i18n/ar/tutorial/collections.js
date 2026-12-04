// The tutorial's "Collections and bytes" lesson (tooling/learn/src/tutorial.js) in Arabic, keyed by its English.
export default {
    Rust: 'Rust',
    'Collections and bytes': 'المجموعات والبايتات',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} الدرس {number} من برنامج crossbind التعليمي.',
    'Rust vectors, maps and byte slices as JavaScript arrays, objects and typed arrays.':
        'متجهات Rust وخرائطها و slices من البايتات، على شكل مصفوفات JavaScript وكائناتها ومصفوفاتها ذات الأنواع.',
    'Rust collections cross as plain JavaScript values: a `Vec` is an array, a map with string keys is an object, and bytes are a `Uint8Array`.':
        'تعبر مجموعات Rust على شكل قيم JavaScript عادية: `Vec` مصفوفة، والخريطة (map) ذات المفاتيح النصية كائن، والبايتات مصفوفة `Uint8Array`.',
    '`sorted` takes an array and returns one, and `word_lengths` returns a `BTreeMap`, which arrives as an object keyed by its strings. Each is a deep copy: JavaScript and Rust share no collection.':
        'تأخذ `sorted` مصفوفة وتعيد مصفوفة، وتعيد `word_lengths` قيمة `BTreeMap`، تصل على شكل كائن مفاتيحه سلاسلها النصية. وكل منها نسخة شاملة: فلا تتشارك JavaScript و Rust أي مجموعة.',
    '`invert` reads its `&[u8]` from a `Uint8Array` and returns a `Vec<u8>`, which arrives as a new `Uint8Array`. `&[f64]` and `Vec<f64>` cross the same way, as a `Float64Array`.':
        'تقرأ `invert` قيمة `&[u8]` الخاصة بها من مصفوفة `Uint8Array` وتعيد `Vec<u8>`، تصل على شكل مصفوفة `Uint8Array` جديدة. وتعبر `&[f64]` و `Vec<f64>` بالطريقة نفسها، على شكل مصفوفة `Float64Array`.',
    'Try it': 'تمرين',
    'Sort another list, then invert the inverted bytes to get the first array back.':
        'فرز قائمة أخرى، ثم عكس البايتات المعكوسة لاستعادة المصفوفة الأولى.',
    'Tutorial: {title}': 'البرنامج التعليمي: {title}',
};
