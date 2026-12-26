// The tutorial's "Pointers and buffers" lesson (tooling/learn/src/tutorial.js) in Turkish, keyed by its English.
export default {
    'C++': 'C++',
    'Pointers and buffers': 'İşaretçiler ve bellek',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} crossbind öğreticisinin {number}. dersi.',
    'Pass raw memory to C++: allocate a buffer, let C++ work on it and read it back.':
        "C++'a ham bellek verin: bir bellek bloğu ayırın, C++ onun üzerinde çalışsın, sonra geri okuyun.",
    'A raw pointer crosses as a handle: JavaScript allocates the memory, and C++ reads and writes it in place.':
        'Ham bir işaretçi (pointer) handle olarak geçer: belleği JavaScript ayırır, C++ onu yerinde okur ve yazar.',
    '`allocBuffer(4)` reserves four bytes inside the module and returns a handle to them, and `writeBuffer` copies a `Uint8Array` in. `invert` takes the handle as its `uint8_t *` and changes the bytes where they are; `readBuffer` copies them back out.':
        "`allocBuffer(4)` modülün içinde dört bayt ayırır ve onlara bir handle döndürür; `writeBuffer` da içine bir `Uint8Array` kopyalar. `invert` handle'ı `uint8_t *` olarak alır ve baytları bulundukları yerde değiştirir; `readBuffer` onları geri kopyalar.",
    "The helpers are imported from the header, beside your own functions. A handle frees its block once the garbage collector reclaims it; memory a library hands out stays the library's to free.":
        'Yardımcılar, kendi fonksiyonlarınızın yanında başlık dosyasından (header) içe aktarılır. Bir handle, çöp toplayıcı onu geri aldığında bloğunu serbest bırakır; bir kütüphanenin verdiği belleği ise yine kütüphanenin kendisi serbest bırakır.',
    'Try it': 'Deneyin',
    'Invert the block a second time and read it again, then do the same with a block of 8 bytes.':
        'Bloğu ikinci kez tersine çevirip yeniden okuyun, sonra aynısını 8 baytlık bir blokla yapın.',
    'Tutorial: {title}': 'Öğretici: {title}',
};
