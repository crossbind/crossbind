// The reference's "crossbind app" page (src/reference/pages/cli/app.js) in Brazilian Portuguese, keyed by its English.
export default {
    "VR previews in crossbind Lab":
        "Prévias de RV no crossbind Lab",
    "In hybrid builds, **Open in window** blocks `openxr.*` calls. **Open with VR** allows only the verified project to make those calls while its preview is open. After `session.end()` the project can start another session. After pressing Back in VR, reopen the project from Lab to grant access again.":
        "Nos builds híbridos, **Abrir em janela** bloqueia as chamadas a `openxr.*`. Com **Abrir com RV**, apenas o projeto verificado pode fazer essas chamadas enquanto a prévia estiver aberta. Depois de `session.end()`, o projeto pode iniciar outra sessão. Se você pressionar Voltar na RV, reabra o projeto pelo Lab para conceder acesso de novo.",
    "Override Lab detection with `window`, `vr` or `hybrid`.":
        "Substitua a detecção do Lab por `window`, `vr` ou `hybrid`.",
    'Add this option to `app preview --web --snapshot <id>` to print a private browser link. The recipient needs their own project key with `snapshots:read` permission. The browser displays the offline web build in a sandbox. For the local simulator, omit `--link`.':
        'Adicione esta opção a `app preview --web --snapshot <id>` para exibir um link privado. Quem abrir o link precisará de uma chave de projeto própria com a permissão `snapshots:read`. O navegador mostra a versão web offline em um ambiente isolado. Para usar o simulador local, omita `--link`.',
    'Use `crossbind app preview --web` or `crossbind app dev --web` to simulate native controls in a browser without signing in. It uses the web build on 127.0.0.1 and excludes `--cloud` and `--remove`. Check appearance and system features with `app dev`.':
        'Use `crossbind app preview --web` ou `crossbind app dev --web` para simular controles nativos no navegador sem fazer login. O comando serve a versão web em 127.0.0.1 e não aceita `--cloud` nem `--remove`. Confira a aparência e os recursos do sistema com `app dev`.',
    'With `app preview --web`, open a trusted build from `crossbind cloud previews`. You need `snapshots:read` access. The build must work offline with `index.html` at the root. The CLI serves it from memory on a fresh local port. Omit `--host` and `--port`.':
        'Com `app preview --web`, abra uma versão confiável da lista de `crossbind cloud previews`. Você precisa da permissão `snapshots:read`. A versão deve funcionar offline e ter `index.html` na raiz. A CLI a serve a partir da memória em uma nova porta local. Omita `--host` e `--port`.',
    'For `--snapshot`, supply both IDs or set `CROSSBIND_WORKSPACE` and `CROSSBIND_PROJECT`.':
        'Para `--snapshot`, informe os dois IDs ou defina `CROSSBIND_WORKSPACE` e `CROSSBIND_PROJECT`.',
    'Upload the directory saved by `--stage-package` without rebuilding. Specify one store and platform.':
        'Envie o diretório salvo com `--stage-package` sem recompilar. Indique uma única loja e uma única plataforma.',
    'Stop `release` if the latest tested build has a different number. Send Google Play listing changes separately with `store --send`.':
        'Se a última compilação testada tiver outro número, `release` para. Envie as alterações na ficha do Google Play separadamente com `store --send`.',
    'Use `store` to check this build in Google Play production or App Store review.':
        'Use `store` para verificar o estado da compilação em produção no Google Play ou em análise na App Store.',
    'crossbind app': 'crossbind app',
    app: 'app',
    'Run an app during development or share a preview.':
        'Execute um app durante o desenvolvimento ou compartilhe uma pré-visualização.',
    "Run an app during development or share a preview. Install [the app extension](/guide/apps/) and select `output: 'app'`. Linux, Windows and Android builds use Docker by default. Build a distributable app with [crossbind build](/reference/cli/build/).":
        "Execute um app durante o desenvolvimento ou compartilhe uma pré-visualização. Instale [a extensão de app](/guide/apps/) e selecione `output: 'app'`. As compilações de Linux, Windows e Android usam o Docker por padrão. Compile um app distribuível com [crossbind build](/reference/cli/build/).",
    Commands: 'Comandos',
    'Serve the page, open the app and watch for changes. A failed rebuild keeps the last working version open.':
        'Serve a página, abre o app e acompanha as mudanças. Uma recompilação que falha mantém aberta a última versão que funcionava.',
    'Build the project that `crossbind build -p ios` or `-p android` wrote and open the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page console appears in the terminal, and the command ends when the app ends.':
        'Compila o projeto que `crossbind build -p ios` ou `-p android` escreveu e abre o app no Simulator do iOS, em um iPhone ou iPad com `-a device` ou no dispositivo Android conectado, com a própria página e sem servidor de desenvolvimento. O console da página aparece no terminal, e o comando termina quando o app termina.',
    'Run `crossbind app preview` to open a preview in the crossbind app. Use `--cloud` for a cloud preview.':
        'Execute `crossbind app preview` para abrir uma pré-visualização no app do crossbind. Use `--cloud` para uma pré-visualização na nuvem.',
    'List the key types. Use `crossbind key create <name>` to generate a key.':
        'Lista os tipos de chave. Use `crossbind key create <name>` para gerar uma chave.',
    'Build, package and send files to the selected stores. List store names separated by commas. A store receives each group of files in one call with a single version.':
        'Compila, empacota e envia arquivos para as lojas selecionadas. Liste os nomes das lojas separados por vírgulas. Uma loja recebe cada grupo de arquivos em uma única chamada com uma única versão.',
    'Release the pending version in the selected stores. A store must provide a release action. `crossbind release app-store` sends the newest TestFlight build to App Review. `crossbind release microsoft-store` sends the submission to certification.':
        'Lança a versão pendente nas lojas selecionadas. A loja precisa oferecer uma ação de lançamento. `crossbind release app-store` envia a compilação mais recente do TestFlight para o App Review. `crossbind release microsoft-store` envia o envio para certificação.',
    "Build and sign an update of the app's page for one platform. Installed apps get it from the `pageUrl` of `updater()`.":
        'Compila e assina uma atualização da página do app para uma plataforma. Os apps instalados a recebem da `pageUrl` de `updater()`.',
    'Upload the updates that `updater build` made to the bucket that `uploadTo` of `updater()` names.':
        'Envia as atualizações criadas pelo `updater build` para o bucket que `uploadTo` informa em `updater()`.',
    'Prepare a store page. Use `--send` to submit it.': 'Prepara a página de uma loja. Use `--send` para enviá-la.',
    Options: 'Opções',
    'Choose platforms, separated by commas. `host` selects this machine.':
        'Escolha as plataformas, separadas por vírgulas. `host` seleciona esta máquina.',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        'Escolha uma ou mais saídas. Use `-o app` para selecionar o app quando outra saída produz a mesma forma.',
    'Choose architectures, such as `arm64` or `x64`.': 'Escolha as arquiteturas, como `arm64` ou `x64`.',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        'Escolha `st` para código de uma única thread ou `mt` para código multithread quando a saída aceita os dois.',
    'Choose a connected iPhone or iPad by name when several are connected. Use `-a device` for a physical iOS device.':
        'Escolha pelo nome um iPhone ou iPad conectado quando houver vários conectados. Use `-a device` para um dispositivo iOS físico.',
    'Choose the host for the development or preview server.':
        'Escolha o host do servidor de desenvolvimento ou de pré-visualização.',
    'Choose its port.': 'Escolha a porta dele.',
    'Remove a preview.': 'Remova uma pré-visualização.',
    'Use crossbind cloud for a preview.': 'Use o crossbind cloud para uma pré-visualização.',
    'Select the Google Play track on upload, for example `internal`.':
        'Selecione a faixa do Google Play no envio, por exemplo `internal`.',
    'Select the testing channel on upload: `edge`, `beta` or `candidate` in the Snap Store, `alpha`, `beta`, `rc` or one of your own in the Meta Horizon Store.':
        'Selecione o canal de teste no envio: `edge`, `beta` ou `candidate` na Snap Store; `alpha`, `beta`, `rc` ou um seu na Meta Horizon Store.',
    'Limit the release where the store supports a staged rollout. For example, `--rollout 10%` requests ten percent.':
        'Limite o lançamento onde a loja aceita um lançamento gradual. Por exemplo, `--rollout 10%` pede dez por cento.',
    'Send the store page.': 'Envie a página da loja.',
    'Open an app that `app open` built earlier instead of building it again.':
        'Abra um app que o `app open` compilou antes, sem compilá-lo de novo.',
    'Require this app id. If the app has another, nothing is installed or removed.':
        'Exija que o app tenha este ID. Se ele tiver outro, nada é instalado nem removido.',
    'Remove the app and its data before installing it.':
        'Remova o app e os dados dele antes de instalá-lo.',
    "Write the app's id, the device and the app's path to this file once the app is open.":
        'Escreva o ID do app, o dispositivo e o caminho do app neste arquivo quando o app abrir.',
    'Page tool': 'Ferramenta da página',
    "crossbind chooses the page tool from the config files in the project root. If it finds more than one, set `page` to the tool name, for example `page: 'webpack'`. To select Rspack or Rolldown, include its config file.":
        "O crossbind escolhe a ferramenta da página pelos arquivos de configuração na raiz do projeto. Se encontrar mais de um, defina `page` com o nome da ferramenta, por exemplo `page: 'webpack'`. Para selecionar o Rspack ou o Rolldown, inclua o arquivo de configuração dele.",
    Tool: 'Ferramenta',
    Rolldown: 'Rolldown',
    "For a custom script, set `page` to the command and its arguments, for example `page: ['node', 'build.mjs']` for esbuild or `page: ['bun', 'build.ts']` for Bun. For scripts, Rollup and Rolldown, crossbind serves the page itself and reruns the command on edits.":
        "Para um script próprio, defina `page` com o comando e os argumentos dele, por exemplo `page: ['node', 'build.mjs']` para o esbuild ou `page: ['bun', 'build.ts']` para o Bun. Para scripts, Rollup e Rolldown, o crossbind serve a página por conta própria e executa o comando de novo a cada edição.",
    "Pass page arguments after `--`. If the page and app folders overlap, set `outDir: 'release'` in crossbind.config.js and keep the page in `dist`.":
        "Passe os argumentos da página depois de `--`. Se as pastas da página e do app se sobrepuserem, defina `outDir: 'release'` no crossbind.config.js e mantenha a página em `dist`.",
};
