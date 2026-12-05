// The tutorial's "Structs and enums" lesson (tooling/learn/src/tutorial.js) in Italian, keyed by its English.
export default {
    'C++': 'C++',
    'Structs and enums': 'Struct ed enum',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lezione {number} del tutorial di crossbind.',
    'Structs with public fields and scoped enums, used from JavaScript.':
        'Struct con campi pubblici ed enum con ambito, usati da JavaScript.',
    'The public fields of a struct become properties, and every member of an enum is there by name.':
        'I campi pubblici di una struct diventano proprietà, e ogni membro di un enum è disponibile per nome.',
    '`await new Point()` makes a `Point` with both fields at zero. A field is a property: `await at.x` reads it and `at.x = 1` writes it. `step` takes the point by value, so C++ works on a copy and returns a new one.':
        '`await new Point()` crea un `Point` con entrambi i campi a zero. Un campo è una proprietà: `await at.x` lo legge e `at.x = 1` lo scrive. `step` accetta il punto per valore, quindi il C++ lavora su una copia e ne restituisce uno nuovo.',
    'The members of `enum class Direction` are `Direction.North`, `Direction.East` and so on, and they pass straight into C++. A field of a number, a `bool` or a `std::string` is a property; one of vector or class type needs accessor methods.':
        'I membri di `enum class Direction` sono `Direction.North`, `Direction.East` e così via, e passano direttamente al C++. Un campo di tipo numero, `bool` o `std::string` è una proprietà; uno di tipo vettore o classe richiede metodi di accesso.',
    'Try it': 'Prova tu',
    'Walk the square the other way round. There is no `turnLeft`: call `turnRight` three times.':
        'Percorri il quadrato nell’altro verso. Non c’è un `turnLeft`: chiama `turnRight` tre volte.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
