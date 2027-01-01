// The reference's "Libraries and package sources" page (src/reference/pages/extension-api/libraries.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Libraries and package sources': 'Bibliotecas e fontes de pacotes',
    'A library extension describes the native archive, the files consumed with it and how to build it.':
        'Uma extensão de biblioteca descreve a biblioteca estática nativa, os arquivos usados com ela e como compilá-la.',
    'A library extension describes the native archive, the files consumed with it and how to build it. A project lists the library once in `extensions`.':
        'Uma extensão de biblioteca descreve a biblioteca estática nativa, os arquivos usados com ela e como compilá-la. Um projeto lista a biblioteca uma única vez em `extensions`.',
    'Map platform names to the packages that supply their archives. A single package can serve all of its own platforms.':
        'Associa nomes de plataforma aos pacotes que fornecem as bibliotecas estáticas delas. Um único pacote pode atender todas as próprias plataformas.',
    'Use `false` to compile from source in the consuming project.':
        'Use `false` para compilar a partir do código-fonte no projeto que a usa.',
    'A source directory or list of directories. Mutually exclusive with `recipe`.':
        'Um diretório de código-fonte ou uma lista de diretórios. Exclui `recipe`.',
    '[Prepare and build a source tree](/reference/config/crossbind-build/).':
        '[Preparar e compilar uma árvore de código-fonte](/reference/config/crossbind-build/).',
    'The library’s output folder, relative to its package.': 'A pasta de saída da biblioteca, relativa ao pacote dela.',
    'Library name or names in link order. A function can choose them per target.':
        'Nome ou nomes da biblioteca na ordem de vinculação. Uma função pode escolhê-los por alvo.',
    'Choose `static` or `shared` where supported.': 'Escolha `static` ou `shared` onde houver suporte.',
    'Require a threading mode, for example `mt`.': 'Exige um modo de threading, por exemplo `mt`.',
    'Compiler arguments required by consumers.': 'Argumentos do compilador de que os projetos que a usam precisam.',
    'Linker arguments required by consumers.': 'Argumentos do linker de que os projetos que a usam precisam.',
    'Default environment for consumers.': 'Ambiente padrão para os projetos que a usam.',
    'Data files from the library’s built files.': 'Arquivos de dados dos arquivos compilados da biblioteca.',
    'The library’s own environment names or prefixes. A library cannot request every variable with `*`.':
        'Os nomes ou prefixos de ambiente da própria biblioteca. Uma biblioteca não pode pedir todas as variáveis com `*`.',
    'Commands the recipe can build from the library’s source.':
        'Comandos que a receita pode compilar a partir do código-fonte da biblioteca.',
    'License information for code bundled with the library.':
        'Informações de licença do código incluído com a biblioteca.',
    'Dependency graph': 'Grafo de dependências',
    'List other libraries in `extensions` and declare their packages in package.json. Use `features` for optional components. The recipe’s `deps` includes the dependencies it uses. A project can [override fields](/reference/config/overrides/) without editing an installed library.':
        'Liste as outras bibliotecas em `extensions` e declare os pacotes delas no package.json. Use `features` para componentes opcionais. O `deps` da receita inclui as dependências que ela usa. Um projeto pode [substituir campos](/reference/config/overrides/) sem editar uma biblioteca instalada.',
    "A Rust library declares `rust({ crate: '.' })` in its descriptor’s `extensions`. A consumer then sees the crate’s bindings while retaining its own language and build options.":
        "Uma biblioteca Rust declara `rust({ crate: '.' })` nas `extensions` do descritor dela. Um projeto que a usa então vê os bindings do crate e mantém a própria linguagem e as próprias opções de compilação.",
    'Package sources': 'Fontes de pacotes',
    'Choose one source for each library in a link. The rule includes indirect dependencies. For example, `gdal()` brings the expat port. Conan’s `libkml` also brings expat, even when you omit `expat` from `conan({ … })`. zlib is the exception: Conan’s packages [use the port](/reference/extension-options/conan/#options).':
        'Escolha uma única fonte para cada biblioteca em uma vinculação. A regra inclui as dependências indiretas. Por exemplo, `gdal()` traz o port da expat. A `libkml` do Conan também traz a expat, mesmo que você omita `expat` em `conan({ … })`. A zlib é a exceção: os pacotes do Conan [usam o port](/reference/extension-options/conan/#options).',
    'Crossbind checks declared names first. After resolving packages, it checks the package and library names for each target before compiling your code. For example, `tiff()` and Conan’s `libtiff` both provide `tiff`. The error names both sources. Keep the port or get the libraries that need to share a dependency from the same package manager. Changing their order cannot select a version.':
        'O crossbind verifica primeiro os nomes declarados. Depois de resolver os pacotes, verifica os nomes de pacote e de biblioteca de cada alvo antes de compilar o seu código. Por exemplo, `tiff()` e a `libtiff` do Conan fornecem `tiff`. O erro indica as duas fontes. Mantenha o port ou obtenha do mesmo gerenciador de pacotes as bibliotecas que precisam compartilhar uma dependência. Mudar a ordem delas não seleciona uma versão.',
    'A package source resolves named packages from another package manager. For example, [Conan](/reference/extension-options/conan/) supplies C and C++ libraries. List the source in `extensions` where it is needed. Its package names also appear in the recipe’s `deps`.':
        'Uma fonte de pacotes resolve pacotes nomeados a partir de outro gerenciador de pacotes. Por exemplo, o [Conan](/reference/extension-options/conan/) fornece bibliotecas C e C++. Liste a fonte em `extensions` onde ela for necessária. Os nomes de pacote dela também aparecem no `deps` da receita.',
};
