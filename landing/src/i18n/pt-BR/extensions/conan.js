// The conan extension's page, its README (extensions/conan/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'Pacotes C e C++ do ConanCenter, cada um compilado com a toolchain do alvo ao qual é vinculado.',
    npm: 'npm',
    Source: 'Código-fonte',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'O crossbind a tem como dependência: não há nada para instalar nem listar.',
    Use: 'Uso',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'Uma compilação instala os pacotes para cada um dos alvos dela com os compiladores e as flags do crossbind e escreve as versões que usou em `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) tem as opções que um pacote aceita, o que uma compilação faz e as linhas de licença.',
    Platforms: 'Plataformas',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes.':
        'Compilações web, Android e iOS, e addons de Node.js para Linux, macOS e Windows. As imagens da toolchain trazem o Conan; os pacotes de iOS e macOS são compilados no seu Mac, com o Conan que estiver no `PATH` dele. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) diz qual Conan isso exige.',
    Replace: 'Substituir',
    'An extension named `conan` that `crossbind.config.js` lists with a package source of its own takes its place. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) says what one gives.':
        'Uma extensão chamada `conan` que o `crossbind.config.js` lista com uma fonte de pacotes própria ocupa o lugar dela. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) diz o que uma fonte de pacotes oferece.',
};
