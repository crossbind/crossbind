// The tutorial's "Worker and page thread" lesson (tooling/learn/src/tutorial.js) in French, keyed by its English.
export default {
    Runtime: 'Exécution',
    'Worker and page thread': 'Worker et thread de la page',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Leçon {number} du tutoriel crossbind.',
    'Where the native module runs in a browser, and what that changes for a call.':
        'Où s’exécute le module natif dans un navigateur, et ce que cela change pour un appel.',
    'A browser app runs the module in a Web Worker unless it asks otherwise. That decides what a call returns and whether the page waits.':
        'Une app web exécute le module dans un Web Worker, sauf si elle demande autre chose. Cela détermine ce que renvoie un appel et si la page attend.',
    "The playground runs the module on the page's own thread. While `slowSum` runs, nothing else on the page does: the timer in `main.js` never ticks. In a worker the same call returns a promise at once and the page stays free.":
        'Le Playground exécute le module sur le thread même de la page. Pendant l’exécution de `slowSum`, rien d’autre ne s’exécute sur la page\u00a0: le minuteur de `main.js` ne se déclenche jamais. Dans un worker, le même appel renvoie aussitôt une promesse et la page reste libre.',
    'That is why every call in this tutorial has an `await`. `initNative({ useWorker: false })` keeps the module on the page thread, where calls return values and callbacks can be passed; see [Worker mode](/reference/js/init-native/#worker).':
        'C’est pourquoi chaque appel de ce tutoriel porte un `await`. `initNative({ useWorker: false })` garde le module sur le thread de la page, où les appels renvoient des valeurs et où l’on peut passer des fonctions de rappel (callbacks)\u202f; consultez [Mode worker](/reference/js/init-native/#worker).',
    'Try it': 'Essayer',
    'Take the `await` off `slowSum` and print `sum`. Here it is still a number; in a worker it would be a promise.':
        'Retirez `await` devant `slowSum` et affichez `sum`. Ici, c’est toujours un nombre\u202f; dans un worker, ce serait une promesse.',
    'Tutorial: {title}': 'Tutoriel\u00a0: {title}',
};
