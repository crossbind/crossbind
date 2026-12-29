export default {
    "On Android, `quest()` opens a window and `openxr()` starts in VR. To [combine them](/guide/virtual-reality/#hybrid), use `quest({ hybrid: true })` with `openxr()`. Only the Lab host uses `openxr({ preview: true })` to allow calls from the `project-xr` role.":
        "Sur Android, `quest()` ouvre une fenêtre et `openxr()` démarre en VR. Pour [combiner les deux modes](/guide/virtual-reality/#hybrid), utilisez `quest({ hybrid: true })` avec `openxr()`. Seul l’hôte Lab utilise `openxr({ preview: true })` pour autoriser les appels provenant du rôle `project-xr`.",
    "@crossbind/extension-xr": "@crossbind/extension-xr",
    "JavaScript and React scenes for WebXR and OpenXR.": "Scènes JavaScript et React pour WebXR et OpenXR.",
    "XR.start()": "XR.start()",
    "The default mode is `immersive-vr`. The [examples](/guide/virtual-reality/) use WebXR in the browser and OpenXR in the app. Preview and frame callbacks are web only. Each subscription returns a function to unsubscribe.":
        "Le mode par défaut est `immersive-vr`. Les [exemples](/guide/virtual-reality/) utilisent WebXR dans le navigateur et OpenXR dans l’application. L’aperçu et les rappels à chaque image sont réservés au Web. Chaque abonnement renvoie une fonction pour se désabonner.",
    "OpenXR": "OpenXR",
    "In native apps, enable optional features at build time and request them again at startup. Both default to false. Support depends on the device and runtime. WebXR can request hand tracking only.":
        "Dans les applications natives, activez les fonctions facultatives à la compilation et redemandez-les au démarrage. Toutes deux sont désactivées par défaut. Leur prise en charge dépend de l’appareil et de l’environnement d’exécution. WebXR peut uniquement demander le suivi des mains.",
    "Native `startSimulation()` follows the page clock while the headset draws independently. `XR.start()` can fail after a successful probe. On Android, pausing ends the session. Start a new one on resume. A hybrid app keeps its session through a pause. Returning to the window ends it.":
        "Dans une application native, `startSimulation()` suit le rythme de la page tandis que le casque assure le rendu indépendamment. `XR.start()` peut échouer même après une vérification positive. Sous Android, la mise en pause met fin à la session. Démarrez-en une nouvelle à la reprise. Une application hybride conserve sa session pendant la pause. Le retour à la fenêtre y met fin.",
    "Scene": "Scene",
    "Use metres and XYZ rotations in radians. Replace a vector to update it. A scene takes one sky and up to 1,024 objects with unique IDs. Keep labels on one line, up to 256 characters each. Native text takes up to 4,096 printable ASCII characters per scene.":
        "Utilisez des mètres et des rotations XYZ en radians. Remplacez un vecteur pour le mettre à jour. Une scène peut contenir un ciel et jusqu’à 1 024 objets aux identifiants uniques. Limitez chaque étiquette à une ligne de 256 caractères maximum. Le texte natif est limité à 4 096 caractères ASCII imprimables par scène.",
    "React": "React",
    "The button starts and ends the session. Unmounting ends it too. Set `autoStart` for preview or an explicit native backend. WebXR requires a gesture.":
        "Le bouton démarre et termine la session. Le démontage du composant y met aussi fin. Utilisez `autoStart` pour l’aperçu ou si vous choisissez explicitement le moteur natif. WebXR nécessite un geste de l’utilisateur.",
    "Godot / OpenXR": "Godot / OpenXR",
    "Enable the crossbind plugin, OpenXR and XR shaders. Android uses a Gradle preset and an ARM64 APK, or an app bundle for Google Play. XR on Android requires Godot 4.6 or later. Quest and Pico can share one APK. For vendor features, install OpenXR Vendors and choose one vendor per preset.":
        "Activez le module crossbind, OpenXR et les shaders XR. Android utilise un préréglage Gradle et un APK ARM64, ou un app bundle pour Google Play. La XR sous Android nécessite Godot 4.6 ou une version ultérieure. Quest et Pico peuvent partager un APK. Pour les fonctions propres au fabricant, installez OpenXR Vendors et choisissez un fabricant par préréglage.",
    "`devices` takes `quest`, `pico`, `androidxr` and `steamvr`, and has all of them by default. On Android XR, `passthrough: true` needs no setting in `project.godot`: the game turns passthrough on with `environment_blend_mode`.":
        "`devices` accepte `quest`, `pico`, `androidxr` et `steamvr`, et les contient tous par défaut. Sur Android XR, `passthrough: true` ne nécessite aucun réglage dans `project.godot` : le jeu active le passthrough avec `environment_blend_mode`.",
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'Consultez les [options d’exportation de Godot](/reference/config/crossbind-config/#godot).',
    "The Android app targets SDK 34, the only level Meta's store takes for VR apps. With `handTracking: true`, it also declares support for Meta VR Glasses, whose controllers are sold separately.":
        "L’application Android cible le SDK 34, le seul niveau que la boutique de Meta accepte pour les applications VR. Avec `handTracking: true`, elle déclare aussi la prise en charge des Meta VR Glasses, dont les manettes sont vendues séparément.",
    "In a Quest preset, an empty Target SDK becomes 34, the only level Meta's store takes for VR apps. A level you set stays.":
        "Dans un préréglage Quest, un Target SDK vide devient 34, le seul niveau que la boutique de Meta accepte pour les applications VR. Un niveau que vous définissez est conservé.",
};
