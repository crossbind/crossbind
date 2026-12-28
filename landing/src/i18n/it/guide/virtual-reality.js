export default {
    "Virtual reality": "Realtà virtuale",
    "Run a VR scene in a browser, a native app or Godot.":
        "Esegui una scena VR nel browser, in un’app nativa o in Godot.",
    "Run the [Three.js example](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) from the repository root. Select a bar to start a wave. Try `?view=react` for the JSX version.":
        "Esegui [l’esempio Three.js](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) dalla radice del repository. Seleziona una barra per generare un’onda. Prova `?view=react` per la versione JSX.",
    "Check the [GitHub release]({release}) for `Crossbind-Quest-Pico-Test.zip` (two Android APKs) or `Crossbind-VR.zip` (all examples). The APKs use test keys.":
        "Cerca `Crossbind-Quest-Pico-Test.zip` (due APK Android) o `Crossbind-VR.zip` (tutti gli esempi) nella [release su GitHub]({release}). Gli APK sono firmati con chiavi di prova.",
    "WebXR": "WebXR",
    "Serve the page over HTTPS. In a headset browser, start VR directly from a click. On a desktop without a headset, use the preview. Select the orange cube to turn it green.":
        "Servi la pagina tramite HTTPS. Nel browser del visore, avvia la VR direttamente al clic. Su un computer senza visore, usa l’anteprima. Seleziona il cubo arancione per farlo diventare verde.",
    "Android / Windows": "Android / Windows",
    "In [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), pull the trigger to light each cube. Set `VITE_XR_FEATURES=1` to try hand tracking and passthrough.":
        "In [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), premi il grilletto per illuminare ogni cubo. Imposta `VITE_XR_FEATURES=1` per provare il tracciamento delle mani e il passthrough.",
    "In a [crossbind app](/guide/apps/), add the native OpenXR extension. Wait for `initNative()` before starting the [scene](/reference/js/xr/). Check head tracking, selection and exit on a headset with an active OpenXR runtime.":
        "Aggiungi l’estensione nativa OpenXR a [un’app crossbind](/guide/apps/). Attendi il completamento di `initNative()` prima di avviare la [scena](/reference/js/xr/). Verifica il tracciamento della testa, la selezione e l’uscita su un visore con un runtime OpenXR attivo.",
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "Per [l’esempio Godot](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), installa Docker, Godot 4.8 e i modelli di esportazione corrispondenti. Per Quest o Pico, configura l’SDK Android e il JDK 17 in Godot. Per SteamVR, compila per Windows o Linux.",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "Compila prima la GDExtension dell’editor con `addonOnly`, poi esporta il gioco. Alterna il grilletto sinistro e quello destro per aumentare il punteggio.",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "Per il tracciamento delle mani e il passthrough, vedi le [impostazioni OpenXR](/reference/js/xr/#godot).",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "Con un visore collegato via USB, `godot open` installa e apre l’ultima build Android e ne mostra il log, con la frequenza dei fotogrammi su un Quest. Senza visore, un Mac con Apple silicon esegue il progetto in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), che installi tu. Mostra la scena e i comandi, non la frequenza dei fotogrammi di un visore.",
    "**Record session** in the simulator's header saves what your head, hands and buttons did. With `--replay`, the same moves test the game after each change. The command fails if the game logs an error, as `push_error()` does, if it crashes, or if it no longer has an action of the recording:":
        "**Record session**, nell’intestazione del simulatore, salva ciò che hanno fatto la testa, le mani e i pulsanti. Con `--replay` gli stessi movimenti provano il gioco dopo ogni modifica. Il comando fallisce se il gioco registra un errore, come fa `push_error()`, se si arresta in modo anomalo o se non ha più un’azione della registrazione:",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.":
        "Per compilare Pulse per un visore specifico, installa [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) nel progetto ed esegui `pnpm run build:android` con `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` o `PULSE_DEVICE=androidxr`.",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot's Mobile renderer. crossbind raises the export's minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "Per i visori Android XR, indica `androidxr` in `devices`. Google richiede Godot 4.6.2 e OpenXR Vendors 5.1 o versioni successive, e consiglia il renderer Mobile di Godot. crossbind porta a 34 l’SDK minimo dell’esportazione, come richiede Google. In Play Console aggiungi Android XR in Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) riceve quindi il gioco su un canale di test dedicato, e un rilascio lo pubblica solo su Android XR:",
    "For Steam Frame, add a Linux export preset with the architecture `arm64` in Godot. A Linux build without `-a arm64` stays x64:":
        "Per Steam Frame, aggiungi in Godot un preset di esportazione Linux con l’architettura `arm64`. Una build Linux senza `-a arm64` resta x64:",
};
