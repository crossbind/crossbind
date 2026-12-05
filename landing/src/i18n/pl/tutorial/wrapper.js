// The tutorial's "A class around a C API" lesson (tooling/learn/src/tutorial.js) in Polish, keyed by its English.
export default {
    Libraries: 'Biblioteki',
    'A class around a C API': 'Klasa wokół API języka C',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Lekcja {number} samouczka crossbind.',
    'Wrap a C API in a small C++ class so JavaScript gets an object instead of pointers.':
        'Opakuj API języka C w małą klasę C++, aby JavaScript dostał obiekt zamiast wskaźników.',
    'A few lines of C++ turn a C API into a class: the constructor opens, the destructor closes, and a status code becomes an exception.':
        'Kilka wierszy kodu C++ zamienia API języka C w klasę: konstruktor otwiera, destruktor zamyka, a kod stanu staje się wyjątkiem.',
    '`database.h` includes `sqlite3.h` and keeps the `sqlite3 *` private, so JavaScript sees no pointer. `await new Database()` opens the database, `run` executes a statement, and `delete()` runs the destructor, which closes it.':
        '`database.h` dołącza `sqlite3.h` i trzyma `sqlite3 *` jako składową prywatną, więc JavaScript nie widzi żadnego wskaźnika. `await new Database()` otwiera bazę danych, `run` wykonuje instrukcję, a `delete()` uruchamia destruktor, który ją zamyka.',
    'This is the pattern for whatever the generator does not bind as it is, and for an API you want shaped for JavaScript. [Wrapping what does not fit](/guide/bindings/#wrapper) has more of it.':
        'To wzorzec dla wszystkiego, czego generator nie udostępnia w obecnej postaci, i dla API, które chcesz dopasować do kodu JavaScript. Sekcja [Opakowywanie tego, co się nie mieści](/guide/bindings/#wrapper) opisuje go dokładniej.',
    'Try it': 'Wypróbuj',
    'Run a statement with a typo in it inside a `try`, and print the error the class throws.':
        'Wykonaj wewnątrz `try` instrukcję z literówką i wypisz błąd zgłoszony przez klasę.',
    'Tutorial: {title}': 'Samouczek: {title}',
};
