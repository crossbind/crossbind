// The tutorial's "The cost of a call" lesson (tooling/learn/src/tutorial.js) in German, keyed by its English.
export default {
    Runtime: 'Laufzeit',
    'The cost of a call': 'Kosten eines Aufrufs',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lektion {number} des crossbind-Tutorials.',
    'What a call into native code costs, measured, and why one call beats many.':
        'Was ein Aufruf in nativen Code kostet, gemessen, und warum ein einziger Aufruf besser ist als viele.',
    'A call into native code costs more than a call inside it. Cross once with the whole job, not once for every item.':
        'Ein Aufruf in nativen Code kostet mehr als ein Aufruf innerhalb davon. Überquere die Grenze einmal mit der ganzen Aufgabe, nicht einmal für jedes Element.',
    'Both halves of `main.js` add the numbers from 1 to 50,000. The first calls `add` for each number; the second hands the loop to C++ with one call to `sumTo`. The work is the same, and the gap between the two timings is the cost of 50,000 crossings.':
        'Beide Hälften von `main.js` addieren die Zahlen von 1 bis 50.000. Die erste ruft `add` für jede Zahl auf; die zweite übergibt die Schleife mit einem einzigen Aufruf von `sumTo` an C++. Die Arbeit ist dieselbe, und der Abstand zwischen den beiden Zeiten sind die Kosten von 50.000 Überquerungen.',
    'In a Web Worker each crossing is also a message to another thread, so the gap grows many times over. And native code is not faster by nature: for a small job the crossing can cost more than it saves, so measure, as this sample does.':
        'In einem Web Worker ist jede Überquerung zudem eine Nachricht an einen anderen Thread, daher wächst der Abstand um ein Vielfaches. Und nativer Code ist nicht von Natur aus schneller: Bei einer kleinen Aufgabe kann die Überquerung mehr kosten, als sie einspart, also miss nach, wie es dieses Beispiel tut.',
    'Try it': 'Ausprobieren',
    'Halve and double `count`, and watch how each timing follows.':
        'Halbiere und verdopple `count` und beobachte, wie jede Zeit mitgeht.',
    'Your project': 'Dein Projekt',
    '`{create}` starts a project of your own. From there:': '`{create}` beginnt ein eigenes Projekt. Von dort aus:',
    '[Quick start](/guide/quick-start/): crossbind in a new or an existing project.':
        '[Schnellstart](/guide/quick-start/): crossbind in einem neuen oder bestehenden Projekt.',
    '[C++ bindings](/guide/cpp/): every type, pointers and buffers, constants and memory.':
        '[C++-Bindings](/guide/cpp/): jeder Typ, Zeiger und Puffer, Konstanten und Speicher.',
    '[Rust](/guide/rust/) and [crates.io](/guide/crates-io/): Rust files and crates.':
        '[Rust](/guide/rust/) und [crates.io](/guide/crates-io/): Rust-Dateien und Crates.',
    '[Libraries](/extensions/#libraries): ready-made C and C++ libraries, from SQLite to GDAL.':
        '[Bibliotheken](/extensions/#libraries): fertige C- und C++-Bibliotheken, von SQLite bis GDAL.',
    '[Apps](/guide/apps/): the same page and native code as a desktop and phone app.':
        '[Apps](/guide/apps/): dieselbe Seite und derselbe native Code als Desktop- und Smartphone-App.',
    '[Runtime API](/reference/js/init-native/), [Configuration](/reference/config/crossbind-config/) and [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` and the command line.':
        '[Runtime-API](/reference/js/init-native/), [Konfiguration](/reference/config/crossbind-config/) und [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` und die Kommandozeile.',
    '[Playground](/playground/): every sample, free to change, with more packages.':
        '[Playground](/playground/): jedes Beispiel, frei veränderbar, mit mehr Paketen.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
