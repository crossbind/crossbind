// The rsbuild extension's page, its README (extensions/rsbuild/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    rsbuild: 'rsbuild',
    "`crossbind()` in Rsbuild's plugin list.": '`crossbind()` na lista de plugins do Rsbuild.',
    npm: 'npm',
    Source: 'Código-fonte',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'O crossbind a tem como dependência: não há nada para instalar nem listar.',
    Use: 'Uso',
    "Rsbuild builds with Rspack, on which crossbind's webpack extension builds the page: it adds the rule for headers and `.rs` files and puts `crossbind.js` and `crossbind.wasm` beside the production build. Rsbuild's dev and preview servers send the headers that isolate the page, and the dev server gets the middleware that links and serves the glue the boot code asks for, and reloads the page after a native source changes.":
        'O Rsbuild compila com o Rspack, sobre o qual a extensão de webpack do crossbind compila a página: ela adiciona a regra para arquivos de cabeçalho e arquivos `.rs` e coloca `crossbind.js` e `crossbind.wasm` ao lado da compilação de produção. Os servidores de desenvolvimento e de pré-visualização do Rsbuild enviam os cabeçalhos que isolam a página, e o servidor de desenvolvimento recebe o middleware que vincula e serve o código de ligação que o código de inicialização pede, e recarrega a página depois que um código-fonte nativo muda.',
    Replace: 'Substituir',
    'An extension named `rsbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Uma extensão chamada `rsbuild` que o `crossbind.config.js` lista, com uma integração própria, ocupa o lugar dela.',
};
