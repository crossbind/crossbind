// The guide's "Custom bindings" page (src/guide/pages/custom-bindings.js) in Spanish, keyed by its English.
export default {
    'Custom bindings': 'Bindings personalizados',
    'Write a SWIG interface by hand where the generated one is not enough: type mappings, a template registered by hand, a method a class lacks.':
        'Escribe a mano una interfaz SWIG cuando la generada no basta: mapeos de tipos, una plantilla registrada a mano, un método que le falta a una clase.',
    'crossbind generates a SWIG `.i` interface for every header it binds. Write one by hand only when the generated one is not enough; for anything else a [C++ wrapper](/guide/cpp/#wrapper) is easier to reason about, and does not drift when SWIG changes.':
        'crossbind genera una interfaz SWIG `.i` para cada archivo de encabezado que expone. Escribe una a mano solo cuando la generada no basta; para todo lo demás, un [wrapper de C++](/guide/cpp/#wrapper) es más fácil de razonar y no se desajusta cuando SWIG cambia.',
    'When to write one': 'Cuándo escribir una',
    'Write your own `.i` for one of these:': 'Escribe tu propio `.i` para uno de estos casos:',
    '**Type mappings** with `%typemap`, as turning an unusual upstream type into one JavaScript takes.':
        '**Mapeos de tipos** con `%typemap`, como convertir un tipo poco habitual del upstream en uno que JavaScript acepte.',
    '**Some names only:** a header has 100 and you want 10, while a generated `.i` binds them all.':
        '**Solo algunos nombres:** un archivo de encabezado tiene 100 y quieres 10, mientras que un `.i` generado los expone todos.',
    '**Renaming** with `%rename`, for a C++ name that is a reserved word in JavaScript, or a more idiomatic one.':
        '**Renombrar** con `%rename`, para un nombre de C++ que es una palabra reservada en JavaScript, o para uno más idiomático.',
    "**Leaving members out** with `%ignore`: a declaration the library never defines, or a member you do not want bound, in a header you cannot change. For whole names, cpp's `ignoredDeclarations` does the same without a `.i` file ([cpp()](/reference/extension-options/cpp/)).":
        '**Omitir miembros** con `%ignore`: una declaración que la biblioteca nunca define, o un miembro que no quieres exponer, en un archivo de encabezado que no puedes cambiar. Para nombres completos, `ignoredDeclarations` de cpp hace lo mismo sin un archivo `.i` ([cpp()](/reference/extension-options/cpp/)).',
    '**Directors**, for polymorphism across the two languages (rare).':
        '**Directors**, para el polimorfismo entre los dos lenguajes (poco común).',
    '**A type the generator leaves out**, as a template instance or a container outside the [type table](/guide/cpp/#types), registered by hand ([below](#register)).':
        '**Un tipo que el generador omite**, como una instancia de plantilla o un contenedor fuera de la [tabla de tipos](/guide/cpp/#types), registrado a mano ([abajo](#register)).',
    "**A method or a constructor the class lacks**, with `%extend`, written in the `.i` and called from JavaScript as the class's own ([below](#extend)).":
        '**Un método o un constructor que le falta a la clase**, con `%extend`, escrito en el `.i` y llamado desde JavaScript como uno propio de la clase ([abajo](#extend)).',
    'Where crossbind finds it': 'Dónde la encuentra crossbind',
    'crossbind uses a hand-written `.i` instead of generating one when it finds it in one of two places, in this order.':
        'crossbind usa un `.i` escrito a mano en lugar de generar uno cuando lo encuentra en uno de dos lugares, en este orden.',
    'Beside the header': 'Junto al archivo de encabezado',
    'When `src/native/foo.h` has `src/native/foo.i` beside it, crossbind uses that file:':
        'Cuando `src/native/foo.h` tiene `src/native/foo.i` al lado, crossbind usa ese archivo:',
    'In another folder': 'En otra carpeta',
    'Point cpp at the folder that holds the `.i` files, in `crossbind.config.js`:':
        'Indica a cpp la carpeta que contiene los archivos `.i`, en `crossbind.config.js`:',
    "cpp reads `paths.module`, which defaults to `paths.native`, for `.i` files, and `ext.module` names the endings it takes, `['i']` by default.":
        "cpp busca archivos `.i` en `paths.module`, que por defecto es `paths.native`, y `ext.module` indica las extensiones que acepta, `['i']` por defecto.",
    'A minimal interface': 'Una interfaz mínima',
    'Name the module after the file in upper case, as generated files do, and save the file beside the header it includes.':
        'Ponle al módulo el nombre del archivo en mayúsculas, como hacen los archivos generados, y guarda el archivo junto al archivo de encabezado que incluye.',
    'Register a type by hand': 'Registrar un tipo a mano',
    'A `.i` file can carry embind registrations of its own, for a type the generator leaves out: a template instantiation, or a container outside the type table. This one stands beside `box.h`, whose `Box<T>` is a template, as `src/native/boxes.i`:':
        'Un archivo `.i` puede llevar sus propios registros de embind, para un tipo que el generador omite: una instanciación de plantilla, o un contenedor fuera de la tabla de tipos. Este está junto a `box.h`, cuyo `Box<T>` es una plantilla, como `src/native/boxes.i`:',
    'Import it from JavaScript, beside the header:': 'Impórtalo desde JavaScript, junto al archivo de encabezado:',
    "The module then has the classes `BoxInt` and `MapStringDouble`, and a function of `box.h` that takes or returns a `Box<int>` can be called. A template instance also binds through SWIG's own `%template`, in the `.i` beside its header after the `%include`: `%template(BoxInt) Box<int>;` binds the class `BoxInt`, and `%template(largerInt) larger<int>;` the function `largerInt`.":
        'El módulo tiene entonces las clases `BoxInt` y `MapStringDouble`, y se puede llamar a una función de `box.h` que recibe o devuelve un `Box<int>`. Una instancia de plantilla también se expone mediante el propio `%template` de SWIG, en el `.i` junto a su archivo de encabezado después del `%include`: `%template(BoxInt) Box<int>;` expone la clase `BoxInt`, y `%template(largerInt) larger<int>;`, la función `largerInt`.',
    'Add a method to a class': 'Añadir un método a una clase',
    "`%extend` gives a class methods its header does not have. A method's body is C++ and reaches the object as `$self`. This one stands beside `reading.h` as `src/native/reading.i`. `Reading::as<T>()` is a member template, which the generator leaves out, and the added methods call it with a type:":
        '`%extend` da a una clase métodos que su archivo de encabezado no tiene. El cuerpo de un método es C++ y accede al objeto como `$self`. Este está junto a `reading.h` como `src/native/reading.i`. `Reading::as<T>()` es una plantilla de miembro, que el generador omite, y los métodos añadidos la llaman con un tipo:',
    'An added method takes strings, numbers and objects as a method of the class does, may be `static`, and may overload a method the class has itself under another argument count.':
        'Un método añadido recibe strings, números y objetos como lo hace un método de la clase, puede ser `static` y puede sobrecargar un método que la propia clase tiene con otro número de argumentos.',
    'A constructor is added the same way, as a function that returns the new object: with `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` in the block, `new m.Reading(21, 6).value()` is `21.6`. Its argument count must be one that no constructor of the class has. When the class has a constructor of the same argument count, the build leaves the added one out with a line; give the class a static method that returns the object instead, as `fromFahrenheit` does.':
        'Un constructor se añade de la misma forma, como una función que devuelve el objeto nuevo: con `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` en el bloque, `new m.Reading(21, 6).value()` es `21.6`. Su número de argumentos debe ser uno que no tenga ningún constructor de la clase. Cuando la clase tiene un constructor con el mismo número de argumentos, la compilación omite el añadido con una línea de aviso; en su lugar, da a la clase un método estático que devuelva el objeto, como hace `fromFahrenheit`.',
    'When a .i file is not enough': 'Cuando un archivo .i no basta',
    'Wrap the code in C++: a plain class over it, with types that bind, binds as any other ([Wrapping what does not fit](/guide/cpp/#wrapper)). How the generator writes an interface, and what it cannot do: [SWIG directives](/reference/bindings/swig/).':
        'Envuelve el código en C++: una clase sencilla sobre él, con tipos que se exponen, se expone como cualquier otra ([Envolver lo que no encaja](/guide/cpp/#wrapper)). Cómo escribe el generador una interfaz y lo que no puede hacer: [Directivas de SWIG](/reference/bindings/swig/).',
};
