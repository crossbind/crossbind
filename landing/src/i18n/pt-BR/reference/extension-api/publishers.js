// The reference's "Publishers, installers, commands and keys" page (src/reference/pages/extension-api/publishers.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Publishers, packagers and commands': 'Publicadores, empacotadores e comandos',
    'A publisher declares the files it accepts.': 'Um publicador declara os arquivos que aceita.',
    'A publisher declares the files it accepts. Crossbind finds the path from each output through any packagers that can make the requested form.':
        'Um publicador declara os arquivos que aceita. O crossbind encontra o caminho a partir de cada saída pelos empacotadores capazes de produzir a forma solicitada.',
    'What a store takes': 'O que uma loja aceita',
    'Use platform names for one call per platform, `any` for a single call across platforms or `project` to receive the project itself.':
        'Use nomes de plataforma para uma chamada por plataforma, `any` para uma única chamada para todas as plataformas ou `project` para receber o próprio projeto.',
    'Request a form from one output. If two outputs qualify, use `-o` to select one. Omit the form to receive all matching files.':
        'Peça uma forma a uma saída. Se duas saídas servirem, use `-o` para selecionar uma. Omita a forma para receber todos os arquivos correspondentes.',
    'Declare options for the upload command.': 'Declare as opções do comando de envio.',
    'Validate the request before building. A returned session is available to the upload.':
        'Valide a solicitação antes de compilar. Uma sessão retornada fica disponível para o envio.',
    'Send the selected files or the project.': 'Envie os arquivos selecionados ou o projeto.',
    'A project upload': 'Um envio de projeto',
    'A call groups one version. Crossbind rejects different versions and conflicting filenames before sending files.':
        'Uma chamada agrupa uma versão. O crossbind rejeita versões diferentes e nomes de arquivo em conflito antes de enviar arquivos.',
    '`files` contains each file’s path, form, architecture and product. `product` at the call level contains the facts shared by the whole group.':
        '`files` contém o caminho, a forma, a arquitetura e o produto de cada arquivo. `product` no nível da chamada contém os dados que o grupo inteiro compartilha.',
    'A packager': 'Um empacotador',
    'Declare `packager.from` as a map of platforms to input forms. `makes` names the resulting form. The `make` callback receives the file, platform, architecture, product and work directory and returns the files it produced. An installer is one use of a packager.':
        'Declare `packager.from` como um mapa de plataformas para formas de entrada. `makes` indica a forma resultante. O callback `make` recebe o arquivo, a plataforma, a arquitetura, o produto e o diretório de trabalho e retorna os arquivos que produziu. Um instalador é um uso de um empacotador.',
    'Extension commands': 'Comandos de extensão',
    'An extension named `notes` exposes that command as `crossbind notes open todo.md --theme dark`. Missing arguments, extra words and unknown options stop the command.':
        'Uma extensão chamada `notes` expõe esse comando como `crossbind notes open todo.md --theme dark`. Argumentos ausentes, palavras a mais e opções desconhecidas interrompem o comando.',
    "With `platform: true` the command works for one platform, which `-p` names. `run` also gets `output(name)`, a release of one of the project’s outputs: `await output('app')` gives its `product`, the facts a publisher gets, and `page()`, which builds its page and resolves to the folder.":
        "Com `platform: true`, o comando trabalha para uma plataforma, a que `-p` indica. `run` também recebe `output(name)`, uma compilação de release de uma das saídas do projeto: `await output('app')` dá o `product` dela, os dados que um publicador recebe, e `page()`, que compila a página dela e devolve a pasta.",
    'Settings and keys': 'Configurações e chaves',
    'A setting declares `help` and may supply a default or mark a path or secret. Use `keys` to describe how to create or import a key. The core saves declared settings and puts secrets in the system keychain when available. See [crossbind config](/reference/cli/config/).':
        'Uma configuração declara `help` e pode fornecer um padrão ou marcar um caminho ou um segredo. Use `keys` para descrever como criar ou importar uma chave. O núcleo salva as configurações declaradas e coloca os segredos no chaveiro do sistema quando ele está disponível. Veja [crossbind config](/reference/cli/config/).',
    Installers: 'Instaladores',
};
