// The tutorial's "A function" lesson (tooling/learn/src/tutorial.js) in Italian, keyed by its English.
export default {
    Start: 'Primi passi',
    'A function': 'Una funzione',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lezione {number} del tutorial di crossbind.',
    'Declare a function in a C++ header and call it from JavaScript.':
        'Dichiara una funzione in un file di intestazione (header) C++ e chiamala da JavaScript.',
    'crossbind reads your C++ header and binds what it declares: no glue code and no binding file.':
        'crossbind legge il tuo file di intestazione C++ ed espone ciò che dichiara: nessun codice di raccordo (glue code) e nessun file di binding.',
    '`native.h` declares two functions and `native.cpp` defines them. `main.js` imports them from the header like any module, and `await initNative()` loads the native code once.':
        '`native.h` dichiara due funzioni e `native.cpp` le definisce. `main.js` le importa dal file di intestazione come qualsiasi modulo, e `await initNative()` carica il codice nativo una sola volta.',
    "Each call has an `await`: a browser app runs the module in a Web Worker by default, where every call returns a promise. On the playground's page thread the `await` changes nothing, so the same code runs in both.":
        'Ogni chiamata ha un `await`: un’app nel browser esegue il modulo in un Web Worker per impostazione predefinita, dove ogni chiamata restituisce una Promise. Sul thread della pagina del Playground l’`await` non cambia nulla, quindi lo stesso codice gira in entrambi i casi.',
    'Try it': 'Prova tu',
    'Greet someone else and add two other numbers. A change below the imports of `main.js` runs at once; a change to the C++ or the imports compiles first.':
        'Saluta qualcun altro e somma altri due numeri. Una modifica sotto le importazioni di `main.js` viene eseguita subito; una modifica al C++ o alle importazioni viene prima compilata.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
