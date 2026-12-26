// The tutorial's "Pointers and buffers" lesson (tooling/learn/src/tutorial.js) in French, keyed by its English.
export default {
    'C++': 'C++',
    'Pointers and buffers': 'Pointeurs et mémoire',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Leçon {number} du tutoriel crossbind.',
    'Pass raw memory to C++: allocate a buffer, let C++ work on it and read it back.':
        'Passez de la mémoire brute au C++\u00a0: allouez un tampon, laissez le C++ le traiter, puis relisez-le.',
    'A raw pointer crosses as a handle: JavaScript allocates the memory, and C++ reads and writes it in place.':
        'Un pointeur brut passe sous forme de handle\u00a0: JavaScript alloue la mémoire, et le C++ la lit et l’écrit sur place.',
    '`allocBuffer(4)` reserves four bytes inside the module and returns a handle to them, and `writeBuffer` copies a `Uint8Array` in. `invert` takes the handle as its `uint8_t *` and changes the bytes where they are; `readBuffer` copies them back out.':
        '`allocBuffer(4)` réserve quatre octets dans le module et renvoie un handle vers eux, et `writeBuffer` y copie un `Uint8Array`. `invert` prend le handle comme `uint8_t *` et modifie les octets là où ils sont\u202f; `readBuffer` les recopie hors du module.',
    "The helpers are imported from the header, beside your own functions. A handle frees its block once the garbage collector reclaims it; memory a library hands out stays the library's to free.":
        'Ces fonctions utilitaires s’importent depuis le fichier d’en-tête, à côté de vos propres fonctions. Un handle libère son bloc dès que le ramasse-miettes le récupère\u202f; la mémoire qu’une bibliothèque vous fournit, c’est à elle de la libérer.',
    'Try it': 'Essayer',
    'Invert the block a second time and read it again, then do the same with a block of 8 bytes.':
        'Inversez le bloc une deuxième fois et relisez-le, puis faites de même avec un bloc de 8 octets.',
    'Tutorial: {title}': 'Tutoriel\u00a0: {title}',
};
