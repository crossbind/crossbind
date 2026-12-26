// The tutorial's "Pointers and buffers" lesson (tooling/learn/src/tutorial.js) in Brazilian Portuguese, keyed by its English.
export default {
    'C++': 'C++',
    'Pointers and buffers': 'Ponteiros e memória',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lição {number} do tutorial do crossbind.',
    'Pass raw memory to C++: allocate a buffer, let C++ work on it and read it back.':
        'Passe memória bruta para o C++: aloque um buffer, deixe o C++ trabalhar nele e leia-o de volta.',
    'A raw pointer crosses as a handle: JavaScript allocates the memory, and C++ reads and writes it in place.':
        'Um ponteiro bruto atravessa como um handle: o JavaScript aloca a memória, e o C++ a lê e a escreve no lugar.',
    '`allocBuffer(4)` reserves four bytes inside the module and returns a handle to them, and `writeBuffer` copies a `Uint8Array` in. `invert` takes the handle as its `uint8_t *` and changes the bytes where they are; `readBuffer` copies them back out.':
        '`allocBuffer(4)` reserva quatro bytes dentro do módulo e retorna um handle para eles, e `writeBuffer` copia um `Uint8Array` para dentro. `invert` recebe o handle como o `uint8_t *` dela e muda os bytes onde eles estão; `readBuffer` os copia de volta para fora.',
    "The helpers are imported from the header, beside your own functions. A handle frees its block once the garbage collector reclaims it; memory a library hands out stays the library's to free.":
        'As funções auxiliares são importadas do arquivo de cabeçalho, ao lado das suas próprias funções. Um handle libera o bloco dele assim que o coletor de lixo o recupera; a memória que uma biblioteca entrega continua sendo dela para liberar.',
    'Try it': 'Experimente',
    'Invert the block a second time and read it again, then do the same with a block of 8 bytes.':
        'Inverta o bloco uma segunda vez e leia-o de novo, depois faça o mesmo com um bloco de 8 bytes.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
