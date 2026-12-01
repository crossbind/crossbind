// The tutorial's "A class" lesson (tooling/learn/src/tutorial.js) in Turkish, keyed by its English.
export default {
    Start: 'Başlangıç',
    'A class': 'Bir sınıf',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} crossbind öğreticisinin {number}. dersi.',
    'Declare a class in a C++ header and use it as a JavaScript class.':
        'Bir C++ başlık dosyasında bir sınıf bildirin ve onu bir JavaScript sınıfı olarak kullanın.',
    'A C++ class arrives as a JavaScript class: `new` runs its constructor and its public methods are methods.':
        "Bir C++ sınıfı JavaScript'e sınıf olarak gelir: `new` onun yapıcısını çalıştırır, public metotları da metot olur.",
    "`native.h` declares `Counter` under a function like the last lesson's. `await new Counter(41)` runs the C++ constructor; `increment` and `value` are its public methods, and `current`, being private, stays inside C++.":
        '`native.h`, önceki dersteki gibi bir fonksiyonun altında `Counter` sınıfını bildirir. `await new Counter(41)` C++ yapıcısını çalıştırır; `increment` ve `value` onun public metotlarıdır, private olan `current` ise C++ içinde kalır.',
    'The object lives in C++ and JavaScript holds a handle to it. The garbage collector frees it once the handle is gone; [Object lifetime](/tutorial/lifetime/) shows how to free it sooner.':
        "Nesne C++'ta yaşar, JavaScript ise ona bir handle tutar. Handle ortadan kalkınca çöp toplayıcı nesneyi serbest bırakır; onu daha erken nasıl serbest bırakacağınızı [Nesne ömrü](/tutorial/lifetime/) gösterir.",
    'Try it': 'Deneyin',
    'Start a second counter at 100, increment it twice and print both values.':
        "100'den başlayan ikinci bir sayaç oluşturun, onu iki kez artırın ve iki değeri de yazdırın.",
    'Tutorial: {title}': 'Öğretici: {title}',
};
