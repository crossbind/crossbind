// The vite extension's page, its README (extensions/vite/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    vite: 'vite',
    "`crossbind()` in Vite's plugin list: a web build's page, an app's page and a preview's.":
        '`crossbind()` na lista de plugins do Vite: a página de uma compilação web, a de um app e a de uma pré-visualização.',
    npm: 'npm',
    Source: 'Código-fonte',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'O crossbind a tem como dependência: não há nada para instalar nem listar.',
    Use: 'Uso',
    "A page imports a header as a module, as `import { initNative, Native } from './native/native.h'` does. `vite` serves the glue the page's boot code asks for, linked again after the native code changes, and `vite build` puts `crossbind.js` and `crossbind.wasm` beside the page.":
        "Uma página importa um arquivo de cabeçalho como um módulo, como faz `import { initNative, Native } from './native/native.h'`. `vite` serve o código de ligação que o código de inicialização da página pede, vinculado de novo depois que o código nativo muda, e `vite build` coloca `crossbind.js` e `crossbind.wasm` ao lado da página.",
    Builds: 'Compilações',
    'A web build: wasm for a browser, multithreaded where `crossbind.config.js` asks for it, which the dev server and `vite preview` serve with the headers that isolate the page.':
        'Uma compilação web: wasm para um navegador, multithread quando o `crossbind.config.js` pede, que o servidor de desenvolvimento e `vite preview` servem com os cabeçalhos que isolam a página.',
    "An app's build, as `crossbind app build` and `crossbind app dev` run Vite: the app's host, and the session that opens the app and opens it again after a native change.":
        'A compilação de um app, já que `crossbind app build` e `crossbind app dev` rodam o Vite: o host do app e a sessão que abre o app e o abre de novo depois de uma mudança nativa.',
    'A preview, which `crossbind app preview` runs.': 'Uma pré-visualização, que `crossbind app preview` roda.',
    Replace: 'Substituir',
    'An extension named `vite` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Uma extensão chamada `vite` que o `crossbind.config.js` lista, com uma integração própria, ocupa o lugar dela.',
};
