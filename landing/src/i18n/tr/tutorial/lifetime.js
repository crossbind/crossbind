// The tutorial's "Object lifetime" lesson (tooling/learn/src/tutorial.js) in Turkish, keyed by its English.
export default {
    'C++': 'C++',
    'Object lifetime': 'Nesne ömrü',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} crossbind öğreticisinin {number}. dersi.',
    'When a C++ object made from JavaScript is freed, and how to free it at once.':
        "JavaScript'ten oluşturulan bir C++ nesnesinin ne zaman serbest bırakıldığı ve hemen nasıl serbest bırakılacağı.",
    'An object made with `new` lives in C++. The garbage collector frees it once its handle is gone, and `delete()` frees it at once.':
        "`new` ile oluşturulan bir nesne C++'ta yaşar. Handle'ı ortadan kalkınca çöp toplayıcı onu serbest bırakır; `delete()` ise hemen serbest bırakır.",
    '`Block` counts itself: the constructor adds one and the destructor takes one away. After `await first.delete()` the count drops at once, and `first` cannot be used again. `second` goes whenever the collector reclaims it.':
        '`Block` kendini sayar: yapıcı bir ekler, yıkıcı bir çıkarır. `await first.delete()` sonrasında sayı hemen düşer ve `first` bir daha kullanılamaz. `second` ise çöp toplayıcı onu ne zaman geri alırsa o zaman gider.',
    'The collector weighs only the small JavaScript handle, not the memory behind it. Call `delete()` on an object that holds a lot of memory or a resource such as a file, and on objects made in a loop.':
        "Çöp toplayıcı arkasındaki belleği değil, yalnızca küçük JavaScript handle'ını hesaba katar. Çok bellek ya da dosya gibi bir kaynak tutan nesnelerde ve döngüde oluşturulan nesnelerde `delete()` çağırın.",
    'Try it': 'Deneyin',
    'Make ten blocks in a loop and print the count, then delete each block inside the loop and print it again.':
        'Bir döngüde on blok oluşturup sayıyı yazdırın, sonra her bloğu döngünün içinde silip sayıyı yeniden yazdırın.',
    'Tutorial: {title}': 'Öğretici: {title}',
};
