// The reference's "login, logout, usage and account" page (src/reference/pages/cli/account.js) in Brazilian Portuguese, keyed by its English.
export default {
    'login, logout, usage and account': 'login, logout, usage e account',
    account: 'account',
    'The commands of your crossbind cloud account.': 'Os comandos da sua conta na nuvem do crossbind.',
    'Sign in to crossbind cloud, see what you used, sign out, and delete the account.':
        'Entre na nuvem do crossbind, veja o que você usou, saia e exclua a conta.',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'Entra no crossbind cloud: digite o código impresso em crossbind.dev/device, conectado lá com a Apple, o Google ou o GitHub, e depois digite o número que a página mostra; por isso, precisa de um terminal. O token fica guardado em `~/.crossbind/credentials.json`.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'Esquece e revoga o token desta máquina. `--all` revoga os tokens de todas as máquinas conectadas à conta.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'O tempo de compilação na nuvem deste mês por imagem e quanto resta, e as compilações do playground que restam hoje.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'Exclui a conta e desconecta todas as máquinas. Sem `--yes`, não exclui nada.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'Eles falam com `CLOUD_URL`: `https://api.crossbind.dev`, a menos que `~/.crossbind/config.json` ou `CROSSBIND_CLOUD_URL` indique outro. Limites e o que a nuvem guarda: [Compilações remotas](/guide/remote-builds/#cloud).',
    "List workspaces, view usage and list or create projects.":
        "Liste espaços de trabalho, consulte o uso e liste ou crie projetos.",
    "Build a Playground JSON file, list builds and read logs or results. Reuse the same key for retries.":
        "Compile um JSON do Playground, liste builds e leia logs ou resultados. Reutilize a chave ao tentar novamente.",
    "List shared previews or upload a web build for project members.":
        "Liste prévias compartilhadas ou envie um build web para os membros do projeto.",
    "Select the workspace and project. For CI, set `CROSSBIND_API_KEY` or grant a GitHub Actions workflow `id-token: write` and set `CROSSBIND_OIDC_GRANT`.":
        "Selecione espaço e projeto. Para CI defina `CROSSBIND_API_KEY` ou conceda `id-token: write` ao fluxo do GitHub Actions e defina `CROSSBIND_OIDC_GRANT`.",
    'Limits of an upload': 'Limites de um envio',
    'At most 50 MB and 500 files, with `index.html` at the root.':
        'No máximo 50 MB e 500 arquivos, com `index.html` na raiz.',
    'Each upload stays for 30 days. Your next upload to the same project replaces it.':
        'Cada envio fica guardado por 30 dias. Seu próximo envio ao mesmo projeto o substitui.',
    'An account keeps ten uploads at a time, those of `crossbind app preview --cloud` included.':
        'Uma conta guarda dez envios ao mesmo tempo, incluindo os de `crossbind app preview --cloud`.',
    'Every member of the workspace can open them. A viewer cannot upload.':
        'Todos os membros do espaço de trabalho podem abri-los. Quem só tem permissão de leitura (viewer) não pode enviar nada.',
};
