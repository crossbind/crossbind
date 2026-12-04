// The tutorial's "What does not bind" lesson (tooling/learn/src/tutorial.js) in Russian, keyed by its English.
export default {
    'C++': 'C++',
    'What does not bind': 'Что недоступно в JS',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Урок {number} учебника crossbind.',
    'The C++ that crossbind leaves out, such as templates and overloads by type, and how to wrap it.':
        'C++, который crossbind пропускает, например шаблоны и перегрузки по типу, и как его обернуть.',
    'crossbind binds a subset of C++. What falls outside is left out without an error, and a small wrapper brings it back.':
        'crossbind делает доступным подмножество C++. То, что за его пределами, пропускается без ошибки, а небольшая обёртка возвращает его.',
    "A template has no single type, so `larger` does not bind; `largerInt`, a plain function over it, does. Overloads are told apart by their number of arguments: `describe(7, 'km')` works, but the `std::string` one has the same count as the `int` one and cannot be reached.":
        "У шаблона нет единственного типа, поэтому `larger` недоступна; `largerInt`, обычная функция поверх него, доступна. Перегрузки различаются по числу аргументов: `describe(7, 'km')` работает, но у перегрузки с `std::string` столько же аргументов, сколько у перегрузки с `int`, и до неё не добраться.",
    'Also left out: private members, operators, a second base class, and array or struct fields. A function over a type it does not know, such as `std::pair`, fails when called. [C++ bindings](/guide/bindings/#rules) has the rules.':
        'Также пропускаются приватные члены, операторы, второй базовый класс и поля-массивы или поля-структуры. Функция с типом, которого она не знает, например `std::pair`, завершается ошибкой при вызове. Правила\u00a0— в разделе [C++](/guide/bindings/#rules).',
    'Try it': 'Попробуйте',
    "Call `describe('seven', 'km')` and read the error: which overload answered?":
        "Вызовите `describe('seven', 'km')` и прочитайте ошибку: какая перегрузка ответила?",
    'Tutorial: {title}': 'Учебник: {title}',
};
