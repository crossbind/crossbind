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
    "An app in a window on Quest":
        "Un’app in una finestra su Quest",
    "Quest shows an Android app in a window that its user moves and resizes. Add the extension to a [crossbind app](/guide/apps/). The same APK still runs on phones:":
        "Quest mostra un’app Android in una finestra che l’utente sposta e ridimensiona. Aggiungi l’estensione a [un’app crossbind](/guide/apps/). Lo stesso APK funziona ancora sui telefoni:",
    "The window opens at 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` sets another size and the least it shrinks to. A window is 320 to 1600 dp wide and 500 to 960 dp high. Check the page at 800 × 500 dp too, the size Meta VR Glasses open the default window at.":
        "La finestra si apre a 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` imposta un’altra dimensione e quella minima a cui si riduce. Una finestra è larga da 320 a 1600 dp e alta da 500 a 960 dp. Controlla la pagina anche a 800 × 500 dp, la dimensione con cui i Meta VR Glasses aprono la finestra predefinita.",
    "On Quest 3, Quest 3S and Meta VR Glasses, `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` gives the page a camera that shows the room. A request that names no direction gets the front camera, which shows the user's avatar.":
        "Su Quest 3, Quest 3S e Meta VR Glasses, `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` dà alla pagina una fotocamera che mostra la stanza. Una richiesta senza direzione riceve la fotocamera anteriore, che mostra l’avatar dell’utente.",
    "On Quest, extensions that depend on Google services, including `admob`, `firebase-messaging` and `in-app-review`, do not work. The build warns about permissions that Meta’s store prohibits.":
        "Su Quest le estensioni che dipendono dai servizi Google, come `admob`, `firebase-messaging` e `in-app-review`, non funzionano. La build segnala i permessi vietati dallo store di Meta.",
    "Enter VR from a Quest window":
        "Entrare in VR da una finestra di Quest",
    "This Android APK opens in a 2D window. If `XR.isSupported()` succeeds, let the user click a button to call `XR.start()`. Selecting the cube calls `session.end()`. Both that action and the system Back button return to the same window.":
        "Questo APK Android si apre in una finestra 2D. Se `XR.isSupported()` ha esito positivo, abilita un pulsante che chiama `XR.start()` al clic. La selezione del cubo chiama `session.end()`. Sia questa azione sia il tasto Indietro del sistema riportano alla stessa finestra.",
    "On a supported headset with a hybrid build of crossbind Lab, try **Playground → Light grid → Enter VR** even with Projects off. To test your own page, run `npx crossbind app preview` and choose **Open with VR** in [Projects](/reference/cli/app/#lab-xr). Your page still needs to call `XR.start()`.":
        "Su un visore compatibile con una build ibrida di crossbind Lab, prova **Playground → Griglia luminosa → Entra in VR** anche se la sezione «Progetti» è disattivata. Per provare la tua pagina, esegui `npx crossbind app preview` e scegli **Apri con VR** in [Progetti](/reference/cli/app/#lab-xr). La pagina deve comunque chiamare `XR.start()`.",
    'To publish the app, follow [Meta Horizon Store](/guide/meta-horizon-store/).':
        'Per pubblicare l’app, segui la pagina [Meta Horizon Store](/guide/meta-horizon-store/).',
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "Per [l’esempio Godot](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), installa Docker, Godot 4.8 e i modelli di esportazione corrispondenti. Per Quest o Pico, configura l’SDK Android e il JDK 17 in Godot. Per SteamVR, compila per Windows o Linux.",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "Compila prima la GDExtension dell’editor con `addonOnly`, poi esporta il gioco. Alterna il grilletto sinistro e quello destro per aumentare il punteggio.",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "Per il tracciamento delle mani e il passthrough, vedi le [impostazioni OpenXR](/reference/js/xr/#godot).",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "Con un visore collegato via USB, `godot open` installa e apre l’ultima build Android e ne mostra il log, con la frequenza dei fotogrammi su un Quest. Senza visore, un Mac con Apple silicon esegue il progetto in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), che installi tu. Mostra la scena e i comandi, non la frequenza dei fotogrammi di un visore.",
    "While you work on the game, `godot dev` keeps it open on the headset and shows each edit as you save it. The [Godot extension](/extensions/godot/) says which edits restart the scene or the game:":
        "Mentre lavori al gioco, `godot dev` lo tiene aperto sul visore e mostra ogni modifica appena la salvi. L’[estensione Godot](/extensions/godot/) spiega quali modifiche riavviano la scena o il gioco:",
    "**Record session** in the simulator's header saves what your head, hands and buttons did. With `--replay`, the same moves test the game after each change. The command fails if the game logs an error, as `push_error()` does, if it crashes, or if it no longer has an action of the recording:":
        "**Record session**, nell’intestazione del simulatore, salva ciò che hanno fatto la testa, le mani e i pulsanti. Con `--replay` gli stessi movimenti provano il gioco dopo ogni modifica. Il comando fallisce se il gioco registra un errore, come fa `push_error()`, se si arresta in modo anomalo o se non ha più un’azione della registrazione:",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.":
        "Per compilare Pulse per un visore specifico, installa [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) nel progetto ed esegui `pnpm run build:android` con `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` o `PULSE_DEVICE=androidxr`.",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot's Mobile renderer. crossbind raises the export's minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "Per i visori Android XR, indica `androidxr` in `devices`. Google richiede Godot 4.6.2 e OpenXR Vendors 5.1 o versioni successive, e consiglia il renderer Mobile di Godot. crossbind porta a 34 l’SDK minimo dell’esportazione, come richiede Google. In Play Console aggiungi Android XR in Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) riceve quindi il gioco su un canale di test dedicato, e un rilascio lo pubblica solo su Android XR:",
    "For Steam Frame, add a Linux export preset with the architecture `arm64` in Godot. A Linux build without `-a arm64` stays x64:":
        "Per Steam Frame, aggiungi in Godot un preset di esportazione Linux con l’architettura `arm64`. Una build Linux senza `-a arm64` resta x64:",
    'Share a Godot game': 'Condividere un gioco Godot',
    '`godot preview` writes the game as a preview that opens in VR in crossbind Lab. The players install no APK of the game. They need a build of Lab [with Godot in it](https://github.com/crossbind/crossbind/tree/main/app#with-godot), which the stores do not have yet. See [what a preview takes](/reference/cli/godot/#preview) first.':
        '`godot preview` scrive il gioco come anteprima che si apre in VR in crossbind Lab. I giocatori non installano alcun APK del gioco. Serve loro una build di Lab [che contiene Godot](https://github.com/crossbind/crossbind/tree/main/app#with-godot), non ancora disponibile negli store. Leggi prima [che cosa richiede un’anteprima](/reference/cli/godot/#preview).',
    'Create an organization in [crossbind cloud](https://cloud.crossbind.dev/) and invite the players. `cloud workspaces` lists its ID, and `cloud create` prints the ID of the project:':
        'Crea un’organizzazione in [crossbind cloud](https://cloud.crossbind.dev/) e invita i giocatori. `cloud workspaces` ne mostra l’ID e `cloud create` stampa l’ID del progetto:',
    'In Lab, each player signs in, chooses the organization in **Projects** and opens the game with **Open with VR**. To send a new version, run the last two commands again.':
        'In Lab ogni giocatore accede, sceglie l’organizzazione in **Progetti** e apre il gioco con **Apri con VR**. Per inviare una nuova versione, esegui di nuovo gli ultimi due comandi.',
    "A game's scripts run with Lab's own permissions, so open only the games of people you trust. See the [limits of an upload](/reference/cli/account/#uploads).":
        'Gli script di un gioco vengono eseguiti con i permessi di Lab: apri solo giochi di persone di cui ti fidi. Vedi anche i [limiti di un caricamento](/reference/cli/account/#uploads).',
};
