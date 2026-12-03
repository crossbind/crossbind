// The tutorial's "Callbacks" lesson (tooling/learn/src/tutorial.js) in French, keyed by its English.
export default {
    'C++': 'C++',
    Callbacks: 'Fonctions de rappel',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Leçon {number} du tutoriel crossbind.',
    'Pass a JavaScript function to C++ and let C++ call it.':
        'Passez une fonction JavaScript au C++ et laissez le C++ l’appeler.',
    'C++ can call a JavaScript function you pass it: a function pointer parameter takes one.':
        'Le C++ peut appeler une fonction JavaScript que vous lui passez\u00a0: un paramètre de type pointeur de fonction en accepte une.',
    '`countdown` takes a `Visitor`, a pointer to a function, and calls it once for each number; `applyTwice` uses the value its callback returns. A function passed to C++ holds a slot in the module until `releaseCallback` frees it.':
        '`countdown` prend un `Visitor`, un pointeur de fonction, et l’appelle une fois pour chaque nombre\u202f; `applyTwice` utilise la valeur que renvoie sa fonction de rappel (callback). Une fonction passée au C++ occupe un emplacement dans le module jusqu’à ce que `releaseCallback` le libère.',
    'A JavaScript function cannot cross into a Web Worker. An app that passes callbacks keeps the module on the page thread, which is what `useWorker: false` asks for; the playground runs there in any case.':
        'Une fonction JavaScript ne peut pas passer dans un Web Worker. Une app qui passe des fonctions de rappel garde le module sur le thread de la page, ce que demande `useWorker: false`\u202f; le Playground s’y exécute de toute façon.',
    'Try it': 'Essayer',
    'Pass `applyTwice` a function that squares its value, and count down from 5.':
        'Passez à `applyTwice` une fonction qui élève sa valeur au carré, et lancez un compte à rebours à partir de 5.',
    'Tutorial: {title}': 'Tutoriel\u00a0: {title}',
};
