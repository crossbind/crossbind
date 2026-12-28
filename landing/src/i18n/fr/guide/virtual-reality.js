export default {
    "Virtual reality": "Réalité virtuelle",
    "Run a VR scene in a browser, a native app or Godot.":
        "Exécutez une scène de réalité virtuelle dans le navigateur, une application native ou Godot.",
    "Run the [Three.js example](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) from the repository root. Select a bar to start a wave. Try `?view=react` for the JSX version.":
        "Lancez [l’exemple Three.js](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) à la racine du dépôt. Sélectionnez une barre pour créer une onde. Essayez `?view=react` pour voir la version JSX.",
    "Check the [GitHub release]({release}) for `Crossbind-Quest-Pico-Test.zip` (two Android APKs) or `Crossbind-VR.zip` (all examples). The APKs use test keys.":
        "Cherchez `Crossbind-Quest-Pico-Test.zip` (deux APK Android) ou `Crossbind-VR.zip` (tous les exemples) dans la [version sur GitHub]({release}). Les APK sont signés avec des clés de test.",
    "WebXR": "WebXR",
    "Serve the page over HTTPS. In a headset browser, start VR directly from a click. On a desktop without a headset, use the preview. Select the orange cube to turn it green.":
        "Servez la page en HTTPS. Dans le navigateur du casque, lancez la réalité virtuelle directement au clic. Sur ordinateur sans casque, utilisez l’aperçu. Sélectionnez le cube orange pour le faire passer au vert.",
    "Android / Windows": "Android / Windows",
    "In [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), pull the trigger to light each cube. Set `VITE_XR_FEATURES=1` to try hand tracking and passthrough.":
        "Dans [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), appuyez sur la gâchette pour allumer chaque cube. Définissez `VITE_XR_FEATURES=1` pour essayer le suivi des mains et la vue de l’environnement réel.",
    "In a [crossbind app](/guide/apps/), add the native OpenXR extension. Wait for `initNative()` before starting the [scene](/reference/js/xr/). Check head tracking, selection and exit on a headset with an active OpenXR runtime.":
        "Ajoutez l’extension OpenXR native à une [application crossbind](/guide/apps/). Attendez la fin de `initNative()` avant de lancer la [scène](/reference/js/xr/). Vérifiez le suivi de la tête, la sélection et la sortie sur un casque avec un environnement d’exécution OpenXR actif.",
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "Pour [l’exemple Godot](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), installez Docker, Godot 4.8 et les modèles d’exportation correspondants. Pour Quest ou Pico, configurez le SDK Android et le JDK 17 dans Godot. Pour SteamVR, compilez pour Windows ou Linux.",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "Compilez d’abord la GDExtension de l’éditeur avec `addonOnly`, puis exportez le jeu. Appuyez alternativement sur les gâchettes gauche et droite pour augmenter le score.",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "Consultez les [paramètres OpenXR](/reference/js/xr/#godot) pour le suivi des mains et la vue de l’environnement réel.",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "Avec un casque branché en USB, `godot open` installe et ouvre le dernier build Android et affiche son journal, avec la fréquence d’images sur un Quest. Sans casque, un Mac équipé d’une puce Apple exécute le projet dans [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), que vous installez vous-même. Il montre la scène et les commandes, pas la fréquence d’images d’un casque.",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.":
        "Pour compiler Pulse pour un casque particulier, installez [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) dans le projet et lancez `pnpm run build:android` avec `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` ou `PULSE_DEVICE=androidxr`.",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot's Mobile renderer. crossbind raises the export's minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "Pour les casques Android XR, indiquez `androidxr` dans `devices`. Google demande Godot 4.6.2 et OpenXR Vendors 5.1 ou des versions ultérieures, et recommande le moteur de rendu Mobile de Godot. crossbind relève le SDK minimal de l’export à 34, comme Google le demande. Dans la Play Console, ajoutez Android XR sous Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) reçoit alors le jeu sur un canal de test qui lui est propre, et une publication ne le met en production que sur Android XR :",
};
