// The tutorial's "Worker and page thread" lesson (tooling/learn/src/tutorial.js) in Italian, keyed by its English.
export default {
    Runtime: 'Runtime',
    'Worker and page thread': 'Worker e thread della pagina',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lezione {number} del tutorial di crossbind.',
    'Where the native module runs in a browser, and what that changes for a call.':
        'Dove gira il modulo nativo in un browser, e cosa cambia per una chiamata.',
    'A browser app runs the module in a Web Worker unless it asks otherwise. That decides what a call returns and whether the page waits.':
        'Un’app nel browser esegue il modulo in un Web Worker, a meno che non chieda altrimenti. Questo decide cosa restituisce una chiamata e se la pagina attende.',
    "The playground runs the module on the page's own thread. While `slowSum` runs, nothing else on the page does: the timer in `main.js` never ticks. In a worker the same call returns a promise at once and the page stays free.":
        'Il Playground esegue il modulo sul thread della pagina stessa. Mentre `slowSum` è in esecuzione, nient’altro sulla pagina lo è: il timer in `main.js` non scatta mai. In un worker la stessa chiamata restituisce subito una Promise e la pagina resta libera.',
    'That is why every call in this tutorial has an `await`. `initNative({ useWorker: false })` keeps the module on the page thread, where calls return values and callbacks can be passed; see [Worker mode](/reference/js/init-native/#worker).':
        'Ecco perché ogni chiamata di questo tutorial ha un `await`. `initNative({ useWorker: false })` tiene il modulo sul thread della pagina, dove le chiamate restituiscono valori e si possono passare callback; vedi [Modalità worker](/reference/js/init-native/#worker).',
    'Try it': 'Prova tu',
    'Take the `await` off `slowSum` and print `sum`. Here it is still a number; in a worker it would be a promise.':
        'Togli l’`await` da `slowSum` e stampa `sum`. Qui è ancora un numero; in un worker sarebbe una Promise.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
