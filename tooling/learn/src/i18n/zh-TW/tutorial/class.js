// The tutorial's "A class" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    Start: '入門',
    'A class': '一個類別',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    'Declare a class in a C++ header and use it as a JavaScript class.': '在 C++ 標頭檔中宣告一個類別，並把它當成 JavaScript 類別使用。',
    'A C++ class arrives as a JavaScript class: `new` runs its constructor and its public methods are methods.':
        'C++ 類別會變成 JavaScript 類別：`new` 會執行它的建構子，它的 public 方法就是 JavaScript 的方法。',
    "`native.h` declares `Counter` under a function like the last lesson's. `await new Counter(41)` runs the C++ constructor; `increment` and `value` are its public methods, and `current`, being private, stays inside C++.":
        '`native.h` 在一個和上一課類似的函式下方宣告了 `Counter`。`await new Counter(41)` 會執行 C++ 建構子；`increment` 和 `value` 是它的 public 方法，而 `current` 是 private 的，所以留在 C++ 內部。',
    'The object lives in C++ and JavaScript holds a handle to it. The garbage collector frees it once the handle is gone; [Object lifetime](/tutorial/lifetime/) shows how to free it sooner.':
        '物件存在於 C++ 中，JavaScript 則持有它的 handle（控制代碼）。handle 不再存在後，垃圾回收器就會釋放它；[物件生命週期](/tutorial/lifetime/)說明了如何更早釋放它。',
    'Try it': '試試看',
    'Start a second counter at 100, increment it twice and print both values.': '再建立一個從 100 開始的計數器，把它遞增兩次，然後印出兩個計數器的值。',
    'Tutorial: {title}': '教學：{title}',
};
