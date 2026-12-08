// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Spanish, keyed by its English.
export default {
    'Remote builds': 'Compilaciones remotas',
    'Run the toolchain steps on crossbind cloud or on a runner of your own instead of the local Docker.':
        'Ejecuta los pasos de la cadena de herramientas en crossbind cloud o en un ejecutor propio en lugar del Docker local.',
    'Each toolchain step of a build (compile, link, bindings, cargo, Conan) normally runs in a pinned Docker image on your machine. With `RUNNER=REMOTE` those steps run on a runner instead, crossbind cloud or one of your own, and your machine needs no Docker.':
        'Cada paso de la cadena de herramientas de una compilación (compilar, enlazar, bindings, cargo, Conan) se ejecuta normalmente en una imagen de Docker fijada en tu equipo. Con `RUNNER=REMOTE`, esos pasos se ejecutan en un ejecutor, crossbind cloud o uno propio, y tu equipo no necesita Docker.',
    'When it helps': 'Cuándo ayuda',
    '**A machine without Docker.** The build runs as usual; only its toolchain steps run elsewhere.':
        '**Un equipo sin Docker.** La compilación se ejecuta como siempre; solo sus pasos de la cadena de herramientas se ejecutan en otro lugar.',
    '**One build machine for several people.** `crossbind runner start --host 0.0.0.0` serves the other machines on a network you trust.':
        '**Un equipo de compilación para varias personas.** `crossbind runner start --host 0.0.0.0` sirve a los demás equipos de una red de confianza.',
    '**CI.** Environment variables choose the runner per job, with nothing written to `~/.crossbind/config.json`.':
        '**CI.** Las variables de entorno eligen el ejecutor en cada job, sin escribir nada en `~/.crossbind/config.json`.',
    'iOS and macOS builds still compile with Xcode on the Mac under every runner; only their bridge steps go to the web runner. Your JavaScript never leaves the machine.':
        'Las compilaciones de iOS y macOS se siguen compilando con Xcode en el equipo Mac con cualquier ejecutor; solo sus pasos de puentes van al ejecutor web. Tu JavaScript nunca sale del equipo.',
    'Apps for Android, Linux and Windows are the exception: `crossbind app` builds them only in the local Docker, under `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`.':
        'Las apps para Android, Linux y Windows son la excepción: `crossbind app` solo las compila en el Docker local, con `RUNNER=DOCKER_RUN` o `DOCKER_EXEC`.',
    'crossbind cloud': 'crossbind cloud',
    'Sign in with Apple, Google or GitHub, and every toolchain image (web, android, linux and windows) builds on crossbind cloud:':
        'Inicia sesión con Apple, Google o GitHub, y todas las imágenes de la cadena de herramientas (web, android, linux y windows) compilan en crossbind cloud:',
    "`crossbind login` shows a code to enter on crossbind cloud's device page, [crossbind.dev/device](https://crossbind.dev/device/), where you sign in with Apple, Google or GitHub. Once you approve the code, the page shows a number to type at the terminal, which gets one try, so `crossbind login` needs a terminal. None of them is asked for a permission, and a GitHub account younger than 30 days signs in as a new account, with no build minutes until it is 30 days old. The token is kept in `~/.crossbind/credentials.json`, readable only by you, and stops working after 90 days unused. The cloud is used only while no runner address is set: setting one, for any image, keeps every image off the cloud.":
        '`crossbind login` muestra un código que debes introducir en la página de dispositivos de crossbind cloud, [crossbind.dev/device](https://crossbind.dev/device/), donde inicias sesión con Apple, Google o GitHub. Una vez que apruebas el código, la página muestra un número que debes escribir en la terminal, con un solo intento, así que `crossbind login` necesita una terminal. No se pide ningún permiso a ninguno de ellos, y una cuenta de GitHub con menos de 30 días inicia sesión como una cuenta nueva, sin minutos de compilación hasta que cumpla 30 días. El token se guarda en `~/.crossbind/credentials.json`, que solo tú puedes leer, y deja de funcionar tras 90 días sin uso. La nube solo se usa mientras no haya ninguna dirección de ejecutor definida: definir una, para cualquier imagen, mantiene todas las imágenes fuera de la nube.',
    "**Time.** 60 build minutes a month per account, counted from a build's first step until a minute after its last. They reset on the 1st (UTC); `crossbind usage` shows them by image. An account made by signing in with Apple or Google gets them 30 days after it was made, or as soon as it links a GitHub account on its page.":
        '**Tiempo.** 60 minutos de compilación al mes por cuenta, contados desde el primer paso de una compilación hasta un minuto después del último. Se reinician el día 1 (UTC); `crossbind usage` los muestra por imagen. Una cuenta creada al iniciar sesión con Apple o Google los recibe 30 días después de crearse, o en cuanto vincula una cuenta de GitHub en su página.',
    "**Shared caps.** Everyone's build time together is capped per day and per month. When your minutes or a cap run out, steps stop with a message; `CROSSBIND_RUNNER=DOCKER_RUN` builds in the local Docker instead.":
        '**Límites compartidos.** El tiempo de compilación de todo el mundo junto tiene un límite por día y por mes. Cuando se agotan tus minutos o un límite, los pasos se detienen con un mensaje; `CROSSBIND_RUNNER=DOCKER_RUN` compila en el Docker local en su lugar.',
    '**Isolation.** Each account gets a microVM of its own per image, stopped and wiped a minute after its last step.':
        '**Aislamiento.** Cada cuenta recibe una microVM propia por imagen, que se detiene y se borra un minuto después de su último paso.',
    '**Network.** A cloud runner downloads from crates.io, ConanCenter and GitHub and reaches nothing else, so a Conan recipe whose sources live on another host, or a step that uploads, fails there.':
        '**Red.** Un ejecutor de la nube descarga de crates.io, ConanCenter y GitHub y no accede a nada más, así que allí falla una receta de Conan cuyo código fuente está en otro servidor, o un paso que sube archivos.',
    '**Versions.** The cloud runs the toolchain images of the current crossbind release; a crossbind that pins other images stops with `toolchain mismatch` until you upgrade.':
        '**Versiones.** La nube ejecuta las imágenes de la cadena de herramientas de la versión actual de crossbind; un crossbind que fija otras imágenes se detiene con `toolchain mismatch` hasta que actualices.',
    "The cloud keeps your GitHub id and name, or Apple's or Google's id for you, when you signed in, your tokens' hashes and how long your runners were up: no email, and none of your sources once a runner stops. `crossbind logout` revokes this machine's token (`--all` every machine's), and `crossbind account delete --yes` deletes the account; see [Privacy](/privacy/).":
        'La nube guarda tu ID y tu nombre de usuario de GitHub, o el ID que te asigna Apple o Google, cuándo iniciaste sesión, los hashes de tus tokens y cuánto tiempo estuvieron encendidos tus ejecutores: ningún correo electrónico, y nada de tu código fuente una vez que se detiene un ejecutor. `crossbind logout` revoca el token de este equipo (`--all`, el de todos los equipos), y `crossbind account delete --yes` elimina la cuenta; consulta [Privacidad](/privacy/).',
    'A runner of your own': 'Un ejecutor propio',
    'A runner is the toolchain image your crossbind pins, plus a small server that ships inside the CLI. Start one in the local Docker to try it, or to build for other machines:':
        'Un ejecutor es la imagen de la cadena de herramientas que fija tu crossbind, más un pequeño servidor que viene dentro de la CLI. Inicia uno en el Docker local para probarlo, o para compilar para otros equipos:',
    '`runner start` prints the next three commands, with its token. It listens on `127.0.0.1`; `--host 0.0.0.0` opens it to other machines over plain HTTP, so keep it on a network you trust or put TLS in front of it. `--role android`, `linux` or `windows` starts the other images, on ports 8788 to 8790; `runner delete` removes a runner.':
        '`runner start` imprime los tres comandos siguientes, con su token. Escucha en `127.0.0.1`; `--host 0.0.0.0` lo abre a otros equipos por HTTP simple, así que mantenlo en una red de confianza o pon TLS delante. `--role android`, `linux` o `windows` inicia las otras imágenes, en los puertos 8788 a 8790; `runner delete` elimina un ejecutor.',
    'To run one elsewhere, `crossbind runner init <platform>` writes a deploy folder and prints its steps with a new token:':
        'Para ejecutar uno en otro lugar, `crossbind runner init <platform>` escribe una carpeta de despliegue e imprime sus pasos con un token nuevo:',
    'Writes `Dockerfile` and `fly.toml`. One `performance-4x` machine with 16 GB, stopped when idle.':
        'Escribe `Dockerfile` y `fly.toml`. Una máquina `performance-4x` con 16 GB, detenida cuando está inactiva.',
    'Writes `Dockerfile`, `wrangler.jsonc` and `src/worker.js`. A `standard-4` container, or 1 to 4 vCPUs with `--vcpu`; it sleeps a minute after the last step.':
        'Escribe `Dockerfile`, `wrangler.jsonc` y `src/worker.js`. Un contenedor `standard-4`, o de 1 a 4 vCPU con `--vcpu`; se suspende un minuto después del último paso.',
    'Writes `env.yaml`. 4 vCPU and 8 GiB, one instance, scaled to zero when idle.':
        'Escribe `env.yaml`. 4 vCPU y 8 GiB, una instancia, que escala a cero cuando está inactiva.',
    'Writes `containerapp.yaml`. 4 vCPU and 8 GiB, one replica, scaled to zero about five minutes after the last request; it wakes slower than the others.':
        'Escribe `containerapp.yaml`. 4 vCPU y 8 GiB, una réplica, que escala a cero unos cinco minutos después de la última solicitud; despierta más despacio que las demás.',
    'Only the Cloudflare deploy needs the local Docker: `wrangler deploy` builds the image there. Fly, Cloud Run and Azure start a machine for any request, even one without the token, so keep the address private; the Cloudflare Worker refuses such a request before the container wakes.':
        'Solo el despliegue en Cloudflare necesita el Docker local: `wrangler deploy` compila allí la imagen. Fly, Cloud Run y Azure inician una máquina con cualquier solicitud, incluso una sin el token, así que mantén la dirección en privado; el Cloudflare Worker rechaza esa solicitud antes de que despierte el contenedor.',
    'How a build picks its runner': 'Cómo elige una compilación su ejecutor',
    '`RUNNER` in `~/.crossbind/config.json` decides where every toolchain step runs, and the `CROSSBIND_RUNNER` environment variable overrides it for one shell or CI job. `crossbind.config.js` has no runner setting; a project that should always build remotely sets the variables in the script that runs the build.':
        '`RUNNER` en `~/.crossbind/config.json` decide dónde se ejecuta cada paso de la cadena de herramientas, y la variable de entorno `CROSSBIND_RUNNER` lo sustituye para un shell o un job de CI. `crossbind.config.js` no tiene ajuste de ejecutor; un proyecto que siempre deba compilar en remoto define las variables en el script que ejecuta la compilación.',
    'The default: a fresh container of the pinned image for each step.':
        'El predeterminado: un contenedor nuevo de la imagen fijada para cada paso.',
    'In the long-lived container `crossbind docker create` made.':
        'En el contenedor de larga duración que creó `crossbind docker create`.',
    'With the toolchain installed on the machine.': 'Con la cadena de herramientas instalada en el equipo.',
    "On a runner: the image's own address, else the shared one; with no address set at all, crossbind cloud.":
        'En un ejecutor: la dirección propia de la imagen, o si no, la compartida; sin ninguna dirección definida, crossbind cloud.',
    "Under `REMOTE` each toolchain image has its own address: a key of `~/.crossbind/config.json`, overridden by the environment variable of the same name with a `CROSSBIND_` prefix (`CROSSBIND_REMOTE_URL_WEB`). Tokens are secrets and never live in the file: each comes only from the variable paired with its address, so one image's token never reaches another image's runner.":
        'Con `REMOTE`, cada imagen de la cadena de herramientas tiene su propia dirección: una clave de `~/.crossbind/config.json`, sustituida por la variable de entorno del mismo nombre con el prefijo `CROSSBIND_` (`CROSSBIND_REMOTE_URL_WEB`). Los tokens son secretos y nunca están en el archivo: cada uno viene solo de la variable emparejada con su dirección, así que el token de una imagen nunca llega al ejecutor de otra.',
    Address: 'Dirección',
    Token: 'Token',
    'Steps it takes': 'Pasos que recibe',
    'wasm and wasi builds, and the bridge steps of every platform but android':
        'compilaciones wasm y wasi, y los pasos de puentes de todas las plataformas salvo android',
    'android builds and their bridge steps': 'compilaciones android y sus pasos de puentes',
    'linux and linuxmusl builds': 'compilaciones linux y linuxmusl',
    'win32 builds': 'compilaciones win32',
    'every image without an address of its own': 'todas las imágenes sin dirección propia',
    'A step whose image has no address stops before anything is sent; it never falls back to the local Docker or to the cloud.':
        'Un paso cuya imagen no tiene dirección se detiene antes de enviar nada; nunca recurre al Docker local ni a la nube.',
    'A desktop build takes its bridges from the web image, so `-p linux` needs a web runner and a linux runner.':
        'Una compilación de escritorio toma sus puentes de la imagen web, así que `-p linux` necesita un ejecutor web y un ejecutor linux.',
    'Once per image, the build prints which runner its steps go to and which settings chose it.':
        'Una vez por imagen, la compilación imprime a qué ejecutor van sus pasos y qué ajustes lo eligieron.',
    'For a single build, the environment does the same without touching `~/.crossbind/config.json`:':
        'Para una sola compilación, el entorno hace lo mismo sin tocar `~/.crossbind/config.json`:',
    'What travels': 'Qué viaja',
    'Each step is its own request, made only when the build runs that step; a step skipped because nothing changed sends nothing.':
        'Cada paso es su propia solicitud, que solo se hace cuando la compilación ejecuta ese paso; un paso omitido porque nada cambió no envía nada.',
    "**Up:** the folders the step reads under `paths.base`: native sources and headers, the `.crossbind` cache, the output folder, the dependencies' prebuilt and header folders, crossbind's assets, and any file the command line names. JavaScript and TypeScript files, `.env` and `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` and `.git` never leave.":
        '**Subida:** las carpetas que lee el paso dentro de `paths.base`: el código fuente nativo y los archivos de encabezado, la caché `.crossbind`, la carpeta de salida, las carpetas de precompilados y de archivos de encabezado de las dependencias, los recursos de crossbind y cualquier archivo que nombre la línea de comandos. Los archivos de JavaScript y TypeScript, `.env` y `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` y `.git` nunca salen.',
    '**Once:** the runner keeps files by their hash and asks only for what it lacks, so an unchanged file never travels twice, and a cut-off upload resumes.':
        '**Una sola vez:** el ejecutor guarda los archivos por su hash y solo pide lo que le falta, así que un archivo sin cambios nunca viaja dos veces, y una subida interrumpida se reanuda.',
    '**Down:** what the step created or changed in the cache and output folders, checked by hash; files it deleted are deleted locally too. Cargo `target` folders stay on the runner; only the release static libraries come back.':
        '**Bajada:** lo que el paso creó o cambió en las carpetas de caché y de salida, comprobado por hash; los archivos que eliminó también se eliminan en local. Las carpetas `target` de Cargo se quedan en el ejecutor; solo vuelven las bibliotecas estáticas de release.',
    'Versions, security and limits': 'Versiones, seguridad y límites',
    'A runner serves the toolchain of the crossbind that started or generated it. After upgrading crossbind, run `runner delete` and `runner start` again, or rerun `runner init` and redeploy; until then builds stop with `toolchain mismatch`.':
        'Un ejecutor sirve la cadena de herramientas del crossbind que lo inició o lo generó. Después de actualizar crossbind, ejecuta de nuevo `runner delete` y `runner start`, o vuelve a ejecutar `runner init` y despliega otra vez; hasta entonces las compilaciones se detienen con `toolchain mismatch`.',
    'A runner runs any command a token holder sends, with internet access, and keeps what earlier builds left: treat the token like a deploy key, and restart the runner after building something you do not trust.':
        'Un ejecutor ejecuta cualquier comando que envíe quien tenga el token, con acceso a internet, y conserva lo que dejaron compilaciones anteriores: trata el token como una clave de despliegue, y reinicia el ejecutor después de compilar algo en lo que no confías.',
    'A runner token has at least 16 characters. The client follows no redirect and warns when an address is plain http to another machine.':
        'Un token de ejecutor tiene al menos 16 caracteres. El cliente no sigue ninguna redirección y avisa cuando una dirección es http simple hacia otro equipo.',
    'A runner runs one step at a time, so concurrent builds queue. Its disk is a cache: a container started fresh takes its inputs again.':
        'Un ejecutor ejecuta un paso a la vez, así que las compilaciones simultáneas esperan en cola. Su disco es una caché: un contenedor iniciado desde cero vuelve a recibir sus entradas.',
    "C and C++ outputs match a local build byte for byte. Rust archives built on an amd64 runner differ from ones built on arm64: a crate's metadata hash includes the machine that compiled it.":
        'Las salidas de C y C++ coinciden byte a byte con una compilación local. Las bibliotecas estáticas de Rust compiladas en un ejecutor amd64 difieren de las compiladas en arm64: el hash de metadatos de un crate incluye el equipo que lo compiló.',
    'Full reference, with the protocol: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).':
        'Referencia completa, con el protocolo: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).',
};
