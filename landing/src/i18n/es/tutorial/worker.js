// The tutorial's "Worker and page thread" lesson (tooling/learn/src/tutorial.js) in Spanish, keyed by its English.
export default {
    Runtime: 'Tiempo de ejecución',
    'Worker and page thread': 'Worker e hilo de la página',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lección {number} del tutorial de crossbind.',
    'Where the native module runs in a browser, and what that changes for a call.':
        'Dónde se ejecuta el módulo nativo en un navegador, y qué cambia eso para una llamada.',
    'A browser app runs the module in a Web Worker unless it asks otherwise. That decides what a call returns and whether the page waits.':
        'Una app de navegador ejecuta el módulo en un Web Worker a menos que pida otra cosa. Eso decide qué devuelve una llamada y si la página espera.',
    "The playground runs the module on the page's own thread. While `slowSum` runs, nothing else on the page does: the timer in `main.js` never ticks. In a worker the same call returns a promise at once and the page stays free.":
        'El playground ejecuta el módulo en el propio hilo de la página. Mientras se ejecuta `slowSum`, no se ejecuta nada más en la página: el temporizador de `main.js` nunca avanza. En un worker, la misma llamada devuelve una promesa al instante y la página queda libre.',
    'That is why every call in this tutorial has an `await`. `initNative({ useWorker: false })` keeps the module on the page thread, where calls return values and callbacks can be passed; see [Worker mode](/reference/js/init-native/#worker).':
        'Por eso cada llamada de este tutorial lleva un `await`. `initNative({ useWorker: false })` mantiene el módulo en el hilo de la página, donde las llamadas devuelven valores y se pueden pasar callbacks; consulta [Modo worker](/reference/js/init-native/#worker).',
    'Try it': 'Pruébalo',
    'Take the `await` off `slowSum` and print `sum`. Here it is still a number; in a worker it would be a promise.':
        'Quita el `await` de `slowSum` e imprime `sum`. Aquí sigue siendo un número; en un worker sería una promesa.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
