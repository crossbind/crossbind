// The tutorial's "A class" lesson (tooling/learn/src/tutorial.js) in French, keyed by its English.
export default {
    Start: 'Premiers pas',
    'A class': 'Une classe',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Leçon {number} du tutoriel crossbind.',
    'Declare a class in a C++ header and use it as a JavaScript class.':
        'Déclarez une classe dans un fichier d’en-tête C++ et utilisez-la comme une classe JavaScript.',
    'A C++ class arrives as a JavaScript class: `new` runs its constructor and its public methods are methods.':
        'Une classe C++ arrive sous forme de classe JavaScript\u00a0: `new` exécute son constructeur et ses méthodes publiques deviennent des méthodes.',
    "`native.h` declares `Counter` under a function like the last lesson's. `await new Counter(41)` runs the C++ constructor; `increment` and `value` are its public methods, and `current`, being private, stays inside C++.":
        '`native.h` déclare `Counter` sous une fonction semblable à celle de la leçon précédente. `await new Counter(41)` exécute le constructeur C++\u202f; `increment` et `value` sont ses méthodes publiques, et `current`, qui est privé, reste dans le C++.',
    'The object lives in C++ and JavaScript holds a handle to it. The garbage collector frees it once the handle is gone; [Object lifetime](/tutorial/lifetime/) shows how to free it sooner.':
        'L’objet vit dans le C++ et JavaScript en détient un handle. Le ramasse-miettes le libère une fois le handle disparu\u202f; [Durée de vie des objets](/tutorial/lifetime/) montre comment le libérer plus tôt.',
    'Try it': 'Essayer',
    'Start a second counter at 100, increment it twice and print both values.':
        'Démarrez un second compteur à 100, incrémentez-le deux fois et affichez les deux valeurs.',
    'Tutorial: {title}': 'Tutoriel\u00a0: {title}',
};
