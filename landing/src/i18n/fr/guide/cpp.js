// The guide's "C++" page (src/guide/pages/cpp.js) in French, keyed by its English.
export default {
    'C++': 'C++',
    'The subset of C++ that binds automatically, the type table, and how to wrap the rest.':
        'Le sous-ensemble de C++ exposé automatiquement à JavaScript, le tableau des types et comment envelopper le reste.',
    'There are no binding macros to write: the generator reads your header and writes the bridge. It handles a subset of C++. Inside it everything binds; outside it, wrap the API in something that does.':
        'Aucune macro de binding à écrire\u00a0: le générateur lit votre fichier d’en-tête et écrit le bridge. Il prend en charge un sous-ensemble de C++. Dans ce sous-ensemble, tout est exposé à JavaScript\u202f; en dehors, enveloppez l’API dans une surcouche qui l’est.',
    'The rules': 'Les règles',
    'The public surface belongs in the header': 'L’API publique va dans le fichier d’en-tête',
    'The binder reads only headers: a class defined only in the `.cpp`, an anonymous namespace around the API or a file-scope `static` function is invisible to it. Public members bind; private ones do not.':
        'Le générateur de bindings ne lit que les fichiers d’en-tête\u00a0: une classe définie uniquement dans le `.cpp`, un espace de noms anonyme autour de l’API ou une fonction `static` de portée fichier lui sont invisibles. Les membres publics sont exposés à JavaScript\u202f; les membres privés, non.',
    'A class binds with its first base': 'Une classe est exposée avec sa première classe de base',
    'Single-base inheritance works, `virtual` methods included. A class with several bases still binds, but with its first base only: the members of the others are missing in JavaScript, and the object is not accepted where another base is expected. For such a member, give the class a method of its own that calls it, or use composition.':
        'L’héritage simple fonctionne, méthodes `virtual` comprises. Une classe à plusieurs bases est tout de même exposée, mais avec sa première base seulement\u00a0: les membres des autres manquent en JavaScript, et l’objet n’est pas accepté là où une autre base est attendue. Pour un tel membre, donnez à la classe sa propre méthode qui l’appelle, ou utilisez la composition.',
    'Templates bind through a plain class or function':
        'Les templates sont exposés via une classe ou une fonction ordinaire',
    'A template does not bind, and an explicit instantiation or an alias does not change that. Put a plain class or function over the instantiation you want in JavaScript:':
        'Un template n’est pas exposé à JavaScript, et une instanciation explicite ou un alias n’y change rien. Placez une classe ou une fonction ordinaire autour de l’instanciation que vous voulez en JavaScript\u00a0:',
    'To bind `Buffer<int>` itself under a name, register it by hand: [the escape hatch](#escape).':
        'Pour exposer `Buffer<int>` lui-même sous un nom, enregistrez-le à la main\u00a0: [l’échappatoire](#escape).',
    'Overloads differ by argument count': 'Les surcharges se distinguent par leur nombre d’arguments',
    'A call reaches the overload that takes as many arguments as it passes. Of two overloads with the same count the first one declared binds, and the build prints `embind cannot bind another overload of …, ignored.` for the other: give it another name.':
        'Un appel atteint la surcharge qui prend autant d’arguments qu’il en passe. De deux surcharges au même nombre d’arguments, la première déclarée est exposée, et le build affiche `embind cannot bind another overload of …, ignored.` pour l’autre\u00a0: donnez-lui un autre nom.',
    'Fields are properties': 'Les champs sont des propriétés',
    'Public fields of numbers, `bool` and `std::string`, in a class or a C struct, read and write as properties. Fields of vector, `shared_ptr` or class type need accessor methods, and arrays are not bound.':
        'Les champs publics de type nombre, `bool` et `std::string`, dans une classe ou une structure C, se lisent et s’écrivent comme des propriétés. Les champs de type vecteur, `shared_ptr` ou classe nécessitent des méthodes d’accès, et les tableaux ne sont pas exposés.',
    'Three static names are taken': 'Trois noms statiques sont déjà pris',
    'A JavaScript class is a function, which already has `length`, `name` and `prototype`. A static method with one of those names is skipped, and the build says so: `Static method length cannot become a property of a JavaScript class, skipped.` Give it another name in a wrapper.':
        'Une classe JavaScript est une fonction, qui a déjà `length`, `name` et `prototype`. Une méthode statique portant l’un de ces noms est ignorée, et le build le signale\u00a0: `Static method length cannot become a property of a JavaScript class, skipped.` Donnez-lui un autre nom dans une surcouche.',
    'unique_ptr parameters': 'Paramètres unique_ptr',
    'A function may return a `std::unique_ptr`: JavaScript gets the object and owns it. A function, method or constructor that takes one is left out, and the build prints a line for it: the call would destroy the object the JavaScript handle still holds. Take a reference, or a `std::shared_ptr` when C++ keeps the object.':
        'Une fonction peut renvoyer un `std::unique_ptr`\u00a0: JavaScript reçoit l’objet et en devient propriétaire. Une fonction, une méthode ou un constructeur qui en prend un est laissé de côté, et le build l’indique par une ligne\u00a0: l’appel détruirait l’objet que le handle JavaScript détient encore. Prenez une référence, ou un `std::shared_ptr` quand le C++ conserve l’objet.',
    'Primitive types': 'Types primitifs',
    JavaScript: 'JavaScript',
    '`true` / `false`': '`true` / `false`',
    '`char`, `short`, `int` and unsigned forms': '`char`, `short`, `int` et leurs formes non signées',
    'a `char` parameter also takes a one-character string':
        'un paramètre `char` accepte aussi une chaîne d’un seul caractère',
    'takes a `BigInt` or a safe-integer `Number`': 'accepte un `BigInt` ou un `Number` entier sûr',
    '`Number` on wasm32, `BigInt` on React Native': '`Number` sur wasm32, `BigInt` sur React Native',
    'see [pointers](#pointers)': 'voir les [pointeurs](#pointers)',
    'the value, or `null` when empty; a parameter also takes `undefined`':
        'la valeur, ou `null` en l’absence de valeur\u202f; un paramètre accepte aussi `undefined`',
    "C++17; may be left out as a function's last argument. `T` is a type a [vector](#containers) holds":
        'C++17\u202f; peut être omis en dernier argument d’une fonction. `T` est un type que peut contenir un [vecteur](#containers)',
    anything: 'n’importe quelle valeur',
    'the untyped escape hatch': 'l’échappatoire non typée',
    'An argument of the wrong type throws a `TypeError` instead of crossing as 0. An enum parameter takes a member of the enum or its number.':
        'Un argument du mauvais type lève une exception `TypeError` au lieu d’être converti en 0. Un paramètre enum accepte un membre de l’enum ou sa valeur numérique.',
    'Vectors, maps and enums': 'Vecteurs, maps et enums',
    'Vectors bind under generated names: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` and `VectorString`. A vector of objects is a `std::vector<std::shared_ptr<MyClass>>`, which becomes `VectorMyClass`; a vector of a class by value does not bind.':
        'Les vecteurs sont exposés sous des noms générés\u00a0: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` et `VectorString`. Un vecteur d’objets est un `std::vector<std::shared_ptr<MyClass>>`, qui devient `VectorMyClass`\u202f; un vecteur d’une classe par valeur n’est pas exposé.',
    'To work with plain arrays, convert with two module helpers:':
        'Pour travailler avec de simples tableaux, convertissez avec deux utilitaires du module\u00a0:',
    'Maps bind the same way (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Enums, `enum` and `enum class` alike, arrive as objects keyed by their member names.':
        'Les maps sont exposées de la même façon (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Les enums, `enum` comme `enum class`, arrivent sous forme d’objets dont les clés sont les noms de leurs membres.',
    'A function over another type (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, a vector of `bool` or of vectors) still binds, and throws when called: `Cannot call … due to unbound types`. Return a struct or one of the containers above, or register the type [by hand](#escape).':
        'Une fonction qui porte sur un autre type (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, un vecteur de `bool` ou de vecteurs) est tout de même exposée, et lève une exception à l’appel\u00a0: `Cannot call … due to unbound types`. Renvoyez une structure ou l’un des conteneurs ci-dessus, ou enregistrez le type [à la main](#escape).',
    'Worker mode returns arrays': 'Le mode worker renvoie des tableaux',
    'In worker mode a returned `std::vector` arrives as a plain array instead of a vector. `m.toArray()` takes both, so code that uses it works either way.':
        'En mode worker, un `std::vector` renvoyé arrive sous forme de simple tableau au lieu d’un vecteur. `m.toArray()` accepte les deux, si bien que le code qui l’utilise fonctionne dans les deux cas.',
    Pointers: 'Pointeurs',
    'Raw pointers bind. What cannot become an object crosses as a handle: an opaque `NativePointer` that holds the address and owns what crossbind allocated for it.':
        'Les pointeurs bruts sont exposés. Ce qui ne peut pas devenir un objet passe sous forme de handle\u00a0: un `NativePointer` opaque qui contient l’adresse et possède ce que crossbind a alloué pour lui.',
    '`const char *` parameter': 'paramètre `const char *`',
    'a string, a handle or `null`': 'une chaîne, un handle ou `null`',
    '`const char *` return': 'valeur de retour `const char *`',
    'a string or `null`': 'une chaîne ou `null`',
    '`char *`, `void *`, `T **`, pointers to numbers': '`char *`, `void *`, `T **`, pointeurs vers des nombres',
    'a handle': 'un handle',
    '`T *` to a class or struct the header binds':
        '`T *` vers une classe ou une structure que le fichier d’en-tête expose',
    'an instance': 'une instance',
    '`T *` to a type the header only declares (`sqlite3`, `PJ`)':
        '`T *` vers un type que le fichier d’en-tête ne fait que déclarer (`sqlite3`, `PJ`)',
    '`int &`, `double &`, `std::string &` out-parameters': 'paramètres de sortie `int &`, `double &`, `std::string &`',
    'a handle from `allocPointer` or `allocString`, read back afterwards':
        'un handle créé par `allocPointer` ou `allocString`, relu ensuite',
    'function pointer': 'pointeur de fonction',
    'a JavaScript function, a handle or `null`': 'une fonction JavaScript, un handle ou `null`',
    'Every module that binds a pointer also exports helpers to make and read handles: `cstring` and `readCString`, `allocBuffer` and `allocPointer` (zero-filled), `allocString` and `readString`, `readNumberAt` and `writeNumberAt`, `readPointerAt` and `writePointerAt`, `readBuffer` (a `Uint8Array` copy) and `writeBuffer`, and `releaseCallback`.':
        'Chaque module qui expose un pointeur exporte aussi des utilitaires pour créer et lire des handles\u00a0: `cstring` et `readCString`, `allocBuffer` et `allocPointer` (remplis de zéros), `allocString` et `readString`, `readNumberAt` et `writeNumberAt`, `readPointerAt` et `writePointerAt`, `readBuffer` (une copie en `Uint8Array`) et `writeBuffer`, et `releaseCallback`.',
    "Only `const char *` converts to a string. A `char *` result is memory the library hands over: it stays a handle you read and then free the library's way. A string passed for a `const char *` lives only for the call; if C keeps the pointer, pass a `cstring` handle and keep it until C is done.":
        'Seul `const char *` est converti en chaîne. Un résultat `char *` est de la mémoire que la bibliothèque vous cède\u00a0: il reste un handle que vous lisez, puis libérez comme la bibliothèque le prévoit. Une chaîne passée pour un `const char *` ne vit que le temps de l’appel\u202f; si le C garde le pointeur, passez un handle `cstring` et conservez-le jusqu’à ce que le C en ait fini.',
    'A JavaScript function passed for a function pointer holds a slot in the module until `releaseCallback(fn)` frees it. With `useWorker: true`, handles are proxies and JavaScript functions cannot cross into the worker.':
        'Une fonction JavaScript passée pour un pointeur de fonction occupe un emplacement dans le module jusqu’à ce que `releaseCallback(fn)` le libère. Avec `useWorker: true`, les handles sont des proxys et les fonctions JavaScript ne peuvent pas passer dans le worker.',
    'Constants and macros': 'Constantes et macros',
    'A `#define` with a number, character, string or boolean value, and a `const` or `constexpr` global of those types, bind as module constants. Only the names you import bind, so thousands of macros cost nothing until you use one:':
        'Un `#define` dont la valeur est un nombre, un caractère, une chaîne ou un booléen, ainsi qu’une variable globale `const` ou `constexpr` de ces types, sont exposés comme constantes du module. Seuls les noms que vous importez sont exposés, si bien que des milliers de macros ne coûtent rien tant que vous n’en utilisez aucune\u00a0:',
    'A function-like macro that calls one bound function, a macro that renames one, a variadic function and a mutable global bind as well, but only when you name them in an `import { ... }`; `import * as` reaches none of them. Details: [C++ types](/reference/bindings/cpp/).':
        'Une macro de type fonction qui appelle une seule fonction exposée, une macro qui en renomme une, une fonction variadique et une variable globale modifiable sont aussi exposées, mais seulement si vous les nommez dans un `import { ... }`\u202f; `import * as` n’en atteint aucune. Détails\u00a0: [Types C++](/reference/bindings/cpp/).',
    'What a library header binds': 'Ce qu’expose le fichier d’en-tête d’une bibliothèque',
    "Your own headers bind every function and class. A dependency's header (one of crossbind's [libraries](/guide/prebuilt-libraries/) or a [ConanCenter](/guide/conan/) package) binds its enums, the functions you import and the classes they reach, with their bases. What nothing you import reaches is left out, and so is the library code only it uses.":
        'Vos propres fichiers d’en-tête exposent toutes leurs fonctions et toutes leurs classes. Le fichier d’en-tête d’une dépendance (l’une des [bibliothèques](/guide/prebuilt-libraries/) de crossbind ou un paquet [ConanCenter](/guide/conan/)) expose ses enums, les fonctions que vous importez et les classes qu’elles atteignent, avec leurs bases. Ce qu’aucun de vos imports n’atteint est laissé de côté, tout comme le code de la bibliothèque qui ne sert qu’à cela.',
    "`import * as`, `import()`, `require`, a bare `import 'x.h'` and an import of `initNative` alone bind the whole header. Otherwise a function you call through the module object (`m.GDALVersionInfo()`) still needs a named import; without one the call fails with `m.GDALVersionInfo is not a function`. Dev servers bind a newly imported function when you save the file.":
        "`import * as`, `import()`, `require`, un simple `import 'x.h'` et un import de la seule fonction `initNative` exposent tout le fichier d’en-tête. Sinon, une fonction que vous appelez par l’objet module (`m.GDALVersionInfo()`) demande quand même un import nommé\u202f; sans lui, l’appel échoue avec `m.GDALVersionInfo is not a function`. Les serveurs de développement exposent une fonction nouvellement importée dès que vous enregistrez le fichier.",
    Exceptions: 'Exceptions',
    'Report a failure by throwing in C++ and catching in JavaScript, rather than with status codes or out-parameters.':
        'Signalez un échec en levant une exception en C++ et en l’interceptant en JavaScript, plutôt qu’avec des codes d’état ou des paramètres de sortie.',
    'On wasm the message is `"<type>: <what()>"`, with the halves also available as `e.cppType` and `e.cppMessage`. On React Native (JSI) and in a Node-API addon it is the plain `what()` text.':
        'En wasm, le message est `"<type>: <what()>"`, et ses deux parties sont aussi disponibles dans `e.cppType` et `e.cppMessage`. Sur React Native (JSI) et dans un addon Node-API, c’est simplement le texte de `what()`.',
    Memory: 'Mémoire',
    'A handle frees only what crossbind allocated for it. When objects are freed, and when to call `.delete()`: [Object lifetime](/guide/object-lifetime/).':
        'Un handle ne libère que ce que crossbind a alloué pour lui. Quand les objets sont libérés, et quand appeler `.delete()`\u00a0: [Durée de vie des objets](/guide/object-lifetime/).',
    'Wrapping what does not fit': 'Envelopper ce qui sort des règles',
    'For a library full of templates, multiple inheritance or pointer-heavy calls, put a clean class in front of it. The wrapper binds; the upstream type stays inside it.':
        'Pour une bibliothèque pleine de templates, d’héritage multiple ou d’appels chargés de pointeurs, placez une classe propre devant elle. La surcouche est exposée\u202f; le type amont reste à l’intérieur.',
    'An app keeps its wrappers in `src/native`. A published package carries its own, so everyone who installs it gets them.':
        'Une app garde ses surcouches dans `src/native`. Un paquet publié fournit les siennes, si bien que quiconque l’installe les obtient.',
    TypeScript: 'TypeScript',
    "Types for every header and Rust import are generated under `.crossbind/`. Setting them up, and `dts: 'promise'` for worker mode: [Runtime API](/reference/js/init-native/#types).":
        "Les types de chaque fichier d’en-tête et de chaque import Rust sont générés sous `.crossbind/`. Leur mise en place, et `dts: 'promise'` pour le mode worker\u00a0: [API d’exécution](/reference/js/init-native/#types).",
    'The escape hatch': 'L’échappatoire',
    'When neither the rules nor a wrapper fit, hand-write a SWIG interface file next to the header. It binds a template instance under a name, registers a container the generator does not cover, or adds a method a class lacks: see [Custom bindings](/guide/custom-bindings/).':
        'Quand ni les règles ni une surcouche ne conviennent, écrivez à la main un fichier d’interface SWIG à côté du fichier d’en-tête. Il expose une instance de template sous un nom, enregistre un conteneur que le générateur ne prend pas en charge, ou ajoute une méthode qui manque à une classe\u00a0: voir [Bindings personnalisés](/guide/custom-bindings/).',
    Note: 'Remarque',
};
