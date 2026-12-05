// The tutorial's "Structs and enums" lesson (tooling/learn/src/tutorial.js) in Polish, keyed by its English.
export default {
    'C++': 'C++',
    'Structs and enums': 'Typy struct i enum',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Lekcja {number} samouczka crossbind.',
    'Structs with public fields and scoped enums, used from JavaScript.':
        'Struktury z publicznymi polami i typy wyliczeniowe z zakresem, używane z kodu JavaScript.',
    'The public fields of a struct become properties, and every member of an enum is there by name.':
        'Publiczne pola struktury stają się właściwościami, a każdy element typu wyliczeniowego jest dostępny po nazwie.',
    '`await new Point()` makes a `Point` with both fields at zero. A field is a property: `await at.x` reads it and `at.x = 1` writes it. `step` takes the point by value, so C++ works on a copy and returns a new one.':
        '`await new Point()` tworzy `Point` z oboma polami równymi zero. Pole to właściwość: `await at.x` ją odczytuje, a `at.x = 1` zapisuje. `step` przyjmuje punkt przez wartość, więc kod C++ pracuje na kopii i zwraca nowy punkt.',
    'The members of `enum class Direction` are `Direction.North`, `Direction.East` and so on, and they pass straight into C++. A field of a number, a `bool` or a `std::string` is a property; one of vector or class type needs accessor methods.':
        'Elementy `enum class Direction` to `Direction.North`, `Direction.East` i tak dalej, i przechodzą prosto do kodu C++. Pole typu liczbowego, `bool` lub `std::string` jest właściwością; pole typu wektora lub klasy wymaga metod dostępowych.',
    'Try it': 'Wypróbuj',
    'Walk the square the other way round. There is no `turnLeft`: call `turnRight` three times.':
        'Obejdź kwadrat w drugą stronę. Nie ma `turnLeft`: wywołaj `turnRight` trzy razy.',
    'Tutorial: {title}': 'Samouczek: {title}',
};
