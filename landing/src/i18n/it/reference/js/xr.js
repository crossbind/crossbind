export default {
    "On Android, `quest()` opens a window and `openxr()` starts in VR. To [combine them](/guide/virtual-reality/#hybrid), use `quest({ hybrid: true })` with `openxr()`. Only the Lab host uses `openxr({ preview: true })` to allow calls from the `project-xr` role.":
        "Su Android, `quest()` apre una finestra e `openxr()` avvia la modalità VR. Per [combinare le due modalità](/guide/virtual-reality/#hybrid), usa `quest({ hybrid: true })` con `openxr()`. Solo l’host di Lab usa `openxr({ preview: true })` per consentire le chiamate dal ruolo `project-xr`.",
    "@crossbind/extension-xr": "@crossbind/extension-xr",
    "JavaScript and React scenes for WebXR and OpenXR.": "Scene JavaScript e React per WebXR e OpenXR.",
    "XR.start()": "XR.start()",
    "The default mode is `immersive-vr`. The [examples](/guide/virtual-reality/) use WebXR in the browser and OpenXR in the app. Preview and frame callbacks are web only. Each subscription returns a function to unsubscribe.":
        "La modalità predefinita è `immersive-vr`. Gli [esempi](/guide/virtual-reality/) usano WebXR nel browser e OpenXR nell’app. L’anteprima e le callback per ogni fotogramma sono disponibili solo sul web. Ogni sottoscrizione restituisce una funzione per annullarla.",
    "OpenXR": "OpenXR",
    "In native apps, enable optional features at build time and request them again at startup. Both default to false. Support depends on the device and runtime. WebXR can request hand tracking only.":
        "Nelle app native abilita le funzionalità facoltative durante la build e richiedile di nuovo all’avvio. Entrambe sono disattivate per impostazione predefinita. Il supporto dipende dal dispositivo e dal runtime. WebXR può richiedere solo il tracciamento delle mani.",
    "Native `startSimulation()` follows the page clock while the headset draws independently. `XR.start()` can fail after a successful probe. On Android, pausing ends the session. Start a new one on resume. A hybrid app keeps its session through a pause. Returning to the window ends it.":
        "Nelle app native `startSimulation()` segue il tempo della pagina, mentre il visore gestisce il rendering in autonomia. `XR.start()` può fallire anche dopo una verifica positiva. Su Android, la pausa termina la sessione. Avviane una nuova alla ripresa. Un’app ibrida mantiene la sessione durante la pausa. Tornare alla finestra la termina.",
    "Scene": "Scene",
    "Use metres and XYZ rotations in radians. Replace a vector to update it. A scene takes one sky and up to 1,024 objects with unique IDs. Keep labels on one line, up to 256 characters each. Native text takes up to 4,096 printable ASCII characters per scene.":
        "Usa i metri e indica le rotazioni XYZ in radianti. Per aggiornare un vettore, sostituiscilo. Una scena può contenere un cielo e fino a 1.024 oggetti con ID univoci. Limita ogni etichetta a una sola riga di 256 caratteri al massimo. Il testo nativo può contenere fino a 4.096 caratteri ASCII stampabili per scena.",
    "React": "React",
    "The button starts and ends the session. Unmounting ends it too. Set `autoStart` for preview or an explicit native backend. WebXR requires a gesture.":
        "Il pulsante avvia e termina la sessione. Anche lo smontaggio del componente la termina. Usa `autoStart` per l’anteprima o quando scegli esplicitamente il backend nativo. WebXR richiede un gesto dell’utente.",
    "Godot / OpenXR": "Godot / OpenXR",
    "Enable the crossbind plugin, OpenXR and XR shaders. Android uses a Gradle preset and an ARM64 APK, or an app bundle for Google Play. XR on Android requires Godot 4.6 or later. Quest and Pico can share one APK. For vendor features, install OpenXR Vendors and choose one vendor per preset.":
        "Abilita il plugin crossbind, OpenXR e gli shader XR. Android usa un preset Gradle e un APK ARM64, o un app bundle per Google Play. La XR su Android richiede Godot 4.6 o versioni successive. Quest e Pico possono condividere lo stesso APK. Per le funzioni specifiche del produttore, installa OpenXR Vendors e seleziona un produttore per preset.",
    "`devices` takes `quest`, `pico`, `androidxr` and `steamvr`, and has all of them by default. On Android XR, `passthrough: true` needs no setting in `project.godot`: the game turns passthrough on with `environment_blend_mode`.":
        "`devices` accetta `quest`, `pico`, `androidxr` e `steamvr`, e per impostazione predefinita li contiene tutti. Su Android XR, `passthrough: true` non richiede impostazioni in `project.godot`: il gioco attiva il passthrough con `environment_blend_mode`.",
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'Vedi le [opzioni di esportazione di Godot](/reference/config/crossbind-config/#godot).',
    "The Android app targets SDK 34, the only level Meta's store takes for VR apps. With `handTracking: true`, it also declares support for Meta VR Glasses, whose controllers are sold separately.":
        "L’app Android ha come destinazione l’SDK 34, l’unico livello che lo store di Meta accetta per le app VR. Con `handTracking: true` dichiara anche il supporto per i Meta VR Glasses, i cui controller sono venduti separatamente.",
    "In a Quest preset, an empty Target SDK becomes 34, the only level Meta's store takes for VR apps. A level you set stays.":
        "In un preset Quest, un Target SDK vuoto diventa 34, l’unico livello che lo store di Meta accetta per le app VR. Un livello impostato da te resta invariato.",
};
