// The tutorial's "A C API from JavaScript" lesson (tooling/learn/src/tutorial.js) in German, keyed by its English.
export default {
    Libraries: 'Bibliotheken',
    'A C API from JavaScript': 'Eine C-API aus JavaScript',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lektion {number} des crossbind-Tutorials.',
    "Call a C library's own functions from JavaScript: handles, out-parameters and constants.":
        'Rufe die eigenen Funktionen einer C-Bibliothek aus JavaScript auf: Handles, Ausgabeparameter und Konstanten.',
    "A C library's own functions are callable as they are. Its handles, its out-parameters and its constants cross too.":
        'Die eigenen Funktionen einer C-Bibliothek lassen sich unverändert aufrufen. Auch ihre Handles, Ausgabeparameter und Konstanten gelangen herüber.',
    '`sqlite3_open` returns the database through a `sqlite3 **`. `allocPointer(1)` makes room for that pointer and `readPointerAt` reads it back as a handle, which later calls take as their `sqlite3 *`. `SQLITE_OK` is a `#define`, bound because `main.js` imports it.':
        '`sqlite3_open` gibt die Datenbank über ein `sqlite3 **` zurück. `allocPointer(1)` schafft Platz für diesen Zeiger, und `readPointerAt` liest ihn als Handle zurück, das spätere Aufrufe als ihr `sqlite3 *` nehmen. `SQLITE_OK` ist ein `#define`, verfügbar, weil `main.js` es importiert.',
    '`null` stands for a C `NULL`, here for the callback and the two pointers `sqlite3_exec` can do without. Nothing closes the database for you: a C API is tidied up by hand, as `sqlite3_close` does here.':
        '`null` steht für ein C-`NULL`, hier für den Callback und die zwei Zeiger, auf die `sqlite3_exec` verzichten kann. Nichts schließt die Datenbank für dich: Hinter einer C-API wird von Hand aufgeräumt, wie hier mit `sqlite3_close`.',
    'Try it': 'Ausprobieren',
    'Insert three more rows with another `sqlite3_exec` and print `sqlite3_changes` again.':
        'Füge mit einem weiteren `sqlite3_exec` drei weitere Zeilen ein und gib `sqlite3_changes` erneut aus.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
