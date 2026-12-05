// The tutorial's "What does not bind" lesson (tooling/learn/src/tutorial.js) in Italian, keyed by its English.
export default {
    'C++': 'C++',
    'What does not bind': 'Cosa non si espone',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lezione {number} del tutorial di crossbind.',
    'The C++ that crossbind leaves out, such as templates and overloads by type, and how to wrap it.':
        'Il C++ che crossbind tralascia, come i template e gli overload per tipo, e come incapsularlo.',
    'crossbind binds a subset of C++. What falls outside is left out without an error, and a small wrapper brings it back.':
        'crossbind espone un sottoinsieme del C++. Ciò che resta fuori viene omesso senza errori, e un piccolo wrapper lo recupera.',
    "A template has no single type, so `larger` does not bind; `largerInt`, a plain function over it, does. Overloads are told apart by their number of arguments: `describe(7, 'km')` works, but the `std::string` one has the same count as the `int` one and cannot be reached.":
        "Un template non ha un unico tipo, quindi `larger` non viene esposto; `largerInt`, una semplice funzione che lo usa, sì. Gli overload si distinguono per numero di argomenti: `describe(7, 'km')` funziona, ma quello con `std::string` ha lo stesso numero di quello con `int` e non si può raggiungere.",
    'Also left out: private members, operators, a second base class, and array or struct fields. A function over a type it does not know, such as `std::pair`, fails when called. [C++ bindings](/guide/bindings/#rules) has the rules.':
        'Vengono omessi anche: membri privati, operatori, una seconda classe base e campi array o struct. Una funzione su un tipo che non conosce, come `std::pair`, fallisce quando viene chiamata. [Binding C++](/guide/bindings/#rules) ne riporta le regole.',
    'Try it': 'Prova tu',
    "Call `describe('seven', 'km')` and read the error: which overload answered?":
        "Chiama `describe('seven', 'km')` e leggi l’errore: quale overload ha risposto?",
    'Tutorial: {title}': 'Tutorial: {title}',
};
