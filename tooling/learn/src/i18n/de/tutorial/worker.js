// The tutorial's "Worker and page thread" lesson (tooling/learn/src/tutorial.js) in German, keyed by its English.
export default {
    Runtime: 'Laufzeit',
    'Worker and page thread': 'Worker und Thread der Seite',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lektion {number} des crossbind-Tutorials.',
    'Where the native module runs in a browser, and what that changes for a call.':
        'Wo das native Modul in einem Browser läuft und was das für einen Aufruf ändert.',
    'A browser app runs the module in a Web Worker unless it asks otherwise. That decides what a call returns and whether the page waits.':
        'Eine Browser-App führt das Modul in einem Web Worker aus, sofern sie nichts anderes verlangt. Das entscheidet, was ein Aufruf zurückgibt und ob die Seite wartet.',
    "The playground runs the module on the page's own thread. While `slowSum` runs, nothing else on the page does: the timer in `main.js` never ticks. In a worker the same call returns a promise at once and the page stays free.":
        'Der Playground führt das Modul im eigenen Thread der Seite aus. Solange `slowSum` läuft, läuft sonst nichts auf der Seite: Der Timer in `main.js` tickt nie. In einem Worker gibt derselbe Aufruf sofort ein Promise zurück, und die Seite bleibt frei.',
    'That is why every call in this tutorial has an `await`. `initNative({ useWorker: false })` keeps the module on the page thread, where calls return values and callbacks can be passed; see [Worker mode](/reference/js/init-native/#worker).':
        'Deshalb hat jeder Aufruf in diesem Tutorial ein `await`. `initNative({ useWorker: false })` hält das Modul im Thread der Seite, wo Aufrufe Werte zurückgeben und Callbacks übergeben werden können; siehe [Worker-Modus](/reference/js/init-native/#worker).',
    'Try it': 'Ausprobieren',
    'Take the `await` off `slowSum` and print `sum`. Here it is still a number; in a worker it would be a promise.':
        'Entferne das `await` vor `slowSum` und gib `sum` aus. Hier ist es weiterhin eine Zahl; in einem Worker wäre es ein Promise.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
