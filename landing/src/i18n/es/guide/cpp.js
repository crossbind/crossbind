// The guide's "C++" page (src/guide/pages/cpp.js) in Spanish, keyed by its English.
export default {
    'C++': 'C++',
    'The subset of C++ that binds automatically, the type table, and how to wrap the rest.':
        'El subconjunto de C++ que se expone a JavaScript automáticamente, la tabla de tipos y cómo envolver el resto.',
    'There are no binding macros to write: the generator reads your header and writes the bridge. It handles a subset of C++. Inside it everything binds; outside it, wrap the API in something that does.':
        'No hay macros de binding que escribir: el generador lee tu archivo de encabezado y escribe el puente. Admite un subconjunto de C++. Dentro de él, todo se expone a JavaScript; fuera de él, envuelve la API en algo que sí se exponga.',
    'The rules': 'Las reglas',
    'The public surface belongs in the header': 'La superficie pública va en el archivo de encabezado',
    'The binder reads only headers: a class defined only in the `.cpp`, an anonymous namespace around the API or a file-scope `static` function is invisible to it. Public members bind; private ones do not.':
        'El generador de bindings solo lee archivos de encabezado: una clase definida solo en el `.cpp`, un espacio de nombres anónimo alrededor de la API o una función `static` de ámbito de archivo le resultan invisibles. Los miembros public se exponen a JavaScript; los private, no.',
    'A class binds with its first base': 'Una clase se expone con su primera clase base',
    'Single-base inheritance works, `virtual` methods included. A class with several bases still binds, but with its first base only: the members of the others are missing in JavaScript, and the object is not accepted where another base is expected. For such a member, give the class a method of its own that calls it, or use composition.':
        'La herencia de una sola base funciona, métodos `virtual` incluidos. Una clase con varias bases se sigue exponiendo, pero solo con la primera: los miembros de las demás faltan en JavaScript, y el objeto no se acepta donde se espera otra base. Para un miembro así, dale a la clase un método propio que lo llame, o usa composición.',
    'Templates bind through a plain class or function':
        'Las plantillas se exponen a través de una clase o una función simple',
    'A template does not bind, and an explicit instantiation or an alias does not change that. Put a plain class or function over the instantiation you want in JavaScript:':
        'Una plantilla no se expone a JavaScript, y una instanciación explícita o un alias no cambian eso. Pon una clase o una función simple sobre la instanciación que quieras en JavaScript:',
    'To bind `Buffer<int>` itself under a name, register it by hand: [the escape hatch](#escape).':
        'Para exponer `Buffer<int>` en sí con un nombre, regístralo a mano: [la vía de escape](#escape).',
    'Overloads differ by argument count': 'Las sobrecargas se distinguen por el número de argumentos',
    'A call reaches the overload that takes as many arguments as it passes. Of two overloads with the same count the first one declared binds, and the build prints `embind cannot bind another overload of …, ignored.` for the other: give it another name.':
        'Una llamada llega a la sobrecarga que recibe tantos argumentos como pasa. De dos sobrecargas con el mismo número, se expone la primera declarada, y la compilación imprime `embind cannot bind another overload of …, ignored.` para la otra: dale otro nombre.',
    'Fields are properties': 'Los campos son propiedades',
    'Public fields of numbers, `bool` and `std::string`, in a class or a C struct, read and write as properties. Fields of vector, `shared_ptr` or class type need accessor methods, and arrays are not bound.':
        'Los campos públicos de números, `bool` y `std::string`, en una clase o en un struct de C, se leen y se escriben como propiedades. Los campos de tipo vector, `shared_ptr` o clase necesitan métodos de acceso, y los arrays no se exponen.',
    'Three static names are taken': 'Tres nombres estáticos están ocupados',
    'A JavaScript class is a function, which already has `length`, `name` and `prototype`. A static method with one of those names is skipped, and the build says so: `Static method length cannot become a property of a JavaScript class, skipped.` Give it another name in a wrapper.':
        'Una clase de JavaScript es una función, que ya tiene `length`, `name` y `prototype`. Un método estático con uno de esos nombres se omite, y la compilación lo indica: `Static method length cannot become a property of a JavaScript class, skipped.` Dale otro nombre en un wrapper.',
    'unique_ptr parameters': 'Parámetros unique_ptr',
    'A function may return a `std::unique_ptr`: JavaScript gets the object and owns it. A function, method or constructor that takes one is left out, and the build prints a line for it: the call would destroy the object the JavaScript handle still holds. Take a reference, or a `std::shared_ptr` when C++ keeps the object.':
        'Una función puede devolver un `std::unique_ptr`: JavaScript recibe el objeto y pasa a ser su dueño. Una función, un método o un constructor que recibe uno se omite, y la compilación imprime una línea por ello: la llamada destruiría el objeto que el handle de JavaScript todavía tiene. Recibe una referencia, o un `std::shared_ptr` cuando C++ conserva el objeto.',
    'Primitive types': 'Tipos primitivos',
    JavaScript: 'JavaScript',
    '`true` / `false`': '`true` / `false`',
    '`char`, `short`, `int` and unsigned forms': '`char`, `short`, `int` y sus formas sin signo',
    'a `char` parameter also takes a one-character string':
        'un parámetro `char` también admite un string de un carácter',
    'takes a `BigInt` or a safe-integer `Number`': 'admite un `BigInt` o un `Number` entero seguro',
    '`Number` on wasm32, `BigInt` on React Native': '`Number` en wasm32, `BigInt` en React Native',
    'see [pointers](#pointers)': 'consulta [punteros](#pointers)',
    'the value, or `null` when empty; a parameter also takes `undefined`':
        'el valor, o `null` si está vacío; un parámetro también admite `undefined`',
    "C++17; may be left out as a function's last argument. `T` is a type a [vector](#containers) holds":
        'C++17; se puede omitir como último argumento de una función. `T` es un tipo que puede contener un [vector](#containers)',
    anything: 'cualquier cosa',
    'the untyped escape hatch': 'la vía de escape sin tipos',
    'An argument of the wrong type throws a `TypeError` instead of crossing as 0. An enum parameter takes a member of the enum or its number.':
        'Un argumento de tipo incorrecto lanza un `TypeError` en lugar de pasar como 0. Un parámetro enum admite un miembro del enum o su número.',
    'Vectors, maps and enums': 'Vectores, mapas y enums',
    'Vectors bind under generated names: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` and `VectorString`. A vector of objects is a `std::vector<std::shared_ptr<MyClass>>`, which becomes `VectorMyClass`; a vector of a class by value does not bind.':
        'Los vectores se exponen con nombres generados: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` y `VectorString`. Un vector de objetos es un `std::vector<std::shared_ptr<MyClass>>`, que se convierte en `VectorMyClass`; un vector de una clase por valor no se expone.',
    'To work with plain arrays, convert with two module helpers:':
        'Para trabajar con arrays simples, convierte con dos funciones auxiliares del módulo:',
    'Maps bind the same way (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Enums, `enum` and `enum class` alike, arrive as objects keyed by their member names.':
        'Los mapas se exponen igual (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Los enums, tanto `enum` como `enum class`, llegan como objetos con los nombres de sus miembros como claves.',
    'A function over another type (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, a vector of `bool` or of vectors) still binds, and throws when called: `Cannot call … due to unbound types`. Return a struct or one of the containers above, or register the type [by hand](#escape).':
        'Una función sobre otro tipo (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, un vector de `bool` o de vectores) se sigue exponiendo, y lanza una excepción al llamarla: `Cannot call … due to unbound types`. Devuelve un struct o uno de los contenedores de arriba, o registra el tipo [a mano](#escape).',
    'Worker mode returns arrays': 'El modo worker devuelve arrays',
    'In worker mode a returned `std::vector` arrives as a plain array instead of a vector. `m.toArray()` takes both, so code that uses it works either way.':
        'En modo worker, un `std::vector` devuelto llega como un array simple en lugar de un vector. `m.toArray()` admite ambos, así que el código que lo usa funciona en los dos casos.',
    Pointers: 'Punteros',
    'Raw pointers bind. What cannot become an object crosses as a handle: an opaque `NativePointer` that holds the address and owns what crossbind allocated for it.':
        'Los punteros crudos se exponen. Lo que no puede convertirse en objeto pasa como handle: un `NativePointer` opaco que guarda la dirección y es dueño de lo que crossbind reservó para él.',
    '`const char *` parameter': 'Parámetro `const char *`',
    'a string, a handle or `null`': 'un string, un handle o `null`',
    '`const char *` return': 'Retorno `const char *`',
    'a string or `null`': 'un string o `null`',
    '`char *`, `void *`, `T **`, pointers to numbers': '`char *`, `void *`, `T **`, punteros a números',
    'a handle': 'un handle',
    '`T *` to a class or struct the header binds': '`T *` a una clase o un struct que el archivo de encabezado expone',
    'an instance': 'una instancia',
    '`T *` to a type the header only declares (`sqlite3`, `PJ`)':
        '`T *` a un tipo que el archivo de encabezado solo declara (`sqlite3`, `PJ`)',
    '`int &`, `double &`, `std::string &` out-parameters': 'Parámetros de salida `int &`, `double &`, `std::string &`',
    'a handle from `allocPointer` or `allocString`, read back afterwards':
        'un handle de `allocPointer` o `allocString`, que se lee después',
    'function pointer': 'puntero a función',
    'a JavaScript function, a handle or `null`': 'una función de JavaScript, un handle o `null`',
    'Every module that binds a pointer also exports helpers to make and read handles: `cstring` and `readCString`, `allocBuffer` and `allocPointer` (zero-filled), `allocString` and `readString`, `readNumberAt` and `writeNumberAt`, `readPointerAt` and `writePointerAt`, `readBuffer` (a `Uint8Array` copy) and `writeBuffer`, and `releaseCallback`.':
        'Cada módulo que expone un puntero también exporta funciones auxiliares para crear y leer handles: `cstring` y `readCString`, `allocBuffer` y `allocPointer` (rellenos con ceros), `allocString` y `readString`, `readNumberAt` y `writeNumberAt`, `readPointerAt` y `writePointerAt`, `readBuffer` (una copia `Uint8Array`) y `writeBuffer`, y `releaseCallback`.',
    "Only `const char *` converts to a string. A `char *` result is memory the library hands over: it stays a handle you read and then free the library's way. A string passed for a `const char *` lives only for the call; if C keeps the pointer, pass a `cstring` handle and keep it until C is done.":
        'Solo `const char *` se convierte en string. Un resultado `char *` es memoria que entrega la biblioteca: sigue siendo un handle que lees y luego liberas como indica la biblioteca. Un string pasado como `const char *` vive solo durante la llamada; si C conserva el puntero, pasa un handle `cstring` y consérvalo hasta que C termine.',
    'A JavaScript function passed for a function pointer holds a slot in the module until `releaseCallback(fn)` frees it. With `useWorker: true`, handles are proxies and JavaScript functions cannot cross into the worker.':
        'Una función de JavaScript pasada como puntero a función ocupa una ranura en el módulo hasta que `releaseCallback(fn)` la libera. Con `useWorker: true`, los handles son proxies y las funciones de JavaScript no pueden pasar al worker.',
    'Constants and macros': 'Constantes y macros',
    'A `#define` with a number, character, string or boolean value, and a `const` or `constexpr` global of those types, bind as module constants. Only the names you import bind, so thousands of macros cost nothing until you use one:':
        'Un `#define` con un valor numérico, de carácter, string o booleano, y una variable global `const` o `constexpr` de esos tipos, se exponen como constantes del módulo. Solo se exponen los nombres que importas, así que miles de macros no cuestan nada hasta que usas una:',
    'A function-like macro that calls one bound function, a macro that renames one, a variadic function and a mutable global bind as well, but only when you name them in an `import { ... }`; `import * as` reaches none of them. Details: [C++ types](/reference/bindings/cpp/).':
        'Una macro tipo función que llama a una función expuesta, una macro que renombra una, una función variádica y una variable global mutable también se exponen, pero solo cuando las nombras en un `import { ... }`; `import * as` no llega a ninguna de ellas. Detalles: [Tipos de C++](/reference/bindings/cpp/).',
    'What a library header binds': 'Qué expone el archivo de encabezado de una biblioteca',
    "Your own headers bind every function and class. A dependency's header (one of crossbind's [libraries](/guide/prebuilt-libraries/) or a [ConanCenter](/guide/conan/) package) binds its enums, the functions you import and the classes they reach, with their bases. What nothing you import reaches is left out, and so is the library code only it uses.":
        'Tus propios archivos de encabezado exponen todas las funciones y clases. El archivo de encabezado de una dependencia (una de las [bibliotecas](/guide/prebuilt-libraries/) de crossbind o un paquete de [ConanCenter](/guide/conan/)) expone sus enums, las funciones que importas y las clases a las que llegan, con sus bases. Lo que no alcanza nada de lo que importas se omite, y también el código de la biblioteca que solo eso usa.',
    "`import * as`, `import()`, `require`, a bare `import 'x.h'` and an import of `initNative` alone bind the whole header. Otherwise a function you call through the module object (`m.GDALVersionInfo()`) still needs a named import; without one the call fails with `m.GDALVersionInfo is not a function`. Dev servers bind a newly imported function when you save the file.":
        "`import * as`, `import()`, `require`, un `import 'x.h'` sin más y una importación de `initNative` sola exponen todo el archivo de encabezado. Si no, una función que llamas a través del objeto del módulo (`m.GDALVersionInfo()`) sigue necesitando una importación con nombre; sin ella la llamada falla con `m.GDALVersionInfo is not a function`. Los servidores de desarrollo exponen una función recién importada cuando guardas el archivo.",
    Exceptions: 'Excepciones',
    'Report a failure by throwing in C++ and catching in JavaScript, rather than with status codes or out-parameters.':
        'Informa de un fallo lanzando una excepción en C++ y capturándola en JavaScript, en lugar de con códigos de estado o parámetros de salida.',
    'On wasm the message is `"<type>: <what()>"`, with the halves also available as `e.cppType` and `e.cppMessage`. On React Native (JSI) and in a Node-API addon it is the plain `what()` text.':
        'En wasm el mensaje es `"<type>: <what()>"`, con las dos mitades también disponibles como `e.cppType` y `e.cppMessage`. En React Native (JSI) y en un complemento de Node-API es el texto de `what()` sin más.',
    Memory: 'Memoria',
    'A handle frees only what crossbind allocated for it. When objects are freed, and when to call `.delete()`: [Object lifetime](/guide/object-lifetime/).':
        'Un handle libera solo lo que crossbind reservó para él. Cuándo se liberan los objetos y cuándo llamar a `.delete()`: [Ciclo de vida de los objetos](/guide/object-lifetime/).',
    'Wrapping what does not fit': 'Envolver lo que no encaja',
    'For a library full of templates, multiple inheritance or pointer-heavy calls, put a clean class in front of it. The wrapper binds; the upstream type stays inside it.':
        'Para una biblioteca llena de plantillas, herencia múltiple o llamadas con muchos punteros, pon una clase limpia delante. El wrapper se expone; el tipo upstream queda dentro de él.',
    'An app keeps its wrappers in `src/native`. A published package carries its own, so everyone who installs it gets them.':
        'Una app guarda sus wrappers en `src/native`. Un paquete publicado trae los suyos, así que quien lo instala los recibe.',
    TypeScript: 'TypeScript',
    "Types for every header and Rust import are generated under `.crossbind/`. Setting them up, and `dts: 'promise'` for worker mode: [Runtime API](/reference/js/init-native/#types).":
        "Los tipos de cada archivo de encabezado y de cada importación de Rust se generan en `.crossbind/`. Cómo configurarlos, y `dts: 'promise'` para el modo worker: [Runtime API](/reference/js/init-native/#types).",
    'The escape hatch': 'La vía de escape',
    'When neither the rules nor a wrapper fit, hand-write a SWIG interface file next to the header. It binds a template instance under a name, registers a container the generator does not cover, or adds a method a class lacks: see [Custom bindings](/guide/custom-bindings/).':
        'Cuando ni las reglas ni un wrapper encajan, escribe a mano un archivo de interfaz SWIG junto al archivo de encabezado. Expone una instancia de plantilla con un nombre, registra un contenedor que el generador no cubre o añade un método que le falta a una clase: consulta [Bindings personalizados](/guide/custom-bindings/).',
    Note: 'Nota',
};
