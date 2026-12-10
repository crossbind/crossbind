// The tutorial's "Worker and page thread" lesson (tooling/learn/src/tutorial.js) in Turkish, keyed by its English.
export default {
    Runtime: 'Çalışma zamanı',
    'Worker and page thread': 'Worker ve sayfa iş parçacığı',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} crossbind öğreticisinin {number}. dersi.',
    'Where the native module runs in a browser, and what that changes for a call.':
        'Native modülün tarayıcıda nerede çalıştığı ve bunun bir çağrı için neyi değiştirdiği.',
    'A browser app runs the module in a Web Worker unless it asks otherwise. That decides what a call returns and whether the page waits.':
        "Bir tarayıcı uygulaması, aksini istemedikçe modülü bir Web Worker'da çalıştırır. Bir çağrının ne döndürdüğünü ve sayfanın bekleyip beklemediğini bu belirler.",
    "The playground runs the module on the page's own thread. While `slowSum` runs, nothing else on the page does: the timer in `main.js` never ticks. In a worker the same call returns a promise at once and the page stays free.":
        "Deneme alanı, modülü sayfanın kendi iş parçacığında çalıştırır. `slowSum` çalışırken sayfada başka hiçbir şey çalışmaz: `main.js` içindeki zamanlayıcı hiç ilerlemez. Bir worker'da aynı çağrı hemen bir promise döndürür ve sayfa serbest kalır.",
    'That is why every call in this tutorial has an `await`. `initNative({ useWorker: false })` keeps the module on the page thread, where calls return values and callbacks can be passed; see [Worker mode](/reference/js/init-native/#worker).':
        'Bu öğreticideki her çağrıda bir `await` olmasının nedeni budur. `initNative({ useWorker: false })` modülü sayfa iş parçacığında tutar; orada çağrılar değer döndürür ve callback verilebilir. Bkz. [Worker modu](/reference/js/init-native/#worker).',
    'Try it': 'Deneyin',
    'Take the `await` off `slowSum` and print `sum`. Here it is still a number; in a worker it would be a promise.':
        "`slowSum` önündeki `await` ifadesini kaldırın ve `sum` değerini yazdırın. Burada hâlâ bir sayıdır; bir worker'da promise olurdu.",
    'Tutorial: {title}': 'Öğretici: {title}',
};
