// The guide's "Custom bindings" page (src/guide/pages/custom-bindings.js) in French, keyed by its English.
export default {
    'Custom bindings': 'Bindings personnalisés',
    'Write a SWIG interface by hand where the generated one is not enough: type mappings, a template registered by hand, a method a class lacks.':
        'Écrivez une interface SWIG à la main quand celle qui est générée ne suffit pas\u00a0: correspondances de types, template enregistré à la main, méthode qui manque à une classe.',
    'crossbind generates a SWIG `.i` interface for every header it binds. Write one by hand only when the generated one is not enough; for anything else a [C++ wrapper](/guide/cpp/#wrapper) is easier to reason about, and does not drift when SWIG changes.':
        'crossbind génère une interface SWIG `.i` pour chaque fichier d’en-tête qu’il expose. N’en écrivez une à la main que lorsque celle qui est générée ne suffit pas\u202f; pour tout le reste, une [surcouche C++](/guide/cpp/#wrapper) est plus simple à comprendre, et ne dérive pas quand SWIG change.',
    'When to write one': 'Quand en écrire une',
    'Write your own `.i` for one of these:': 'Écrivez votre propre `.i` dans l’un de ces cas\u00a0:',
    '**Type mappings** with `%typemap`, as turning an unusual upstream type into one JavaScript takes.':
        '**Correspondances de types** avec `%typemap`, par exemple pour convertir un type amont inhabituel en un type que JavaScript accepte.',
    '**Some names only:** a header has 100 and you want 10, while a generated `.i` binds them all.':
        '**Seulement certains noms\u00a0:** un fichier d’en-tête en a 100 et vous en voulez 10, alors qu’un `.i` généré les expose tous.',
    '**Renaming** with `%rename`, for a C++ name that is a reserved word in JavaScript, or a more idiomatic one.':
        '**Renommage** avec `%rename`, pour un nom C++ qui est un mot réservé en JavaScript, ou pour un nom plus idiomatique.',
    "**Leaving members out** with `%ignore`: a declaration the library never defines, or a member you do not want bound, in a header you cannot change. For whole names, cpp's `ignoredDeclarations` does the same without a `.i` file ([cpp()](/reference/extension-options/cpp/)).":
        '**Omettre des membres** avec `%ignore`\u00a0: une déclaration que la bibliothèque ne définit jamais, ou un membre que vous ne voulez pas exposer, dans un fichier d’en-tête que vous ne pouvez pas modifier. Pour des noms entiers, `ignoredDeclarations` de cpp fait de même sans fichier `.i` ([cpp()](/reference/extension-options/cpp/)).',
    '**Directors**, for polymorphism across the two languages (rare).':
        '**Directors**, pour le polymorphisme entre les deux langages (rare).',
    '**A type the generator leaves out**, as a template instance or a container outside the [type table](/guide/cpp/#types), registered by hand ([below](#register)).':
        '**Un type que le générateur omet**, comme une instance de template ou un conteneur absent du [tableau des types](/guide/cpp/#types), enregistré à la main ([ci-dessous](#register)).',
    "**A method or a constructor the class lacks**, with `%extend`, written in the `.i` and called from JavaScript as the class's own ([below](#extend)).":
        '**Une méthode ou un constructeur qui manque à la classe**, avec `%extend`, écrit dans le `.i` et appelé depuis JavaScript comme s’il appartenait à la classe ([ci-dessous](#extend)).',
    'Where crossbind finds it': 'Où crossbind le trouve',
    'crossbind uses a hand-written `.i` instead of generating one when it finds it in one of two places, in this order.':
        'crossbind utilise un `.i` écrit à la main au lieu d’en générer un lorsqu’il le trouve à l’un de ces deux endroits, dans cet ordre.',
    'Beside the header': 'À côté du fichier d’en-tête',
    'When `src/native/foo.h` has `src/native/foo.i` beside it, crossbind uses that file:':
        'Quand `src/native/foo.h` a `src/native/foo.i` à côté de lui, crossbind utilise ce fichier\u00a0:',
    'In another folder': 'Dans un autre dossier',
    'Point cpp at the folder that holds the `.i` files, in `crossbind.config.js`:':
        'Indiquez à cpp le dossier qui contient les fichiers `.i`, dans `crossbind.config.js`\u00a0:',
    "cpp reads `paths.module`, which defaults to `paths.native`, for `.i` files, and `ext.module` names the endings it takes, `['i']` by default.":
        "cpp cherche les fichiers `.i` dans `paths.module`, qui vaut `paths.native` par défaut, et `ext.module` nomme les extensions qu’il accepte, `['i']` par défaut.",
    'A minimal interface': 'Une interface minimale',
    'Name the module after the file in upper case, as generated files do, and save the file beside the header it includes.':
        'Nommez le module d’après le fichier, en majuscules, comme le font les fichiers générés, et enregistrez le fichier à côté du fichier d’en-tête qu’il inclut.',
    'Register a type by hand': 'Enregistrer un type à la main',
    'A `.i` file can carry embind registrations of its own, for a type the generator leaves out: a template instantiation, or a container outside the type table. This one stands beside `box.h`, whose `Box<T>` is a template, as `src/native/boxes.i`:':
        'Un fichier `.i` peut contenir ses propres enregistrements embind, pour un type que le générateur omet\u00a0: une instanciation de template, ou un conteneur absent du tableau des types. Celui-ci se trouve à côté de `box.h`, dont `Box<T>` est un template, sous le nom `src/native/boxes.i`\u00a0:',
    'Import it from JavaScript, beside the header:':
        'Importez-le depuis JavaScript, à côté du fichier d’en-tête\u00a0:',
    "The module then has the classes `BoxInt` and `MapStringDouble`, and a function of `box.h` that takes or returns a `Box<int>` can be called. A template instance also binds through SWIG's own `%template`, in the `.i` beside its header after the `%include`: `%template(BoxInt) Box<int>;` binds the class `BoxInt`, and `%template(largerInt) larger<int>;` the function `largerInt`.":
        'Le module a alors les classes `BoxInt` et `MapStringDouble`, et une fonction de `box.h` qui prend ou renvoie un `Box<int>` peut être appelée. Une instance de template s’expose aussi par le `%template` propre à SWIG, dans le `.i` situé à côté de son fichier d’en-tête, après le `%include`\u00a0: `%template(BoxInt) Box<int>;` expose la classe `BoxInt`, et `%template(largerInt) larger<int>;` la fonction `largerInt`.',
    'Add a method to a class': 'Ajouter une méthode à une classe',
    "`%extend` gives a class methods its header does not have. A method's body is C++ and reaches the object as `$self`. This one stands beside `reading.h` as `src/native/reading.i`. `Reading::as<T>()` is a member template, which the generator leaves out, and the added methods call it with a type:":
        '`%extend` donne à une classe des méthodes que son fichier d’en-tête n’a pas. Le corps d’une méthode est du C++ et atteint l’objet sous le nom `$self`. Celui-ci se trouve à côté de `reading.h`, sous le nom `src/native/reading.i`. `Reading::as<T>()` est un template de membre, que le générateur omet, et les méthodes ajoutées l’appellent avec un type\u00a0:',
    'An added method takes strings, numbers and objects as a method of the class does, may be `static`, and may overload a method the class has itself under another argument count.':
        'Une méthode ajoutée accepte des chaînes, des nombres et des objets comme une méthode de la classe, peut être `static`, et peut surcharger une méthode de la classe avec un autre nombre d’arguments.',
    'A constructor is added the same way, as a function that returns the new object: with `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` in the block, `new m.Reading(21, 6).value()` is `21.6`. Its argument count must be one that no constructor of the class has. When the class has a constructor of the same argument count, the build leaves the added one out with a line; give the class a static method that returns the object instead, as `fromFahrenheit` does.':
        'Un constructeur s’ajoute de la même façon, sous la forme d’une fonction qui renvoie le nouvel objet\u00a0: avec `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` dans le bloc, `new m.Reading(21, 6).value()` vaut `21.6`. Son nombre d’arguments doit être un nombre qu’aucun constructeur de la classe n’a. Quand la classe a un constructeur avec le même nombre d’arguments, le build omet celui qui est ajouté en le signalant par une ligne\u202f; donnez plutôt à la classe une méthode statique qui renvoie l’objet, comme le fait `fromFahrenheit`.',
    'When a .i file is not enough': 'Quand un fichier .i ne suffit pas',
    'Wrap the code in C++: a plain class over it, with types that bind, binds as any other ([Wrapping what does not fit](/guide/cpp/#wrapper)). How the generator writes an interface, and what it cannot do: [SWIG directives](/reference/bindings/swig/).':
        'Enveloppez le code en C++\u00a0: une simple classe par-dessus, avec des types qui s’exposent, s’expose comme n’importe quelle autre ([Envelopper ce qui sort des règles](/guide/cpp/#wrapper)). Comment le générateur écrit une interface, et ce qu’il ne sait pas faire\u00a0: [Directives SWIG](/reference/bindings/swig/).',
};
