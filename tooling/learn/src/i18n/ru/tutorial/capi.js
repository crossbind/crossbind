// The tutorial's "A C API from JavaScript" lesson (tooling/learn/src/tutorial.js) in Russian, keyed by its English.
export default {
    Libraries: 'Библиотеки',
    'A C API from JavaScript': 'C API из JavaScript',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Урок {number} учебника crossbind.',
    "Call a C library's own functions from JavaScript: handles, out-parameters and constants.":
        'Вызывайте собственные функции библиотеки C из JavaScript: дескрипторы, выходные параметры и константы.',
    "A C library's own functions are callable as they are. Its handles, its out-parameters and its constants cross too.":
        'Собственные функции библиотеки C можно вызывать как есть. Её дескрипторы, выходные параметры и константы тоже передаются.',
    '`sqlite3_open` returns the database through a `sqlite3 **`. `allocPointer(1)` makes room for that pointer and `readPointerAt` reads it back as a handle, which later calls take as their `sqlite3 *`. `SQLITE_OK` is a `#define`, bound because `main.js` imports it.':
        '`sqlite3_open` возвращает базу данных через `sqlite3 **`. `allocPointer(1)` выделяет место под этот указатель, а `readPointerAt` читает его обратно как дескриптор, который последующие вызовы принимают как свой `sqlite3 *`. `SQLITE_OK`\u00a0— это `#define`, доступный потому, что его импортирует `main.js`.',
    '`null` stands for a C `NULL`, here for the callback and the two pointers `sqlite3_exec` can do without. Nothing closes the database for you: a C API is tidied up by hand, as `sqlite3_close` does here.':
        '`null` означает `NULL` из C\u00a0— здесь для колбэка и двух указателей, без которых может обойтись `sqlite3_exec`. Никто не закроет базу данных за вас: за C API убирают вручную, как здесь это делает `sqlite3_close`.',
    'Try it': 'Попробуйте',
    'Insert three more rows with another `sqlite3_exec` and print `sqlite3_changes` again.':
        'Вставьте ещё три строки другим `sqlite3_exec` и снова выведите `sqlite3_changes`.',
    'Tutorial: {title}': 'Учебник: {title}',
};
