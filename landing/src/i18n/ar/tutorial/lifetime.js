// The tutorial's "Object lifetime" lesson (tooling/learn/src/tutorial.js) in Arabic, keyed by its English.
export default {
    'C++': 'C++\u200e',
    'Object lifetime': 'مدة بقاء الكائن',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} الدرس {number} من برنامج crossbind التعليمي.',
    'When a C++ object made from JavaScript is freed, and how to free it at once.':
        'متى يُحرَّر كائن C++\u200e المصنوع من JavaScript، وكيف يُحرَّر فورًا.',
    'An object made with `new` lives in C++. The garbage collector frees it once its handle is gone, and `delete()` frees it at once.':
        'يعيش الكائن المصنوع باستخدام `new` في C++\u200e. ويحرّره جامع المهملات بمجرد زوال مقبضه (handle)، ويحرّره `delete()` فورًا.',
    '`Block` counts itself: the constructor adds one and the destructor takes one away. After `await first.delete()` the count drops at once, and `first` cannot be used again. `second` goes whenever the collector reclaims it.':
        'يعدّ `Block` نفسه: تضيف الدالة الإنشائية واحدًا وتطرح الدالة الهادمة واحدًا. وبعد `await first.delete()` ينخفض العدد فورًا، ولا يمكن استخدام `first` مرة أخرى. أما `second` فيذهب متى استعاده جامع المهملات.',
    'The collector weighs only the small JavaScript handle, not the memory behind it. Call `delete()` on an object that holds a lot of memory or a resource such as a file, and on objects made in a loop.':
        'لا يزن جامع المهملات إلا مقبض JavaScript الصغير، لا الذاكرة التي خلفه. لذا يُستدعى `delete()` على الكائن الذي يحتجز كثيرًا من الذاكرة أو موردًا مثل ملف، وعلى الكائنات المصنوعة داخل حلقة.',
    'Try it': 'تمرين',
    'Make ten blocks in a loop and print the count, then delete each block inside the loop and print it again.':
        'صنع عشر كتل داخل حلقة وطباعة العدد، ثم حذف كل كتلة داخل الحلقة وطباعته من جديد.',
    'Tutorial: {title}': 'البرنامج التعليمي: {title}',
};
