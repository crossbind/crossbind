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
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "Para el [ejemplo de Godot](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), instala Docker, Godot 4.8 y las plantillas de exportación correspondientes. Para Quest o Pico, configura el SDK de Android y JDK 17 en Godot. Para SteamVR, compila para Windows o Linux.",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "Primero compila la GDExtension del editor con `addonOnly` y luego exporta el juego. Alterna los gatillos izquierdo y derecho para aumentar la puntuación.",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "Consulta los [ajustes de OpenXR](/reference/js/xr/#godot) para el seguimiento de manos y la vista del entorno.",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "Con un visor conectado por USB, `godot open` instala y abre la última compilación para Android y muestra su registro, con la tasa de fotogramas en un Quest. Sin visor, un Mac con Apple silicon ejecuta el proyecto en [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), que instalas tú. Muestra la escena y los controles, no la tasa de fotogramas de un visor.",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.":
        "Para compilar Pulse para un dispositivo concreto, instala [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) en el proyecto y ejecuta `pnpm run build:android` con `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` o `PULSE_DEVICE=androidxr`.",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot's Mobile renderer. crossbind raises the export's minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "Para visores Android XR, indica `androidxr` en `devices`. Google pide Godot 4.6.2 y OpenXR Vendors 5.1 o posteriores, y recomienda el renderizador Mobile de Godot. crossbind sube a 34 el SDK mínimo de la exportación, como pide Google. En Play Console, añade Android XR en Test and release > Advanced settings > Form factors. Después, [Google Play](/guide/google-play/) recibe el juego en un segmento de prueba propio y una publicación lo lanza solo en Android XR:",
};
