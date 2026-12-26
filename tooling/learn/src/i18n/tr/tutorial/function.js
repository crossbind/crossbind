// The tutorial's "A function" lesson (tooling/learn/src/tutorial.js) in Turkish, keyed by its English.
export default {
    Start: 'Başlangıç',
    'A function': 'Bir fonksiyon',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} crossbind öğreticisinin {number}. dersi.',
    'Declare a function in a C++ header and call it from JavaScript.':
        "Bir C++ başlık dosyasında bir fonksiyon bildirin ve onu JavaScript'ten çağırın.",
    'crossbind reads your C++ header and binds what it declares: no glue code and no binding file.':
        "crossbind, C++ başlık dosyanızı (header) okur ve bildirdiklerini JavaScript'e açar: ne yapıştırıcı kod ne de binding dosyası gerekir.",
    '`native.h` declares two functions and `native.cpp` defines them. `main.js` imports them from the header like any module, and `await initNative()` loads the native code once.':
        '`native.h` iki fonksiyon bildirir, `native.cpp` de onları tanımlar. `main.js` onları başlık dosyasından herhangi bir modül gibi içe aktarır; `await initNative()` da native kodu bir kez yükler.',
    "Each call has an `await`: a browser app runs the module in a Web Worker by default, where every call returns a promise. On the playground's page thread the `await` changes nothing, so the same code runs in both.":
        "Her çağrıda bir `await` var: bir tarayıcı uygulaması modülü varsayılan olarak bir Web Worker'da çalıştırır ve orada her çağrı bir promise döndürür. Deneme alanının sayfa iş parçacığında `await` hiçbir şeyi değiştirmez; bu yüzden aynı kod ikisinde de çalışır.",
    'Try it': 'Deneyin',
    'Greet someone else and add two other numbers. A change below the imports of `main.js` runs at once; a change to the C++ or the imports compiles first.':
        'Başka birini selamlayın ve başka iki sayıyı toplayın. `main.js` içinde içe aktarmaların altındaki bir değişiklik hemen çalışır; C++ kodundaki ya da içe aktarmalardaki bir değişiklik önce derlenir.',
    'Tutorial: {title}': 'Öğretici: {title}',
};
