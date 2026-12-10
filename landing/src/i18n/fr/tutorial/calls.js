// The tutorial's "The cost of a call" lesson (tooling/learn/src/tutorial.js) in French, keyed by its English.
export default {
    Runtime: 'Exécution',
    'The cost of a call': 'Le coût d’un appel',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Leçon {number} du tutoriel crossbind.',
    'What a call into native code costs, measured, and why one call beats many.':
        'Ce que coûte un appel au code natif, mesuré, et pourquoi un seul appel vaut mieux que plusieurs.',
    'A call into native code costs more than a call inside it. Cross once with the whole job, not once for every item.':
        'Un appel vers le code natif coûte plus cher qu’un appel à l’intérieur de celui-ci. Franchissez la frontière une seule fois avec tout le travail, et non une fois par élément.',
    'Both halves of `main.js` add the numbers from 1 to 50,000. The first calls `add` for each number; the second hands the loop to C++ with one call to `sumTo`. The work is the same, and the gap between the two timings is the cost of 50,000 crossings.':
        'Les deux moitiés de `main.js` additionnent les nombres de 1 à 50\u202f000. La première appelle `add` pour chaque nombre\u202f; la seconde confie la boucle au C++ en un seul appel à `sumTo`. Le travail est le même, et l’écart entre les deux durées est le coût de 50\u202f000 passages de la frontière.',
    'In a Web Worker each crossing is also a message to another thread, so the gap grows many times over. And native code is not faster by nature: for a small job the crossing can cost more than it saves, so measure, as this sample does.':
        'Dans un Web Worker, chaque passage est aussi un message vers un autre thread\u00a0: l’écart se multiplie. Et le code natif n’est pas plus rapide par nature\u00a0: pour un petit travail, le passage peut coûter plus qu’il ne fait gagner. Mesurez donc, comme le fait cet exemple.',
    'Try it': 'Essayer',
    'Halve and double `count`, and watch how each timing follows.':
        'Essayez la moitié puis le double de `count`, et observez comment chaque durée évolue.',
    'Your project': 'Votre projet',
    '`{create}` starts a project of your own. From there:':
        '`{create}` lance votre propre projet. À partir de là\u00a0:',
    '[Quick start](/guide/quick-start/): crossbind in a new or an existing project.':
        '[Démarrage rapide](/guide/quick-start/)\u00a0: crossbind dans un projet nouveau ou existant.',
    '[C++ bindings](/guide/cpp/): every type, pointers and buffers, constants and memory.':
        '[Bindings C++](/guide/cpp/)\u00a0: tous les types, les pointeurs et les tampons, les constantes et la mémoire.',
    '[Rust](/guide/rust/) and [crates.io](/guide/crates-io/): Rust files and crates.':
        '[Rust](/guide/rust/) et [crates.io](/guide/crates-io/)\u00a0: les fichiers Rust et les crates.',
    '[Libraries](/extensions/#libraries): ready-made C and C++ libraries, from SQLite to GDAL.':
        '[Bibliothèques](/extensions/#libraries)\u00a0: des bibliothèques C et C++ prêtes à l’emploi, de SQLite à GDAL.',
    '[Apps](/guide/apps/): the same page and native code as a desktop and phone app.':
        '[Apps](/guide/apps/)\u00a0: la même page et le même code natif en app de bureau et en app mobile.',
    '[Runtime API](/reference/js/init-native/), [Configuration](/reference/config/crossbind-config/) and [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` and the command line.':
        '[API d’exécution](/reference/js/init-native/), [Configuration](/reference/config/crossbind-config/) et [CLI](/reference/cli/)\u00a0: `initNative()`, `crossbind.config.js` et la ligne de commande.',
    '[Playground](/playground/): every sample, free to change, with more packages.':
        '[Playground](/playground/)\u00a0: tous les exemples, modifiables à volonté, avec plus de paquets.',
    'Tutorial: {title}': 'Tutoriel\u00a0: {title}',
};
