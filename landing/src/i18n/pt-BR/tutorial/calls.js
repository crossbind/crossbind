// The tutorial's "The cost of a call" lesson (tooling/learn/src/tutorial.js) in Brazilian Portuguese, keyed by its English.
export default {
    Runtime: 'Tempo de execução',
    'The cost of a call': 'Custo de uma chamada',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lição {number} do tutorial do crossbind.',
    'What a call into native code costs, measured, and why one call beats many.':
        'Quanto custa uma chamada ao código nativo, medido, e por que uma chamada vale mais que muitas.',
    'A call into native code costs more than a call inside it. Cross once with the whole job, not once for every item.':
        'Uma chamada ao código nativo custa mais que uma chamada dentro dele. Atravesse uma vez com o trabalho inteiro, e não uma vez para cada item.',
    'Both halves of `main.js` add the numbers from 1 to 50,000. The first calls `add` for each number; the second hands the loop to C++ with one call to `sumTo`. The work is the same, and the gap between the two timings is the cost of 50,000 crossings.':
        'As duas metades de `main.js` somam os números de 1 a 50.000. A primeira chama `add` para cada número; a segunda entrega o loop ao C++ com uma única chamada a `sumTo`. O trabalho é o mesmo, e a diferença entre os dois tempos é o custo de 50.000 travessias.',
    'In a Web Worker each crossing is also a message to another thread, so the gap grows many times over. And native code is not faster by nature: for a small job the crossing can cost more than it saves, so measure, as this sample does.':
        'Em um Web Worker, cada travessia também é uma mensagem para outra thread, então a diferença cresce muitas vezes. E o código nativo não é mais rápido por natureza: para um trabalho pequeno, a travessia pode custar mais do que economiza, então meça, como este exemplo faz.',
    'Try it': 'Experimente',
    'Halve and double `count`, and watch how each timing follows.':
        'Divida `count` pela metade e depois dobre-o, e veja como cada tempo acompanha.',
    'Your project': 'O seu projeto',
    '`{create}` starts a project of your own. From there:': '`{create}` inicia um projeto seu. A partir daí:',
    '[Quick start](/guide/quick-start/): crossbind in a new or an existing project.':
        '[Início rápido](/guide/quick-start/): o crossbind em um projeto novo ou existente.',
    '[C++ bindings](/guide/cpp/): every type, pointers and buffers, constants and memory.':
        '[Bindings de C++](/guide/cpp/): todos os tipos, ponteiros e buffers, constantes e memória.',
    '[Rust](/guide/rust/) and [crates.io](/guide/crates-io/): Rust files and crates.':
        '[Rust](/guide/rust/) e [crates.io](/guide/crates-io/): arquivos e crates Rust.',
    '[Libraries](/extensions/#libraries): ready-made C and C++ libraries, from SQLite to GDAL.':
        '[Bibliotecas](/extensions/#libraries): bibliotecas C e C++ prontas para usar, do SQLite à GDAL.',
    '[Apps](/guide/apps/): the same page and native code as a desktop and phone app.':
        '[Apps](/guide/apps/): a mesma página e o mesmo código nativo como um app de desktop e de celular.',
    '[Runtime API](/reference/js/init-native/), [Configuration](/reference/config/crossbind-config/) and [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` and the command line.':
        '[Runtime API](/reference/js/init-native/), [Configuração](/reference/config/crossbind-config/) e [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` e a linha de comando.',
    '[Playground](/playground/): every sample, free to change, with more packages.':
        '[Playground](/playground/): todos os exemplos, livres para mudar, com mais pacotes.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
