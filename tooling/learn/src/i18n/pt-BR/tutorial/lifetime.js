// The tutorial's "Object lifetime" lesson (tooling/learn/src/tutorial.js) in Brazilian Portuguese, keyed by its English.
export default {
    'C++': 'C++',
    'Object lifetime': 'Ciclo de vida dos objetos',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lição {number} do tutorial do crossbind.',
    'When a C++ object made from JavaScript is freed, and how to free it at once.':
        'Quando um objeto C++ criado a partir do JavaScript é liberado, e como liberá-lo na hora.',
    'An object made with `new` lives in C++. The garbage collector frees it once its handle is gone, and `delete()` frees it at once.':
        'Um objeto criado com `new` vive no C++. O coletor de lixo o libera assim que o handle dele some, e `delete()` o libera na hora.',
    '`Block` counts itself: the constructor adds one and the destructor takes one away. After `await first.delete()` the count drops at once, and `first` cannot be used again. `second` goes whenever the collector reclaims it.':
        '`Block` conta a si mesmo: o construtor soma um e o destrutor subtrai um. Depois de `await first.delete()`, a contagem cai na hora, e `first` não pode mais ser usado. `second` vai embora quando o coletor o recuperar.',
    'The collector weighs only the small JavaScript handle, not the memory behind it. Call `delete()` on an object that holds a lot of memory or a resource such as a file, and on objects made in a loop.':
        'O coletor só pesa o pequeno handle JavaScript, não a memória por trás dele. Chame `delete()` em um objeto que guarda muita memória ou um recurso como um arquivo, e em objetos criados em um loop.',
    'Try it': 'Experimente',
    'Make ten blocks in a loop and print the count, then delete each block inside the loop and print it again.':
        'Crie dez blocos em um loop e imprima a contagem, depois apague cada bloco dentro do loop e imprima de novo.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
