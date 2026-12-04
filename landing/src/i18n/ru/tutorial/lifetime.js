// The tutorial's "Object lifetime" lesson (tooling/learn/src/tutorial.js) in Russian, keyed by its English.
export default {
    'C++': 'C++',
    'Object lifetime': 'Время жизни объектов',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Урок {number} учебника crossbind.',
    'When a C++ object made from JavaScript is freed, and how to free it at once.':
        'Когда освобождается объект C++, созданный из JavaScript, и как освободить его сразу.',
    'An object made with `new` lives in C++. The garbage collector frees it once its handle is gone, and `delete()` frees it at once.':
        'Объект, созданный через `new`, живёт в C++. Сборщик мусора освобождает его, когда дескриптора больше нет, а `delete()` освобождает сразу.',
    '`Block` counts itself: the constructor adds one and the destructor takes one away. After `await first.delete()` the count drops at once, and `first` cannot be used again. `second` goes whenever the collector reclaims it.':
        '`Block` считает свои экземпляры: конструктор прибавляет единицу, а деструктор её отнимает. После `await first.delete()` счётчик сразу уменьшается, и `first` больше использовать нельзя. `second` исчезнет, когда его заберёт сборщик.',
    'The collector weighs only the small JavaScript handle, not the memory behind it. Call `delete()` on an object that holds a lot of memory or a resource such as a file, and on objects made in a loop.':
        'Сборщик учитывает только маленький дескриптор JavaScript, а не память за ним. Вызывайте `delete()` для объекта, который держит много памяти или ресурс, например файл, и для объектов, создаваемых в цикле.',
    'Try it': 'Попробуйте',
    'Make ten blocks in a loop and print the count, then delete each block inside the loop and print it again.':
        'Создайте десять блоков в цикле и выведите счётчик, затем удаляйте каждый блок внутри цикла и выведите его снова.',
    'Tutorial: {title}': 'Учебник: {title}',
};
