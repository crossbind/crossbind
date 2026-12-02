// The tutorial's "Pointers and buffers" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    'C++': 'C++',
    'Pointers and buffers': '指针与内存',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    'Pass raw memory to C++: allocate a buffer, let C++ work on it and read it back.':
        '把原始内存传给 C++：分配一个缓冲区，让 C++ 处理它，再把它读回来。',
    'A raw pointer crosses as a handle: JavaScript allocates the memory, and C++ reads and writes it in place.':
        '裸指针以句柄的形式传递：JavaScript 分配内存，C++ 就地读写它。',
    '`allocBuffer(4)` reserves four bytes inside the module and returns a handle to them, and `writeBuffer` copies a `Uint8Array` in. `invert` takes the handle as its `uint8_t *` and changes the bytes where they are; `readBuffer` copies them back out.':
        '`allocBuffer(4)` 在模块内部预留四个字节并返回指向它们的句柄，`writeBuffer` 把一个 `Uint8Array` 复制进去。`invert` 把句柄当作它的 `uint8_t *` 参数接收，并就地修改这些字节；`readBuffer` 再把它们复制出来。',
    "The helpers are imported from the header, beside your own functions. A handle frees its block once the garbage collector reclaims it; memory a library hands out stays the library's to free.":
        '这些辅助函数和你自己的函数一样，从头文件中导入。垃圾回收器回收句柄后，句柄会释放它的内存块；库分配出来的内存则仍由库负责释放。',
    'Try it': '试一试',
    'Invert the block a second time and read it again, then do the same with a block of 8 bytes.':
        '再把这个内存块反转一次并重新读取，然后对一个 8 字节的内存块做同样的操作。',
    'Tutorial: {title}': '教程：{title}',
};
