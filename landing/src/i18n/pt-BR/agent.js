// The /agent/ page (src/pages/agent.js) in Brazilian Portuguese, keyed by its English. Its code blocks, the prompt and AGENTS.md included, stay as written.
export default {
    'Set up a coding agent with one line, or install the crossbind skill yourself and verify it, or use the zero-install rule when a client cannot install skills.':
        'Configure um agente de programação com uma linha, ou instale a skill do crossbind por conta própria e verifique-a, ou use a regra sem instalação quando um cliente não consegue instalar skills.',
    "crossbind ships one portable skill for coding agents. It teaches the agent to check whether crossbind fits, inspect the project, pick the right integration or API reference, package native libraries and validate the build - using the agent's normal filesystem and terminal access.":
        'O crossbind inclui uma skill portátil para agentes de programação. Ela ensina o agente a verificar se o crossbind é adequado, inspecionar o projeto, escolher a integração ou a referência de API certa, empacotar bibliotecas nativas e validar a compilação, usando o acesso normal do agente ao sistema de arquivos e ao terminal.',
    'Install the skill': 'Instale a skill',
    'Paste this line into the agent: it installs the skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'Cole esta linha no agente: ela instala a skill, adiciona o crossbind ao projeto e verifica uma chamada a partir do JavaScript, seguindo [estas instruções](/agent/prompt.md).',
    'Or install the skill yourself with the Skills CLI:': 'Ou instale a skill por conta própria com a Skills CLI:',
    'Drop `--global` to install it into the current project only:':
        'Remova `--global` para instalá-la apenas no projeto atual:',
    'The installation contains no background server, client-specific plugin, slash-command layer or tool protocol. The agent reads files, edits the project and runs ordinary package-manager and `crossbind` commands within its existing permissions.':
        'A instalação não inclui nenhum servidor em segundo plano, plugin específico de cliente, camada de slash commands ou protocolo de ferramentas. O agente lê arquivos, edita o projeto e executa comandos comuns do gerenciador de pacotes e do `crossbind` dentro das permissões que já tem.',
    'What the skill does': 'O que a skill faz',
    'Decides whether crossbind is a good fit instead of recommending it unconditionally; it names simpler alternatives for Node-only addons, small Rust-only browser modules and problems that do not justify a native toolchain.':
        'Decide se o crossbind é uma boa escolha em vez de recomendá-lo incondicionalmente; aponta alternativas mais simples para addons só para Node, pequenos módulos de navegador só em Rust e problemas que não justificam uma toolchain nativa.',
    'Inspects the package manager, framework, target runtime, native sources and any existing crossbind configuration with a read-only inspector.':
        'Inspeciona o gerenciador de pacotes, o framework, o ambiente de execução alvo, o código-fonte nativo e qualquer configuração existente do crossbind com um inspetor somente leitura.',
    'Checks the generated library catalog before proposing a new wrapper - the same data as [Libraries](/extensions/#libraries).':
        'Consulta o catálogo de bibliotecas gerado antes de propor um novo wrapper: os mesmos dados de [Bibliotecas](/extensions/#libraries).',
    'Loads exactly the integration playbook or API reference the question needs.':
        'Carrega exatamente o playbook de integração ou a referência de API de que a pergunta precisa.',
    "Applies an idempotent change and validates it with the project's normal build and test commands when you ask for implementation.":
        'Aplica uma mudança idempotente e a valida com os comandos normais de compilação e teste do projeto quando você pede a implementação.',
    'Verify the installation': 'Verifique a instalação',
    'List installed skills and confirm `crossbind` appears:':
        'Liste as skills instaladas e confirme que `crossbind` aparece:',
    'Then ask a read-only question:': 'Depois faça uma pergunta que não mude nada:',
    'Inspect this project and tell me how you would add GDAL with crossbind. Do not edit anything yet.':
        'Inspecione este projeto e me diga como você adicionaria a GDAL com o crossbind. Não edite nada ainda.',
    'The agent inspects the project and identifies the framework, package manager, target runtime and native sources, citing evidence rather than guessing.':
        'O agente inspeciona o projeto e identifica o framework, o gerenciador de pacotes, o ambiente de execução alvo e o código-fonte nativo, citando evidências em vez de adivinhar.',
    'It finds `@crossbind/extension-gdal` in the catalog and loads the matching integration reference.':
        'Ele encontra `@crossbind/extension-gdal` no catálogo e carrega a referência de integração correspondente.',
    'It mentions production COOP/COEP headers only if a browser multithread build is relevant.':
        'Ele só menciona os cabeçalhos COOP/COEP de produção se uma compilação multithread para navegador for relevante.',
    'No dependency, config or source file changes.':
        'Nenhuma dependência, configuração ou arquivo de código-fonte muda.',
    'Three questions, each in a new session, show that it reaches the right reference:':
        'Três perguntas, cada uma em uma nova sessão, mostram que a skill chega à referência certa:',
    'You ask': 'Você pergunta',
    'It reaches': 'A skill consulta',
    'Add GDAL to my Vite application.': 'Adicione a GDAL ao meu app Vite.',
    'The Vite integration and `@crossbind/extension-gdal`': 'A integração com o Vite e `@crossbind/extension-gdal`',
    'How does OPFS persistence work?': 'Como funciona a persistência com OPFS?',
    'The files reference and `useWorker: true`': 'A referência de arquivos e `useWorker: true`',
    'I only need a Node native addon.': 'Só preciso de um addon nativo de Node.',
    'crossbind weighed against a plain Node-API addon': 'O crossbind comparado a um addon de Node-API comum',
    'If `npx skills list` does not show `crossbind`, install it again without `--global`, for a copy in the project, and restart the agent. If the skill lacks its references, update it: never write them by hand.':
        'Se `npx skills list` não mostrar `crossbind`, instale-a de novo sem `--global`, para ter uma cópia no projeto, e reinicie o agente. Se faltarem as referências da skill, atualize-a: nunca as escreva à mão.',
    'Without skill installation': 'Sem instalar a skill',
    "For clients that cannot install portable skills, add this rule to the project's `AGENTS.md`, `GEMINI.md`, Copilot instructions or equivalent file. It gives recognition and the essential constraints; the installable skill additionally carries the offline references, the library catalog and the inspector.":
        'Para clientes que não conseguem instalar skills portáteis, adicione esta regra ao `AGENTS.md`, ao `GEMINI.md`, às instruções do Copilot ou ao arquivo equivalente do projeto. Ela dá ao agente o reconhecimento e as restrições essenciais; a skill instalável também traz as referências offline, o catálogo de bibliotecas e o inspetor.',
    'What it runs': 'O que ela executa',
    '`crossbind build` and `crossbind licenses` - see [CLI](/reference/cli/).':
        '`crossbind build` e `crossbind licenses`: veja [CLI](/reference/cli/).',
    '`{create}` for applications and standalone libraries.': '`{create}` para apps e bibliotecas independentes.',
    "The project's own install, build and test commands.":
        'Os próprios comandos de instalação, compilação e teste do projeto.',
    'Inside the crossbind repository, `pnpm scaffold:port`, `pnpm doctor` and `pnpm check:native`.':
        'Dentro do repositório do crossbind, `pnpm scaffold:port`, `pnpm doctor` e `pnpm check:native`.',
    Sources: 'Fontes',
    "[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md) - routing, product-fit and safety rules; the skill's entry point.":
        '[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md) - regras de roteamento, de adequação do produto e de segurança; o ponto de entrada da skill.',
    '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md) - layout of the skill and how the reference bundle is generated.':
        '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md) - a estrutura da skill e como o pacote de referências é gerado.',
    '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md) - execution model and sources of truth.':
        '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md) - modelo de execução e fontes da verdade.',
    '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md) - the zero-install rule above.':
        '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md) - a regra sem instalação acima.',
    '[Quick start](/guide/quick-start/) - the same setup done by hand.':
        '[Início rápido](/guide/quick-start/) - a mesma configuração feita à mão.',
    'Agent setup': 'Configuração com um agente',
};
