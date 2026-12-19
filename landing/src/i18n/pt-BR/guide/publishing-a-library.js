// The guide's "Publishing packages" page (src/guide/pages/publishing-a-library.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Publishing packages': 'Publicação de pacotes',
    'A library package exports its descriptor from the package root.':
        'Um pacote de biblioteca exporta o descritor dele a partir da raiz do pacote.',
    'A library package exports its descriptor from the package root. A project installs it for the build and lists the extension in its config.':
        'Um pacote de biblioteca exporta o descritor dele a partir da raiz do pacote. Um projeto o instala para a compilação e lista a extensão na configuração dele.',
    'Choose the package layout': 'Escolher a estrutura do pacote',
    'Start with `npm create crossbind@beta -- my-lib Library Prebuilt` for a prebuilt library. Use one package if the source and supported architectures fit together. For large archives, put the descriptor in a base package and list [platform packages](/reference/extension-api/libraries/#libraries) in `library.packages`.':
        'Comece com `npm create crossbind@beta -- my-lib Library Prebuilt` para uma biblioteca pré-compilada. Use um único pacote se o código-fonte e as bibliotecas estáticas das arquiteturas compatíveis couberem juntos. Para bibliotecas estáticas grandes, coloque o descritor em um pacote base e liste os [pacotes de plataforma](/reference/extension-api/libraries/#libraries) em `library.packages`.',
    'Write the descriptor': 'Escrever o descritor',
    'Declare the packages the descriptor imports as dependencies. Set `type` to `module`, export `./index.js` and include the `crossbind-extension` keyword. Include the headers and archives in the published files. Install build tools as development dependencies.':
        'Declare como dependências os pacotes que o descritor importa. Defina `type` como `module`, exporte `./index.js` e inclua a palavra-chave `crossbind-extension`. Inclua os arquivos de cabeçalho e as bibliotecas estáticas nos arquivos publicados. Instale as ferramentas de compilação como dependências de desenvolvimento.',
    'Build and try it': 'Compilar e experimentar',
    'Use `npm pack` to make a tarball. In a clean consumer, run `crossbind add ./paper-1.0.0.tgz` and call one of its functions. Check every architecture you intend to publish.':
        'Use `npm pack` para criar um tarball. Em um projeto limpo que use a biblioteca, execute `crossbind add ./paper-1.0.0.tgz` e chame uma das funções dela. Verifique cada arquitetura que você pretende publicar.',
    'Platform packages': 'Pacotes de plataforma',
    'The base package tells crossbind where each platform’s archives are available. Build each platform package before packing it. The iOS build links the archives for the requested SDK through the React Native module.':
        'O pacote base informa ao crossbind onde ficam as bibliotecas estáticas de cada plataforma. Compile cada pacote de plataforma antes de empacotá-lo. A compilação de iOS vincula as bibliotecas estáticas do SDK solicitado pelo módulo do React Native.',
    'Building upstream sources': 'Compilar fontes upstream',
    'A [recipe](/reference/config/crossbind-build/) can download, verify and patch a source archive. Pin the upstream version with `nativeVersion` and the download with `sha256`.':
        'Uma [receita](/reference/config/crossbind-build/) pode baixar, verificar e aplicar patches a um arquivo de código-fonte. Fixe a versão upstream com `nativeVersion` e o download com `sha256`.',
    'Native dependencies': 'Dependências nativas',
    'Declare the extension dependencies and their npm packages together. The resolved dependency graph determines build order and which archives a consumer links.':
        'Declare juntas as dependências de extensão e os pacotes npm delas. O grafo de dependências resolvido determina a ordem de compilação e quais bibliotecas estáticas um projeto que as usa vincula.',
    Licenses: 'Licenças',
    'Ship the upstream license, identify the source revision and include notices for bundled code. [Check the licenses](/reference/cli/licenses/) in a consumer build before publishing.':
        'Distribua a licença upstream, identifique a revisão do código-fonte e inclua os avisos do código incluído. [Verifique as licenças](/reference/cli/licenses/) na compilação de um projeto que use o pacote antes de publicar.',
    'Rust crates': 'Crates do Rust',
    "A package that ships a Rust crate lists `rust({ crate: '.' })` in the descriptor. Include its sources and Cargo.toml so consumers can generate bindings.":
        "Um pacote que distribui um crate Rust lista `rust({ crate: '.' })` no descritor. Inclua as fontes e o Cargo.toml dele para que os projetos que o usam possam gerar bindings.",
};
