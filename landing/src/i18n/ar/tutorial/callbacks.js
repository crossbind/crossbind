// The tutorial's "Callbacks" lesson (tooling/learn/src/tutorial.js) in Arabic, keyed by its English.
export default {
    'C++': 'C++\u200e',
    Callbacks: 'دوال رد النداء',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} الدرس {number} من برنامج crossbind التعليمي.',
    'Pass a JavaScript function to C++ and let C++ call it.':
        'تمرير دالة JavaScript إلى C++\u200e وترك C++\u200e تستدعيها.',
    'C++ can call a JavaScript function you pass it: a function pointer parameter takes one.':
        'تستطيع C++\u200e استدعاء دالة JavaScript تُمرَّر إليها: إذ يأخذها مُعامِل نوعه مؤشر (pointer) إلى دالة.',
    '`countdown` takes a `Visitor`, a pointer to a function, and calls it once for each number; `applyTwice` uses the value its callback returns. A function passed to C++ holds a slot in the module until `releaseCallback` frees it.':
        'تأخذ `countdown` قيمة من نوع `Visitor`، أي مؤشرًا إلى دالة، وتستدعيها مرة لكل رقم؛ وتستخدم `applyTwice` القيمة التي تعيدها دالة رد النداء (callback) الخاصة بها. وتشغل الدالة الممرَّرة إلى C++\u200e خانة في الوحدة حتى تحرّرها `releaseCallback`.',
    'A JavaScript function cannot cross into a Web Worker. An app that passes callbacks keeps the module on the page thread, which is what `useWorker: false` asks for; the playground runs there in any case.':
        'لا يمكن لدالة JavaScript العبور إلى Web Worker. لذا يُبقي التطبيق الذي يمرّر دوال رد النداء الوحدةَ على سلسلة تنفيذ الصفحة، وهو ما يطلبه `useWorker: false`؛ ويعمل حقل التجارب هناك على أي حال.',
    'Try it': 'تمرين',
    'Pass `applyTwice` a function that squares its value, and count down from 5.':
        'تمرير دالة إلى `applyTwice` تربّع قيمتها، والعد التنازلي من 5.',
    'Tutorial: {title}': 'البرنامج التعليمي: {title}',
};
