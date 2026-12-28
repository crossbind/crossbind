export default {
    "Virtual reality": "Virtuelle Realität",
    "Run a VR scene in a browser, a native app or Godot.":
        "Führen Sie eine VR-Szene im Browser, in einer nativen App oder in Godot aus.",
    "Run the [Three.js example](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) from the repository root. Select a bar to start a wave. Try `?view=react` for the JSX version.":
        "Starten Sie das [Three.js-Beispiel](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) im Stammverzeichnis des Repositorys. Wählen Sie einen Balken aus, um eine Welle auszulösen. Mit `?view=react` öffnen Sie die JSX-Version.",
    "Check the [GitHub release]({release}) for `Crossbind-Quest-Pico-Test.zip` (two Android APKs) or `Crossbind-VR.zip` (all examples). The APKs use test keys.":
        "Suchen Sie im [GitHub-Release]({release}) nach `Crossbind-Quest-Pico-Test.zip` (zwei Android-APKs) oder `Crossbind-VR.zip` (alle Beispiele). Die APKs sind mit Testschlüsseln signiert.",
    "WebXR": "WebXR",
    "Serve the page over HTTPS. In a headset browser, start VR directly from a click. On a desktop without a headset, use the preview. Select the orange cube to turn it green.":
        "Stellen Sie die Seite über HTTPS bereit. Starten Sie VR im Browser des Headsets direkt beim Klick. Verwenden Sie am Desktop ohne Headset die Vorschau. Wählen Sie den orangefarbenen Würfel aus, damit er grün wird.",
    "Android / Windows": "Android / Windows",
    "In [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), pull the trigger to light each cube. Set `VITE_XR_FEATURES=1` to try hand tracking and passthrough.":
        "Drücken Sie in [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr) den Abzug, um die einzelnen Würfel zum Leuchten zu bringen. Mit `VITE_XR_FEATURES=1` können Sie Handtracking und Passthrough ausprobieren.",
    "In a [crossbind app](/guide/apps/), add the native OpenXR extension. Wait for `initNative()` before starting the [scene](/reference/js/xr/). Check head tracking, selection and exit on a headset with an active OpenXR runtime.":
        "Fügen Sie einer [crossbind-App](/guide/apps/) die native OpenXR-Erweiterung hinzu. Warten Sie vor dem Start der [Szene](/reference/js/xr/) auf `initNative()`. Prüfen Sie Kopfbewegungen, Auswahl und Beenden mit einem Headset bei aktiver OpenXR-Laufzeit.",
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "Installieren Sie für das [Godot-Beispiel](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr) Docker, Godot 4.8 und die passenden Exportvorlagen. Konfigurieren Sie für Quest oder Pico das Android SDK und JDK 17 in Godot. Erstellen Sie den Build für SteamVR für Windows oder Linux.",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "Erstellen Sie zuerst die GDExtension für den Editor mit `addonOnly` und exportieren Sie dann das Spiel. Betätigen Sie abwechselnd den linken und rechten Trigger, um zu punkten.",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "Informationen zu Handtracking und Passthrough finden Sie in den [OpenXR-Einstellungen](/reference/js/xr/#godot).",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "Ist ein Headset per USB verbunden, installiert und öffnet `godot open` den letzten Android-Build und zeigt sein Protokoll, auf einer Quest mit der Bildrate. Ohne Headset führt ein Mac mit Apple-Chip das Projekt im [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/) aus, den Sie selbst installieren. Er zeigt die Szene und die Steuerung, nicht die Bildrate eines Headsets.",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.":
        "Für einen gerätespezifischen Pulse-Build installieren Sie [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) im Projekt und führen `pnpm run build:android` mit `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` oder `PULSE_DEVICE=androidxr` aus.",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot's Mobile renderer. crossbind raises the export's minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "Geben Sie für Android-XR-Headsets `androidxr` in `devices` an. Google verlangt mindestens Godot 4.6.2 und OpenXR Vendors 5.1 und empfiehlt den Mobile-Renderer von Godot. crossbind hebt das minimale SDK des Exports auf 34 an, wie Google es verlangt. Fügen Sie in der Play Console unter Test and release > Advanced settings > Form factors Android XR hinzu. [Google Play](/guide/google-play/) nimmt das Spiel dann auf einem eigenen Test-Track an, und eine Freigabe veröffentlicht es nur für Android XR:",
};
