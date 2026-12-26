// The tutorial's "Pointers and buffers" lesson (tooling/learn/src/tutorial.js) in Arabic, keyed by its English.
export default {
    'C++': 'C++\u200e',
    'Pointers and buffers': 'المؤشرات والذاكرة',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} الدرس {number} من برنامج crossbind التعليمي.',
    'Pass raw memory to C++: allocate a buffer, let C++ work on it and read it back.':
        'تمرير ذاكرة خام إلى C++\u200e: حجز مخزن مؤقت، وترك C++\u200e تعمل عليه، ثم قراءته من جديد.',
    'A raw pointer crosses as a handle: JavaScript allocates the memory, and C++ reads and writes it in place.':
        'يعبر المؤشر (pointer) الخام على شكل مقبض (handle): تحجز JavaScript الذاكرة، وتقرؤها C++\u200e وتكتب فيها في مكانها.',
    '`allocBuffer(4)` reserves four bytes inside the module and returns a handle to them, and `writeBuffer` copies a `Uint8Array` in. `invert` takes the handle as its `uint8_t *` and changes the bytes where they are; `readBuffer` copies them back out.':
        'يحجز `allocBuffer(4)` أربعة بايتات داخل الوحدة ويعيد مقبضًا إليها، وينسخ `writeBuffer` مصفوفة `Uint8Array` إليها. وتأخذ `invert` المقبض على أنه `uint8_t *` الخاص بها وتغيّر البايتات في مكانها؛ ثم تنسخها `readBuffer` إلى الخارج من جديد.',
    "The helpers are imported from the header, beside your own functions. A handle frees its block once the garbage collector reclaims it; memory a library hands out stays the library's to free.":
        'تُستورد الدوال المساعدة من ملف الرأس، بجانب دوالك الخاصة. ويحرّر المقبض كتلته بمجرد أن يستعيده جامع المهملات؛ أما الذاكرة التي تسلّمها مكتبة ما فيبقى تحريرها على عاتق تلك المكتبة.',
    'Try it': 'تمرين',
    'Invert the block a second time and read it again, then do the same with a block of 8 bytes.':
        'عكس الكتلة مرة ثانية وقراءتها من جديد، ثم فعل الشيء نفسه مع كتلة من 8 بايت.',
    'Tutorial: {title}': 'البرنامج التعليمي: {title}',
};
