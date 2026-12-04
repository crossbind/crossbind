// The tutorial's "A class around a C API" lesson (tooling/learn/src/tutorial.js) in Russian, keyed by its English.
export default {
    Libraries: 'Библиотеки',
    'A class around a C API': 'Класс поверх C API',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Урок {number} учебника crossbind.',
    'Wrap a C API in a small C++ class so JavaScript gets an object instead of pointers.':
        'Оберните C API в небольшой класс C++, чтобы JavaScript получал объект, а не указатели.',
    'A few lines of C++ turn a C API into a class: the constructor opens, the destructor closes, and a status code becomes an exception.':
        'Несколько строк C++ превращают C API в класс: конструктор открывает, деструктор закрывает, а код состояния становится исключением.',
    '`database.h` includes `sqlite3.h` and keeps the `sqlite3 *` private, so JavaScript sees no pointer. `await new Database()` opens the database, `run` executes a statement, and `delete()` runs the destructor, which closes it.':
        '`database.h` подключает `sqlite3.h` и держит `sqlite3 *` приватным, поэтому JavaScript не видит ни одного указателя. `await new Database()` открывает базу данных, `run` выполняет инструкцию, а `delete()` запускает деструктор, который её закрывает.',
    'This is the pattern for whatever the generator does not bind as it is, and for an API you want shaped for JavaScript. [Wrapping what does not fit](/guide/bindings/#wrapper) has more of it.':
        'Это шаблон для всего, что генератор не делает доступным как есть, и для API, который вы хотите приспособить к JavaScript. Подробнее\u00a0— в разделе [Обёртка для того, что не подходит](/guide/bindings/#wrapper).',
    'Try it': 'Попробуйте',
    'Run a statement with a typo in it inside a `try`, and print the error the class throws.':
        'Выполните инструкцию с опечаткой внутри `try` и выведите ошибку, которую выбрасывает класс.',
    'Tutorial: {title}': 'Учебник: {title}',
};
