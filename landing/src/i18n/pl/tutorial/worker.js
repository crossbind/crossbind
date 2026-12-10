// The tutorial's "Worker and page thread" lesson (tooling/learn/src/tutorial.js) in Polish, keyed by its English.
export default {
    Runtime: 'Środowisko uruchomieniowe',
    'Worker and page thread': 'Worker i wątek strony',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Lekcja {number} samouczka crossbind.',
    'Where the native module runs in a browser, and what that changes for a call.':
        'Gdzie moduł natywny działa w przeglądarce i co to zmienia dla wywołania.',
    'A browser app runs the module in a Web Worker unless it asks otherwise. That decides what a call returns and whether the page waits.':
        'Aplikacja przeglądarkowa uruchamia moduł w Web Workerze, chyba że poprosi inaczej. Od tego zależy, co zwraca wywołanie i czy strona czeka.',
    "The playground runs the module on the page's own thread. While `slowSum` runs, nothing else on the page does: the timer in `main.js` never ticks. In a worker the same call returns a promise at once and the page stays free.":
        'Piaskownica uruchamia moduł we własnym wątku strony. Gdy działa `slowSum`, nic innego na stronie nie działa: licznik czasu w `main.js` ani razu nie tyka. W workerze to samo wywołanie od razu zwraca Promise, a strona pozostaje wolna.',
    'That is why every call in this tutorial has an `await`. `initNative({ useWorker: false })` keeps the module on the page thread, where calls return values and callbacks can be passed; see [Worker mode](/reference/js/init-native/#worker).':
        'Dlatego każde wywołanie w tym samouczku ma `await`. `initNative({ useWorker: false })` trzyma moduł w wątku strony, gdzie wywołania zwracają wartości, a funkcje zwrotne można przekazywać; zobacz [Tryb worker](/reference/js/init-native/#worker).',
    'Try it': 'Wypróbuj',
    'Take the `await` off `slowSum` and print `sum`. Here it is still a number; in a worker it would be a promise.':
        'Usuń `await` przed `slowSum` i wypisz `sum`. Tutaj to nadal liczba; w workerze byłby to Promise.',
    'Tutorial: {title}': 'Samouczek: {title}',
};
