// The tutorial's "Pointers and buffers" lesson (tooling/learn/src/tutorial.js) in Polish, keyed by its English.
export default {
    'C++': 'C++',
    'Pointers and buffers': 'Wskaźniki i bufory',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Lekcja {number} samouczka crossbind.',
    'Pass raw memory to C++: allocate a buffer, let C++ work on it and read it back.':
        'Przekaż surową pamięć do kodu C++: zaalokuj bufor, pozwól kodowi C++ na nim pracować i odczytaj go z powrotem.',
    'A raw pointer crosses as a handle: JavaScript allocates the memory, and C++ reads and writes it in place.':
        'Surowy wskaźnik przechodzi jako uchwyt: JavaScript alokuje pamięć, a kod C++ odczytuje ją i zapisuje w miejscu.',
    '`allocBuffer(4)` reserves four bytes inside the module and returns a handle to them, and `writeBuffer` copies a `Uint8Array` in. `invert` takes the handle as its `uint8_t *` and changes the bytes where they are; `readBuffer` copies them back out.':
        '`allocBuffer(4)` rezerwuje cztery bajty wewnątrz modułu i zwraca do nich uchwyt, a `writeBuffer` kopiuje do nich `Uint8Array`. `invert` przyjmuje uchwyt jako swój `uint8_t *` i zmienia bajty tam, gdzie są; `readBuffer` kopiuje je z powrotem.',
    "The helpers are imported from the header, beside your own functions. A handle frees its block once the garbage collector reclaims it; memory a library hands out stays the library's to free.":
        'Funkcje pomocnicze są importowane z pliku nagłówkowego, obok Twoich własnych funkcji. Uchwyt zwalnia swój blok, gdy odzyska go mechanizm odśmiecania; pamięć przydzieloną przez bibliotekę zwalnia sama biblioteka.',
    'Try it': 'Wypróbuj',
    'Invert the block a second time and read it again, then do the same with a block of 8 bytes.':
        'Odwróć blok drugi raz i odczytaj go ponownie, a potem zrób to samo z blokiem 8 bajtów.',
    'Tutorial: {title}': 'Samouczek: {title}',
};
