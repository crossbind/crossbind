// The esbuild extension's page, its README (extensions/esbuild/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    esbuild: 'esbuild',
    "`crossbind()` in esbuild's plugin list, and Bun's.": '`crossbind()` na lista de plugins do esbuild, e na do Bun.',
    npm: 'npm',
    Source: 'Código-fonte',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'O crossbind a tem como dependência: não há nada para instalar nem listar.',
    Use: 'Uso',
    "The plugin turns header and `.rs` imports into modules and a `cargo:` import or a dependency's header into its file. After each build it puts `crossbind.js` and `crossbind.wasm` beside the build's output, or where `crossbind.config.js` names, and the page loads them from `publicPath`, or from the root. esbuild's own server sends no headers, so a multithreaded page needs a server that isolates it.":
        'O plugin transforma importações de arquivos de cabeçalho e de `.rs` em módulos, e uma importação `cargo:` ou o arquivo de cabeçalho de uma dependência no arquivo correspondente. Depois de cada compilação, ele coloca `crossbind.js` e `crossbind.wasm` ao lado da saída da compilação, ou onde o `crossbind.config.js` indicar, e a página os carrega de `publicPath`, ou da raiz. O próprio servidor do esbuild não envia cabeçalhos, então uma página multithread precisa de um servidor que a isole.',
    Replace: 'Substituir',
    'An extension named `esbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Uma extensão chamada `esbuild` que o `crossbind.config.js` lista, com uma integração própria, ocupa o lugar dela.',
};
