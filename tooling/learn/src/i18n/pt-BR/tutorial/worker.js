// The tutorial's "Worker and page thread" lesson (tooling/learn/src/tutorial.js) in Brazilian Portuguese, keyed by its English.
export default {
    Runtime: 'Tempo de execução',
    'Worker and page thread': 'Worker e thread da página',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lição {number} do tutorial do crossbind.',
    'Where the native module runs in a browser, and what that changes for a call.':
        'Onde o módulo nativo roda em um navegador, e o que isso muda para uma chamada.',
    'A browser app runs the module in a Web Worker unless it asks otherwise. That decides what a call returns and whether the page waits.':
        'Um app de navegador roda o módulo em um Web Worker, a menos que peça o contrário. Isso decide o que uma chamada retorna e se a página espera.',
    "The playground runs the module on the page's own thread. While `slowSum` runs, nothing else on the page does: the timer in `main.js` never ticks. In a worker the same call returns a promise at once and the page stays free.":
        'O playground roda o módulo na própria thread da página. Enquanto `slowSum` roda, nada mais na página roda: o timer em `main.js` nunca dispara. Em um worker, a mesma chamada retorna uma promise na hora, e a página continua livre.',
    'That is why every call in this tutorial has an `await`. `initNative({ useWorker: false })` keeps the module on the page thread, where calls return values and callbacks can be passed; see [Worker mode](/reference/js/init-native/#worker).':
        'É por isso que toda chamada neste tutorial tem um `await`. `initNative({ useWorker: false })` mantém o módulo na thread da página, onde as chamadas retornam valores e callbacks podem ser passados; veja [Modo worker](/reference/js/init-native/#worker).',
    'Try it': 'Experimente',
    'Take the `await` off `slowSum` and print `sum`. Here it is still a number; in a worker it would be a promise.':
        'Tire o `await` de `slowSum` e imprima `sum`. Aqui ele ainda é um número; em um worker, seria uma promise.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
