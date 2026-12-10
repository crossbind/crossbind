// The tutorial's "Worker and page thread" lesson (tooling/learn/src/tutorial.js) in Russian, keyed by its English.
export default {
    Runtime: 'Среда выполнения',
    'Worker and page thread': 'Worker и поток страницы',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Урок {number} учебника crossbind.',
    'Where the native module runs in a browser, and what that changes for a call.':
        'Где работает нативный модуль в браузере и что это меняет для вызова.',
    'A browser app runs the module in a Web Worker unless it asks otherwise. That decides what a call returns and whether the page waits.':
        'Браузерное приложение запускает модуль в Web Worker, если не попросит иначе. От этого зависит, что возвращает вызов и ждёт ли страница.',
    "The playground runs the module on the page's own thread. While `slowSum` runs, nothing else on the page does: the timer in `main.js` never ticks. In a worker the same call returns a promise at once and the page stays free.":
        'Песочница запускает модуль в собственном потоке страницы. Пока выполняется `slowSum`, на странице не выполняется больше ничего: таймер в `main.js` так и не тикает. В worker тот же вызов сразу возвращает промис, и страница остаётся свободной.',
    'That is why every call in this tutorial has an `await`. `initNative({ useWorker: false })` keeps the module on the page thread, where calls return values and callbacks can be passed; see [Worker mode](/reference/js/init-native/#worker).':
        'Вот почему у каждого вызова в этом учебнике есть `await`. `initNative({ useWorker: false })` оставляет модуль в потоке страницы, где вызовы возвращают значения и можно передавать колбэки; см. [Режим worker](/reference/js/init-native/#worker).',
    'Try it': 'Попробуйте',
    'Take the `await` off `slowSum` and print `sum`. Here it is still a number; in a worker it would be a promise.':
        'Уберите `await` у `slowSum` и выведите `sum`. Здесь это по-прежнему число; в worker это был бы промис.',
    'Tutorial: {title}': 'Учебник: {title}',
};
