// The tutorial's "Pointers and buffers" lesson (tooling/learn/src/tutorial.js) in Spanish, keyed by its English.
export default {
    'C++': 'C++',
    'Pointers and buffers': 'Punteros y memoria',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lección {number} del tutorial de crossbind.',
    'Pass raw memory to C++: allocate a buffer, let C++ work on it and read it back.':
        'Pasa memoria en bruto a C++: reserva un búfer, deja que C++ trabaje en él y vuelve a leerlo.',
    'A raw pointer crosses as a handle: JavaScript allocates the memory, and C++ reads and writes it in place.':
        'Un puntero en bruto cruza como un handle: JavaScript reserva la memoria, y C++ la lee y la escribe en su sitio.',
    '`allocBuffer(4)` reserves four bytes inside the module and returns a handle to them, and `writeBuffer` copies a `Uint8Array` in. `invert` takes the handle as its `uint8_t *` and changes the bytes where they are; `readBuffer` copies them back out.':
        '`allocBuffer(4)` reserva cuatro bytes dentro del módulo y devuelve un handle que apunta a ellos, y `writeBuffer` copia dentro un `Uint8Array`. `invert` recibe el handle como su `uint8_t *` y cambia los bytes donde están; `readBuffer` los vuelve a copiar fuera.',
    "The helpers are imported from the header, beside your own functions. A handle frees its block once the garbage collector reclaims it; memory a library hands out stays the library's to free.":
        'Las funciones auxiliares se importan desde el archivo de encabezado, junto a tus propias funciones. Un handle libera su bloque cuando el recolector de basura lo reclama; la memoria que entrega una biblioteca la tiene que liberar la propia biblioteca.',
    'Try it': 'Pruébalo',
    'Invert the block a second time and read it again, then do the same with a block of 8 bytes.':
        'Invierte el bloque una segunda vez y vuelve a leerlo; después haz lo mismo con un bloque de 8 bytes.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
