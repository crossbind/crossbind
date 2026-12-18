// The guide's "Data files" page (src/guide/pages/data-files.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Data files': 'Arquivos de dados',
    'Ship the data files a native library needs, and point it at them on every platform.':
        'Inclua os arquivos de dados de que uma biblioteca nativa precisa e aponte a biblioteca para eles em todas as plataformas.',
    'Many C++ libraries need data files: PROJ its coordinate database, GDAL its format tables, OpenSSL a CA bundle. Declare them once in `data`, and they are copied to the right place on every platform, with matching environment variables.':
        'Muitas bibliotecas C++ precisam de arquivos de dados: o PROJ, do seu banco de dados de coordenadas; a GDAL, das suas tabelas de formatos; o OpenSSL, de um pacote de certificados de CA. Declare-os uma vez em `data`, e eles são copiados para o lugar certo em todas as plataformas, com as variáveis de ambiente correspondentes.',
    'The shape': 'A estrutura',
    'Use `data` for the files to copy and `env` for the names your native code reads. Both can be functions of the target.':
        'Use `data` para os arquivos a copiar e `env` para os nomes que o seu código nativo lê. Os dois podem ser funções do alvo.',
    'How data paths resolve': 'Como os caminhos de dados são resolvidos',
    'In `data`, the **key** is where the files are in the build (`share/proj`), and the **value** is where they land on the target platform.':
        'Em `data`, a **chave** é onde os arquivos estão na compilação (`share/proj`), e o **valor** é onde eles ficam na plataforma alvo.',
    "A value starting with `/` is an absolute path in the module's virtual filesystem, as `/usr/share/proj` in the browser entry.":
        'Um valor que começa com `/` é um caminho absoluto no sistema de arquivos virtual do módulo, como `/usr/share/proj` na entrada do navegador.',
    "A value without a leading slash is relative to the platform's data folder, which `_CROSSBIND_DATA_PATH_` expands to.":
        'Um valor sem a barra inicial é relativo à pasta de dados da plataforma, na qual `_CROSSBIND_DATA_PATH_` se expande.',
    'So the browser entry differs: in the browser everything lives in the virtual filesystem, while Node.js and mobile apps have a real data folder on disk.':
        'Por isso, a entrada do navegador é diferente: no navegador tudo fica no sistema de arquivos virtual, enquanto o Node.js e os apps de celular têm uma pasta de dados real no disco.',
    'Environment variables': 'Variáveis de ambiente',
    '`env` values reach the running module, with `_CROSSBIND_DATA_PATH_` replaced by the data folder.':
        'Os valores de `env` chegam ao módulo em execução, com `_CROSSBIND_DATA_PATH_` substituído pela pasta de dados.',
    '`initNative()` takes `env` as well, for values not known at build time ([Runtime API](/reference/js/init-native/#logging)).':
        '`initNative()` também aceita `env`, para valores que não se conhecem no momento da compilação ([Runtime API](/reference/js/init-native/#logging)).',
    'Assets that come with a package': 'Arquivos de dados que vêm com um pacote',
    "A prebuilt package declares its own data, so installing `@crossbind/extension-proj` brings the coordinate database and its `PROJ_LIB` setting along. Write `data` only for data of your own, or to change where a dependency's data goes.":
        'Um pacote pré-compilado declara os próprios dados, então instalar `@crossbind/extension-proj` traz junto o banco de dados de coordenadas e a configuração `PROJ_LIB` dele. Escreva `data` só para dados seus, ou para mudar para onde vão os dados de uma dependência.',
    WASI: 'WASI',
    'A WASI command of your own gets a `data/` folder beside it: pass `--dir` and `--env` to `wasmtime run` yourself ([Executables](/guide/executables/#wasi)). The prebuilt command-line tools set both up for you.':
        'Um comando WASI seu ganha uma pasta `data/` ao lado dele: passe `--dir` e `--env` para o `wasmtime run` por conta própria ([Executáveis](/guide/executables/#wasi)). As ferramentas de linha de comando pré-compiladas configuram os dois para você.',
    'Other target settings': 'Outras configurações do alvo',
    'The same entries hold the build settings of each target:':
        'As mesmas entradas guardam as configurações de compilação de cada alvo:',
    Key: 'Chave',
    Effect: 'Efeito',
    'extra compiler flags for the sources crossbind compiles itself':
        'flags extras do compilador para o código-fonte que o próprio crossbind compila',
    'extra flags for the linker on the selected targets': 'flags extras para o linker nos alvos selecionados',
    'environment variables for the build and the running module':
        'variáveis de ambiente para a compilação e para o módulo em execução',
    'data files to ship, as described above': 'arquivos de dados a incluir, como descrito acima',
    'leave out named extensions': 'deixar de fora extensões pelo nome',
    'More in [Configuration](/reference/config/crossbind-config/#target-specs).':
        'Mais em [Configuração](/reference/config/crossbind-config/#target-specs).',
};
