// The tutorial's "Callbacks" lesson (tooling/learn/src/tutorial.js) in Russian, keyed by its English.
export default {
    'C++': 'C++',
    Callbacks: 'Колбэки',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Урок {number} учебника crossbind.',
    'Pass a JavaScript function to C++ and let C++ call it.':
        'Передайте функцию JavaScript в C++ и дайте C++ её вызвать.',
    'C++ can call a JavaScript function you pass it: a function pointer parameter takes one.':
        'C++ может вызвать функцию JavaScript, которую вы ему передали: её принимает параметр-указатель на функцию.',
    '`countdown` takes a `Visitor`, a pointer to a function, and calls it once for each number; `applyTwice` uses the value its callback returns. A function passed to C++ holds a slot in the module until `releaseCallback` frees it.':
        '`countdown` принимает `Visitor`\u00a0— указатель на функцию\u00a0— и вызывает его по разу для каждого числа; `applyTwice` использует значение, которое возвращает её колбэк. Функция, переданная в C++, занимает слот в модуле, пока `releaseCallback` его не освободит.',
    'A JavaScript function cannot cross into a Web Worker. An app that passes callbacks keeps the module on the page thread, which is what `useWorker: false` asks for; the playground runs there in any case.':
        'Функция JavaScript не может попасть в Web Worker. Приложение, которое передаёт колбэки, держит модуль в потоке страницы\u00a0— именно этого просит `useWorker: false`; песочница в любом случае работает там.',
    'Try it': 'Попробуйте',
    'Pass `applyTwice` a function that squares its value, and count down from 5.':
        'Передайте `applyTwice` функцию, которая возводит значение в квадрат, и сделайте обратный отсчёт от 5.',
    'Tutorial: {title}': 'Учебник: {title}',
};
