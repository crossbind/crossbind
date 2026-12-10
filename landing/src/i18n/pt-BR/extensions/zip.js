// The zip extension's page, its README (extensions/zip/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    zip: 'zip',
    'A Windows zip, for those who take no setup program.':
        'Um zip de Windows, para quem não quer programa de instalação.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Ela vem com `@crossbind/extension-app`: não há nada para instalar nem listar.',
    Use: 'Uso',
    'A Windows build writes a `.zip` of the signed app beside its folder. It registers nothing on the system.':
        'Uma compilação para Windows escreve, ao lado da pasta do app, um `.zip` do app assinado. Ele não registra nada no sistema.',
    Platforms: 'Plataformas',
    'Windows, x64 and arm64.': 'Windows, x64 e arm64.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "An extension named `zip` with an installer takes its place, and `without: ['zip']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Uma extensão chamada `zip` com um instalador ocupa o lugar dela, e `without: ['zip']` no `crossbind.config.js` a deixa de fora. [A referência](/reference/extension-api/publishers/#installers) diz o que um instalador oferece.",
    "[The reference](/reference/app/installers/#installers) has every installer, and `app({ installers })` names those a build runs, as `['dmg']`.":
        "[A referência](/reference/app/installers/#installers) tem todos os instaladores, e `app({ installers })` indica os que uma compilação roda, como `['dmg']`.",
};
