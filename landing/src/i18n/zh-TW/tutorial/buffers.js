// The tutorial's "Pointers and buffers" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    'C++': 'C++',
    'Pointers and buffers': '指標與記憶體',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    'Pass raw memory to C++: allocate a buffer, let C++ work on it and read it back.':
        '把原始記憶體傳給 C++：配置一個緩衝區，讓 C++ 處理它，再把它讀回來。',
    'A raw pointer crosses as a handle: JavaScript allocates the memory, and C++ reads and writes it in place.':
        '原始指標會以 handle（控制代碼）的形式傳遞：JavaScript 配置記憶體，C++ 則就地讀寫它。',
    '`allocBuffer(4)` reserves four bytes inside the module and returns a handle to them, and `writeBuffer` copies a `Uint8Array` in. `invert` takes the handle as its `uint8_t *` and changes the bytes where they are; `readBuffer` copies them back out.':
        '`allocBuffer(4)` 會在模組內部保留四個位元組並回傳指向它們的 handle，`writeBuffer` 則把一個 `Uint8Array` 複製進去。`invert` 把 handle 當成它的 `uint8_t *` 接收，並就地修改這些位元組；`readBuffer` 再把它們複製出來。',
    "The helpers are imported from the header, beside your own functions. A handle frees its block once the garbage collector reclaims it; memory a library hands out stays the library's to free.":
        '這些輔助函式和你自己的函式一樣，從標頭檔匯入。垃圾回收器回收 handle 後，handle 就會釋放它的記憶體區塊；函式庫配置出來的記憶體，則仍由函式庫負責釋放。',
    'Try it': '試試看',
    'Invert the block a second time and read it again, then do the same with a block of 8 bytes.':
        '再把這個區塊反轉一次並重新讀取，然後對一個 8 位元組的區塊做同樣的事。',
    'Tutorial: {title}': '教學：{title}',
};
