// The tutorial's "The cost of a call" lesson (tooling/learn/src/tutorial.js) in Spanish, keyed by its English.
export default {
    Runtime: 'Tiempo de ejecución',
    'The cost of a call': 'Costo de una llamada',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lección {number} del tutorial de crossbind.',
    'What a call into native code costs, measured, and why one call beats many.':
        'Cuánto cuesta una llamada a código nativo, medido, y por qué una sola llamada es mejor que muchas.',
    'A call into native code costs more than a call inside it. Cross once with the whole job, not once for every item.':
        'Una llamada a código nativo cuesta más que una llamada dentro de él. Cruza una vez con todo el trabajo, no una vez por cada elemento.',
    'Both halves of `main.js` add the numbers from 1 to 50,000. The first calls `add` for each number; the second hands the loop to C++ with one call to `sumTo`. The work is the same, and the gap between the two timings is the cost of 50,000 crossings.':
        'Las dos mitades de `main.js` suman los números del 1 al 50.000. La primera llama a `add` para cada número; la segunda entrega el bucle a C++ con una sola llamada a `sumTo`. El trabajo es el mismo, y la diferencia entre los dos tiempos es el costo de 50.000 cruces.',
    'In a Web Worker each crossing is also a message to another thread, so the gap grows many times over. And native code is not faster by nature: for a small job the crossing can cost more than it saves, so measure, as this sample does.':
        'En un Web Worker, cada cruce es además un mensaje a otro hilo, así que la diferencia se multiplica. Y el código nativo no es más rápido por naturaleza: en un trabajo pequeño, el cruce puede costar más de lo que ahorra, así que mide, como hace este ejemplo.',
    'Try it': 'Pruébalo',
    'Halve and double `count`, and watch how each timing follows.':
        'Divide `count` entre dos y duplícalo, y observa cómo responde cada tiempo.',
    'Your project': 'Tu proyecto',
    '`{create}` starts a project of your own. From there:': '`{create}` inicia un proyecto propio. A partir de ahí:',
    '[Quick start](/guide/quick-start/): crossbind in a new or an existing project.':
        '[Inicio rápido](/guide/quick-start/): crossbind en un proyecto nuevo o existente.',
    '[C++ bindings](/guide/cpp/): every type, pointers and buffers, constants and memory.':
        '[Bindings de C++](/guide/cpp/): todos los tipos, punteros y búferes, constantes y memoria.',
    '[Rust](/guide/rust/) and [crates.io](/guide/crates-io/): Rust files and crates.':
        '[Rust](/guide/rust/) y [crates.io](/guide/crates-io/): archivos de Rust y crates.',
    '[Libraries](/extensions/#libraries): ready-made C and C++ libraries, from SQLite to GDAL.':
        '[Bibliotecas](/extensions/#libraries): bibliotecas de C y C++ listas para usar, de SQLite a GDAL.',
    '[Apps](/guide/apps/): the same page and native code as a desktop and phone app.':
        '[Apps](/guide/apps/): la misma página y el mismo código nativo como app de escritorio y de teléfono.',
    '[Runtime API](/reference/js/init-native/), [Configuration](/reference/config/crossbind-config/) and [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` and the command line.':
        '[Runtime API](/reference/js/init-native/), [Configuración](/reference/config/crossbind-config/) y [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` y la línea de comandos.',
    '[Playground](/playground/): every sample, free to change, with more packages.':
        '[Playground](/playground/): todos los ejemplos, libres para modificar, con más paquetes.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
