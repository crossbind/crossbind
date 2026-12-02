// The tutorial's "A class" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    Start: '入门',
    'A class': '一个类',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    'Declare a class in a C++ header and use it as a JavaScript class.': '在 C++ 头文件中声明一个类，并把它当作 JavaScript 类来使用。',
    'A C++ class arrives as a JavaScript class: `new` runs its constructor and its public methods are methods.':
        'C++ 类会变成 JavaScript 类：`new` 会运行它的构造函数，它的 public 方法就是 JavaScript 方法。',
    "`native.h` declares `Counter` under a function like the last lesson's. `await new Counter(41)` runs the C++ constructor; `increment` and `value` are its public methods, and `current`, being private, stays inside C++.":
        '`native.h` 在一个和上一课类似的函数下面声明了 `Counter`。`await new Counter(41)` 会运行 C++ 构造函数；`increment` 和 `value` 是它的 public 方法，而 `current` 是 private 成员，所以留在 C++ 内部。',
    'The object lives in C++ and JavaScript holds a handle to it. The garbage collector frees it once the handle is gone; [Object lifetime](/tutorial/lifetime/) shows how to free it sooner.':
        '对象存在于 C++ 中，JavaScript 持有它的句柄。句柄不再被使用后，垃圾回收器会释放它；[对象生命周期](/tutorial/lifetime/)介绍了如何更早地释放它。',
    'Try it': '试一试',
    'Start a second counter at 100, increment it twice and print both values.': '再创建一个从 100 开始的计数器，把它递增两次，然后打印两个计数器的值。',
    'Tutorial: {title}': '教程：{title}',
};
