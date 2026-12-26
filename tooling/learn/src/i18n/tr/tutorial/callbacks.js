// The tutorial's "Callbacks" lesson (tooling/learn/src/tutorial.js) in Turkish, keyed by its English.
export default {
    'C++': 'C++',
    Callbacks: "Callback'ler",
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} crossbind öğreticisinin {number}. dersi.',
    'Pass a JavaScript function to C++ and let C++ call it.':
        "C++'a bir JavaScript fonksiyonu verin ve onu C++ çağırsın.",
    'C++ can call a JavaScript function you pass it: a function pointer parameter takes one.':
        'C++, ona verdiğiniz bir JavaScript fonksiyonunu çağırabilir: bir fonksiyon işaretçisi (function pointer) parametresi böyle bir fonksiyon alır.',
    '`countdown` takes a `Visitor`, a pointer to a function, and calls it once for each number; `applyTwice` uses the value its callback returns. A function passed to C++ holds a slot in the module until `releaseCallback` frees it.':
        "`countdown`, bir fonksiyon işaretçisi olan `Visitor` tipinde bir değer alır ve onu her sayı için bir kez çağırır; `applyTwice` ise callback'inin döndürdüğü değeri kullanır. C++'a verilen bir fonksiyon, `releaseCallback` onu serbest bırakana kadar modülde bir yuva tutar.",
    'A JavaScript function cannot cross into a Web Worker. An app that passes callbacks keeps the module on the page thread, which is what `useWorker: false` asks for; the playground runs there in any case.':
        "Bir JavaScript fonksiyonu bir Web Worker'a geçemez. Callback veren bir uygulama modülü sayfa iş parçacığında tutar; `useWorker: false` de bunu ister. Deneme alanı zaten orada çalışır.",
    'Try it': 'Deneyin',
    'Pass `applyTwice` a function that squares its value, and count down from 5.':
        "`applyTwice` fonksiyonuna değerinin karesini alan bir fonksiyon verin ve 5'ten geriye sayın.",
    'Tutorial: {title}': 'Öğretici: {title}',
};
