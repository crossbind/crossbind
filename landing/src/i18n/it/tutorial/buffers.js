// The tutorial's "Pointers and buffers" lesson (tooling/learn/src/tutorial.js) in Italian, keyed by its English.
export default {
    'C++': 'C++',
    'Pointers and buffers': 'Puntatori e buffer',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lezione {number} del tutorial di crossbind.',
    'Pass raw memory to C++: allocate a buffer, let C++ work on it and read it back.':
        'Passa memoria non elaborata al C++: alloca un buffer, lascia che il C++ ci lavori e rileggilo.',
    'A raw pointer crosses as a handle: JavaScript allocates the memory, and C++ reads and writes it in place.':
        'Un puntatore non elaborato passa come handle: JavaScript alloca la memoria, e il C++ la legge e la scrive sul posto.',
    '`allocBuffer(4)` reserves four bytes inside the module and returns a handle to them, and `writeBuffer` copies a `Uint8Array` in. `invert` takes the handle as its `uint8_t *` and changes the bytes where they are; `readBuffer` copies them back out.':
        '`allocBuffer(4)` riserva quattro byte all’interno del modulo e restituisce un handle a essi, e `writeBuffer` vi copia un `Uint8Array`. `invert` accetta l’handle come suo `uint8_t *` e modifica i byte dove si trovano; `readBuffer` li copia di nuovo fuori.',
    "The helpers are imported from the header, beside your own functions. A handle frees its block once the garbage collector reclaims it; memory a library hands out stays the library's to free.":
        'Le funzioni di supporto vengono importate dal file di intestazione (header), accanto alle tue funzioni. Un handle libera il suo blocco quando il garbage collector lo recupera; la memoria che una libreria fornisce resta da liberare a cura della libreria.',
    'Try it': 'Prova tu',
    'Invert the block a second time and read it again, then do the same with a block of 8 bytes.':
        'Inverti il blocco una seconda volta e rileggilo, poi fai lo stesso con un blocco di 8 byte.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
