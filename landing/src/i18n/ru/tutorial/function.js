// The tutorial's "A function" lesson (tooling/learn/src/tutorial.js) in Russian, keyed by its English.
export default {
    Start: 'Начало',
    'A function': 'Функция',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Урок {number} учебника crossbind.',
    'Declare a function in a C++ header and call it from JavaScript.':
        'Объявите функцию в заголовочном файле C++ и вызовите её из JavaScript.',
    'crossbind reads your C++ header and binds what it declares: no glue code and no binding file.':
        'crossbind читает ваш заголовочный файл C++ и делает доступным то, что в нём объявлено: без связующего кода и без файла биндингов.',
    '`native.h` declares two functions and `native.cpp` defines them. `main.js` imports them from the header like any module, and `await initNative()` loads the native code once.':
        '`native.h` объявляет две функции, а `native.cpp` их определяет. `main.js` импортирует их из заголовочного файла, как любой модуль, а `await initNative()` один раз загружает нативный код.',
    "Each call has an `await`: a browser app runs the module in a Web Worker by default, where every call returns a promise. On the playground's page thread the `await` changes nothing, so the same code runs in both.":
        'У каждого вызова есть `await`: браузерное приложение по умолчанию запускает модуль в Web Worker, где каждый вызов возвращает промис. В потоке страницы песочницы `await` ничего не меняет, поэтому один и тот же код работает в обоих случаях.',
    'Try it': 'Попробуйте',
    'Greet someone else and add two other numbers. A change below the imports of `main.js` runs at once; a change to the C++ or the imports compiles first.':
        'Поприветствуйте кого-нибудь другого и сложите два других числа. Изменение ниже импортов в `main.js` выполняется сразу; изменение C++ или импортов сначала компилируется.',
    'Tutorial: {title}': 'Учебник: {title}',
};
