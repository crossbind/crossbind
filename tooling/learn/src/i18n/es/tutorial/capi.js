// The tutorial's "A C API from JavaScript" lesson (tooling/learn/src/tutorial.js) in Spanish, keyed by its English.
export default {
    Libraries: 'Bibliotecas',
    'A C API from JavaScript': 'Una API de C desde JavaScript',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lección {number} del tutorial de crossbind.',
    "Call a C library's own functions from JavaScript: handles, out-parameters and constants.":
        'Llama a las funciones propias de una biblioteca de C desde JavaScript: handles, parámetros de salida y constantes.',
    "A C library's own functions are callable as they are. Its handles, its out-parameters and its constants cross too.":
        'Las funciones propias de una biblioteca de C se pueden llamar tal cual. Sus handles, sus parámetros de salida y sus constantes también cruzan.',
    '`sqlite3_open` returns the database through a `sqlite3 **`. `allocPointer(1)` makes room for that pointer and `readPointerAt` reads it back as a handle, which later calls take as their `sqlite3 *`. `SQLITE_OK` is a `#define`, bound because `main.js` imports it.':
        '`sqlite3_open` devuelve la base de datos a través de un `sqlite3 **`. `allocPointer(1)` reserva espacio para ese puntero y `readPointerAt` lo vuelve a leer como un handle, que las llamadas posteriores reciben como su `sqlite3 *`. `SQLITE_OK` es un `#define`, expuesto porque `main.js` lo importa.',
    '`null` stands for a C `NULL`, here for the callback and the two pointers `sqlite3_exec` can do without. Nothing closes the database for you: a C API is tidied up by hand, as `sqlite3_close` does here.':
        '`null` representa un `NULL` de C, aquí para el callback y los dos punteros que `sqlite3_exec` puede omitir. Nada cierra la base de datos por ti: una API de C se limpia a mano, como hace aquí `sqlite3_close`.',
    'Try it': 'Pruébalo',
    'Insert three more rows with another `sqlite3_exec` and print `sqlite3_changes` again.':
        'Inserta tres filas más con otro `sqlite3_exec` y vuelve a imprimir `sqlite3_changes`.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
