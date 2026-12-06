// The conan extension's page, its README (extensions/conan/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'Pacotes C e C++ do ConanCenter, cada um compilado com a toolchain do alvo ao qual é vinculado.',
    npm: 'npm',
    Source: 'Código-fonte',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the packages the project uses:":
        'Isso a instala com o gerenciador de pacotes do projeto e a lista em `crossbind.config.js`, onde ela recebe os pacotes que o projeto usa:',
    Use: 'Uso',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'Uma compilação instala os pacotes para cada um dos alvos dela com os compiladores e as flags do crossbind e escreve as versões que usou em `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) tem as opções que um pacote aceita, o que uma compilação faz e as linhas de licença.',
    Platforms: 'Plataformas',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes. No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Compilações web, Android e iOS, e addons de Node.js para Linux, macOS e Windows. As imagens da toolchain trazem o Conan; os pacotes de iOS e macOS são compilados no seu Mac, com o Conan do `PATH` dele. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) diz qual Conan isso exige. Sem WASI: o Conan não tem alvo WASI, então `crossbind build -p wasi` para enquanto o conan estiver listado.',
    'A library may declare Conan packages too. The build takes each package once: at the version the project declares, else at the highest one declared, while their options agree.':
        'Uma biblioteca também pode declarar pacotes do Conan. A compilação pega cada pacote uma vez: na versão que o projeto declara, senão na mais alta declarada, desde que as opções deles concordem.',
};
