// The tutorial's "A class" lesson (tooling/learn/src/tutorial.js) in Arabic, keyed by its English.
export default {
    Start: 'البداية',
    'A class': 'فئة',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} الدرس {number} من برنامج crossbind التعليمي.',
    'Declare a class in a C++ header and use it as a JavaScript class.':
        'التصريح عن فئة في ملف رأس C++\u200e واستخدامها كفئة JavaScript.',
    'A C++ class arrives as a JavaScript class: `new` runs its constructor and its public methods are methods.':
        'تصل فئة C++\u200e على شكل فئة JavaScript: يشغّل `new` الدالة الإنشائية الخاصة بها، وتصبح دوالها العامة دوالّ في JavaScript.',
    "`native.h` declares `Counter` under a function like the last lesson's. `await new Counter(41)` runs the C++ constructor; `increment` and `value` are its public methods, and `current`, being private, stays inside C++.":
        'يصرّح `native.h` عن `Counter` تحت دالة مثل دالة الدرس السابق. ويشغّل `await new Counter(41)` الدالة الإنشائية في C++\u200e؛ و `increment` و `value` هما دالتاها العامتان، أما `current` فيبقى داخل C++\u200e لأنه خاص.',
    'The object lives in C++ and JavaScript holds a handle to it. The garbage collector frees it once the handle is gone; [Object lifetime](/tutorial/lifetime/) shows how to free it sooner.':
        'يعيش الكائن في C++\u200e وتمسك JavaScript بمقبض (handle) له. ويحرّره جامع المهملات بمجرد زوال المقبض؛ ويبيّن درس [مدة بقاء الكائن](/tutorial/lifetime/) كيف يُحرَّر أسرع.',
    'Try it': 'تمرين',
    'Start a second counter at 100, increment it twice and print both values.':
        'بدء عدّاد ثانٍ عند 100، وزيادته مرتين، وطباعة القيمتين.',
    'Tutorial: {title}': 'البرنامج التعليمي: {title}',
};
