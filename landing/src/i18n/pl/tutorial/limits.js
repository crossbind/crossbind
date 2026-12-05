// The tutorial's "What does not bind" lesson (tooling/learn/src/tutorial.js) in Polish, keyed by its English.
export default {
    'C++': 'C++',
    'What does not bind': 'Granice bindingów',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Lekcja {number} samouczka crossbind.',
    'The C++ that crossbind leaves out, such as templates and overloads by type, and how to wrap it.':
        'Kod C++, który crossbind pomija, na przykład szablony i przeciążenia według typu, oraz sposób, aby go opakować.',
    'crossbind binds a subset of C++. What falls outside is left out without an error, and a small wrapper brings it back.':
        'crossbind udostępnia podzbiór języka C++. To, co wykracza poza niego, jest pomijane bez błędu, a małe opakowanie przywraca do tego dostęp.',
    "A template has no single type, so `larger` does not bind; `largerInt`, a plain function over it, does. Overloads are told apart by their number of arguments: `describe(7, 'km')` works, but the `std::string` one has the same count as the `int` one and cannot be reached.":
        "Szablon nie ma jednego typu, więc `larger` nie jest udostępniane; `largerInt`, zwykła funkcja, która z niego korzysta, jest. Przeciążenia są rozróżniane po liczbie argumentów: `describe(7, 'km')` działa, ale przeciążenie z `std::string` ma tyle samo argumentów co przeciążenie z `int` i jest niedostępne.",
    'Also left out: private members, operators, a second base class, and array or struct fields. A function over a type it does not know, such as `std::pair`, fails when called. [C++ bindings](/guide/bindings/#rules) has the rules.':
        'Pomijane są też: składowe prywatne, operatory, druga klasa bazowa oraz pola będące tablicami lub strukturami. Funkcja używająca typu, którego crossbind nie zna, na przykład `std::pair`, kończy się błędem przy wywołaniu. Strona [Bindingi C++](/guide/bindings/#rules) opisuje reguły.',
    'Try it': 'Wypróbuj',
    "Call `describe('seven', 'km')` and read the error: which overload answered?":
        "Wywołaj `describe('seven', 'km')` i przeczytaj błąd: które przeciążenie odpowiedziało?",
    'Tutorial: {title}': 'Samouczek: {title}',
};
