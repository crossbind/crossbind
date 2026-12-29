export default {
    "On Android, `quest()` opens a window and `openxr()` starts in VR. To [combine them](/guide/virtual-reality/#hybrid), use `quest({ hybrid: true })` with `openxr()`. Only the Lab host uses `openxr({ preview: true })` to allow calls from the `project-xr` role.":
        "Unter Android öffnet `quest()` ein Fenster und `openxr()` startet in VR. Um [beides zu kombinieren](/guide/virtual-reality/#hybrid), verwende `quest({ hybrid: true })` zusammen mit `openxr()`. Nur der Lab-Host verwendet `openxr({ preview: true })`, um Aufrufe der Rolle `project-xr` zuzulassen.",
    "@crossbind/extension-xr": "@crossbind/extension-xr",
    "JavaScript and React scenes for WebXR and OpenXR.": "JavaScript- und React-Szenen für WebXR und OpenXR.",
    "XR.start()": "XR.start()",
    "The default mode is `immersive-vr`. The [examples](/guide/virtual-reality/) use WebXR in the browser and OpenXR in the app. Preview and frame callbacks are web only. Each subscription returns a function to unsubscribe.":
        "Der Standardmodus ist `immersive-vr`. Die [Beispiele](/guide/virtual-reality/) verwenden WebXR im Browser und OpenXR in der App. Vorschau und Frame-Callbacks gibt es nur im Web. Jedes Abonnement liefert eine Funktion zum Abmelden zurück.",
    "OpenXR": "OpenXR",
    "In native apps, enable optional features at build time and request them again at startup. Both default to false. Support depends on the device and runtime. WebXR can request hand tracking only.":
        "Aktivieren Sie in nativen Apps optionale Funktionen beim Build und fordern Sie sie beim Start erneut an. Beide sind standardmäßig deaktiviert. Die Unterstützung hängt von Gerät und Laufzeit ab. WebXR kann nur Handtracking anfordern.",
    "Native `startSimulation()` follows the headset's frames, and a slow step never holds them up. `XR.start()` can fail after a successful probe. On Android, pausing ends the session. Start a new one on resume. A hybrid app keeps its session through a pause. Returning to the window ends it.":
        "In nativen Apps folgt `startSimulation()` den Frames des Headsets. Ein langsamer Schritt hält sie nicht auf. Auch nach erfolgreicher Prüfung kann `XR.start()` fehlschlagen. Unter Android beendet eine Pause die Sitzung. Starten Sie beim Fortsetzen eine neue. Eine Hybrid-App behält ihre Sitzung während einer Pause. Die Rückkehr zum Fenster beendet sie.",
    "Scene": "Scene",
    "Use metres and XYZ rotations in radians. Replace a vector to update it. A scene takes one sky and up to 1,024 objects with unique IDs. Keep labels on one line, up to 256 characters each. Native text takes up to 4,096 printable ASCII characters per scene.":
        "Geben Sie Längen in Metern und XYZ-Drehungen im Bogenmaß an. Ersetzen Sie einen Vektor, um ihn zu ändern. Eine Szene fasst einen Himmel und bis zu 1.024 Objekte mit eindeutigen IDs. Beschriftungen sind einzeilig und höchstens 256 Zeichen lang. Native Szenen erlauben insgesamt bis zu 4.096 druckbare ASCII-Zeichen.",
    "React": "React",
    "The button starts and ends the session. Unmounting ends it too. Set `autoStart` for preview or an explicit native backend. WebXR requires a gesture.":
        "Die Schaltfläche startet und beendet die Sitzung. Beim Entfernen der Komponente endet sie ebenfalls. Verwenden Sie `autoStart` für die Vorschau oder bei ausdrücklich ausgewähltem nativem Backend. WebXR erfordert eine Nutzergeste.",
    "Godot / OpenXR": "Godot / OpenXR",
    "Enable the crossbind plugin, OpenXR and XR shaders. Android uses a Gradle preset and an ARM64 APK, or an app bundle for Google Play. XR on Android requires Godot 4.6 or later. Quest and Pico can share one APK. For vendor features, install OpenXR Vendors and choose one vendor per preset.":
        "Aktivieren Sie das crossbind-Plugin, OpenXR und XR-Shader. Android verwendet eine Gradle-Voreinstellung und eine ARM64-APK oder für Google Play ein App-Bundle. XR unter Android erfordert mindestens Godot 4.6. Quest und Pico können dieselbe APK verwenden. Installieren Sie für Herstellerfunktionen OpenXR Vendors und wählen Sie pro Voreinstellung einen Hersteller aus.",
    "`devices` takes `quest`, `pico`, `androidxr` and `steamvr`, and has all of them by default. On Android XR, `passthrough: true` needs no setting in `project.godot`: the game turns passthrough on with `environment_blend_mode`.":
        "`devices` nimmt `quest`, `pico`, `androidxr` und `steamvr` an und enthält standardmäßig alle. Unter Android XR braucht `passthrough: true` keine Einstellung in `project.godot`: Das Spiel schaltet Passthrough mit `environment_blend_mode` ein.",
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'Siehe [Exportoptionen für Godot](/reference/config/crossbind-config/#godot).',
    "The Android app targets SDK 34, the only level Meta's store takes for VR apps. With `handTracking: true`, it also declares support for Meta VR Glasses, whose controllers are sold separately.":
        "Die Android-App hat das Ziel-SDK 34, das einzige, das Metas Store für VR-Apps annimmt. Mit `handTracking: true` gibt sie auch die Unterstützung für Meta VR Glasses an, deren Controller separat verkauft werden.",
    "In a Quest preset, an empty Target SDK becomes 34, the only level Meta's store takes for VR apps. A level you set stays.":
        "In einer Quest-Voreinstellung wird ein leeres Target SDK zu 34, dem einzigen, das Metas Store für VR-Apps annimmt. Ein von Ihnen gesetzter Wert bleibt.",
};
