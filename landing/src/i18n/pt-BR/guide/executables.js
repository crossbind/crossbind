// The guide's "Executables" page (src/guide/pages/executables.js) in Brazilian Portuguese, keyed by its English.
export default {
    Executables: 'Executáveis',
    'Native executables, WASI commands, prebuilt command-line tools, and library archives in your own build.':
        'Executáveis nativos, comandos WASI, ferramentas de linha de comando pré-compiladas e as bibliotecas estáticas do crossbind na sua própria compilação.',
    "For programs with no JavaScript host, crossbind links your `main()` and the libraries it uses into a native executable for macOS, Linux and Windows, or a WASI command for wasmtime. You can also run the command-line tools of {count} libraries straight from npm, or link the libraries' archives into a build of your own.":
        'Para programas sem um host JavaScript, o crossbind vincula o seu `main()` e as bibliotecas que ele usa em um executável nativo para macOS, Linux e Windows, ou em um comando WASI para o wasmtime. Você também pode rodar as ferramentas de linha de comando de {count} bibliotecas direto do npm, ou vincular as bibliotecas estáticas delas em uma compilação sua.',
    '`-e native` links the `main(int, char**)` in `src/native` into an executable. A library joins through its desktop packages, which `crossbind add -p` installs for the platforms you build:':
        '`-e native` vincula o `main(int, char**)` de `src/native` em um executável. Uma biblioteca entra pelos pacotes de desktop dela, que `crossbind add -p` instala para as plataformas que você compila:',
    'Writes `dist/<name>.linux-<arch>`. Runs on glibc 2.28 or later and needs only libc, libm, libdl, libpthread and libgcc_s.':
        'Escreve `dist/<name>.linux-<arch>`. Roda na glibc 2.28 ou posterior e só precisa de libc, libm, libdl, libpthread e libgcc_s.',
    'Writes `dist/<name>.linuxmusl-<arch>`, fully static: it runs on any Linux, musl or glibc.':
        'Escreve `dist/<name>.linuxmusl-<arch>`, totalmente estático: roda em qualquer Linux, musl ou glibc.',
    'Writes `dist/<name>.darwin-<arch>`. Runs on macOS 11 or later.':
        'Escreve `dist/<name>.darwin-<arch>`. Roda no macOS 11 ou posterior.',
    'Writes `dist/<name>.win32-<arch>.exe`, with the C++ runtime linked in. Runs on Windows 10 or later.':
        'Escreve `dist/<name>.win32-<arch>.exe`, com o tempo de execução do C++ vinculado. Roda no Windows 10 ou posterior.',
    "`<arch>` is `arm64` or `x64`; a debug build adds `.debug` before the extension. `-p host` builds this machine's platform for both; `-p linux,linuxmusl,darwin,win32` builds all four. Linux and Windows executables build in Docker, macOS ones only on a Mac with Xcode's command line tools.":
        '`<arch>` é `arm64` ou `x64`; uma compilação de depuração adiciona `.debug` antes da extensão. `-p host` compila a plataforma desta máquina para as duas; `-p linux,linuxmusl,darwin,win32` compila as quatro. Executáveis de Linux e Windows são compilados no Docker, e os de macOS só em um Mac com as ferramentas de linha de comando do Xcode.',
    "Your own archive links whole; a library's archive keeps only what `main` reaches.":
        'A sua própria biblioteca estática é vinculada inteira; a de uma biblioteca mantém só o que o `main` alcança.',
    "A library's data, such as `GDAL_DATA` and `proj.db`, is copied to `dist/data`, but nothing points the executable at it: set `GDAL_DATA` and `PROJ_DATA` before running it.":
        'Os dados de uma biblioteca, como `GDAL_DATA` e `proj.db`, são copiados para `dist/data`, mas nada aponta o executável para eles: defina `GDAL_DATA` e `PROJ_DATA` antes de rodá-lo.',
    '`-e node,native` makes the addon and the executable from the same archives. A Rust package (`rust({ crate })`) makes no executable.':
        '`-e node,native` gera o addon e o executável a partir das mesmas bibliotecas estáticas. Um pacote Rust (`rust({ crate })`) não gera executável.',
    "An executable also carries toolchain code: LLVM's C++ runtime on Linux and Windows, parts of the mingw-w64 runtime on Windows and musl's C library in the musl build. `npx crossbind licenses --platform <platform> -e native --notices` writes their notices with the packages'.":
        'Um executável também traz código da toolchain: o tempo de execução C++ do LLVM no Linux e no Windows, partes do tempo de execução do mingw-w64 no Windows e a biblioteca C do musl na compilação musl. `npx crossbind licenses --platform <platform> -e native --notices` escreve os avisos deles junto com os dos pacotes.',
    'WASI commands': 'Comandos WASI',
    '`-p wasi -e wasi` builds the same kind of program into a `wasm32-wasip3` command, with no JavaScript. It runs on a WASI 0.3 runtime with Wasm 3.0 exceptions, such as wasmtime 47 or newer. Libraries link from their `-wasi` packages, which `crossbind add -p wasi` installs; the `-wasm` ones do not link here.':
        '`-p wasi -e wasi` compila o mesmo tipo de programa em um comando `wasm32-wasip3`, sem JavaScript. Ele roda em um runtime WASI 0.3 com exceções do Wasm 3.0, como o wasmtime 47 ou mais recente. As bibliotecas são vinculadas a partir dos pacotes `-wasi` delas, que `crossbind add -p wasi` instala; os `-wasm` não são vinculados aqui.',
    "The command and its dependencies' `data/` folder land in `paths.output`. The program sees only the folders you preopen with `--dir` and the variables you pass with `--env`; sockets work once granted with `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [PROJ's page](/extensions/proj/#wasi-program) has the whole program, and every library page ends with one like it.":
        'O comando e a pasta `data/` das dependências dele vão para `paths.output`. O programa só enxerga as pastas que você pré-abre com `--dir` e as variáveis que você passa com `--env`; os sockets funcionam depois de liberados com `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [A página do PROJ](/extensions/proj/#wasi-program) tem o programa inteiro, e toda página de biblioteca termina com um assim.',
    "curl's `-wasi` package speaks the protocols of the other platforms over `wasi:sockets`, with TLS from OpenSSL's and no CA path built in: pass `CURLOPT_CAINFO`. OpenSSL's package ships one, `ssl/certs/cacert.pem`.":
        'O pacote `-wasi` do curl fala por `wasi:sockets` os mesmos protocolos das outras plataformas, com TLS do pacote do OpenSSL e sem nenhum caminho de CA embutido: passe `CURLOPT_CAINFO`. O pacote do OpenSSL inclui um, `ssl/certs/cacert.pem`.',
    'The build runs in the `web` Docker image, which ships the wasi-sdk. To build on the host instead, point crossbind at a wasi-sdk 34 or newer with the `wasm32-wasip3` sysroot:':
        'A compilação roda na imagem Docker `web`, que traz o wasi-sdk. Para compilar na própria máquina, aponte o crossbind para um wasi-sdk 34 ou mais recente com o sysroot `wasm32-wasip3`:',
    'Single-threaded: the WASI threads ABI is still in flux.':
        'Uma só thread: a ABI de threads do WASI ainda está mudando.',
    'No processes and no dynamic loading. What crossbind stubs out, such as the `dlopen` family, fails at run time instead of at instantiation.':
        'Sem processos e sem carregamento dinâmico. O que o crossbind substitui por stubs, como a família `dlopen`, falha em tempo de execução, e não na instanciação.',
    'No Rust: there is no `wasm32-wasip3` Rust target yet.':
        'Sem Rust: ainda não existe o alvo `wasm32-wasip3` do Rust.',
    'Prebuilt tools on npm': 'Ferramentas pré-compiladas no npm',
    'Where an upstream project ships command-line tools, a `-standalone-wasi` package carries them prebuilt for `wasm32-wasip3`. Nothing compiles; wasmtime 47 or newer has to be on `PATH`:':
        'Quando um projeto upstream inclui ferramentas de linha de comando, um pacote `-standalone-wasi` as traz pré-compiladas para `wasm32-wasip3`. Nada é compilado; o wasmtime 47 ou mais recente precisa estar no `PATH`:',
    "Each tool installs as `<tool>-wasi`, so it never shadows a native one. It sees only the current folder, so paths must be inside it. The data a package needs (such as GDAL's and PROJ's data and OpenSSL's CA bundle) and network access come set up. To run a tool without installing it: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.":
        'Cada ferramenta é instalada como `<tool>-wasi`, então nunca encobre uma nativa. Ela só enxerga a pasta atual, então os caminhos precisam estar dentro dela. Os dados de que um pacote precisa (como os dados da GDAL e do PROJ e o pacote de certificados de CA do OpenSSL) e o acesso à rede já vêm configurados. Para rodar uma ferramenta sem instalá-la: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.',
    Library: 'Biblioteca',
    Commands: 'Comandos',
    "A package's npm `license` field covers everything linked into it, and the package ships the license texts, an SBOM and a provenance record of its build.":
        'O campo `license` de um pacote no npm cobre tudo o que está vinculado nele, e o pacote inclui os textos de licença, um SBOM e um registro de procedência da compilação dele.',
    'Your own command on npm': 'O seu próprio comando no npm',
    "A `main()` of your own becomes an npm command as the libraries' tools do: name it in the config's `bin` map and give the package an output of its own.":
        'Uma `main()` sua vira um comando do npm como as ferramentas das bibliotecas: nomeie-a no mapa `bin` da configuração e dê ao pacote uma saída própria.',
    'Install crossbind as a dependency, beside the libraries the config imports, since the command runs with them. `crossbind build -p wasi -e wasi -b release` then also writes `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` with its `crossbind-bin.json`, and `bin/wordfreq-wasi.mjs`, which runs the command through `crossbind/wasi-run` as the `-standalone-wasi` packages do: it mounts the working folder and the data of the libraries the config depends on. Whoever installs the package needs wasmtime 47 or newer on `PATH`:':
        'Instale o crossbind como dependência, ao lado das bibliotecas que a configuração importa, já que o comando roda com elas. `crossbind build -p wasi -e wasi -b release` então também escreve `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` com o `crossbind-bin.json` dele, e `bin/wordfreq-wasi.mjs`, que roda o comando por `crossbind/wasi-run` como fazem os pacotes `-standalone-wasi`: ele monta a pasta de trabalho e os dados das bibliotecas de que a configuração depende. Quem instala o pacote precisa do wasmtime 47 ou mais recente no `PATH`:',
    "The map names one command, of `kind: 'binary'`, and it becomes `<tool>-wasi`.":
        "O mapa nomeia um comando, de `kind: 'binary'`, e ele vira `<tool>-wasi`.",
    "Beside the command the build writes the `sbom.cdx.json` and `THIRD-PARTY-LICENSES.md` of what it links, the libraries and the wasi-sdk runtime. Your `LICENSE` and `package.json`'s `license` stay yours.":
        'Ao lado do comando, a compilação escreve o `sbom.cdx.json` e o `THIRD-PARTY-LICENSES.md` do que ele vincula, as bibliotecas e o tempo de execução do wasi-sdk. O seu `LICENSE` e o `license` do `package.json` continuam seus.',
    "The build stops, naming the line to add, when `paths.output` is the build folder or when `package.json`'s `bin` lacks the command; it never edits `package.json`.":
        'A compilação para, indicando a linha a adicionar, quando `paths.output` é a pasta de compilação ou quando o `bin` do `package.json` não tem o comando; ela nunca edita o `package.json`.',
    "`files` names `dist/prebuilt/*/bin/*`: the folder's own pattern, `dist/prebuilt/*/bin/`, packs none of its files.":
        '`files` lista `dist/prebuilt/*/bin/*`: o padrão da própria pasta, `dist/prebuilt/*/bin/`, não empacota nenhum dos arquivos dela.',
    'Prebuilt archives in your own build': 'Bibliotecas estáticas pré-compiladas na sua própria compilação',
    'Each desktop package, `@crossbind/extension-<name>-<platform>` for `darwin`, `linux`, `linuxmusl` and `win32`, ships one install tree per architecture that a C or C++ build of your own can link:':
        'Cada pacote de desktop, `@crossbind/extension-<name>-<platform>` para `darwin`, `linux`, `linuxmusl` e `win32`, traz uma árvore de instalação por arquitetura que uma compilação C ou C++ sua pode vincular:',
    'Built with': 'Compilado com',
    'Runs on': 'Roda em',
    'clang 19 and a static libc++ 19, against Debian 10 packages':
        'clang 19 e uma libc++ 19 estática, contra pacotes do Debian 10',
    'glibc 2.28 or later': 'glibc 2.28 ou posterior',
    'clang 19 and a static libc++ 19, against Alpine packages':
        'clang 19 e uma libc++ 19 estática, contra pacotes do Alpine',
    'musl 1.2.5 or later': 'musl 1.2.5 ou posterior',
    "Xcode's clang and the system libc++": 'o clang do Xcode e a libc++ do sistema',
    'macOS 11 or later': 'macOS 11 ou posterior',
    'llvm-mingw': 'llvm-mingw',
    'Windows 10 or later, through the Universal C Runtime': 'Windows 10 ou posterior, pelo Universal C Runtime',
    "**pkg-config and CMake.** The pkg-config files work wherever the tree lands, but a package names its dependencies by library name only (`-lproj`), so put every dependency's `lib/pkgconfig` on `PKG_CONFIG_PATH` too. Where upstream installs CMake configs, point `CMAKE_PREFIX_PATH` at the tree.":
        '**pkg-config e CMake.** Os arquivos do pkg-config funcionam onde quer que a árvore fique, mas um pacote nomeia as dependências só pelo nome da biblioteca (`-lproj`), então coloque também o `lib/pkgconfig` de cada dependência no `PKG_CONFIG_PATH`. Quando o upstream instala configurações do CMake, aponte `CMAKE_PREFIX_PATH` para a árvore.',
    '**C++ means libc++.** A package with C++ code, or one that links such a package, needs clang with `-stdlib=libc++`, and libc++ 19 or later on Linux: GEOS, PROJ and Lerc, and what links them, such as libtiff, libgeotiff, SpatiaLite and GDAL. C packages such as zlib, zstd, SQLite and Expat link with any compiler.':
        '**C++ significa libc++.** Um pacote com código C++, ou um que vincula um pacote assim, precisa do clang com `-stdlib=libc++`, e da libc++ 19 ou posterior no Linux: GEOS, PROJ e Lerc, e o que os vincula, como libtiff, libgeotiff, SpatiaLite e GDAL. Pacotes C como zlib, zstd, SQLite e Expat são vinculados com qualquer compilador.',
    '**Data has to be pointed at.** Set `GDAL_DATA` and `PROJ_DATA` to the `share/gdal` and `share/proj` directories of their packages; the path compiled into the archives belongs to the machine that built them.':
        '**Os dados precisam ser indicados.** Defina `GDAL_DATA` e `PROJ_DATA` com os diretórios `share/gdal` e `share/proj` dos pacotes deles; o caminho compilado nas bibliotecas estáticas pertence à máquina que as compilou.',
    '[examples/native-executable]({repo}/tree/main/examples/native-executable) is a complete program, a `main()` with a library linked in for every desktop platform, and `{create} -- my-tool Native Executable` scaffolds it.':
        '[examples/native-executable]({repo}/tree/main/examples/native-executable) é um programa completo, um `main()` com uma biblioteca vinculada para todas as plataformas de desktop, e `{create} -- my-tool Native Executable` o gera.',
    '[{name}]({href})': '[{name}]({href})',
    '{count} commands': '{count} comandos',
    'Native executables': 'Executáveis nativos',
    Package: 'Pacote',
    Platform: 'Plataforma',
};
