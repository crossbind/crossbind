// What the playground service answers with (tooling/cloud-contracts/playground.js) and what its compiler says of a project it
// will not take (tooling/playground/compiler/validate.js), in Brazilian Portuguese, keyed by the English they send. A message that names
// a number stays English.
export default {
    'Send JSON.': 'Envie JSON.',
    'The body is not JSON.': 'O corpo não é JSON.',
    'The compiler is restarting; try again in a moment.': 'O compilador está reiniciando; tente de novo em instantes.',
    'The compiler is busy; try again in a moment.': 'O compilador está ocupado; tente de novo em instantes.',
    'The compiler failed; try again later.': 'O compilador falhou; tente de novo mais tarde.',
    'The playground has run out of compiles for today; it opens again tomorrow.':
        'O playground esgotou as compilações de hoje; ele volta a abrir amanhã.',
    'The playground is paused; the examples on this page still run.':
        'O playground está pausado; os exemplos desta página continuam rodando.',
    'Compiles are accepted from the playground page only.':
        'As compilações são aceitas somente a partir da página do playground.',
    'This account was deleted; sign in again to make a new one.':
        'Esta conta foi excluída; entre de novo para criar uma nova.',
    'This account or network may not compile here.': 'Esta conta ou rede não pode compilar aqui.',
    'This account was signed out everywhere; sign in again.':
        'Esta conta foi desconectada em todos os lugares; entre de novo.',
    'The browser check did not pass; reload the page and try again.':
        'A verificação do navegador não passou; recarregue a página e tente de novo.',
    'Sign out from the playground page.': 'Saia pela página do playground.',
    'crossbind cloud answers over https alone.': 'O crossbind cloud responde somente por https.',
    'Too many requests from this network; try again in a minute.':
        'Solicitações demais a partir desta rede; tente de novo em um minuto.',
    'Not found.': 'Não encontrado.',
    'Send {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.':
        'Envie {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.',
    'Each file must be text.': 'Cada arquivo precisa ser texto.',
    'Send "packages" as a list of package ids.': 'Envie "packages" como uma lista de IDs de pacotes.',
    'Send {"files": {...}, "packages": [...]} and nothing else.':
        'Envie {"files": {...}, "packages": [...]} e nada mais.',
    'Nothing to bind: add a header or a Rust file under native/, or a package main.js imports.':
        'Nada para expor ao JavaScript: adicione um arquivo de cabeçalho ou um arquivo Rust em native/, ou um pacote que o main.js importe.',
};
