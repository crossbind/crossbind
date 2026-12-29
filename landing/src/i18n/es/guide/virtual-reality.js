export default {
    "Virtual reality": "Realidad virtual",
    "Run a VR scene in a browser, a native app or Godot.":
        "Ejecuta una escena de realidad virtual en el navegador, en una aplicación nativa o en Godot.",
    "Run the [Three.js example](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) from the repository root. Select a bar to start a wave. Try `?view=react` for the JSX version.":
        "Ejecuta el [ejemplo de Three.js](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) desde la raíz del repositorio. Selecciona una barra para iniciar una onda. Prueba `?view=react` para ver la versión JSX.",
    "Check the [GitHub release]({release}) for `Crossbind-Quest-Pico-Test.zip` (two Android APKs) or `Crossbind-VR.zip` (all examples). The APKs use test keys.":
        "Busca en la [versión de GitHub]({release}) el archivo `Crossbind-Quest-Pico-Test.zip` (dos APK de Android) o `Crossbind-VR.zip` (todos los ejemplos). Los APK están firmados con claves de prueba.",
    "WebXR": "WebXR",
    "Serve the page over HTTPS. In a headset browser, start VR directly from a click. On a desktop without a headset, use the preview. Select the orange cube to turn it green.":
        "Sirve la página por HTTPS. En el navegador del visor, inicia la realidad virtual directamente al hacer clic. En un ordenador sin visor, usa la vista previa. Selecciona el cubo naranja para que se vuelva verde.",
    "Android / Windows": "Android / Windows",
    "In [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), pull the trigger to light each cube. Set `VITE_XR_FEATURES=1` to try hand tracking and passthrough.":
        "En [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), pulsa el gatillo para iluminar cada cubo. Define `VITE_XR_FEATURES=1` para probar el seguimiento de manos y la vista del entorno.",
    "In a [crossbind app](/guide/apps/), add the native OpenXR extension. Wait for `initNative()` before starting the [scene](/reference/js/xr/). Check head tracking, selection and exit on a headset with an active OpenXR runtime.":
        "Añade la extensión nativa de OpenXR a una [aplicación de crossbind](/guide/apps/). Espera a que termine `initNative()` antes de iniciar la [escena](/reference/js/xr/). Comprueba el seguimiento de la cabeza, la selección y la salida en un visor con un entorno de ejecución de OpenXR activo.",
    "An app in a window on Quest":
        "Una aplicación en una ventana en Quest",
    "Quest shows an Android app in a window that its user moves and resizes. Add the extension to a [crossbind app](/guide/apps/). The same APK still runs on phones:":
        "Quest muestra una aplicación Android en una ventana que el usuario mueve y redimensiona. Añade la extensión a una [aplicación de crossbind](/guide/apps/). El mismo APK sigue funcionando en teléfonos:",
    "The window opens at 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` sets another size and the least it shrinks to. A window is 320 to 1600 dp wide and 500 to 960 dp high. Check the page at 800 × 500 dp too, the size Meta VR Glasses open the default window at.":
        "La ventana se abre a 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` establece otro tamaño y el mínimo al que se reduce. Una ventana mide de 320 a 1600 dp de ancho y de 500 a 960 dp de alto. Comprueba también la página a 800 × 500 dp, el tamaño con el que Meta VR Glasses abren la ventana predeterminada.",
    "On Quest 3, Quest 3S and Meta VR Glasses, `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` gives the page a camera that shows the room. A request that names no direction gets the front camera, which shows the user's avatar.":
        "En Quest 3, Quest 3S y Meta VR Glasses, `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` da a la página una cámara que muestra la habitación. Una petición sin dirección recibe la cámara frontal, que muestra el avatar del usuario.",
    "On Quest, extensions that depend on Google services, including `admob`, `firebase-messaging` and `in-app-review`, do not work. The build warns about permissions that Meta’s store prohibits.":
        "En Quest no funcionan las extensiones que dependen de los servicios de Google, como `admob`, `firebase-messaging` y `in-app-review`. La compilación avisa de los permisos que prohíbe la tienda de Meta.",
    "Enter VR from a Quest window":
        "Entrar en RV desde una ventana de Quest",
    "This Android APK opens in a 2D window. If `XR.isSupported()` succeeds, let the user click a button to call `XR.start()`. Selecting the cube calls `session.end()`. Both that action and the system Back button return to the same window.":
        "Este APK de Android se abre en una ventana 2D. Si `XR.isSupported()` tiene éxito, habilita un botón que llame a `XR.start()` al pulsarlo. Seleccionar el cubo llama a `session.end()`. Tanto esa acción como el botón Atrás del sistema devuelven al usuario a la misma ventana.",
    "On a supported headset with a hybrid build of crossbind Lab, try **Playground → Light grid → Enter VR** even with Projects off. To test your own page, run `npx crossbind app preview` and choose **Open with VR** in [Projects](/reference/cli/app/#lab-xr). Your page still needs to call `XR.start()`.":
        "En un visor compatible con una compilación híbrida de crossbind Lab, prueba **Playground → Cuadrícula de luces → Entrar en RV** aunque Proyectos esté desactivado. Para probar tu página, ejecuta `npx crossbind app preview` y elige **Abrir con RV** en [Proyectos](/reference/cli/app/#lab-xr). La página debe llamar a `XR.start()` para iniciar la sesión.",
    'To publish the app, follow [Meta Horizon Store](/guide/meta-horizon-store/).':
        'Para publicar la app, sigue la página [Meta Horizon Store](/guide/meta-horizon-store/).',
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "Para el [ejemplo de Godot](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), instala Docker, Godot 4.8 y las plantillas de exportación correspondientes. Para Quest o Pico, configura el SDK de Android y JDK 17 en Godot. Para SteamVR, compila para Windows o Linux.",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "Primero compila la GDExtension del editor con `addonOnly` y luego exporta el juego. Alterna los gatillos izquierdo y derecho para aumentar la puntuación.",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "Consulta los [ajustes de OpenXR](/reference/js/xr/#godot) para el seguimiento de manos y la vista del entorno.",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "Con un visor conectado por USB, `godot open` instala y abre la última compilación para Android y muestra su registro, con la tasa de fotogramas en un Quest. Sin visor, un Mac con Apple silicon ejecuta el proyecto en [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), que instalas tú. Muestra la escena y los controles, no la tasa de fotogramas de un visor.",
    "**Record session** in the simulator's header saves what your head, hands and buttons did. With `--replay`, the same moves test the game after each change. The command fails if the game logs an error, as `push_error()` does, if it crashes, or if it no longer has an action of the recording:":
        "**Record session**, en la cabecera del simulador, guarda lo que hicieron tu cabeza, tus manos y los botones. Con `--replay`, los mismos movimientos prueban el juego después de cada cambio. El comando falla si el juego registra un error, como hace `push_error()`, si se cierra de forma inesperada o si ya no tiene una acción de la grabación:",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.":
        "Para compilar Pulse para un dispositivo concreto, instala [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) en el proyecto y ejecuta `pnpm run build:android` con `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` o `PULSE_DEVICE=androidxr`.",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot's Mobile renderer. crossbind raises the export's minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "Para visores Android XR, indica `androidxr` en `devices`. Google pide Godot 4.6.2 y OpenXR Vendors 5.1 o posteriores, y recomienda el renderizador Mobile de Godot. crossbind sube a 34 el SDK mínimo de la exportación, como pide Google. En Play Console, añade Android XR en Test and release > Advanced settings > Form factors. Después, [Google Play](/guide/google-play/) recibe el juego en un segmento de prueba propio y una publicación lo lanza solo en Android XR:",
    "For Steam Frame, add a Linux export preset with the architecture `arm64` in Godot. A Linux build without `-a arm64` stays x64:":
        "Para Steam Frame, añade en Godot un preset de exportación para Linux con la arquitectura `arm64`. Una compilación para Linux sin `-a arm64` sigue siendo x64:",
};
