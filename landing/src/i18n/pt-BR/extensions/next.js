// The next extension's page, its README (extensions/next/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    next: 'next',
    '`crossbind(nextConfig)` around a Next.js config, under Turbopack or webpack. Next.js 16 or later.':
        '`crossbind(nextConfig)` em volta de uma configuração do Next.js, sob Turbopack ou webpack. Next.js 16 ou posterior.',
    npm: 'npm',
    Source: 'Código-fonte',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'O crossbind a tem como dependência: não há nada para instalar nem listar.',
    Use: 'Uso',
    "The C++ runs in the browser, so a component that calls it is a client component (`'use client'`) and calls `initNative()` in an effect.":
        "O C++ roda no navegador, então um componente que o chama é um client component (`'use client'`) e chama `initNative()` em um effect.",
    "The wrapper adds Turbopack's rules and webpack's for headers and `.rs` files, and finds the file of each `cargo:` import and dependency's header. `next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, and `next dev` serves them from crossbind as the page asks, linked again after a change. A multithreaded page gets the headers that isolate it on every route. Turbopack takes the named imports as the config loads, so under it `next dev` finds a new one after a restart.":
        'O wrapper adiciona as regras do Turbopack e as do webpack para arquivos de cabeçalho e arquivos `.rs`, e encontra o arquivo de cada importação `cargo:` e do arquivo de cabeçalho de cada dependência. `next build` coloca `crossbind.js` e `crossbind.wasm` em `/_next/static/crossbind/`, e `next dev` os serve a partir do crossbind conforme a página pede, vinculados de novo depois de uma mudança. Uma página multithread recebe os cabeçalhos que a isolam em todas as rotas. O Turbopack lê as importações nomeadas quando a configuração carrega, então, com ele, `next dev` só encontra uma nova depois de reiniciar.',
    Replace: 'Substituir',
    'An extension named `next` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Uma extensão chamada `next` que o `crossbind.config.js` lista, com uma integração própria, ocupa o lugar dela.',
};
