// The tutorial's "Callbacks" lesson (tooling/learn/src/tutorial.js) in German, keyed by its English.
export default {
    'C++': 'C++',
    Callbacks: 'Callbacks',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lektion {number} des crossbind-Tutorials.',
    'Pass a JavaScript function to C++ and let C++ call it.':
        'Übergib eine JavaScript-Funktion an C++ und lass C++ sie aufrufen.',
    'C++ can call a JavaScript function you pass it: a function pointer parameter takes one.':
        'C++ kann eine JavaScript-Funktion aufrufen, die du übergibst: Ein Parameter vom Typ Funktionszeiger nimmt sie an.',
    '`countdown` takes a `Visitor`, a pointer to a function, and calls it once for each number; `applyTwice` uses the value its callback returns. A function passed to C++ holds a slot in the module until `releaseCallback` frees it.':
        '`countdown` nimmt einen `Visitor`, einen Zeiger auf eine Funktion, und ruft ihn für jede Zahl einmal auf; `applyTwice` nutzt den Wert, den sein Callback zurückgibt. Eine an C++ übergebene Funktion belegt einen Slot im Modul, bis `releaseCallback` ihn freigibt.',
    'A JavaScript function cannot cross into a Web Worker. An app that passes callbacks keeps the module on the page thread, which is what `useWorker: false` asks for; the playground runs there in any case.':
        'Eine JavaScript-Funktion kann nicht in einen Web Worker gelangen. Eine App, die Callbacks übergibt, hält das Modul im Thread der Seite, und genau das verlangt `useWorker: false`; der Playground läuft ohnehin dort.',
    'Try it': 'Ausprobieren',
    'Pass `applyTwice` a function that squares its value, and count down from 5.':
        'Übergib `applyTwice` eine Funktion, die ihren Wert quadriert, und zähle von 5 herunter.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
