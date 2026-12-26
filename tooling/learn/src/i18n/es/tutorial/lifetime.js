// The tutorial's "Object lifetime" lesson (tooling/learn/src/tutorial.js) in Spanish, keyed by its English.
export default {
    'C++': 'C++',
    'Object lifetime': 'Ciclo de vida de los objetos',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lección {number} del tutorial de crossbind.',
    'When a C++ object made from JavaScript is freed, and how to free it at once.':
        'Cuándo se libera un objeto de C++ creado desde JavaScript, y cómo liberarlo al instante.',
    'An object made with `new` lives in C++. The garbage collector frees it once its handle is gone, and `delete()` frees it at once.':
        'Un objeto creado con `new` vive en C++. El recolector de basura lo libera cuando su handle desaparece, y `delete()` lo libera al instante.',
    '`Block` counts itself: the constructor adds one and the destructor takes one away. After `await first.delete()` the count drops at once, and `first` cannot be used again. `second` goes whenever the collector reclaims it.':
        '`Block` se cuenta a sí mismo: el constructor suma uno y el destructor resta uno. Después de `await first.delete()`, la cuenta baja al instante, y `first` ya no se puede volver a usar. `second` desaparece cuando el recolector lo reclame.',
    'The collector weighs only the small JavaScript handle, not the memory behind it. Call `delete()` on an object that holds a lot of memory or a resource such as a file, and on objects made in a loop.':
        'El recolector solo tiene en cuenta el pequeño handle de JavaScript, no la memoria que hay detrás. Llama a `delete()` en un objeto que ocupa mucha memoria o un recurso como un archivo, y en los objetos creados en un bucle.',
    'Try it': 'Pruébalo',
    'Make ten blocks in a loop and print the count, then delete each block inside the loop and print it again.':
        'Crea diez bloques en un bucle e imprime la cuenta; después elimina cada bloque dentro del bucle y vuelve a imprimirla.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
