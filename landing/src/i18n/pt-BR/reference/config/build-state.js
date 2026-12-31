// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Targets and build state': 'Alvos e estado da compilação',
    'A platform defines the machines available to a build.':
        'Uma plataforma define as máquinas disponíveis para uma compilação.',
    'A platform defines the machines available to a build. An output specifies which of those machines it can use. Crossbind selects their compatible combinations before invoking a tool.':
        'Uma plataforma define as máquinas disponíveis para uma compilação. Uma saída especifica quais dessas máquinas ela pode usar. O crossbind seleciona as combinações compatíveis delas antes de chamar uma ferramenta.',
    'One target': 'Um alvo',
    'The public platform name, such as `macos`.': 'O nome público da plataforma, como `macos`.',
    'The architecture or device choice for the platform.':
        'A arquitetura ou o dispositivo escolhido para a plataforma.',
    '`st` or `mt`.': '`st` ou `mt`.',
    '`release` by default, or `debug`.': '`release` por padrão, ou `debug`.',
    'The selected output. A compiler can share an archive across outputs, so `compileFlags` is evaluated without an output.':
        'A saída selecionada. Um compilador pode compartilhar uma biblioteca estática entre saídas, então `compileFlags` é avaliado sem saída.',
    'Machine information provided by the platform.': 'Informações da máquina fornecidas pela plataforma.',
    'Choosing targets': 'Escolher alvos',
    'A project can choose several outputs and platforms. Use `crossbind build -p host` to select the current machine’s platform. Request a single architecture with `-a`.':
        'Um projeto pode escolher várias saídas e plataformas. Use `crossbind build -p host` para selecionar a plataforma da máquina atual. Peça uma única arquitetura com `-a`.',
    'Browser, edge and Node outputs use `wasm`. The default is wasm32 and single-threaded. A multithreaded browser build needs cross-origin isolation.':
        'As saídas para navegador, edge e Node usam `wasm`. O padrão é wasm32 de uma única thread. Uma compilação multithread para navegador precisa de isolamento entre origens.',
    Memory64: 'Memory64',
    'Choose `-a wasm64` explicitly when supported by the output and runtime.':
        'Escolha `-a wasm64` explicitamente quando a saída e o tempo de execução aceitarem.',
    WASI: 'WASI',
    'Choose `wasi-cli` for a command or `wasi-http` for an HTTP component on `wasi`.':
        'Escolha `wasi-cli` para um comando ou `wasi-http` para um componente HTTP em `wasi`.',
    Android: 'Android',
    'The machines are `arm64`, `x64` and the 32-bit `arm`, which a TV may run alone. A library’s own package builds all three. An app builds `arm` in its package for TVs, and no other output does unless you name it. React Native requests its native module from Gradle.':
        'As máquinas são `arm64`, `x64` e `arm` de 32 bits, que pode ser a única que uma TV executa. O pacote próprio de uma biblioteca compila as três. Um app compila `arm` no pacote para TVs, e nenhuma outra saída faz isso a menos que você a indique. O React Native pede o módulo nativo dele pelo Gradle.',
    'Extension context': 'Contexto da extensão',
    'Read the arguments of your extension callback. The [descriptor](/reference/extension-api/descriptor/) determines which callbacks crossbind calls.':
        'Leia os argumentos do callback da sua extensão. O [descritor](/reference/extension-api/descriptor/) determina quais callbacks o crossbind chama.',
    '[Project settings](/reference/config/crossbind-config/) apply to the selected target. Extensions receive their own options.':
        'As [configurações do projeto](/reference/config/crossbind-config/) se aplicam ao alvo selecionado. As extensões recebem as próprias opções.',
    Reuse: 'Reutilização',
    'The project’s `.crossbind` folder holds intermediate files. New lists of bound headers can create separate bridge directories. An unchanged header list reuses the same directory.':
        'A pasta `.crossbind` do projeto guarda arquivos intermediários. Novas listas de arquivos de cabeçalho expostos podem criar diretórios de pontes separados. Uma lista inalterada reutiliza o mesmo diretório.',
    'Machine settings': 'Configurações locais',
    '[Machine settings](/reference/cli/config/) belong to the extensions that declare them.':
        'As [configurações locais](/reference/cli/config/) pertencem às extensões que as declaram.',
    'Target-specific settings': 'Configurações por alvo',
    'Use [functions of the target](/reference/config/crossbind-config/#target-specs) for flags, environment and data.':
        'Use [funções do alvo](/reference/config/crossbind-config/#target-specs) para flags, ambiente e dados.',
    'Build tools': 'Ferramentas de compilação',
    'Use [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) for recipe helpers.':
        'Use [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) para os utilitários das receitas.',
    iOS: 'iOS',
    'Use `device` or `simulator` to distinguish the SDKs.': 'Use `device` ou `simulator` para distinguir os SDKs.',
};
