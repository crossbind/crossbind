// The tutorial's "Worker and page thread" lesson (tooling/learn/src/tutorial.js) in Arabic, keyed by its English.
export default {
    Runtime: 'وقت التشغيل',
    'Worker and page thread': 'العامل وسلسلة تنفيذ الصفحة',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} الدرس {number} من برنامج crossbind التعليمي.',
    'Where the native module runs in a browser, and what that changes for a call.':
        'أين تعمل الوحدة الأصلية في المتصفح، وما الذي يغيّره ذلك في الاستدعاء.',
    'A browser app runs the module in a Web Worker unless it asks otherwise. That decides what a call returns and whether the page waits.':
        'يشغّل تطبيق المتصفح الوحدة في Web Worker ما لم يطلب غير ذلك. وهذا يحدد ما يعيده الاستدعاء وما إذا كانت الصفحة تنتظر.',
    "The playground runs the module on the page's own thread. While `slowSum` runs, nothing else on the page does: the timer in `main.js` never ticks. In a worker the same call returns a promise at once and the page stays free.":
        'يشغّل حقل التجارب الوحدة على سلسلة تنفيذ الصفحة نفسها. وما دامت `slowSum` تعمل، لا يعمل شيء آخر في الصفحة: فالمؤقت في `main.js` لا يدق أبدًا. أما في العامل (worker) فيعيد الاستدعاء نفسه وعدًا (promise) فورًا وتبقى الصفحة حرة.',
    'That is why every call in this tutorial has an `await`. `initNative({ useWorker: false })` keeps the module on the page thread, where calls return values and callbacks can be passed; see [Worker mode](/reference/js/init-native/#worker).':
        'لهذا السبب لكل استدعاء في هذا البرنامج التعليمي `await`. ويُبقي `initNative({ useWorker: false })` الوحدة على سلسلة تنفيذ الصفحة، حيث تعيد الاستدعاءات قيمًا ويمكن تمرير دوال رد النداء؛ والتفاصيل في [وضع العامل](/reference/js/init-native/#worker).',
    'Try it': 'تمرين',
    'Take the `await` off `slowSum` and print `sum`. Here it is still a number; in a worker it would be a promise.':
        'إزالة `await` من أمام `slowSum` وطباعة `sum`. فهو هنا لا يزال عددًا؛ أما في العامل فسيكون وعدًا.',
    'Tutorial: {title}': 'البرنامج التعليمي: {title}',
};
