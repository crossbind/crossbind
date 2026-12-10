// The guide's "Custom bindings" page (src/guide/pages/custom-bindings.js) in Chinese (China), keyed by its English.
export default {
    'Custom bindings': '自定义绑定',
    'Write a SWIG interface by hand where the generated one is not enough: type mappings, a template registered by hand, a method a class lacks.':
        '在生成的 SWIG 接口不够用时手写一个：类型映射、手动注册的模板、类缺少的方法。',
    'crossbind generates a SWIG `.i` interface for every header it binds. Write one by hand only when the generated one is not enough; for anything else a [C++ wrapper](/guide/cpp/#wrapper) is easier to reason about, and does not drift when SWIG changes.':
        'crossbind 会为它绑定的每个头文件生成一个 SWIG `.i` 接口。只有在生成的接口不够用时才手写一个；其他情况下，[C++ 封装](/guide/cpp/#wrapper)更容易理解，而且不会随着 SWIG 的变化而失效。',
    'When to write one': '何时手写接口',
    'Write your own `.i` for one of these:': '在以下情况下编写你自己的 `.i`：',
    '**Type mappings** with `%typemap`, as turning an unusual upstream type into one JavaScript takes.':
        '**类型映射**，使用 `%typemap`，例如把一个不常见的上游类型转换成 JavaScript 能接受的类型。',
    '**Some names only:** a header has 100 and you want 10, while a generated `.i` binds them all.':
        '**只需要部分名称：**头文件有 100 个名称，你只需要其中 10 个，而生成的 `.i` 会把它们全部绑定。',
    '**Renaming** with `%rename`, for a C++ name that is a reserved word in JavaScript, or a more idiomatic one.':
        '**重命名**，使用 `%rename`，用于在 JavaScript 中是保留字的 C++ 名称，或者换成一个更地道的名称。',
    "**Leaving members out** with `%ignore`: a declaration the library never defines, or a member you do not want bound, in a header you cannot change. For whole names, cpp's `ignoredDeclarations` does the same without a `.i` file ([cpp()](/reference/extension-options/cpp/)).":
        '**略去成员**，使用 `%ignore`：在你无法修改的头文件中，库从未定义的声明，或你不想绑定的成员。对于整个名称，cpp 的 `ignoredDeclarations` 无需 `.i` 文件也能做到同样的事（[cpp()](/reference/extension-options/cpp/)）。',
    '**Directors**, for polymorphism across the two languages (rare).': '**Director**，用于跨两种语言的多态（很少用到）。',
    '**A type the generator leaves out**, as a template instance or a container outside the [type table](/guide/cpp/#types), registered by hand ([below](#register)).':
        '**生成器略过的类型**，例如模板实例或[类型表](/guide/cpp/#types)之外的容器，需要手动注册（[见下文](#register)）。',
    "**A method or a constructor the class lacks**, with `%extend`, written in the `.i` and called from JavaScript as the class's own ([below](#extend)).":
        '**类缺少的方法或构造函数**，使用 `%extend`，写在 `.i` 中，并像类自身的方法一样从 JavaScript 调用（[见下文](#extend)）。',
    'Where crossbind finds it': 'crossbind 在哪里查找它',
    'crossbind uses a hand-written `.i` instead of generating one when it finds it in one of two places, in this order.':
        '如果在以下两个位置之一（按此顺序）找到手写的 `.i`，crossbind 就会使用它，而不再生成。',
    'Beside the header': '在头文件旁边',
    'When `src/native/foo.h` has `src/native/foo.i` beside it, crossbind uses that file:':
        '当 `src/native/foo.h` 旁边有 `src/native/foo.i` 时，crossbind 会使用该文件：',
    'In another folder': '在其他文件夹中',
    'Point cpp at the folder that holds the `.i` files, in `crossbind.config.js`:':
        '在 `crossbind.config.js` 中让 cpp 指向存放 `.i` 文件的文件夹：',
    "cpp reads `paths.module`, which defaults to `paths.native`, for `.i` files, and `ext.module` names the endings it takes, `['i']` by default.":
        "cpp 从 `paths.module`（默认为 `paths.native`）中读取 `.i` 文件，`ext.module` 指定它接受的文件扩展名，默认为 `['i']`。",
    'A minimal interface': '最小接口',
    'Name the module after the file in upper case, as generated files do, and save the file beside the header it includes.':
        '与生成的文件一样，用大写的文件名作为模块名，并把文件保存在它所包含的头文件旁边。',
    'Register a type by hand': '手动注册类型',
    'A `.i` file can carry embind registrations of its own, for a type the generator leaves out: a template instantiation, or a container outside the type table. This one stands beside `box.h`, whose `Box<T>` is a template, as `src/native/boxes.i`:':
        '`.i` 文件可以包含它自己的 embind 注册，用于生成器略过的类型：模板实例化，或类型表之外的容器。`box.h` 中的 `Box<T>` 是一个模板，下面这个文件位于它旁边，名为 `src/native/boxes.i`：',
    'Import it from JavaScript, beside the header:': '在 JavaScript 中把它与头文件一起导入：',
    "The module then has the classes `BoxInt` and `MapStringDouble`, and a function of `box.h` that takes or returns a `Box<int>` can be called. A template instance also binds through SWIG's own `%template`, in the `.i` beside its header after the `%include`: `%template(BoxInt) Box<int>;` binds the class `BoxInt`, and `%template(largerInt) larger<int>;` the function `largerInt`.":
        '这样模块中就有了 `BoxInt` 和 `MapStringDouble` 类，`box.h` 中接受或返回 `Box<int>` 的函数也可以调用了。模板实例也可以通过 SWIG 自己的 `%template` 绑定，写在头文件旁边的 `.i` 中、`%include` 之后：`%template(BoxInt) Box<int>;` 绑定类 `BoxInt`，`%template(largerInt) larger<int>;` 绑定函数 `largerInt`。',
    'Add a method to a class': '为类添加方法',
    "`%extend` gives a class methods its header does not have. A method's body is C++ and reaches the object as `$self`. This one stands beside `reading.h` as `src/native/reading.i`. `Reading::as<T>()` is a member template, which the generator leaves out, and the added methods call it with a type:":
        '`%extend` 为类添加其头文件中没有的方法。方法体是 C++ 代码，通过 `$self` 访问对象。下面这个文件位于 `reading.h` 旁边，名为 `src/native/reading.i`。`Reading::as<T>()` 是一个成员模板，生成器会略过它，而添加的方法会用一个类型来调用它：',
    'An added method takes strings, numbers and objects as a method of the class does, may be `static`, and may overload a method the class has itself under another argument count.':
        '添加的方法和类自身的方法一样接受字符串、数字和对象，可以是 `static` 的，也可以用不同的参数个数重载类自身已有的方法。',
    'A constructor is added the same way, as a function that returns the new object: with `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` in the block, `new m.Reading(21, 6).value()` is `21.6`. Its argument count must be one that no constructor of the class has. When the class has a constructor of the same argument count, the build leaves the added one out with a line; give the class a static method that returns the object instead, as `fromFahrenheit` does.':
        '构造函数也以同样的方式添加，写成一个返回新对象的函数：在代码块中写入 `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` 后，`new m.Reading(21, 6).value()` 的值为 `21.6`。它的参数个数必须是该类现有构造函数都没有的。如果类已有参数个数相同的构造函数，构建会略去添加的构造函数并输出一行提示；这时请改为给类添加一个返回该对象的静态方法，就像 `fromFahrenheit` 那样。',
    'When a .i file is not enough': '当 .i 文件不够用时',
    'Wrap the code in C++: a plain class over it, with types that bind, binds as any other ([Wrapping what does not fit](/guide/cpp/#wrapper)). How the generator writes an interface, and what it cannot do: [SWIG directives](/reference/bindings/swig/).':
        '用 C++ 封装代码：在其外面包一层使用可绑定类型的普通类，它就能像其他类一样被绑定（[封装不适用的部分](/guide/cpp/#wrapper)）。生成器如何编写接口，以及它做不到什么：[SWIG 指令](/reference/bindings/swig/)。',
};
