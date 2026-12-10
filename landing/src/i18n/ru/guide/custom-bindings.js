// The guide's "Custom bindings" page (src/guide/pages/custom-bindings.js) in Russian, keyed by its English.
export default {
    'Custom bindings': 'Собственные биндинги',
    'Write a SWIG interface by hand where the generated one is not enough: type mappings, a template registered by hand, a method a class lacks.':
        'Напишите интерфейс SWIG вручную, где сгенерированного недостаточно: отображения типов, шаблон, зарегистрированный вручную, метод, которого нет у класса.',
    'crossbind generates a SWIG `.i` interface for every header it binds. Write one by hand only when the generated one is not enough; for anything else a [C++ wrapper](/guide/cpp/#wrapper) is easier to reason about, and does not drift when SWIG changes.':
        'crossbind генерирует интерфейс SWIG `.i` для каждого заголовочного файла, который делает доступным. Пишите его вручную, только когда сгенерированного недостаточно; во всех остальных случаях [обёртку на C++](/guide/cpp/#wrapper) проще понять, и она не расходится с кодом при изменениях SWIG.',
    'When to write one': 'Когда его писать',
    'Write your own `.i` for one of these:': 'Напишите собственный `.i` в одном из этих случаев:',
    '**Type mappings** with `%typemap`, as turning an unusual upstream type into one JavaScript takes.':
        '**Отображения типов** с `%typemap`, например чтобы превратить необычный тип оригинальной библиотеки в тип, который принимает JavaScript.',
    '**Some names only:** a header has 100 and you want 10, while a generated `.i` binds them all.':
        '**Только некоторые имена:** в заголовочном файле их 100, а вам нужно 10, тогда как сгенерированный `.i` делает доступными все.',
    '**Renaming** with `%rename`, for a C++ name that is a reserved word in JavaScript, or a more idiomatic one.':
        '**Переименование** с `%rename` для имени C++, которое является зарезервированным словом в JavaScript, или ради более идиоматичного имени.',
    "**Leaving members out** with `%ignore`: a declaration the library never defines, or a member you do not want bound, in a header you cannot change. For whole names, cpp's `ignoredDeclarations` does the same without a `.i` file ([cpp()](/reference/extension-options/cpp/)).":
        '**Исключение членов** с `%ignore`: объявление, которое библиотека так и не определяет, или член, который вы не хотите делать доступным, в заголовочном файле, который вы не можете изменить. Для целых имён `ignoredDeclarations` из cpp делает то же самое без файла `.i` ([cpp()](/reference/extension-options/cpp/)).',
    '**Directors**, for polymorphism across the two languages (rare).':
        '**Директоры (directors)** для полиморфизма между двумя языками (редко).',
    '**A type the generator leaves out**, as a template instance or a container outside the [type table](/guide/cpp/#types), registered by hand ([below](#register)).':
        '**Тип, который генератор пропускает**, например экземпляр шаблона или контейнер вне [таблицы типов](/guide/cpp/#types), зарегистрированный вручную ([ниже](#register)).',
    "**A method or a constructor the class lacks**, with `%extend`, written in the `.i` and called from JavaScript as the class's own ([below](#extend)).":
        '**Метод или конструктор, которого нет у класса**, с `%extend`: он пишется в `.i` и вызывается из JavaScript как собственный метод класса ([ниже](#extend)).',
    'Where crossbind finds it': 'Где crossbind его находит',
    'crossbind uses a hand-written `.i` instead of generating one when it finds it in one of two places, in this order.':
        'crossbind использует написанный вручную `.i` вместо генерации, когда находит его в одном из двух мест, в таком порядке.',
    'Beside the header': 'Рядом с заголовочным файлом',
    'When `src/native/foo.h` has `src/native/foo.i` beside it, crossbind uses that file:':
        'Если рядом с `src/native/foo.h` лежит `src/native/foo.i`, crossbind использует этот файл:',
    'In another folder': 'В другой папке',
    'Point cpp at the folder that holds the `.i` files, in `crossbind.config.js`:':
        'Укажите cpp папку с файлами `.i` в `crossbind.config.js`:',
    "cpp reads `paths.module`, which defaults to `paths.native`, for `.i` files, and `ext.module` names the endings it takes, `['i']` by default.":
        "cpp ищет файлы `.i` в `paths.module`, который по умолчанию равен `paths.native`, а `ext.module` перечисляет расширения файлов, которые он принимает, по умолчанию `['i']`.",
    'A minimal interface': 'Минимальный интерфейс',
    'Name the module after the file in upper case, as generated files do, and save the file beside the header it includes.':
        'Назовите модуль по имени файла в верхнем регистре, как это делают сгенерированные файлы, и сохраните файл рядом с заголовочным файлом, который он подключает.',
    'Register a type by hand': 'Регистрация типа вручную',
    'A `.i` file can carry embind registrations of its own, for a type the generator leaves out: a template instantiation, or a container outside the type table. This one stands beside `box.h`, whose `Box<T>` is a template, as `src/native/boxes.i`:':
        'Файл `.i` может содержать собственные регистрации embind для типа, который генератор пропускает: инстанциации шаблона или контейнера вне таблицы типов. Этот файл лежит рядом с `box.h`, где `Box<T>`\u00a0— шаблон, как `src/native/boxes.i`:',
    'Import it from JavaScript, beside the header:': 'Импортируйте его из JavaScript рядом с заголовочным файлом:',
    "The module then has the classes `BoxInt` and `MapStringDouble`, and a function of `box.h` that takes or returns a `Box<int>` can be called. A template instance also binds through SWIG's own `%template`, in the `.i` beside its header after the `%include`: `%template(BoxInt) Box<int>;` binds the class `BoxInt`, and `%template(largerInt) larger<int>;` the function `largerInt`.":
        'Тогда в модуле есть классы `BoxInt` и `MapStringDouble`, и функцию из `box.h`, которая принимает или возвращает `Box<int>`, можно вызвать. Экземпляр шаблона можно сделать доступным и через собственную директиву SWIG `%template` в `.i` рядом с его заголовочным файлом после `%include`: `%template(BoxInt) Box<int>;` делает доступным класс `BoxInt`, а `%template(largerInt) larger<int>;`\u00a0— функцию `largerInt`.',
    'Add a method to a class': 'Добавление метода в класс',
    "`%extend` gives a class methods its header does not have. A method's body is C++ and reaches the object as `$self`. This one stands beside `reading.h` as `src/native/reading.i`. `Reading::as<T>()` is a member template, which the generator leaves out, and the added methods call it with a type:":
        '`%extend` добавляет классу методы, которых нет в его заголовочном файле. Тело метода пишется на C++ и обращается к объекту как к `$self`. Этот файл лежит рядом с `reading.h` как `src/native/reading.i`. `Reading::as<T>()`\u00a0— шаблон метода, который генератор пропускает, а добавленные методы вызывают его с конкретным типом:',
    'An added method takes strings, numbers and objects as a method of the class does, may be `static`, and may overload a method the class has itself under another argument count.':
        'Добавленный метод принимает строки, числа и объекты так же, как метод самого класса, может быть `static` и может перегружать собственный метод класса с другим числом аргументов.',
    'A constructor is added the same way, as a function that returns the new object: with `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` in the block, `new m.Reading(21, 6).value()` is `21.6`. Its argument count must be one that no constructor of the class has. When the class has a constructor of the same argument count, the build leaves the added one out with a line; give the class a static method that returns the object instead, as `fromFahrenheit` does.':
        'Конструктор добавляется так же, как функция, возвращающая новый объект: если в блоке есть `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }`, то `new m.Reading(21, 6).value()` равно `21.6`. Число его аргументов должно отличаться от числа аргументов любого конструктора класса. Если у класса есть конструктор с тем же числом аргументов, сборка пропускает добавленный и пишет об этом строку в лог; вместо этого дайте классу статический метод, который возвращает объект, как это делает `fromFahrenheit`.',
    'When a .i file is not enough': 'Когда файла .i недостаточно',
    'Wrap the code in C++: a plain class over it, with types that bind, binds as any other ([Wrapping what does not fit](/guide/cpp/#wrapper)). How the generator writes an interface, and what it cannot do: [SWIG directives](/reference/bindings/swig/).':
        'Оберните код на C++: простой класс поверх него с типами, которые можно сделать доступными, становится доступен, как любой другой ([Обёртка для того, что не подходит](/guide/cpp/#wrapper)). Как генератор пишет интерфейс и чего он не умеет: [Директивы SWIG](/reference/bindings/swig/).',
};
