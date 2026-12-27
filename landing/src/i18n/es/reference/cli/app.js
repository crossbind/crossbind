// The reference's "crossbind app" page (src/reference/pages/cli/app.js) in Spanish, keyed by its English.
export default {
    'LAN previews require HTTPS. Set `CROSSBIND_PREVIEW_CERT` and `CROSSBIND_PREVIEW_KEY` to the PEM paths for the certificate and its private key. The device must trust the certificate for the address in `--host`. On Android, use a `.local` name with a user-installed CA.':
        'Las vistas previas en la red local requieren HTTPS. Indica en `CROSSBIND_PREVIEW_CERT` y `CROSSBIND_PREVIEW_KEY` las rutas a los archivos PEM del certificado y su clave privada. El dispositivo debe confiar en el certificado de la dirección de `--host`. En Android, usa un nombre `.local` si el usuario instaló la CA.',
    'Upload the directory saved by `--stage-package` without rebuilding. Specify one store and platform.':
        'Sube el directorio guardado con `--stage-package` sin volver a compilar. Indica una sola tienda y una sola plataforma.',
    'Stop `release` if the latest tested build has a different number. Send Google Play listing changes separately with `store --send`.':
        'Si la última compilación probada tiene otro número, `release` se detiene. Envía los cambios de la ficha de Google Play por separado con `store --send`.',
    'Use `store` to check this build in Google Play production or App Store review.':
        'Usa `store` para consultar el estado de esta compilación en producción en Google Play o en revisión en la App Store.',
    'crossbind app': 'crossbind app',
    app: 'app',
    'Run an app during development or share a preview.':
        'Ejecuta una app durante el desarrollo o comparte una vista previa.',
    "Run an app during development or share a preview. Install [the app extension](/guide/apps/) and select `output: 'app'`. Linux, Windows and Android builds use Docker by default. Build a distributable app with [crossbind build](/reference/cli/build/).":
        "Ejecuta una app durante el desarrollo o comparte una vista previa. Instala [la extensión de app](/guide/apps/) y selecciona `output: 'app'`. Las compilaciones de Linux, Windows y Android usan Docker de forma predeterminada. Compila una app distribuible con [crossbind build](/reference/cli/build/).",
    Commands: 'Comandos',
    'Serve the page, open the app and watch for changes. A failed rebuild keeps the last working version open.':
        'Sirve la página, abre la app y vigila los cambios. Una recompilación fallida mantiene abierta la última versión que funcionaba.',
    'Build the project that `crossbind build -p ios` or `-p android` wrote and open the app in the iOS Simulator or on the attached Android device, on its own page with no dev server. The page console appears in the terminal, and the command ends when the app ends.':
        'Compila el proyecto que escribió `crossbind build -p ios` o `-p android` y abre la app en el Simulator de iOS o en el dispositivo Android conectado, con su propia página y sin servidor de desarrollo. La consola de la página se muestra en la terminal, y el comando termina cuando termina la app.',
    'Run `crossbind app preview` to open a preview in the crossbind app. Use `--cloud` for a cloud preview.':
        'Ejecuta `crossbind app preview` para abrir una vista previa en la app de crossbind. Usa `--cloud` para una vista previa en la nube.',
    'List the key types. Use `crossbind key create <name>` to generate a key.':
        'Enumera los tipos de clave. Usa `crossbind key create <name>` para generar una clave.',
    'Build, package and send files to the selected stores. List store names separated by commas. A store receives each group of files in one call with a single version.':
        'Compila, empaqueta y envía archivos a las tiendas seleccionadas. Enumera los nombres de las tiendas separados por comas. Una tienda recibe cada grupo de archivos en una sola llamada con una única versión.',
    'Release the pending version in the selected stores. A store must provide a release action. `crossbind release app-store` sends the newest TestFlight build to App Review. `crossbind release microsoft-store` sends the submission to certification.':
        'Publica la versión pendiente en las tiendas seleccionadas. La tienda debe ofrecer una acción de publicación. `crossbind release app-store` envía la compilación de TestFlight más reciente a App Review. `crossbind release microsoft-store` envía el envío a certificación.',
    'Prepare a store page. Use `--send` to submit it.': 'Prepara la página de una tienda. Usa `--send` para enviarla.',
    Options: 'Opciones',
    'Choose platforms, separated by commas. `host` selects this machine.':
        'Elige las plataformas, separadas por comas. `host` selecciona este equipo.',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        'Elige una o varias salidas. Usa `-o app` para seleccionar la app cuando otra salida produce la misma forma.',
    'Choose architectures, such as `arm64` or `x64`.': 'Elige las arquitecturas, como `arm64` o `x64`.',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        'Elige `st` para código de un solo hilo o `mt` para código multihilo cuando la salida admite ambos.',
    'Choose a connected iPhone or iPad by name when several are connected. Use `-a device` for a physical iOS device.':
        'Elige por nombre un iPhone o iPad conectado cuando hay varios. Usa `-a device` para un dispositivo iOS físico.',
    'Choose the host for the development or preview server.':
        'Elige el host del servidor de desarrollo o de vista previa.',
    'Choose its port.': 'Elige su puerto.',
    'Remove a preview.': 'Elimina una vista previa.',
    'Use crossbind cloud for a preview.': 'Usa crossbind cloud para una vista previa.',
    'Select the Google Play track on upload, for example `internal`.':
        'Selecciona el segmento de Google Play al subir, por ejemplo `internal`.',
    'Select the Snap Store testing channel on upload: `edge`, `beta` or `candidate`.':
        'Selecciona el canal de prueba de la Snap Store al subir: `edge`, `beta` o `candidate`.',
    'Limit the release where the store supports a staged rollout. For example, `--rollout 10%` requests ten percent.':
        'Limita la publicación donde la tienda admite un lanzamiento por etapas. Por ejemplo, `--rollout 10%` solicita el diez por ciento.',
    'Send the store page.': 'Envía la página de la tienda.',
    'Open an app that `app open` built earlier instead of building it again.':
        'Abre una app que `app open` compiló antes, sin volver a compilarla.',
    'Require this app id. If the app has another, nothing is installed or removed.':
        'Exige que la app tenga este ID. Si tiene otro, no se instala ni se elimina nada.',
    'Remove the app and its data before installing it.':
        'Elimina la app y sus datos antes de instalarla.',
    "Write the app's id, the device and the app's path to this file once the app is open.":
        'Escribe el ID de la app, el dispositivo y la ruta de la app en este archivo cuando la app esté abierta.',
    'Page tool': 'Herramienta de la página',
    "crossbind chooses the page tool from the config files in the project root. If it finds more than one, set `page` to the tool name, for example `page: 'webpack'`. To select Rspack or Rolldown, include its config file.":
        "crossbind elige la herramienta de la página a partir de los archivos de configuración de la raíz del proyecto. Si encuentra más de uno, define `page` con el nombre de la herramienta, por ejemplo `page: 'webpack'`. Para seleccionar Rspack o Rolldown, incluye su archivo de configuración.",
    Tool: 'Herramienta',
    Rolldown: 'Rolldown',
    "For a custom script, set `page` to the command and its arguments, for example `page: ['node', 'build.mjs']` for esbuild or `page: ['bun', 'build.ts']` for Bun. For scripts, Rollup and Rolldown, crossbind serves the page itself and reruns the command on edits.":
        "Para un script propio, define `page` con el comando y sus argumentos, por ejemplo `page: ['node', 'build.mjs']` para esbuild o `page: ['bun', 'build.ts']` para Bun. Para scripts, Rollup y Rolldown, crossbind sirve la página por sí mismo y vuelve a ejecutar el comando con cada edición.",
    "Pass page arguments after `--`. If the page and app folders overlap, set `outDir: 'release'` in crossbind.config.js and keep the page in `dist`.":
        "Pasa los argumentos de la página después de `--`. Si las carpetas de la página y de la app se solapan, define `outDir: 'release'` en crossbind.config.js y deja la página en `dist`.",
};
