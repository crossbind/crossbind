// The tutorial's "A function" lesson (tooling/learn/src/tutorial.js) in French, keyed by its English.
export default {
    Start: 'Premiers pas',
    'A function': 'Une fonction',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Leçon {number} du tutoriel crossbind.',
    'Declare a function in a C++ header and call it from JavaScript.':
        'Déclarez une fonction dans un fichier d’en-tête C++ et appelez-la depuis JavaScript.',
    'crossbind reads your C++ header and binds what it declares: no glue code and no binding file.':
        'crossbind lit votre fichier d’en-tête C++ et expose à JavaScript ce qu’il déclare\u00a0: ni code de liaison, ni fichier de binding.',
    '`native.h` declares two functions and `native.cpp` defines them. `main.js` imports them from the header like any module, and `await initNative()` loads the native code once.':
        '`native.h` déclare deux fonctions et `native.cpp` les définit. `main.js` les importe depuis le fichier d’en-tête comme n’importe quel module, et `await initNative()` charge le code natif une seule fois.',
    "Each call has an `await`: a browser app runs the module in a Web Worker by default, where every call returns a promise. On the playground's page thread the `await` changes nothing, so the same code runs in both.":
        'Chaque appel porte un `await`\u00a0: par défaut, une app web exécute le module dans un Web Worker, où chaque appel renvoie une promesse. Sur le thread de la page du Playground, `await` ne change rien\u00a0: le même code fonctionne donc dans les deux cas.',
    'Try it': 'Essayer',
    'Greet someone else and add two other numbers. A change below the imports of `main.js` runs at once; a change to the C++ or the imports compiles first.':
        'Saluez quelqu’un d’autre et additionnez deux autres nombres. Une modification sous les imports de `main.js` s’exécute aussitôt\u202f; une modification du C++ ou des imports passe d’abord par la compilation.',
    'Tutorial: {title}': 'Tutoriel\u00a0: {title}',
};
