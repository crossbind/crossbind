// The tutorial's "Pointers and buffers" lesson (tooling/learn/src/tutorial.js) in Russian, keyed by its English.
export default {
    'C++': 'C++',
    'Pointers and buffers': 'Указатели и буферы',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Урок {number} учебника crossbind.',
    'Pass raw memory to C++: allocate a buffer, let C++ work on it and read it back.':
        'Передайте в C++ сырую память: выделите буфер, дайте C++ поработать с ним и прочитайте его обратно.',
    'A raw pointer crosses as a handle: JavaScript allocates the memory, and C++ reads and writes it in place.':
        'Сырой указатель передаётся как дескриптор: JavaScript выделяет память, а C++ читает и пишет её на месте.',
    '`allocBuffer(4)` reserves four bytes inside the module and returns a handle to them, and `writeBuffer` copies a `Uint8Array` in. `invert` takes the handle as its `uint8_t *` and changes the bytes where they are; `readBuffer` copies them back out.':
        '`allocBuffer(4)` резервирует четыре байта внутри модуля и возвращает дескриптор на них, а `writeBuffer` копирует туда `Uint8Array`. `invert` принимает дескриптор как свой `uint8_t *` и меняет байты на месте; `readBuffer` копирует их обратно.',
    "The helpers are imported from the header, beside your own functions. A handle frees its block once the garbage collector reclaims it; memory a library hands out stays the library's to free.":
        'Вспомогательные функции импортируются из заголовочного файла рядом с вашими собственными. Дескриптор освобождает свой блок, когда его забирает сборщик мусора; память, которую выдаёт библиотека, освобождает сама библиотека.',
    'Try it': 'Попробуйте',
    'Invert the block a second time and read it again, then do the same with a block of 8 bytes.':
        'Инвертируйте блок ещё раз и прочитайте его снова, затем сделайте то же с блоком из 8 байт.',
    'Tutorial: {title}': 'Учебник: {title}',
};
