// The tutorial's "A class" lesson (tooling/learn/src/tutorial.js) in Russian, keyed by its English.
export default {
    Start: 'Начало',
    'A class': 'Класс',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Урок {number} учебника crossbind.',
    'Declare a class in a C++ header and use it as a JavaScript class.':
        'Объявите класс в заголовочном файле C++ и используйте его как класс JavaScript.',
    'A C++ class arrives as a JavaScript class: `new` runs its constructor and its public methods are methods.':
        'Класс C++ приходит как класс JavaScript: `new` запускает его конструктор, а его публичные методы становятся методами.',
    "`native.h` declares `Counter` under a function like the last lesson's. `await new Counter(41)` runs the C++ constructor; `increment` and `value` are its public methods, and `current`, being private, stays inside C++.":
        '`native.h` объявляет `Counter` под функцией, как в прошлом уроке. `await new Counter(41)` запускает конструктор C++; `increment` и `value`\u00a0— его публичные методы, а `current`, будучи приватным, остаётся внутри C++.',
    'The object lives in C++ and JavaScript holds a handle to it. The garbage collector frees it once the handle is gone; [Object lifetime](/tutorial/lifetime/) shows how to free it sooner.':
        'Объект живёт в C++, а JavaScript держит дескриптор на него. Сборщик мусора освобождает его, когда дескриптора больше нет; как освободить его раньше, показывает урок [Время жизни объектов](/tutorial/lifetime/).',
    'Try it': 'Попробуйте',
    'Start a second counter at 100, increment it twice and print both values.':
        'Запустите второй счётчик со 100, увеличьте его дважды и выведите оба значения.',
    'Tutorial: {title}': 'Учебник: {title}',
};
