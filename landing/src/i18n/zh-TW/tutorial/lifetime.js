// The tutorial's "Object lifetime" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    'C++': 'C++',
    'Object lifetime': '物件生命週期',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    'When a C++ object made from JavaScript is freed, and how to free it at once.':
        '從 JavaScript 建立的 C++ 物件何時會被釋放，以及如何立即釋放它。',
    'An object made with `new` lives in C++. The garbage collector frees it once its handle is gone, and `delete()` frees it at once.':
        '用 `new` 建立的物件存在於 C++ 中。它的 handle（控制代碼）不再存在後，垃圾回收器就會釋放它；`delete()` 則會立即釋放它。',
    '`Block` counts itself: the constructor adds one and the destructor takes one away. After `await first.delete()` the count drops at once, and `first` cannot be used again. `second` goes whenever the collector reclaims it.':
        '`Block` 會計算自己的數量：建構子加一，解構子減一。執行 `await first.delete()` 之後，計數會立即減少，`first` 也不能再使用。`second` 則要等垃圾回收器回收它時才會消失。',
    'The collector weighs only the small JavaScript handle, not the memory behind it. Call `delete()` on an object that holds a lot of memory or a resource such as a file, and on objects made in a loop.':
        '垃圾回收器只會考量 JavaScript 中那個很小的 handle，而不會考量它背後的記憶體。對於佔用大量記憶體或持有檔案等資源的物件，以及在迴圈中建立的物件，請呼叫 `delete()`。',
    'Try it': '試試看',
    'Make ten blocks in a loop and print the count, then delete each block inside the loop and print it again.':
        '在迴圈中建立十個區塊並印出計數，然後在迴圈內刪除每個區塊，再印一次。',
    'Tutorial: {title}': '教學：{title}',
};
