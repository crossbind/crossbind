// The cpp extension's page, its README (extensions/cpp/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    cpp: 'cpp',
    'C and C++ headers, as crossbind binds them through SWIG, with the settings a library gives its own.':
        'Arquivos de cabeçalho C e C++, como o crossbind os expõe ao JavaScript via SWIG, com as configurações que uma biblioteca dá aos seus.',
    npm: 'npm',
    Source: 'Código-fonte',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes where the project's headers are and what it binds:":
        'Isso a instala com o gerenciador de pacotes do projeto e a lista em `crossbind.config.js`, onde ela recebe onde estão os arquivos de cabeçalho do projeto e o que ele expõe:',
    "A library that ships headers brings it from its own `crossbind.extension.js`, with what SWIG needs to read them, which reaches that library's headers alone: a project that imports only its libraries' headers installs nothing.":
        'Uma biblioteca que inclui arquivos de cabeçalho a traz do seu próprio `crossbind.extension.js`, com o que o SWIG precisa para lê-los, que vale só para os arquivos de cabeçalho dessa biblioteca: um projeto que só importa os arquivos de cabeçalho das suas bibliotecas não instala nada.',
    Use: 'Uso',
    "The project's own headers bind every function and class, a library's header what the app imports of it, and a SWIG module (`.i`) beside a header what it says. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) lists every setting, and [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) what binds.":
        'Os arquivos de cabeçalho do próprio projeto expõem cada função e classe; o de uma biblioteca, o que o app importa dele; e um módulo SWIG (`.i`) ao lado de um arquivo de cabeçalho, o que ele indica. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) lista cada configuração, e [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md), o que é exposto.',
    Platforms: 'Plataformas',
    "Every platform crossbind builds. On a Mac, `@crossbind/bridge-tools` runs SWIG and the preprocessor for every bridge but Android's, and the toolchain images run them for the rest. `crossbind doctor` checks that the bridge tools load.":
        'Todas as plataformas para as quais o crossbind compila. Num Mac, `@crossbind/bridge-tools` executa o SWIG e o pré-processador para cada ponte exceto a do Android, e as imagens da toolchain os executam para o resto. `crossbind doctor` verifica se as ferramentas de ponte carregam.',
};
