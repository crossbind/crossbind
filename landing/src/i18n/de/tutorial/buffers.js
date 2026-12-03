// The tutorial's "Pointers and buffers" lesson (tooling/learn/src/tutorial.js) in German, keyed by its English.
export default {
    'C++': 'C++',
    'Pointers and buffers': 'Zeiger und Speicher',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lektion {number} des crossbind-Tutorials.',
    'Pass raw memory to C++: allocate a buffer, let C++ work on it and read it back.':
        'Übergib rohen Speicher an C++: Reserviere einen Puffer, lass C++ damit arbeiten und lies ihn zurück.',
    'A raw pointer crosses as a handle: JavaScript allocates the memory, and C++ reads and writes it in place.':
        'Ein roher Zeiger gelangt als Handle herüber: JavaScript reserviert den Speicher, und C++ liest und schreibt ihn an Ort und Stelle.',
    '`allocBuffer(4)` reserves four bytes inside the module and returns a handle to them, and `writeBuffer` copies a `Uint8Array` in. `invert` takes the handle as its `uint8_t *` and changes the bytes where they are; `readBuffer` copies them back out.':
        '`allocBuffer(4)` reserviert vier Bytes im Modul und gibt ein Handle darauf zurück, und `writeBuffer` kopiert ein `Uint8Array` hinein. `invert` nimmt das Handle als seinen `uint8_t *` und ändert die Bytes dort, wo sie liegen; `readBuffer` kopiert sie wieder heraus.',
    "The helpers are imported from the header, beside your own functions. A handle frees its block once the garbage collector reclaims it; memory a library hands out stays the library's to free.":
        'Die Hilfsfunktionen werden neben deinen eigenen Funktionen aus der Header-Datei importiert. Ein Handle gibt seinen Block frei, sobald der Garbage Collector es einsammelt; Speicher, den eine Bibliothek herausgibt, muss die Bibliothek selbst freigeben.',
    'Try it': 'Ausprobieren',
    'Invert the block a second time and read it again, then do the same with a block of 8 bytes.':
        'Invertiere den Block ein zweites Mal und lies ihn erneut, dann mach dasselbe mit einem Block von 8 Bytes.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
