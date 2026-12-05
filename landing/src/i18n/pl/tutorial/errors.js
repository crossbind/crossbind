// The tutorial's "Optional values and exceptions" lesson (tooling/learn/src/tutorial.js) in Polish, keyed by its English.
export default {
    'C++': 'C++',
    'Optional values and exceptions': 'Wartości opcjonalne i wyjątki',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Lekcja {number} samouczka crossbind.',
    'An empty std::optional and a thrown C++ exception, as JavaScript sees them.':
        'Pusty std::optional i zgłoszony wyjątek C++ z punktu widzenia kodu JavaScript.',
    'An empty `std::optional` arrives as no value, and a C++ exception as an `Error`.':
        'Pusty `std::optional` trafia do kodu JavaScript jako brak wartości, a wyjątek C++ jako `Error`.',
    '`indexOf` returns a `std::optional<int>`: the index when the letter is there, and no value when the optional is empty, which `??` replaces with a default. Its `char` parameter takes a one-letter string.':
        '`indexOf` zwraca `std::optional<int>`: indeks, gdy litera występuje, i brak wartości, gdy obiekt optional jest pusty, co `??` zastępuje wartością domyślną. Jego parametr `char` przyjmuje jednoliterowy ciąg znaków.',
    "`parsePercent` throws a `std::out_of_range`, and `main.js` catches it as an `Error`. On the web its message is the exception's type followed by its text.":
        '`parsePercent` zgłasza `std::out_of_range`, a `main.js` przechwytuje go jako `Error`. W przeglądarce jego komunikat to typ wyjątku, a po nim jego tekst.',
    'Try it': 'Wypróbuj',
    "Add `'abc'` to the list: `std::stoi` throws an exception of its own. Then look for a letter that occurs twice.":
        "Dodaj `'abc'` do listy: `std::stoi` zgłasza własny wyjątek. Potem poszukaj litery, która występuje dwa razy.",
    'Tutorial: {title}': 'Samouczek: {title}',
};
