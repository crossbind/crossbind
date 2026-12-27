// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Use HTTPS for `CROSSBIND_REMOTE_URL`. HTTP is allowed only on `localhost`, `127.0.0.1` and `[::1]`.':
        'Use HTTPS em `CROSSBIND_REMOTE_URL`. HTTP só é permitido em `localhost`, `127.0.0.1` e `[::1]`.',
    'Remote builds': 'Compilações remotas',
    'Run toolchain commands on crossbind cloud or on a server you operate.':
        'Execute os comandos do conjunto de ferramentas no crossbind cloud ou em um servidor que você administra.',
    'Run toolchain commands on crossbind cloud or on a server you operate. Crossbind cloud includes 60 build minutes a month per account. Select a runner in the environment or in [machine settings](/reference/cli/config/).':
        'Execute os comandos do conjunto de ferramentas no crossbind cloud ou em um servidor que você administra. O crossbind cloud inclui 60 minutos de compilação por mês por conta. Selecione um executor no ambiente ou nas [configurações locais](/reference/cli/config/).',
    'Where compilation runs': 'Onde a compilação roda',
    'Docker runs container steps by default. macOS and iOS steps that use Xcode still run on your Mac. A runner changes where a tool runs and leaves the project’s outputs in the usual folder.':
        'O Docker executa as etapas em contêiner por padrão. As etapas de macOS e iOS que usam o Xcode continuam rodando no seu Mac. Um executor muda onde uma ferramenta roda e deixa as saídas do projeto na pasta de sempre.',
    'Crossbind cloud': 'Crossbind cloud',
    'Use `CROSSBIND_CLOUD_TOKEN` for a cloud token in CI. Keep it in the job’s secret settings.':
        'Use `CROSSBIND_CLOUD_TOKEN` para um token da nuvem na CI. Guarde-o nas configurações de segredos do job.',
    'Your own server': 'Seu próprio servidor',
    'Keep the token generated at startup. For a hosted service, [crossbind remote init](/reference/cli/runner/) writes deployment files. Set `CROSSBIND_REMOTE_URL` to the server address and `CROSSBIND_REMOTE_TOKEN` to its token. For several servers, supply comma-separated addresses and tokens in matching order. Give each server its own token.':
        'Guarde o token gerado na inicialização. Para um serviço hospedado, o [crossbind remote init](/reference/cli/runner/) escreve os arquivos de implantação. Defina `CROSSBIND_REMOTE_URL` com o endereço do servidor e `CROSSBIND_REMOTE_TOKEN` com o token dele. Para vários servidores, informe endereços e tokens separados por vírgulas na mesma ordem. Dê a cada servidor o próprio token.',
    'Reuse a local container': 'Reutilizar um contêiner local',
    '[docker-exec](/reference/cli/docker/) reuses a container in the workspace. Deleting it also interrupts any other projects currently using it.':
        'O [docker-exec](/reference/cli/docker/) reutiliza um contêiner no workspace. Excluí-lo também interrompe outros projetos que o estejam usando.',
    'What travels': 'O que trafega',
    'A remote build sends what its steps read: from the workspace, the source, header, build and output folders of the project and its dependencies, and the package that holds each file a command names; from outside the workspace, each package linked in, whole. JavaScript and TypeScript files, `node_modules`, `.git` and credential files such as `.env`, `.npmrc` and `.netrc` stay on the machine. Keep other private files out of those folders, and use a runner you trust.':
        'Uma compilação remota envia o que as etapas dela leem: do workspace, as pastas de código-fonte, de cabeçalhos, de compilação e de saída do projeto e das dependências dele, e o pacote que contém cada arquivo que um comando nomeia; de fora do workspace, cada pacote vinculado, inteiro. Arquivos JavaScript e TypeScript, `node_modules`, `.git` e arquivos de credenciais como `.env`, `.npmrc` e `.netrc` ficam na máquina. Mantenha outros arquivos privados fora dessas pastas e use um executor confiável.',
    'See [runner limits](/reference/cli/runner/#limits) for image versions, concurrency and file transfers.':
        'Veja os [limites do executor](/reference/cli/runner/#limits) para versões de imagem, concorrência e transferências de arquivos.',
};
