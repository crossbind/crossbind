// The tutorial's "A function" lesson (tooling/learn/src/tutorial.js) in German, keyed by its English.
export default {
    Start: 'Einstieg',
    'A function': 'Eine Funktion',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lektion {number} des crossbind-Tutorials.',
    'Declare a function in a C++ header and call it from JavaScript.':
        'Deklariere eine Funktion in einer C++-Header-Datei und rufe sie aus JavaScript auf.',
    'crossbind reads your C++ header and binds what it declares: no glue code and no binding file.':
        'crossbind liest deine C++-Header-Datei und macht verfügbar, was sie deklariert: kein Glue-Code und keine Binding-Datei.',
    '`native.h` declares two functions and `native.cpp` defines them. `main.js` imports them from the header like any module, and `await initNative()` loads the native code once.':
        '`native.h` deklariert zwei Funktionen, und `native.cpp` definiert sie. `main.js` importiert sie wie jedes Modul aus der Header-Datei, und `await initNative()` lädt den nativen Code einmal.',
    "Each call has an `await`: a browser app runs the module in a Web Worker by default, where every call returns a promise. On the playground's page thread the `await` changes nothing, so the same code runs in both.":
        'Jeder Aufruf hat ein `await`: Eine Browser-App führt das Modul standardmäßig in einem Web Worker aus, wo jeder Aufruf ein Promise zurückgibt. Im Thread der Playground-Seite ändert das `await` nichts, daher läuft derselbe Code in beiden.',
    'Try it': 'Ausprobieren',
    'Greet someone else and add two other numbers. A change below the imports of `main.js` runs at once; a change to the C++ or the imports compiles first.':
        'Begrüße jemand anderen und addiere zwei andere Zahlen. Eine Änderung unterhalb der Importe von `main.js` läuft sofort; eine Änderung am C++ oder an den Importen wird zuerst kompiliert.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
