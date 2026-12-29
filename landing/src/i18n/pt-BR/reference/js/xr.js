export default {
    "On Android, `quest()` opens a window and `openxr()` starts in VR. To [combine them](/guide/virtual-reality/#hybrid), use `quest({ hybrid: true })` with `openxr()`. Only the Lab host uses `openxr({ preview: true })` to allow calls from the `project-xr` role.":
        "No Android, `quest()` abre uma janela e `openxr()` inicia o app em RV. Para [combinar os dois modos](/guide/virtual-reality/#hybrid), use `quest({ hybrid: true })` com `openxr()`. Somente o host do Lab usa `openxr({ preview: true })` para permitir chamadas da função `project-xr`.",
    "@crossbind/extension-xr": "@crossbind/extension-xr",
    "JavaScript and React scenes for WebXR and OpenXR.": "Cenas em JavaScript e React para WebXR e OpenXR.",
    "XR.start()": "XR.start()",
    "The default mode is `immersive-vr`. The [examples](/guide/virtual-reality/) use WebXR in the browser and OpenXR in the app. Preview and frame callbacks are web only. Each subscription returns a function to unsubscribe.":
        "O modo padrão é `immersive-vr`. Os [exemplos](/guide/virtual-reality/) usam WebXR no navegador e OpenXR no app. A prévia e os callbacks por quadro só estão disponíveis na web. Cada inscrição retorna uma função para cancelá-la.",
    "OpenXR": "OpenXR",
    "In native apps, enable optional features at build time and request them again at startup. Both default to false. Support depends on the device and runtime. WebXR can request hand tracking only.":
        "Em apps nativos, ative os recursos opcionais durante o build e solicite-os de novo na inicialização. Ambos vêm desativados. O suporte depende do dispositivo e do runtime. O WebXR só pode solicitar o rastreamento das mãos.",
    "Native `startSimulation()` follows the page clock while the headset draws independently. `XR.start()` can fail after a successful probe. On Android, pausing ends the session. Start a new one on resume. A hybrid app keeps its session through a pause. Returning to the window ends it.":
        "Em apps nativos, `startSimulation()` segue o relógio da página enquanto o headset renderiza de forma independente. `XR.start()` pode falhar mesmo após uma verificação bem-sucedida. No Android, pausar o app encerra a sessão. Ao retomar, inicie outra. Um app híbrido mantém a sessão durante a pausa. Voltar à janela a encerra.",
    "Scene": "Scene",
    "Use metres and XYZ rotations in radians. Replace a vector to update it. A scene takes one sky and up to 1,024 objects with unique IDs. Keep labels on one line, up to 256 characters each. Native text takes up to 4,096 printable ASCII characters per scene.":
        "Use metros e rotações XYZ em radianos. Substitua um vetor para atualizá-lo. Uma cena comporta um céu e até 1.024 objetos com IDs exclusivos. Limite cada rótulo a uma linha de até 256 caracteres. O texto nativo aceita até 4.096 caracteres ASCII imprimíveis por cena.",
    "React": "React",
    "The button starts and ends the session. Unmounting ends it too. Set `autoStart` for preview or an explicit native backend. WebXR requires a gesture.":
        "O botão inicia e encerra a sessão. Desmontar o componente também encerra a sessão. Use `autoStart` na prévia ou ao escolher explicitamente o backend nativo. O WebXR exige um gesto do usuário.",
    "Godot / OpenXR": "Godot / OpenXR",
    "Enable the crossbind plugin, OpenXR and XR shaders. Android uses a Gradle preset and an ARM64 APK, or an app bundle for Google Play. XR on Android requires Godot 4.6 or later. Quest and Pico can share one APK. For vendor features, install OpenXR Vendors and choose one vendor per preset.":
        "Ative o plugin do crossbind, o OpenXR e os shaders de XR. O Android usa uma predefinição do Gradle e um APK ARM64, ou um app bundle para o Google Play. A XR no Android requer o Godot 4.6 ou posterior. Quest e Pico podem compartilhar um APK. Para usar recursos específicos do fabricante, instale o OpenXR Vendors e escolha um fabricante por predefinição.",
    "`devices` takes `quest`, `pico`, `androidxr` and `steamvr`, and has all of them by default. On Android XR, `passthrough: true` needs no setting in `project.godot`: the game turns passthrough on with `environment_blend_mode`.":
        "`devices` aceita `quest`, `pico`, `androidxr` e `steamvr`, e contém todos por padrão. No Android XR, `passthrough: true` não precisa de nenhuma configuração no `project.godot`: o jogo ativa o passthrough com `environment_blend_mode`.",
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'Consulte as [opções de exportação do Godot](/reference/config/crossbind-config/#godot).',
    "The Android app targets SDK 34, the only level Meta's store takes for VR apps. With `handTracking: true`, it also declares support for Meta VR Glasses, whose controllers are sold separately.":
        "O app Android tem como alvo o SDK 34, o único nível que a loja da Meta aceita para apps de VR. Com `handTracking: true`, ele também declara suporte aos Meta VR Glasses, cujos controles são vendidos separadamente.",
    "In a Quest preset, an empty Target SDK becomes 34, the only level Meta's store takes for VR apps. A level you set stays.":
        "Em uma predefinição do Quest, um Target SDK vazio passa a ser 34, o único nível que a loja da Meta aceita para apps de VR. Um nível definido por você é mantido.",
};
