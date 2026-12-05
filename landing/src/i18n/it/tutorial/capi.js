// The tutorial's "A C API from JavaScript" lesson (tooling/learn/src/tutorial.js) in Italian, keyed by its English.
export default {
    Libraries: 'Librerie',
    'A C API from JavaScript': 'Un’API C da JavaScript',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lezione {number} del tutorial di crossbind.',
    "Call a C library's own functions from JavaScript: handles, out-parameters and constants.":
        'Chiama da JavaScript le funzioni di una libreria C: handle, parametri di output e costanti.',
    "A C library's own functions are callable as they are. Its handles, its out-parameters and its constants cross too.":
        'Le funzioni di una libreria C si possono chiamare così come sono. Passano anche i suoi handle, i suoi parametri di output e le sue costanti.',
    '`sqlite3_open` returns the database through a `sqlite3 **`. `allocPointer(1)` makes room for that pointer and `readPointerAt` reads it back as a handle, which later calls take as their `sqlite3 *`. `SQLITE_OK` is a `#define`, bound because `main.js` imports it.':
        '`sqlite3_open` restituisce il database tramite un `sqlite3 **`. `allocPointer(1)` fa spazio a quel puntatore e `readPointerAt` lo rilegge come handle, che le chiamate successive accettano come loro `sqlite3 *`. `SQLITE_OK` è un `#define`, esposto perché `main.js` lo importa.',
    '`null` stands for a C `NULL`, here for the callback and the two pointers `sqlite3_exec` can do without. Nothing closes the database for you: a C API is tidied up by hand, as `sqlite3_close` does here.':
        '`null` sta per un `NULL` C, qui per la callback e i due puntatori di cui `sqlite3_exec` può fare a meno. Nulla chiude il database al posto tuo: un’API C si riordina a mano, come fa qui `sqlite3_close`.',
    'Try it': 'Prova tu',
    'Insert three more rows with another `sqlite3_exec` and print `sqlite3_changes` again.':
        'Inserisci altre tre righe con un altro `sqlite3_exec` e stampa di nuovo `sqlite3_changes`.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
