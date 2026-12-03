// The tutorial's "What does not bind" lesson (tooling/learn/src/tutorial.js) in German, keyed by its English.
export default {
    'C++': 'C++',
    'What does not bind': 'Grenzen des Bindings',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lektion {number} des crossbind-Tutorials.',
    'The C++ that crossbind leaves out, such as templates and overloads by type, and how to wrap it.':
        'Das C++, das crossbind auslässt, etwa Templates und Überladungen nach Typ, und wie du es kapselst.',
    'crossbind binds a subset of C++. What falls outside is left out without an error, and a small wrapper brings it back.':
        'crossbind macht eine Teilmenge von C++ verfügbar. Was nicht hineinfällt, wird ohne Fehler ausgelassen, und ein kleiner Wrapper holt es zurück.',
    "A template has no single type, so `larger` does not bind; `largerInt`, a plain function over it, does. Overloads are told apart by their number of arguments: `describe(7, 'km')` works, but the `std::string` one has the same count as the `int` one and cannot be reached.":
        "Ein Template hat keinen einzelnen Typ, daher wird `larger` nicht verfügbar; `largerInt`, eine einfache Funktion darüber, schon. Überladungen werden an der Anzahl ihrer Argumente unterschieden: `describe(7, 'km')` funktioniert, aber die Variante mit `std::string` hat dieselbe Anzahl wie die mit `int` und ist nicht erreichbar.",
    'Also left out: private members, operators, a second base class, and array or struct fields. A function over a type it does not know, such as `std::pair`, fails when called. [C++ bindings](/guide/bindings/#rules) has the rules.':
        'Ebenfalls ausgelassen: private Member, Operatoren, eine zweite Basisklasse sowie Array- oder Struct-Felder. Eine Funktion über einen Typ, den es nicht kennt, etwa `std::pair`, scheitert beim Aufruf. [C++-Bindings](/guide/bindings/#rules) enthält die Regeln.',
    'Try it': 'Ausprobieren',
    "Call `describe('seven', 'km')` and read the error: which overload answered?":
        "Rufe `describe('seven', 'km')` auf und lies den Fehler: Welche Überladung hat geantwortet?",
    'Tutorial: {title}': 'Tutorial: {title}',
};
