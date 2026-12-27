// The reference's "Module" page (src/reference/pages/js/module.js) in French, keyed by its English.
export default {
    Module: 'Module',
    'The object initNative resolves with: its bound names and its helpers.':
        'L’objet avec lequel se résout initNative\u00a0: ses noms exposés et ses utilitaires.',
    'What `initNative()` resolves with: the bound functions and classes, and helpers to move data and files in and out.':
        'Ce avec quoi se résout `initNative()`\u00a0: les fonctions et classes exposées, et des utilitaires pour faire entrer et sortir des données et des fichiers.',
    'The promise of `initNative()` resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with these helpers. In a wasm build it is the Emscripten module.':
        'La promesse de `initNative()` se résout avec le module\u00a0: les classes, fonctions, enums et constantes exposées, les mêmes valeurs que reçoivent les imports nommés, avec ces utilitaires. Dans un build wasm, c’est le module Emscripten.',
    Helpers: 'Utilitaires',
    'Returns a bound `std::vector` as an array. Every runtime.':
        'Renvoie un `std::vector` exposé sous forme de tableau. Dans tous les environnements.',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        'Renvoie un tableau sous forme de vecteur exposé\u202f; prend la classe ou son nom. Dans tous les environnements.',
    'The Emscripten virtual file system, as `FS.mkdir` and `FS.writeFile`, in memory on the edge. Wasm builds only: browser, Node.js and edge. In an `st` build it does not reach `/opfs`, which C++ and the helpers below do.':
        'Le système de fichiers virtuel d’Emscripten, comme `FS.mkdir` et `FS.writeFile`, en mémoire dans les environnements edge. Builds wasm uniquement\u00a0: navigateur, Node.js et edge. Dans un build `st`, il n’atteint pas `/opfs`, contrairement au C++ et aux utilitaires ci-dessous.',
    'A file as a `Uint8Array`. Browser and Node.js wasm builds.':
        'Un fichier sous forme de `Uint8Array`. Builds wasm navigateur et Node.js.',
    'Every file under `start`, as `[{ path, size }]`. Browser and Node.js wasm builds.':
        'Chaque fichier sous `start`, sous forme de `[{ path, size }]`. Builds wasm navigateur et Node.js.',
    "`'/opfs'` or `'/memfs'`, as the options say. Browser only.":
        "`'/opfs'` ou `'/memfs'`, selon les options. Navigateur uniquement.",
    'Checks a path, and moves it to `/memfs` where OPFS is not available. Browser only.':
        'Vérifie un chemin, et le déplace sous `/memfs` là où OPFS n’est pas disponible. Navigateur uniquement.',
    'Makes a new folder, `<start>/<app>/automounted/<random>`, with its parents, and returns its path. Browser only.':
        'Crée un nouveau dossier, `<start>/<app>/automounted/<random>`, avec ses parents, et renvoie son chemin. Navigateur uniquement.',
    'Streams `File` objects, as an `<input type=file>` gives them, into the file system, under `parent` or else a `getRandomPath()`, and resolves with the path of each. Browser only; see [Files](/guide/files/).':
        'Transfère en flux des objets `File`, tels que les fournit un `<input type=file>`, dans le système de fichiers, sous `parent` ou, à défaut, sous un `getRandomPath()`, et se résout avec le chemin de chacun. Navigateur uniquement\u202f; voir [Fichiers](/guide/files/).',
    Calls: 'Appels',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'Là où le C++ prend un `std::vector`, un simple tableau est converti à chaque appel en mode worker. Ailleurs, il n’est converti que pour les fonctions et les constructeurs\u00a0: passez donc `toVector(...)` à une méthode.',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/cpp/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        'Un module qui expose un pointeur exporte aussi les utilitaires de pointeurs (`cstring`, `allocBuffer`, `readBuffer` et les autres)\u202f; voir [C++](/guide/cpp/#pointers). Chaque module de fichier d’en-tête exporte aussi `AllSymbols`, le module démarré lui-même\u202f; l’importer expose toutes les fonctions de ce fichier d’en-tête.',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/cpp/#exceptions).':
        'Une exception C++ levée par un appel arrive en JavaScript sous forme d’objet `Error`\u202f; voir [Exceptions](/guide/cpp/#exceptions).',
    'In [worker mode](/reference/js/init-native/#worker) the module is a proxy of the one in the worker, and so is each bound object. Every call returns a promise, even where the C++ is synchronous, and `toArray` takes a returned vector as on the page thread.':
        'En [mode worker](/reference/js/init-native/#worker), le module est un proxy de celui du worker, tout comme chaque objet exposé. Chaque appel renvoie une promesse, même là où le C++ est synchrone, et `toArray` prend un vecteur renvoyé comme sur le thread de la page.',
};
