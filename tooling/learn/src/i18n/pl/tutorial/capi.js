// The tutorial's "A C API from JavaScript" lesson (tooling/learn/src/tutorial.js) in Polish, keyed by its English.
export default {
    Libraries: 'Biblioteki',
    'A C API from JavaScript': 'API języka C z kodu JavaScript',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Lekcja {number} samouczka crossbind.',
    "Call a C library's own functions from JavaScript: handles, out-parameters and constants.":
        'Wywołuj własne funkcje biblioteki C z kodu JavaScript: uchwyty, parametry wyjściowe i stałe.',
    "A C library's own functions are callable as they are. Its handles, its out-parameters and its constants cross too.":
        'Własne funkcje biblioteki C można wywoływać bez zmian. Jej uchwyty, parametry wyjściowe i stałe też przechodzą do kodu JavaScript.',
    '`sqlite3_open` returns the database through a `sqlite3 **`. `allocPointer(1)` makes room for that pointer and `readPointerAt` reads it back as a handle, which later calls take as their `sqlite3 *`. `SQLITE_OK` is a `#define`, bound because `main.js` imports it.':
        '`sqlite3_open` zwraca bazę danych przez `sqlite3 **`. `allocPointer(1)` robi miejsce na ten wskaźnik, a `readPointerAt` odczytuje go z powrotem jako uchwyt, który kolejne wywołania przyjmują jako swój `sqlite3 *`. `SQLITE_OK` to `#define`, udostępnione, ponieważ `main.js` je importuje.',
    '`null` stands for a C `NULL`, here for the callback and the two pointers `sqlite3_exec` can do without. Nothing closes the database for you: a C API is tidied up by hand, as `sqlite3_close` does here.':
        '`null` oznacza `NULL` z języka C, tutaj dla funkcji zwrotnej i dwóch wskaźników, bez których może się obejść `sqlite3_exec`. Nic nie zamyka bazy danych za Ciebie: po API języka C sprząta się ręcznie, tak jak robi to tutaj `sqlite3_close`.',
    'Try it': 'Wypróbuj',
    'Insert three more rows with another `sqlite3_exec` and print `sqlite3_changes` again.':
        'Wstaw jeszcze trzy wiersze kolejnym wywołaniem `sqlite3_exec` i ponownie wypisz `sqlite3_changes`.',
    'Tutorial: {title}': 'Samouczek: {title}',
};
