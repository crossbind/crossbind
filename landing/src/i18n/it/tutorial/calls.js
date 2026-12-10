// The tutorial's "The cost of a call" lesson (tooling/learn/src/tutorial.js) in Italian, keyed by its English.
export default {
    Runtime: 'Runtime',
    'The cost of a call': 'Costo di una chiamata',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lezione {number} del tutorial di crossbind.',
    'What a call into native code costs, measured, and why one call beats many.':
        'Quanto costa una chiamata nel codice nativo, misurato, e perché una chiamata batte molte.',
    'A call into native code costs more than a call inside it. Cross once with the whole job, not once for every item.':
        'Una chiamata nel codice nativo costa più di una chiamata al suo interno. Attraversa il confine una volta con l’intero lavoro, non una volta per ogni elemento.',
    'Both halves of `main.js` add the numbers from 1 to 50,000. The first calls `add` for each number; the second hands the loop to C++ with one call to `sumTo`. The work is the same, and the gap between the two timings is the cost of 50,000 crossings.':
        'Entrambe le metà di `main.js` sommano i numeri da 1 a 50.000. La prima chiama `add` per ogni numero; la seconda passa il ciclo al C++ con una sola chiamata a `sumTo`. Il lavoro è lo stesso, e la differenza tra i due tempi è il costo di 50.000 attraversamenti.',
    'In a Web Worker each crossing is also a message to another thread, so the gap grows many times over. And native code is not faster by nature: for a small job the crossing can cost more than it saves, so measure, as this sample does.':
        'In un Web Worker ogni attraversamento è anche un messaggio verso un altro thread, quindi la differenza cresce di molte volte. E il codice nativo non è più veloce per natura: per un lavoro piccolo l’attraversamento può costare più di quanto fa risparmiare, quindi misura, come fa questo esempio.',
    'Try it': 'Prova tu',
    'Halve and double `count`, and watch how each timing follows.':
        'Dimezza e raddoppia `count`, e guarda come segue ciascun tempo.',
    'Your project': 'Il tuo progetto',
    '`{create}` starts a project of your own. From there:': '`{create}` avvia un tuo progetto. Da lì:',
    '[Quick start](/guide/quick-start/): crossbind in a new or an existing project.':
        '[Avvio rapido](/guide/quick-start/): crossbind in un progetto nuovo o esistente.',
    '[C++ bindings](/guide/cpp/): every type, pointers and buffers, constants and memory.':
        '[Binding C++](/guide/cpp/): ogni tipo, puntatori e buffer, costanti e memoria.',
    '[Rust](/guide/rust/) and [crates.io](/guide/crates-io/): Rust files and crates.':
        '[Rust](/guide/rust/) e [crates.io](/guide/crates-io/): file Rust e crate.',
    '[Libraries](/extensions/#libraries): ready-made C and C++ libraries, from SQLite to GDAL.':
        '[Librerie](/extensions/#libraries): librerie C e C++ pronte all’uso, da SQLite a GDAL.',
    '[Apps](/guide/apps/): the same page and native code as a desktop and phone app.':
        '[App](/guide/apps/): la stessa pagina e lo stesso codice nativo come app per desktop e telefono.',
    '[Runtime API](/reference/js/init-native/), [Configuration](/reference/config/crossbind-config/) and [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` and the command line.':
        '[API runtime](/reference/js/init-native/), [Configurazione](/reference/config/crossbind-config/) e [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` e la riga di comando.',
    '[Playground](/playground/): every sample, free to change, with more packages.':
        '[Playground](/playground/): ogni esempio, libero da modificare, con altri pacchetti.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
