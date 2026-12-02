// The tutorial's "A C API from JavaScript" lesson (tooling/learn/src/tutorial.js) in Brazilian Portuguese, keyed by its English.
export default {
    Libraries: 'Bibliotecas',
    'A C API from JavaScript': 'Uma API C a partir do JavaScript',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lição {number} do tutorial do crossbind.',
    "Call a C library's own functions from JavaScript: handles, out-parameters and constants.":
        'Chame as próprias funções de uma biblioteca C a partir do JavaScript: handles, parâmetros de saída e constantes.',
    "A C library's own functions are callable as they are. Its handles, its out-parameters and its constants cross too.":
        'As próprias funções de uma biblioteca C podem ser chamadas como estão. Os handles, os parâmetros de saída e as constantes dela também atravessam.',
    '`sqlite3_open` returns the database through a `sqlite3 **`. `allocPointer(1)` makes room for that pointer and `readPointerAt` reads it back as a handle, which later calls take as their `sqlite3 *`. `SQLITE_OK` is a `#define`, bound because `main.js` imports it.':
        '`sqlite3_open` retorna o banco de dados por um `sqlite3 **`. `allocPointer(1)` abre espaço para esse ponteiro e `readPointerAt` o lê de volta como um handle, que as chamadas seguintes recebem como o `sqlite3 *` delas. `SQLITE_OK` é um `#define`, exposto porque `main.js` o importa.',
    '`null` stands for a C `NULL`, here for the callback and the two pointers `sqlite3_exec` can do without. Nothing closes the database for you: a C API is tidied up by hand, as `sqlite3_close` does here.':
        '`null` representa um `NULL` de C, aqui para o callback e para os dois ponteiros sem os quais `sqlite3_exec` pode passar. Nada fecha o banco de dados por você: uma API C é arrumada à mão, como `sqlite3_close` faz aqui.',
    'Try it': 'Experimente',
    'Insert three more rows with another `sqlite3_exec` and print `sqlite3_changes` again.':
        'Insira mais três linhas com outro `sqlite3_exec` e imprima `sqlite3_changes` de novo.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
