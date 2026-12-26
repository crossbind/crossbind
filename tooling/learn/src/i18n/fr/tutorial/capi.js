// The tutorial's "A C API from JavaScript" lesson (tooling/learn/src/tutorial.js) in French, keyed by its English.
export default {
    Libraries: 'Bibliothèques',
    'A C API from JavaScript': 'Une API C depuis JavaScript',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Leçon {number} du tutoriel crossbind.',
    "Call a C library's own functions from JavaScript: handles, out-parameters and constants.":
        'Appelez directement les fonctions d’une bibliothèque C depuis JavaScript\u00a0: handles, paramètres de sortie et constantes.',
    "A C library's own functions are callable as they are. Its handles, its out-parameters and its constants cross too.":
        'Les fonctions d’une bibliothèque C s’appellent directement, telles quelles. Ses handles, ses paramètres de sortie et ses constantes passent aussi.',
    '`sqlite3_open` returns the database through a `sqlite3 **`. `allocPointer(1)` makes room for that pointer and `readPointerAt` reads it back as a handle, which later calls take as their `sqlite3 *`. `SQLITE_OK` is a `#define`, bound because `main.js` imports it.':
        '`sqlite3_open` renvoie la base de données par un `sqlite3 **`. `allocPointer(1)` réserve la place de ce pointeur et `readPointerAt` le relit sous forme de handle, que les appels suivants prennent comme `sqlite3 *`. `SQLITE_OK` est un `#define`, exposé à JavaScript parce que `main.js` l’importe.',
    '`null` stands for a C `NULL`, here for the callback and the two pointers `sqlite3_exec` can do without. Nothing closes the database for you: a C API is tidied up by hand, as `sqlite3_close` does here.':
        '`null` tient lieu de `NULL` en C, ici pour la fonction de rappel (callback) et les deux pointeurs dont `sqlite3_exec` peut se passer. Rien ne ferme la base de données à votre place\u00a0: avec une API C, le ménage se fait à la main, comme ici avec `sqlite3_close`.',
    'Try it': 'Essayer',
    'Insert three more rows with another `sqlite3_exec` and print `sqlite3_changes` again.':
        'Insérez trois lignes de plus avec un autre `sqlite3_exec` et affichez de nouveau `sqlite3_changes`.',
    'Tutorial: {title}': 'Tutoriel\u00a0: {title}',
};
