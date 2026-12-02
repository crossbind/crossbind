// The tutorial's "A function" lesson (tooling/learn/src/tutorial.js) in Spanish, keyed by its English.
export default {
    Start: 'Primeros pasos',
    'A function': 'Una función',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lección {number} del tutorial de crossbind.',
    'Declare a function in a C++ header and call it from JavaScript.':
        'Declara una función en un archivo de encabezado de C++ y llámala desde JavaScript.',
    'crossbind reads your C++ header and binds what it declares: no glue code and no binding file.':
        'crossbind lee tu archivo de encabezado de C++ y expone lo que declara: sin código de unión ni archivo de bindings.',
    '`native.h` declares two functions and `native.cpp` defines them. `main.js` imports them from the header like any module, and `await initNative()` loads the native code once.':
        '`native.h` declara dos funciones y `native.cpp` las define. `main.js` las importa desde el archivo de encabezado como cualquier módulo, y `await initNative()` carga el código nativo una vez.',
    "Each call has an `await`: a browser app runs the module in a Web Worker by default, where every call returns a promise. On the playground's page thread the `await` changes nothing, so the same code runs in both.":
        'Cada llamada lleva un `await`: una app de navegador ejecuta el módulo en un Web Worker por defecto, donde cada llamada devuelve una promesa. En el hilo de la página del playground, el `await` no cambia nada, así que el mismo código funciona en ambos.',
    'Try it': 'Pruébalo',
    'Greet someone else and add two other numbers. A change below the imports of `main.js` runs at once; a change to the C++ or the imports compiles first.':
        'Saluda a otra persona y suma otros dos números. Un cambio debajo de las importaciones de `main.js` se ejecuta al instante; un cambio en el C++ o en las importaciones se compila primero.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
