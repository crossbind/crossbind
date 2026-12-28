// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Library recipes': 'Receitas de bibliotecas',
    'Describe how to build a library under library.recipe in the extension descriptor.':
        'Descreva como compilar uma biblioteca em library.recipe, no descritor da extensão.',
    'Describe how to build a library under `library.recipe` in the extension descriptor. Its paths start at the package root.':
        'Descreva como compilar uma biblioteca em `library.recipe`, no descritor da extensão. Os caminhos dela começam na raiz do pacote.',
    'A local CMake library': 'Uma biblioteca CMake local',
    'Source trees': 'Árvores de código-fonte',
    'A local directory or a download URL. A function can choose a source for a version or platform.':
        'Um diretório local ou uma URL de download. Uma função pode escolher uma fonte por versão ou por plataforma.',
    'Required for a download. Pin the source version and verify the digest when updating it.':
        'Obrigatório para um download. Fixe a versão do código-fonte e verifique o resumo ao atualizá-la.',
    'A local copy skips `.git`, `node_modules`, `.crossbind`, a `dist` next to a package.json, build, cache and output folders, the library’s own `outDir` and separate projects inside the package. A nested project has its own package.json and crossbind config. This also applies when the package is a subfolder of the source.':
        'Uma cópia local ignora `.git`, `node_modules`, `.crossbind`, um `dist` ao lado de um package.json, as pastas de compilação, de cache e de saída, o próprio `outDir` da biblioteca e os projetos separados dentro do pacote. Um projeto aninhado tem o próprio package.json e a própria configuração do crossbind. Isso também vale quando o pacote é uma subpasta do código-fonte.',
    'Prepare a copy': 'Preparar uma cópia',
    'Patch files applied to the prepared source.': 'Arquivos de patch aplicados ao código-fonte preparado.',
    'Text changes, each with `files`, `find` and a string `replace`.':
        'Alterações de texto, cada uma com `files`, `find` e uma string em `replace`.',
    'Map files from the package to paths inside the prepared source.':
        'Associa arquivos do pacote a caminhos dentro do código-fonte preparado.',
    'Map files to destinations in the package.': 'Associa arquivos a destinos no pacote.',
    'Build the archive': 'Compilar a biblioteca estática',
    'Arguments for the build system. A function can inspect the platform and the paths in `deps`.':
        'Argumentos para o sistema de compilação. Uma função pode examinar a plataforma e os caminhos em `deps`.',
    'Environment for the build tools.': 'Ambiente para as ferramentas de compilação.',
    'Use `cmake`, `configure` or `make` from `crossbind/kit`, or supply your own build function.':
        'Use `cmake`, `configure` ou `make` de `crossbind/kit`, ou forneça a sua própria função de compilação.',
    'The kit also provides `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` and `iconPng`.':
        'O kit também oferece `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` e `iconPng`.',
    'For page outputs, import `localPage` from `crossbind/kit`. Set `name` and `files`. Supply a `source` directory or let the project build the page. Use `prepare(directory, context)` to edit the staged copy.':
        'Para gerar páginas, importe `localPage` de `crossbind/kit`. Defina `name` e `files`. Informe um diretório em `source` ou deixe o projeto compilar a página. Use `prepare(directory, context)` para editar a cópia preparada para o pacote.',
    '`checkProgram(source, { target, machine, loader })` checks an ELF64 executable from a file path or a `Buffer`. Optional settings include `abi`, `libraries` and `allowStatic`.':
        '`checkProgram(source, { target, machine, loader })` verifica um executável ELF64 a partir do caminho de um arquivo ou de um `Buffer`. As opções `abi`, `libraries` e `allowStatic` são facultativas.',
    '`checkFiles(page, files)` rejects duplicate paths and symbolic links. `copyPage(page, directory, files)` checks and copies the listed files into a new or empty directory. `await embedWasm(file, bytes)` replaces one `/* crossbind.wasm */` marker with the validated Wasm bytes as a list of decimal numbers.':
        '`checkFiles(page, files)` rejeita caminhos duplicados e links simbólicos. `copyPage(page, directory, files)` verifica os arquivos listados e os copia para um diretório novo ou vazio. `await embedWasm(file, bytes)` substitui um único marcador `/* crossbind.wasm */` pelos bytes Wasm validados em forma de lista de números decimais.',
    'Use `args` for project-specific configuration flags. Resolve dependency paths from `deps`, including packages supplied by package sources.':
        'Use `args` para flags de configuração específicas do projeto. Resolva os caminhos das dependências a partir de `deps`, incluindo os pacotes que as fontes de pacotes fornecem.',
    Reuse: 'Reutilização',
    'Several targets may share one prepared tree. Changes to source or edits create a new tree. Once no target uses the old tree, the build can discard it.':
        'Vários alvos podem compartilhar uma mesma árvore preparada. Mudanças no código-fonte ou nas alterações de texto criam uma árvore nova. Quando nenhum alvo usa mais a árvore antiga, a compilação pode descartá-la.',
    'Consumer builds': 'Compilações dos projetos que a usam',
    '[Override a recipe](/reference/config/overrides/#dependencies) to try a patch before publishing a new version.':
        '[Substitua uma receita](/reference/config/overrides/#dependencies) para testar um patch antes de publicar uma nova versão.',
    Source: 'Código-fonte',
};
