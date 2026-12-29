export default {
    "On Android, `quest()` opens a window and `openxr()` starts in VR. To [combine them](/guide/virtual-reality/#hybrid), use `quest({ hybrid: true })` with `openxr()`. Only the Lab host uses `openxr({ preview: true })` to allow calls from the `project-xr` role.":
        "En Android, `quest()` abre una ventana y `openxr()` se inicia en RV. Para [combinar ambos modos](/guide/virtual-reality/#hybrid), usa `quest({ hybrid: true })` con `openxr()`. Solo el host de Lab usa `openxr({ preview: true })` para permitir llamadas desde el rol `project-xr`.",
    "@crossbind/extension-xr": "@crossbind/extension-xr",
    "JavaScript and React scenes for WebXR and OpenXR.": "Escenas de JavaScript y React para WebXR y OpenXR.",
    "XR.start()": "XR.start()",
    "The default mode is `immersive-vr`. The [examples](/guide/virtual-reality/) use WebXR in the browser and OpenXR in the app. Preview and frame callbacks are web only. Each subscription returns a function to unsubscribe.":
        "El modo predeterminado es `immersive-vr`. Los [ejemplos](/guide/virtual-reality/) usan WebXR en el navegador y OpenXR en la aplicación. La vista previa y las funciones que se ejecutan en cada fotograma solo están disponibles en la web. Cada suscripción devuelve una función para cancelarla.",
    "OpenXR": "OpenXR",
    "In native apps, enable optional features at build time and request them again at startup. Both default to false. Support depends on the device and runtime. WebXR can request hand tracking only.":
        "En las aplicaciones nativas, activa las funciones opcionales al compilar y vuelve a solicitarlas al iniciar. Ambas están desactivadas de forma predeterminada. La compatibilidad depende del dispositivo y del entorno de ejecución. WebXR solo puede solicitar el seguimiento de manos.",
    "Native `startSimulation()` follows the page clock while the headset draws independently. `XR.start()` can fail after a successful probe. On Android, pausing ends the session. Start a new one on resume. A hybrid app keeps its session through a pause. Returning to the window ends it.":
        "En una aplicación nativa, `startSimulation()` sigue el ritmo de la página mientras el visor renderiza de forma independiente. `XR.start()` puede fallar aunque la comprobación sea positiva. En Android, al pausar la aplicación se cierra la sesión. Inicia otra al reanudarla. Una aplicación híbrida conserva la sesión durante la pausa. Volver a la ventana la cierra.",
    "Scene": "Scene",
    "Use metres and XYZ rotations in radians. Replace a vector to update it. A scene takes one sky and up to 1,024 objects with unique IDs. Keep labels on one line, up to 256 characters each. Native text takes up to 4,096 printable ASCII characters per scene.":
        "Usa metros y rotaciones XYZ en radianes. Para actualizar un vector, sustitúyelo. Una escena admite un cielo y hasta 1024 objetos con identificadores únicos. Cada etiqueta ocupa una línea de hasta 256 caracteres. El texto nativo admite hasta 4096 caracteres ASCII imprimibles por escena.",
    "React": "React",
    "The button starts and ends the session. Unmounting ends it too. Set `autoStart` for preview or an explicit native backend. WebXR requires a gesture.":
        "El botón inicia y finaliza la sesión. La sesión también termina al desmontar el componente. Usa `autoStart` para la vista previa o si eliges expresamente el backend nativo. WebXR requiere un gesto del usuario.",
    "Godot / OpenXR": "Godot / OpenXR",
    "Enable the crossbind plugin, OpenXR and XR shaders. Android uses a Gradle preset and an ARM64 APK, or an app bundle for Google Play. XR on Android requires Godot 4.6 or later. Quest and Pico can share one APK. For vendor features, install OpenXR Vendors and choose one vendor per preset.":
        "Activa el complemento de crossbind, OpenXR y los shaders de XR. Android usa una configuración preestablecida de Gradle y un APK para ARM64, o un app bundle para Google Play. XR en Android requiere Godot 4.6 o posterior. Quest y Pico pueden compartir un APK. Para usar funciones específicas del fabricante, instala OpenXR Vendors y elige un fabricante por configuración.",
    "`devices` takes `quest`, `pico`, `androidxr` and `steamvr`, and has all of them by default. On Android XR, `passthrough: true` needs no setting in `project.godot`: the game turns passthrough on with `environment_blend_mode`.":
        "`devices` admite `quest`, `pico`, `androidxr` y `steamvr`, y los incluye todos de forma predeterminada. En Android XR, `passthrough: true` no necesita ningún ajuste en `project.godot`: el juego activa el passthrough con `environment_blend_mode`.",
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'Consulta las [opciones de exportación de Godot](/reference/config/crossbind-config/#godot).',
    "The Android app targets SDK 34, the only level Meta's store takes for VR apps. With `handTracking: true`, it also declares support for Meta VR Glasses, whose controllers are sold separately.":
        "La aplicación Android tiene como destino el SDK 34, el único nivel que la tienda de Meta acepta para aplicaciones de VR. Con `handTracking: true` también declara compatibilidad con Meta VR Glasses, cuyos mandos se venden por separado.",
    "In a Quest preset, an empty Target SDK becomes 34, the only level Meta's store takes for VR apps. A level you set stays.":
        "En un preajuste de Quest, un Target SDK vacío pasa a ser 34, el único nivel que la tienda de Meta acepta para aplicaciones de VR. Si defines un nivel, se conserva.",
};
