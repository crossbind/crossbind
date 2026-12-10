// The instance extension's page, its README (extensions/instance/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    instance: 'instance',
    'Keeps a desktop app to one instance, handing later launches to the one running.':
        'Mantém um app de desktop em uma única instância, entregando as inicializações seguintes à que está rodando.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/extension-app`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        'Ela vem com `@crossbind/extension-app`, que a inclui em todo app. Um app que define as opções dela a instala e a lista com elas em `crossbind.config.js`:',
    Use: 'Uso',
    "A later launch brings the running app's window to the front and hands it its arguments.":
        'Uma inicialização seguinte traz para a frente a janela do app em execução e entrega a ele os argumentos dela.',
    Options: 'Opções',
    '`single: true` keeps the app to one instance. On Windows and Linux an app with URL schemes or file types has it without asking, as a link or a file starts the app again there; `single: false` turns that off.':
        '`single: true` mantém o app em uma única instância. No Windows e no Linux, um app com esquemas de URL ou tipos de arquivo tem isso sem pedir, já que lá um link ou um arquivo abre o app de novo; `single: false` desativa isso.',
    Platforms: 'Plataformas',
    'macOS, Linux and Windows. A phone keeps every app to one instance itself.':
        'macOS, Linux e Windows. Um celular já mantém sozinho cada app em uma única instância.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "It holds the role `instance`. An extension with `replaces: 'instance'` takes it; `without: ['instance']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Ela ocupa o papel `instance`. Uma extensão com `replaces: 'instance'` o assume; `without: ['instance']` no `crossbind.config.js` a deixa de fora. [O guia](/guide/using-extensions/#replace) mostra como, e [a referência](/reference/extension-api/host/#the-host-s-own-extensions), o que uma substituta responde.",
    '[The reference](/reference/app/links/#one-instance) has how a launch is handed over.':
        '[A referência](/reference/app/links/#one-instance) mostra como uma inicialização é entregue.',
};
