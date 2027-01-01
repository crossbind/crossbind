export default {
    "Virtual reality": "Realidade virtual",
    "Run a VR scene in a browser, a native app or Godot.":
        "Execute uma cena de RV no navegador, em um app nativo ou no Godot.",
    "Run the [Three.js example](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) from the repository root. Select a bar to start a wave. Try `?view=react` for the JSX version.":
        "Execute o [exemplo com Three.js](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) na raiz do repositório. Selecione uma barra para iniciar uma onda. Experimente `?view=react` para ver a versão em JSX.",
    "Check the [GitHub release]({release}) for `Crossbind-Quest-Pico-Test.zip` (two Android APKs) or `Crossbind-VR.zip` (all examples). The APKs use test keys.":
        "Procure `Crossbind-Quest-Pico-Test.zip` (dois APKs para Android) ou `Crossbind-VR.zip` (todos os exemplos) na [versão do GitHub]({release}). Os APKs são assinados com chaves de teste.",
    "WebXR": "WebXR",
    "Serve the page over HTTPS. In a headset browser, start VR directly from a click. On a desktop without a headset, use the preview. Select the orange cube to turn it green.":
        "Sirva a página por HTTPS. No navegador do headset, inicie a RV diretamente no evento de clique. Em um computador sem headset, use a prévia. Selecione o cubo laranja para deixá-lo verde.",
    "Android / Windows": "Android / Windows",
    "In [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), pull the trigger to light each cube. Set `VITE_XR_FEATURES=1` to try hand tracking and passthrough.":
        "Em [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), aperte o gatilho para iluminar cada cubo. Defina `VITE_XR_FEATURES=1` para testar o rastreamento das mãos e a visualização do ambiente.",
    "In a [crossbind app](/guide/apps/), add the native OpenXR extension. Wait for `initNative()` before starting the [scene](/reference/js/xr/). Check head tracking, selection and exit on a headset with an active OpenXR runtime.":
        "Adicione a extensão nativa do OpenXR a um [app crossbind](/guide/apps/). Aguarde a conclusão de `initNative()` antes de iniciar a [cena](/reference/js/xr/). Verifique o rastreamento da cabeça, a seleção e a saída em um headset com um runtime OpenXR ativo.",
    "An app in a window on Quest":
        "Um app em uma janela no Quest",
    "Quest shows an Android app in a window that its user moves and resizes. Add the extension to a [crossbind app](/guide/apps/). The same APK still runs on phones:":
        "O Quest mostra um app Android em uma janela que o usuário move e redimensiona. Adicione a extensão a um [app crossbind](/guide/apps/). O mesmo APK continua funcionando em celulares:",
    "The window opens at 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` sets another size and the least it shrinks to. A window is 320 to 1600 dp wide and 500 to 960 dp high. Check the page at 800 × 500 dp too, the size Meta VR Glasses open the default window at.":
        "A janela abre em 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` define outro tamanho e o menor a que ela encolhe. Uma janela tem de 320 a 1600 dp de largura e de 500 a 960 dp de altura. Confira a página também em 800 × 500 dp, o tamanho em que os Meta VR Glasses abrem a janela padrão.",
    "On Quest 3, Quest 3S and Meta VR Glasses, `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` gives the page a camera that shows the room. A request that names no direction gets the front camera, which shows the user's avatar.":
        "No Quest 3, no Quest 3S e nos Meta VR Glasses, `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` dá à página uma câmera que mostra a sala. Um pedido sem direção recebe a câmera frontal, que mostra o avatar do usuário.",
    "On Quest, extensions that depend on Google services, including `admob`, `firebase-messaging` and `in-app-review`, do not work. The build warns about permissions that Meta’s store prohibits.":
        "No Quest, extensões que dependem dos serviços do Google, como `admob`, `firebase-messaging` e `in-app-review`, não funcionam. O build avisa sobre permissões proibidas pela loja da Meta.",
    "Enter VR from a Quest window":
        "Entrar na RV a partir de uma janela do Quest",
    "This Android APK opens in a 2D window. If `XR.isSupported()` succeeds, let the user click a button to call `XR.start()`. Selecting the cube calls `session.end()`. Both that action and the system Back button return to the same window.":
        "Este APK Android abre em uma janela 2D. Se `XR.isSupported()` indicar suporte, ative um botão que chame `XR.start()` ao ser clicado. Selecionar o cubo chama `session.end()`. Tanto essa ação quanto o botão Voltar do sistema levam à mesma janela.",
    "On a supported headset with a hybrid build of crossbind Lab, try **Playground → Light grid → Enter VR** even with Projects off. To test your own page, run `npx crossbind app preview` and choose **Open with VR** in [Projects](/reference/cli/app/#lab-xr). Your page still needs to call `XR.start()`.":
        "Em um headset compatível com um build híbrido do crossbind Lab, experimente **Playground → Grade de luzes → Entrar na RV** mesmo com a seção “Projetos” desativada. Para testar sua página, execute `npx crossbind app preview` e escolha **Abrir com RV** em [Projetos](/reference/cli/app/#lab-xr). A própria página precisa chamar `XR.start()`.",
    'To publish the app, follow [Meta Horizon Store](/guide/meta-horizon-store/).':
        'Para publicar o app, siga a página [Meta Horizon Store](/guide/meta-horizon-store/).',
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "Para o [exemplo com Godot](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), instale o Docker, o Godot 4.8 e os modelos de exportação correspondentes. Para Quest ou Pico, configure o SDK do Android e o JDK 17 no Godot. Para SteamVR, compile para Windows ou Linux.",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "Primeiro, compile a GDExtension do editor com `addonOnly` e exporte o jogo. Alterne os gatilhos esquerdo e direito para aumentar a pontuação.",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "Consulte as [configurações do OpenXR](/reference/js/xr/#godot) para usar o rastreamento das mãos e a visualização do ambiente real.",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "Com um headset conectado por USB, `godot open` instala e abre a última compilação para Android e mostra o log dela, com a taxa de quadros em um Quest. Sem headset, um Mac com Apple silicon executa o projeto no [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), que você mesmo instala. Ele mostra a cena e os controles, não a taxa de quadros de um headset.",
    "While you work on the game, `godot dev` keeps it open on the headset and shows each edit as you save it. The [Godot extension](/extensions/godot/) says which edits restart the scene or the game:":
        "Enquanto você trabalha no jogo, `godot dev` o mantém aberto no headset e mostra cada mudança assim que você a salva. A [extensão do Godot](/extensions/godot/) explica quais mudanças reiniciam a cena ou o jogo:",
    "**Record session** in the simulator's header saves what your head, hands and buttons did. With `--replay`, the same moves test the game after each change. The command fails if the game logs an error, as `push_error()` does, if it crashes, or if it no longer has an action of the recording:":
        "**Record session**, no cabeçalho do simulador, salva o que sua cabeça, suas mãos e os botões fizeram. Com `--replay`, os mesmos movimentos testam o jogo depois de cada mudança. O comando falha se o jogo registrar um erro, como faz `push_error()`, se ele travar e fechar ou se não tiver mais uma ação da gravação:",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.":
        "Para compilar o Pulse para um dispositivo específico, instale [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) no projeto e execute `pnpm run build:android` com `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` ou `PULSE_DEVICE=androidxr`.",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot's Mobile renderer. crossbind raises the export's minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "Para headsets Android XR, informe `androidxr` em `devices`. O Google pede Godot 4.6.2 e OpenXR Vendors 5.1 ou posteriores, e recomenda o renderizador Mobile do Godot. O crossbind sobe o SDK mínimo da exportação para 34, como o Google pede. No Play Console, adicione Android XR em Test and release > Advanced settings > Form factors. O [Google Play](/guide/google-play/) passa a receber o jogo em uma faixa de teste própria, e uma publicação o lança só no Android XR:",
    "For Steam Frame, add a Linux export preset with the architecture `arm64` in Godot. A Linux build without `-a arm64` stays x64:":
        "Para o Steam Frame, adicione no Godot um preset de exportação para Linux com a arquitetura `arm64`. Uma compilação para Linux sem `-a arm64` continua x64:",
    'Share a Godot game': 'Compartilhar um jogo do Godot',
    '`godot preview` writes the game as a preview that opens in VR in crossbind Lab. The players install no APK of the game. They need a build of Lab [with Godot in it](https://github.com/crossbind/crossbind/tree/main/app#with-godot), which the stores do not have yet. See [what a preview takes](/reference/cli/godot/#preview) first.':
        '`godot preview` grava o jogo como uma pré-visualização que abre em RV no crossbind Lab. Os jogadores não instalam nenhum APK do jogo. Eles precisam de um build do Lab [que inclua o Godot](https://github.com/crossbind/crossbind/tree/main/app#with-godot), ainda não disponível nas lojas. Veja antes [o que uma pré-visualização exige](/reference/cli/godot/#preview).',
    'Create an organization in [crossbind cloud](https://cloud.crossbind.dev/) and invite the players. `cloud workspaces` lists its ID, and `cloud create` prints the ID of the project:':
        'Crie uma organização no [crossbind cloud](https://cloud.crossbind.dev/) e convide os jogadores. `cloud workspaces` mostra o ID dela, e `cloud create` imprime o ID do projeto:',
    'In Lab, each player signs in, chooses the organization in **Projects** and opens the game with **Open with VR**. To send a new version, run the last two commands again.':
        'No Lab, cada jogador faz login, escolhe a organização em **Projetos** e abre o jogo com **Abrir com RV**. Para enviar uma nova versão, execute de novo os dois últimos comandos.',
    "A game's scripts run with Lab's own permissions, so open only the games of people you trust. See the [limits of an upload](/reference/cli/account/#uploads).":
        'Os scripts de um jogo são executados com as permissões do Lab, então abra apenas jogos de pessoas em quem você confia. Veja também os [limites de um envio](/reference/cli/account/#uploads).',
};
