// The tutorial's "Object lifetime" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    'C++': 'C++',
    'Object lifetime': '对象生命周期',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    'When a C++ object made from JavaScript is freed, and how to free it at once.':
        '从 JavaScript 创建的 C++ 对象何时被释放，以及如何立即释放它。',
    'An object made with `new` lives in C++. The garbage collector frees it once its handle is gone, and `delete()` frees it at once.':
        '用 `new` 创建的对象存在于 C++ 中。它的句柄不再被使用后，垃圾回收器会释放它；`delete()` 则会立即释放它。',
    '`Block` counts itself: the constructor adds one and the destructor takes one away. After `await first.delete()` the count drops at once, and `first` cannot be used again. `second` goes whenever the collector reclaims it.':
        '`Block` 会给自己计数：构造函数加一，析构函数减一。执行 `await first.delete()` 后，计数立即下降，`first` 也不能再使用。`second` 则在垃圾回收器回收它时才会消失。',
    'The collector weighs only the small JavaScript handle, not the memory behind it. Call `delete()` on an object that holds a lot of memory or a resource such as a file, and on objects made in a loop.':
        '垃圾回收器只考虑 JavaScript 中那个很小的句柄，而不考虑它背后的内存。对于占用大量内存或持有文件等资源的对象，以及在循环中创建的对象，请调用 `delete()`。',
    'Try it': '试一试',
    'Make ten blocks in a loop and print the count, then delete each block inside the loop and print it again.':
        '在循环中创建十个块并打印计数，然后在循环内删除每个块，再打印一次。',
    'Tutorial: {title}': '教程：{title}',
};
