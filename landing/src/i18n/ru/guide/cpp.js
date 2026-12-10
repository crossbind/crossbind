// The guide's "C++" page (src/guide/pages/cpp.js) in Russian, keyed by its English.
export default {
    'C++': 'C++',
    'The subset of C++ that binds automatically, the type table, and how to wrap the rest.':
        'Подмножество C++, которое становится доступным в JavaScript автоматически, таблица типов и как обернуть остальное.',
    'There are no binding macros to write: the generator reads your header and writes the bridge. It handles a subset of C++. Inside it everything binds; outside it, wrap the API in something that does.':
        'Никаких макросов для биндингов писать не нужно: генератор читает ваш заголовочный файл и пишет мост. Он поддерживает подмножество C++. Внутри него доступно всё; за его пределами оберните API во что-то, что в него входит.',
    'The rules': 'Правила',
    'The public surface belongs in the header': 'Публичный интерфейс должен быть в заголовочном файле',
    'The binder reads only headers: a class defined only in the `.cpp`, an anonymous namespace around the API or a file-scope `static` function is invisible to it. Public members bind; private ones do not.':
        'Биндер читает только заголовочные файлы: класс, определённый только в `.cpp`, анонимное пространство имён вокруг API или функция `static` на уровне файла для него невидимы. Публичные члены становятся доступны, приватные\u00a0— нет.',
    'A class binds with its first base': 'Класс доступен со своим первым базовым классом',
    'Single-base inheritance works, `virtual` methods included. A class with several bases still binds, but with its first base only: the members of the others are missing in JavaScript, and the object is not accepted where another base is expected. For such a member, give the class a method of its own that calls it, or use composition.':
        'Одиночное наследование работает, включая методы `virtual`. Класс с несколькими базовыми классами тоже становится доступен, но только с первым из них: членов остальных в JavaScript нет, и объект не принимается там, где ожидается другой базовый класс. Для такого члена дайте классу собственный метод, который его вызывает, или используйте композицию.',
    'Templates bind through a plain class or function': 'Шаблоны\u00a0— через обычный класс или функцию',
    'A template does not bind, and an explicit instantiation or an alias does not change that. Put a plain class or function over the instantiation you want in JavaScript:':
        'Шаблон не становится доступным, и явная инстанциация или псевдоним этого не меняют. Поставьте обычный класс или функцию поверх той инстанциации, которая нужна в JavaScript:',
    'To bind `Buffer<int>` itself under a name, register it by hand: [the escape hatch](#escape).':
        'Чтобы сделать доступным сам `Buffer<int>` под каким-то именем, зарегистрируйте его вручную: [запасной выход](#escape).',
    'Overloads differ by argument count': 'Перегрузки различаются числом аргументов',
    'A call reaches the overload that takes as many arguments as it passes. Of two overloads with the same count the first one declared binds, and the build prints `embind cannot bind another overload of …, ignored.` for the other: give it another name.':
        'Вызов попадает в перегрузку, принимающую столько аргументов, сколько он передаёт. Из двух перегрузок с одинаковым числом аргументов доступна первая объявленная, а для другой сборка выводит `embind cannot bind another overload of …, ignored.`: дайте ей другое имя.',
    'Fields are properties': 'Поля\u00a0— это свойства',
    'Public fields of numbers, `bool` and `std::string`, in a class or a C struct, read and write as properties. Fields of vector, `shared_ptr` or class type need accessor methods, and arrays are not bound.':
        'Публичные поля числовых типов, `bool` и `std::string` в классе или структуре C читаются и записываются как свойства. Полям типа вектора, `shared_ptr` или класса нужны методы доступа, а массивы недоступны.',
    'Three static names are taken': 'Три статических имени заняты',
    'A JavaScript class is a function, which already has `length`, `name` and `prototype`. A static method with one of those names is skipped, and the build says so: `Static method length cannot become a property of a JavaScript class, skipped.` Give it another name in a wrapper.':
        'Класс JavaScript\u00a0— это функция, у которой уже есть `length`, `name` и `prototype`. Статический метод с одним из этих имён пропускается, и сборка сообщает об этом: `Static method length cannot become a property of a JavaScript class, skipped.` Дайте ему другое имя в обёртке.',
    'unique_ptr parameters': 'Параметры unique_ptr',
    'A function may return a `std::unique_ptr`: JavaScript gets the object and owns it. A function, method or constructor that takes one is left out, and the build prints a line for it: the call would destroy the object the JavaScript handle still holds. Take a reference, or a `std::shared_ptr` when C++ keeps the object.':
        'Функция может возвращать `std::unique_ptr`: JavaScript получает объект и владеет им. Функция, метод или конструктор, который его принимает, пропускается, и сборка выводит об этом строку: вызов уничтожил бы объект, который всё ещё держит дескриптор JavaScript. Принимайте ссылку или `std::shared_ptr`, если объект хранит C++.',
    'Primitive types': 'Примитивные типы',
    JavaScript: 'JavaScript',
    '`true` / `false`': '`true` / `false`',
    '`char`, `short`, `int` and unsigned forms': '`char`, `short`, `int` и их беззнаковые варианты',
    'a `char` parameter also takes a one-character string': 'параметр `char` также принимает строку из одного символа',
    'takes a `BigInt` or a safe-integer `Number`': 'принимает `BigInt` или безопасное целое `Number`',
    '`Number` on wasm32, `BigInt` on React Native': '`Number` на wasm32, `BigInt` в React Native',
    'see [pointers](#pointers)': 'см. [указатели](#pointers)',
    'the value, or `null` when empty; a parameter also takes `undefined`':
        'значение или `null`, если оно пустое; параметр также принимает `undefined`',
    "C++17; may be left out as a function's last argument. `T` is a type a [vector](#containers) holds":
        'C++17; можно опустить, если это последний аргумент функции. `T`\u00a0— тип, который хранит [вектор](#containers)',
    anything: 'что угодно',
    'the untyped escape hatch': 'нетипизированный запасной выход',
    'An argument of the wrong type throws a `TypeError` instead of crossing as 0. An enum parameter takes a member of the enum or its number.':
        'Аргумент неверного типа выбрасывает `TypeError`, а не передаётся как 0. Параметр-перечисление принимает член перечисления или его число.',
    'Vectors, maps and enums': 'Векторы, словари и перечисления',
    'Vectors bind under generated names: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` and `VectorString`. A vector of objects is a `std::vector<std::shared_ptr<MyClass>>`, which becomes `VectorMyClass`; a vector of a class by value does not bind.':
        'Векторы доступны под сгенерированными именами: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` и `VectorString`. Вектор объектов\u00a0— это `std::vector<std::shared_ptr<MyClass>>`, который становится `VectorMyClass`; вектор экземпляров класса по значению недоступен.',
    'To work with plain arrays, convert with two module helpers:':
        'Чтобы работать с обычными массивами, преобразуйте их двумя функциями модуля:',
    'Maps bind the same way (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Enums, `enum` and `enum class` alike, arrive as objects keyed by their member names.':
        'Словари доступны так же (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Перечисления, как `enum`, так и `enum class`, приходят как объекты с ключами по именам их членов.',
    'A function over another type (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, a vector of `bool` or of vectors) still binds, and throws when called: `Cannot call … due to unbound types`. Return a struct or one of the containers above, or register the type [by hand](#escape).':
        'Функция с другим типом (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, вектор `bool` или векторов) всё равно становится доступной, но при вызове выбрасывает ошибку: `Cannot call … due to unbound types`. Возвращайте структуру или один из контейнеров выше либо зарегистрируйте тип [вручную](#escape).',
    'Worker mode returns arrays': 'Режим worker возвращает массивы',
    'In worker mode a returned `std::vector` arrives as a plain array instead of a vector. `m.toArray()` takes both, so code that uses it works either way.':
        'В режиме worker возвращённый `std::vector` приходит обычным массивом, а не вектором. `m.toArray()` принимает и то и другое, поэтому код, который его использует, работает в обоих случаях.',
    Pointers: 'Указатели',
    'Raw pointers bind. What cannot become an object crosses as a handle: an opaque `NativePointer` that holds the address and owns what crossbind allocated for it.':
        'Сырые указатели доступны. То, что не может стать объектом, передаётся как дескриптор: непрозрачный `NativePointer`, который хранит адрес и владеет тем, что crossbind для него выделил.',
    '`const char *` parameter': 'параметр `const char *`',
    'a string, a handle or `null`': 'строка, дескриптор или `null`',
    '`const char *` return': 'возврат `const char *`',
    'a string or `null`': 'строка или `null`',
    '`char *`, `void *`, `T **`, pointers to numbers': '`char *`, `void *`, `T **`, указатели на числа',
    'a handle': 'дескриптор',
    '`T *` to a class or struct the header binds': '`T *` на класс или структуру, которые даёт заголовочный файл',
    'an instance': 'экземпляр',
    '`T *` to a type the header only declares (`sqlite3`, `PJ`)':
        '`T *` на тип, который заголовочный файл только объявляет (`sqlite3`, `PJ`)',
    '`int &`, `double &`, `std::string &` out-parameters': 'выходные параметры `int &`, `double &`, `std::string &`',
    'a handle from `allocPointer` or `allocString`, read back afterwards':
        'дескриптор от `allocPointer` или `allocString`, который читается после вызова',
    'function pointer': 'указатель на функцию',
    'a JavaScript function, a handle or `null`': 'функция JavaScript, дескриптор или `null`',
    'Every module that binds a pointer also exports helpers to make and read handles: `cstring` and `readCString`, `allocBuffer` and `allocPointer` (zero-filled), `allocString` and `readString`, `readNumberAt` and `writeNumberAt`, `readPointerAt` and `writePointerAt`, `readBuffer` (a `Uint8Array` copy) and `writeBuffer`, and `releaseCallback`.':
        'Каждый модуль, который делает доступным указатель, также экспортирует функции для создания и чтения дескрипторов: `cstring` и `readCString`, `allocBuffer` и `allocPointer` (заполненные нулями), `allocString` и `readString`, `readNumberAt` и `writeNumberAt`, `readPointerAt` и `writePointerAt`, `readBuffer` (копия в `Uint8Array`) и `writeBuffer`, а также `releaseCallback`.',
    "Only `const char *` converts to a string. A `char *` result is memory the library hands over: it stays a handle you read and then free the library's way. A string passed for a `const char *` lives only for the call; if C keeps the pointer, pass a `cstring` handle and keep it until C is done.":
        'В строку преобразуется только `const char *`. Результат `char *`\u00a0— это память, которую передаёт библиотека: он остаётся дескриптором, который вы читаете и затем освобождаете так, как требует библиотека. Строка, переданная вместо `const char *`, живёт только во время вызова; если C сохраняет указатель, передайте дескриптор `cstring` и храните его, пока C с ним не закончит.',
    'A JavaScript function passed for a function pointer holds a slot in the module until `releaseCallback(fn)` frees it. With `useWorker: true`, handles are proxies and JavaScript functions cannot cross into the worker.':
        'Функция JavaScript, переданная вместо указателя на функцию, занимает слот в модуле, пока `releaseCallback(fn)` его не освободит. С `useWorker: true` дескрипторы являются прокси, а функции JavaScript не могут попасть в worker.',
    'Constants and macros': 'Константы и макросы',
    'A `#define` with a number, character, string or boolean value, and a `const` or `constexpr` global of those types, bind as module constants. Only the names you import bind, so thousands of macros cost nothing until you use one:':
        '`#define` с числовым, символьным, строковым или логическим значением, а также глобальные `const` или `constexpr` этих типов становятся константами модуля. Доступны только импортируемые имена, поэтому тысячи макросов ничего не стоят, пока вы не используете один из них:',
    'A function-like macro that calls one bound function, a macro that renames one, a variadic function and a mutable global bind as well, but only when you name them in an `import { ... }`; `import * as` reaches none of them. Details: [C++ types](/reference/bindings/cpp/).':
        'Функциональный макрос, который вызывает одну доступную функцию, макрос, который её переименовывает, функция с переменным числом аргументов и изменяемая глобальная переменная тоже становятся доступны, но только если вы называете их в `import { ... }`; `import * as` не достаёт ни до одной из них. Подробности: [Типы C++](/reference/bindings/cpp/).',
    'What a library header binds': 'Что даёт заголовочный файл библиотеки',
    "Your own headers bind every function and class. A dependency's header (one of crossbind's [libraries](/guide/prebuilt-libraries/) or a [ConanCenter](/guide/conan/) package) binds its enums, the functions you import and the classes they reach, with their bases. What nothing you import reaches is left out, and so is the library code only it uses.":
        'Ваши собственные заголовочные файлы делают доступными все функции и классы. Заголовочный файл зависимости (одной из [библиотек](/guide/prebuilt-libraries/) crossbind или пакета [ConanCenter](/guide/conan/)) делает доступными свои перечисления, импортируемые функции и классы, до которых они доходят, вместе с их базовыми классами. То, до чего не доходит ни один импорт, пропускается, как и код библиотеки, который использует только оно.',
    "`import * as`, `import()`, `require`, a bare `import 'x.h'` and an import of `initNative` alone bind the whole header. Otherwise a function you call through the module object (`m.GDALVersionInfo()`) still needs a named import; without one the call fails with `m.GDALVersionInfo is not a function`. Dev servers bind a newly imported function when you save the file.":
        "`import * as`, `import()`, `require`, голый `import 'x.h'` и импорт одного `initNative` делают доступным весь заголовочный файл. В остальных случаях функции, которую вы вызываете через объект модуля (`m.GDALVersionInfo()`), всё равно нужен именованный импорт; без него вызов завершается ошибкой `m.GDALVersionInfo is not a function`. Dev-серверы делают доступной новую импортированную функцию при сохранении файла.",
    Exceptions: 'Исключения',
    'Report a failure by throwing in C++ and catching in JavaScript, rather than with status codes or out-parameters.':
        'Сообщайте о сбое, выбрасывая исключение в C++ и перехватывая его в JavaScript, а не кодами состояния или выходными параметрами.',
    'On wasm the message is `"<type>: <what()>"`, with the halves also available as `e.cppType` and `e.cppMessage`. On React Native (JSI) and in a Node-API addon it is the plain `what()` text.':
        'На wasm сообщение имеет вид `"<type>: <what()>"`, а его половины также доступны как `e.cppType` и `e.cppMessage`. В React Native (JSI) и в аддоне Node-API это просто текст `what()`.',
    Memory: 'Память',
    'A handle frees only what crossbind allocated for it. When objects are freed, and when to call `.delete()`: [Object lifetime](/guide/object-lifetime/).':
        'Дескриптор освобождает только то, что для него выделил crossbind. Когда освобождаются объекты и когда вызывать `.delete()`: [Время жизни объектов](/guide/object-lifetime/).',
    'Wrapping what does not fit': 'Обёртка для того, что не подходит',
    'For a library full of templates, multiple inheritance or pointer-heavy calls, put a clean class in front of it. The wrapper binds; the upstream type stays inside it.':
        'Для библиотеки, полной шаблонов, множественного наследования или вызовов с обилием указателей, поставьте перед ней чистый класс. Обёртка становится доступной, а тип оригинальной библиотеки остаётся внутри неё.',
    'An app keeps its wrappers in `src/native`. A published package carries its own, so everyone who installs it gets them.':
        'Приложение хранит свои обёртки в `src/native`. Опубликованный пакет несёт собственные, так что их получает каждый, кто его устанавливает.',
    TypeScript: 'TypeScript',
    "Types for every header and Rust import are generated under `.crossbind/`. Setting them up, and `dts: 'promise'` for worker mode: [Runtime API](/reference/js/init-native/#types).":
        "Типы для каждого импорта заголовочного файла и Rust генерируются в `.crossbind/`. Как их подключить и `dts: 'promise'` для режима worker: [Runtime API](/reference/js/init-native/#types).",
    'The escape hatch': 'Запасной выход',
    'When neither the rules nor a wrapper fit, hand-write a SWIG interface file next to the header. It binds a template instance under a name, registers a container the generator does not cover, or adds a method a class lacks: see [Custom bindings](/guide/custom-bindings/).':
        'Когда не подходят ни правила, ни обёртка, напишите вручную файл интерфейса SWIG рядом с заголовочным файлом. Он делает доступным экземпляр шаблона под именем, регистрирует контейнер, который не поддерживает генератор, или добавляет метод, которого нет у класса: см. [Собственные биндинги](/guide/custom-bindings/).',
    Note: 'Примечание',
};
