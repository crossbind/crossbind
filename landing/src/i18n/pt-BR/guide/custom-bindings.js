// The guide's "Custom bindings" page (src/guide/pages/custom-bindings.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Custom bindings': 'Bindings personalizados',
    'Write a SWIG interface by hand where the generated one is not enough: type mappings, a template registered by hand, a method a class lacks.':
        'Escreva à mão uma interface SWIG quando a gerada não basta: mapeamentos de tipo, um template registrado à mão, um método que falta a uma classe.',
    'crossbind generates a SWIG `.i` interface for every header it binds. Write one by hand only when the generated one is not enough; for anything else a [C++ wrapper](/guide/cpp/#wrapper) is easier to reason about, and does not drift when SWIG changes.':
        'O crossbind gera uma interface SWIG `.i` para cada arquivo de cabeçalho que expõe. Escreva uma à mão só quando a gerada não basta; para todo o resto, um [wrapper em C++](/guide/cpp/#wrapper) é mais fácil de entender e não se desatualiza quando o SWIG muda.',
    'When to write one': 'Quando escrever uma',
    'Write your own `.i` for one of these:': 'Escreva o seu próprio `.i` para um destes casos:',
    '**Type mappings** with `%typemap`, as turning an unusual upstream type into one JavaScript takes.':
        '**Mapeamentos de tipo** com `%typemap`, como transformar um tipo incomum do upstream em um que o JavaScript aceita.',
    '**Some names only:** a header has 100 and you want 10, while a generated `.i` binds them all.':
        '**Só alguns nomes:** um arquivo de cabeçalho tem 100 e você quer 10, enquanto um `.i` gerado expõe todos.',
    '**Renaming** with `%rename`, for a C++ name that is a reserved word in JavaScript, or a more idiomatic one.':
        '**Renomear** com `%rename`, para um nome de C++ que é uma palavra reservada no JavaScript, ou para um mais idiomático.',
    "**Leaving members out** with `%ignore`: a declaration the library never defines, or a member you do not want bound, in a header you cannot change. For whole names, cpp's `ignoredDeclarations` does the same without a `.i` file ([cpp()](/reference/extension-options/cpp/)).":
        '**Deixar membros de fora** com `%ignore`: uma declaração que a biblioteca nunca define, ou um membro que você não quer expor, em um arquivo de cabeçalho que você não pode mudar. Para nomes inteiros, o `ignoredDeclarations` do cpp faz o mesmo sem um arquivo `.i` ([cpp()](/reference/extension-options/cpp/)).',
    '**Directors**, for polymorphism across the two languages (rare).':
        '**Directors**, para polimorfismo entre as duas linguagens (raro).',
    '**A type the generator leaves out**, as a template instance or a container outside the [type table](/guide/cpp/#types), registered by hand ([below](#register)).':
        '**Um tipo que o gerador deixa de fora**, como uma instância de template ou um contêiner fora da [tabela de tipos](/guide/cpp/#types), registrado à mão ([abaixo](#register)).',
    "**A method or a constructor the class lacks**, with `%extend`, written in the `.i` and called from JavaScript as the class's own ([below](#extend)).":
        '**Um método ou um construtor que falta à classe**, com `%extend`, escrito no `.i` e chamado do JavaScript como se fosse da própria classe ([abaixo](#extend)).',
    'Where crossbind finds it': 'Onde o crossbind a encontra',
    'crossbind uses a hand-written `.i` instead of generating one when it finds it in one of two places, in this order.':
        'O crossbind usa um `.i` escrito à mão em vez de gerar um quando o encontra em um de dois lugares, nesta ordem.',
    'Beside the header': 'Ao lado do arquivo de cabeçalho',
    'When `src/native/foo.h` has `src/native/foo.i` beside it, crossbind uses that file:':
        'Quando `src/native/foo.h` tem `src/native/foo.i` ao lado, o crossbind usa esse arquivo:',
    'In another folder': 'Em outra pasta',
    'Point cpp at the folder that holds the `.i` files, in `crossbind.config.js`:':
        'Aponte o cpp para a pasta que guarda os arquivos `.i`, no `crossbind.config.js`:',
    "cpp reads `paths.module`, which defaults to `paths.native`, for `.i` files, and `ext.module` names the endings it takes, `['i']` by default.":
        "O cpp lê `paths.module`, que tem `paths.native` como padrão, em busca de arquivos `.i`, e `ext.module` define as extensões que ele aceita, `['i']` por padrão.",
    'A minimal interface': 'Uma interface mínima',
    'Name the module after the file in upper case, as generated files do, and save the file beside the header it includes.':
        'Dê ao módulo o nome do arquivo em maiúsculas, como fazem os arquivos gerados, e salve o arquivo ao lado do arquivo de cabeçalho que ele inclui.',
    'Register a type by hand': 'Registrar um tipo à mão',
    'A `.i` file can carry embind registrations of its own, for a type the generator leaves out: a template instantiation, or a container outside the type table. This one stands beside `box.h`, whose `Box<T>` is a template, as `src/native/boxes.i`:':
        'Um arquivo `.i` pode trazer registros embind próprios, para um tipo que o gerador deixa de fora: uma instanciação de template ou um contêiner fora da tabela de tipos. Este fica ao lado de `box.h`, cujo `Box<T>` é um template, como `src/native/boxes.i`:',
    'Import it from JavaScript, beside the header:': 'Importe-o no JavaScript, ao lado do arquivo de cabeçalho:',
    "The module then has the classes `BoxInt` and `MapStringDouble`, and a function of `box.h` that takes or returns a `Box<int>` can be called. A template instance also binds through SWIG's own `%template`, in the `.i` beside its header after the `%include`: `%template(BoxInt) Box<int>;` binds the class `BoxInt`, and `%template(largerInt) larger<int>;` the function `largerInt`.":
        'O módulo passa a ter as classes `BoxInt` e `MapStringDouble`, e uma função de `box.h` que recebe ou retorna um `Box<int>` pode ser chamada. Uma instância de template também pode ser exposta pelo próprio `%template` do SWIG, no `.i` ao lado do arquivo de cabeçalho dela, depois do `%include`: `%template(BoxInt) Box<int>;` expõe a classe `BoxInt`, e `%template(largerInt) larger<int>;`, a função `largerInt`.',
    'Add a method to a class': 'Adicionar um método a uma classe',
    "`%extend` gives a class methods its header does not have. A method's body is C++ and reaches the object as `$self`. This one stands beside `reading.h` as `src/native/reading.i`. `Reading::as<T>()` is a member template, which the generator leaves out, and the added methods call it with a type:":
        '`%extend` dá a uma classe métodos que o arquivo de cabeçalho dela não tem. O corpo de um método é C++ e alcança o objeto como `$self`. Este fica ao lado de `reading.h` como `src/native/reading.i`. `Reading::as<T>()` é um template de membro, que o gerador deixa de fora, e os métodos adicionados o chamam com um tipo:',
    'An added method takes strings, numbers and objects as a method of the class does, may be `static`, and may overload a method the class has itself under another argument count.':
        'Um método adicionado recebe strings, números e objetos como um método da classe, pode ser `static` e pode sobrecarregar um método que a própria classe tem com outra quantidade de argumentos.',
    'A constructor is added the same way, as a function that returns the new object: with `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` in the block, `new m.Reading(21, 6).value()` is `21.6`. Its argument count must be one that no constructor of the class has. When the class has a constructor of the same argument count, the build leaves the added one out with a line; give the class a static method that returns the object instead, as `fromFahrenheit` does.':
        'Um construtor é adicionado do mesmo jeito, como uma função que retorna o novo objeto: com `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` no bloco, `new m.Reading(21, 6).value()` é `21.6`. A quantidade de argumentos dele precisa ser uma que nenhum construtor da classe tenha. Quando a classe tem um construtor com a mesma quantidade de argumentos, a compilação deixa o adicionado de fora com uma linha no log; dê à classe um método estático que retorne o objeto, como faz `fromFahrenheit`.',
    'When a .i file is not enough': 'Quando um arquivo .i não basta',
    'Wrap the code in C++: a plain class over it, with types that bind, binds as any other ([Wrapping what does not fit](/guide/cpp/#wrapper)). How the generator writes an interface, and what it cannot do: [SWIG directives](/reference/bindings/swig/).':
        'Encapsule o código em C++: uma classe simples por cima dele, com tipos que podem ser expostos, é exposta como qualquer outra ([Encapsulando o que não se encaixa](/guide/cpp/#wrapper)). Como o gerador escreve uma interface e o que ele não consegue fazer: [Diretivas do SWIG](/reference/bindings/swig/).',
};
