// The guide's "CLI" page (src/guide/pages/cli.js) in Spanish, keyed by its English.
export default {
    CLI: 'CLI',
    'Every crossbind command and its options.': 'Cada comando de crossbind y sus opciones.',
    'The `crossbind` command builds native code, builds and opens apps, and manages extensions, licenses, build containers and settings. Bundler plugins and React Native run `crossbind build` for you.':
        'El comando `crossbind` compila código nativo, compila y abre apps, y gestiona extensiones, licencias, contenedores de compilación y ajustes. Los plugins de empaquetadores y React Native ejecutan `crossbind build` por ti.',
    'Commands at a glance': 'Los comandos de un vistazo',
    Command: 'Comando',
    Does: 'Qué hace',
    'compiles the project': 'compila el proyecto',
    'builds an app, opens it on the dev server, or makes the key pair for its updates':
        'compila una app, la abre en el servidor de desarrollo o crea el par de claves para sus actualizaciones',
    'installs an extension and adds it to `crossbind.config.js`':
        'instala una extensión y la añade a `crossbind.config.js`',
    'lists the licenses of the native dependencies': 'enumera las licencias de las dependencias nativas',
    'deletes the dependencies built from source': 'elimina las dependencias compiladas desde el código fuente',
    'manages the toolchain containers': 'gestiona los contenedores de la cadena de herramientas',
    'starts, removes or scaffolds build runners': 'inicia, elimina o genera ejecutores de compilación',
    'checks this machine and the project for what a build needs':
        'comprueba que este equipo y el proyecto tengan lo que necesita una compilación',
    'your crossbind cloud account': 'tu cuenta de crossbind cloud',
    'the machine settings in `~/.crossbind/config.json`': 'los ajustes locales de `~/.crossbind/config.json`',
    'Run it from a package script or with `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` and `--version` (`-V`) work anywhere; the other commands need a project in the current folder. `--help` after a command lists its options. Set `DEBUG=1` to see the whole error of a failure.':
        'Ejecútalo desde un script del paquete o con `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` y `--version` (`-V`) funcionan en cualquier lugar; los demás comandos necesitan un proyecto en la carpeta actual. `--help` después de un comando enumera sus opciones. Define `DEBUG=1` para ver el error completo de un fallo.',
    build: 'build',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, o `host` para la plataforma de escritorio de este equipo.',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`, `wasi`, `android` e `ios`; las plataformas de escritorio solo se compilan cuando se nombran',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` o `x64`.',
    'every arch but `wasm64`': 'todas las arquitecturas salvo `wasm64`',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st` (de un solo hilo) o `mt` (multihilo).',
    both: 'ambos',
    '`release` or `debug`.': '`release` o `debug`.',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        'Los binarios que generar: `browser`, `edge`, `node`, `native`, `wasi`, `http` o `app`. Consulta abajo.',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`target.runtimeEnv` de `crossbind.config.js`; sin él, solo las bibliotecas estáticas',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        'Compila `all` (todas las dependencias), o las nombradas (separadas por comas), desde el código fuente en `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` hace lo mismo.',
    'the prebuilt dependencies': 'las dependencias precompiladas',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        'También expone a JavaScript lo que importa el JavaScript de la app en un módulo `browser` y escribe `browser/imports.json`, para una página que resuelve sus importaciones por sí misma, como hace el playground. Con un bundler, de esto se encarga el plugin.',
    'a `browser` module binds only the headers in `paths.native`':
        'un módulo `browser` solo expone los archivos de encabezado de `paths.native`',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        'Una opción de lista admite comas o repeticiones: `-p darwin,linux` o `-p darwin -p linux`. No existen todas las combinaciones: `android`, `ios` y las plataformas de escritorio solo se compilan como `mt`, `wasi` y `edge` son de un solo hilo, e `ios` y `darwin` solo se compilan en macOS (en otros sistemas se omiten).',
    'What `-e` makes on each platform:': 'Lo que genera `-e` en cada plataforma:',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        'En `wasm`: `browser`, `edge` y `node` generan cada uno un módulo y su cargador.',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        'En una plataforma de escritorio: `node` genera un complemento de Node-API, y `native`, un ejecutable.',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        'En `wasi`: `wasi` genera un comando, y `http`, un componente wasi:http.',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        'En cualquier plataforma de apps: `app` genera la app sin su página, que añade `app build`. Es la propia app en `darwin`, `linux` y `win32`, y un proyecto de Xcode o de Gradle en `ios` y `android`.',
    'Android and iOS take no other value: React Native links their archives.':
        'Android e iOS no admiten otro valor: React Native enlaza sus bibliotecas estáticas.',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        'Más en [Navegador](/guide/browser/), [Node.js](/guide/node/) y [Ejecutables](/guide/executables/).',
    '**What it touches:**': '**Qué toca:**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        'Cada paso se ejecuta en un contenedor de la imagen fijada de la cadena de herramientas, o donde lo envíen las [compilaciones remotas](/guide/remote-builds/). `ios` y `darwin` se compilan con Xcode en el equipo Mac.',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        'Escribe la caché en `.crossbind/`, la carpeta de salida (`paths.output`, por defecto `.crossbind/build`) y cachés compartidas en `~/.crossbind/cache/`, que se pueden eliminar siempre que no haya ninguna compilación en curso; un contenedor `DOCKER_EXEC` se vuelve a crear después.',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        'Un proyecto con paquetes de Conan o crates recibe `conan.lock` y `crossbind.cargo.lock` junto a su configuración.',
    'It downloads the crates, Conan packages and sources a build needs.':
        'Descarga los crates, los paquetes de Conan y el código fuente que necesita una compilación.',
    app: 'app',
    'Opens the app on the dev server. Editing the page reloads it; editing native code rebuilds the host and opens the app again.':
        'Abre la app en el servidor de desarrollo. Editar la página la recarga; editar el código nativo recompila el host y vuelve a abrir la app.',
    'Opens an iOS app on the connected iPhone or iPad, or the one named, instead of the Simulator.':
        'Abre una app de iOS en el iPhone o iPad conectado, o en el que se nombre, en lugar del Simulador.',
    'Builds the page and the host and writes the app to `dist/`.':
        'Compila la página y el host y escribe la app en `dist/`.',
    "Says which keys sign the app and where each is kept. `app key upload` makes this machine's upload key for Google Play; `app key updater` prints a new key pair for a desktop app's updates: the public key for `updater({ publicKey })`, the private key for `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built.":
        'Indica qué claves firman la app y dónde se guarda cada una. `app key upload` crea la clave de subida de este equipo para Google Play; `app key updater` imprime un nuevo par de claves para las actualizaciones de una app de escritorio: la clave pública para `updater({ publicKey })`, y la clave privada para `CROSSBIND_UPDATER_PRIVATE_KEY` donde se compila la app.',
    "`app` runs the project's tool, with `crossbind()` in its config: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup or Rolldown, or the command `app({ build })` names in `crossbind.config.js`, as an esbuild or Bun script. `-p` is `macos`, `linux`, `windows`, `ios` or `android`; without it, crossbind takes `CROSSBIND_APP_PLATFORM`, else this machine's desktop platform. The tool's own options, such as `--port` or `--mode`, pass through to it.":
        '`app` ejecuta la herramienta del proyecto, con `crossbind()` en su configuración: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup o Rolldown, o el comando que indica `app({ build })` en `crossbind.config.js`, como un script de esbuild o Bun. `-p` es `macos`, `linux`, `windows`, `ios` o `android`; sin él, crossbind toma `CROSSBIND_APP_PLATFORM` o, si no, la plataforma de escritorio de este equipo. Las opciones propias de la herramienta, como `--port` o `--mode`, se le pasan tal cual.',
    "What each platform's build writes is listed in [Apps](/guide/apps/#develop). `app build -p android` signs with this machine's debug key, or with the upload key `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` and `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` name, and then also writes `dist/<name>-android.aab`, the bundle Google Play takes.":
        'Lo que escribe la compilación de cada plataforma está en [Apps](/guide/apps/#develop). `app build -p android` firma con la clave de depuración de este equipo, o con la clave de subida que nombran `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` y `CROSSBIND_ANDROID_KEYSTORE_PASSWORD`, y entonces también escribe `dist/<name>-android.aab`, el bundle que admite Google Play.',
    "**What it touches:** Linux, Windows and Android apps build in the pinned Docker images, so they need `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`. Android's Gradle caches stay in `~/.crossbind/cache/android/` and its debug key in `~/.crossbind/android/`. An Android app opens through this machine's `adb`, which crossbind does not install. With `--device`, Xcode signs the app for its team with an account Xcode is signed in to, and registers the device with that team.":
        '**Qué toca:** las apps de Linux, Windows y Android se compilan en las imágenes de Docker fijadas, así que necesitan `RUNNER=DOCKER_RUN` o `DOCKER_EXEC`. Las cachés de Gradle de Android quedan en `~/.crossbind/cache/android/`, y su clave de depuración, en `~/.crossbind/android/`. Una app de Android se abre con el `adb` de este equipo, que crossbind no instala. Con `--device`, Xcode firma la app para su equipo de desarrollo con una cuenta con la que Xcode tiene la sesión iniciada, y registra el dispositivo en ese equipo de desarrollo.',
    add: 'add',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        'Instala un paquete de extensión (un nombre, `name@version` o una ruta) con el gestor de paquetes de tu proyecto y lo añade a `extensions` en `crossbind.config.js`. Una biblioteca llega con sus paquetes para las plataformas que compila el proyecto, o las que nombra `-p`. Ejecutarlo de nuevo para el mismo paquete no cambia nada. En Windows, el nombre o la ruta no pueden contener espacios, comillas ni otros caracteres que lea la shell.',
    licenses: 'licenses',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        'Imprime cada dependencia nativa incluida con su licencia SPDX, su versión nativa y la URL de su código fuente, y marca las copyleft con `!`. Solo escribe un archivo cuando una opción lo pide.',
    'Writes a third-party notices file in Markdown.': 'Escribe un archivo de avisos de terceros en Markdown.',
    'Writes a CycloneDX SBOM.': 'Escribe un SBOM CycloneDX.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`, o la ruta de `crossbind.provenance.sbom` del paquete',
    'Writes the list with each license text.': 'Escribe la lista con el texto de cada licencia.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'Termina con un código distinto de cero cuando falta un campo de licencia o no es SPDX válido. Con `-e`, también cuando al binario le falta un aviso que exige la licencia de un tiempo de ejecución incluido.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'Añade lo que el binario de esa plataforma enlaza estáticamente más allá del grafo de paquetes: copias incorporadas y el tiempo de ejecución de la cadena de herramientas.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        'Añade el tiempo de ejecución de crossbind que incorpora un complemento para `--platform`; sin `--platform`, el que incluye su cargador.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        'Añade lo que lleva una app junto a sus paquetes: el tiempo de ejecución de crossbind, Hermes, el `jsi.cpp` de JSI y webview/webview, para la app que nombra `--platform`.',
    "Adds musl's libc, which a static musl executable links.":
        'Añade la libc de musl, que enlaza un ejecutable musl estático.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        'Con `-e node`: escribe el `LICENSE`, el `sbom.cdx.json` y el campo de licencia del `package.json` de un paquete de Node-API.',
    'clean-deps': 'clean-deps',
    '`crossbind clean-deps [names...]` deletes the dependencies `--rebuild-deps` built from source (`.crossbind/deps/`), or only the ones named. The next build uses their prebuilt archives again.':
        '`crossbind clean-deps [names...]` elimina las dependencias que `--rebuild-deps` compiló desde el código fuente (`.crossbind/deps/`), o solo las nombradas. La siguiente compilación vuelve a usar sus bibliotecas estáticas precompiladas.',
    docker: 'docker',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'Un contenedor por imagen de la cadena de herramientas y proyecto. `[image]` es `web` (el predeterminado), `android`, `android-app`, `linux` o `windows`.',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        'crea el contenedor de larga duración en el que `RUNNER=DOCKER_EXEC` ejecuta los pasos',
    'starts it': 'lo inicia',
    'stops it': 'lo detiene',
    'removes it': 'lo elimina',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'ejecuta un programa en la imagen web como lo haría un paso de compilación, en `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'El predeterminado, `RUNNER=DOCKER_RUN`, no necesita ninguno de estos: inicia un contenedor nuevo de la imagen fijada para cada paso.',
    runner: 'runner',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        'Inicia `crossbind-local-runner-<role>` en el Docker local e imprime los comandos que dirigen las compilaciones hacia él.',
    'Stops and removes that container.': 'Detiene y elimina ese contenedor.',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        'Escribe una carpeta de despliegue para `fly`, `cloudflare`, `cloudrun` o `azure` e imprime sus pasos con un token nuevo. No inicia nada.',
    'Their options:': 'Sus opciones:',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        'La cadena de herramientas que tiene el ejecutor: `web`, `android`, `linux` o `windows`. Todos los comandos de runner la admiten.',
    '`start`: the port it listens on.': '`start`: el puerto en el que escucha.',
    '8787 to 8790, by role': 'de 8787 a 8790, según el rol',
    '`start`: the address it listens on.': '`start`: la dirección en la que escucha.',
    '`start`: the token builds send to it.': '`start`: el token que le envían las compilaciones.',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`, o si no, uno nuevo',
    '`init`: the folder to write.': '`init`: la carpeta que escribir.',
    '`init` for `cloudflare` only: 1 to 4 vCPUs.': '`init` solo para `cloudflare`: de 1 a 4 vCPU.',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        'Cómo usan las compilaciones un ejecutor: [Compilaciones remotas](/guide/remote-builds/#own-runner).',
    doctor: 'doctor',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'Comprueba que este equipo y el proyecto de la carpeta actual tengan lo que necesitan las compilaciones de crossbind: Node; Docker, o los ejecutores de `RUNNER=REMOTE`; en un Mac, Xcode, CMake y `@crossbind/bridge-tools`; que la configuración y las extensiones del proyecto se carguen; y, en una app, su herramienta, `adb` y lo que necesita cada instalador. Una extensión puede añadir comprobaciones propias, como `@crossbind/extension-conan`, que comprueba el `conan` del `PATH`.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'Cada comprobación imprime una línea: `✓` si se supera, `!` para una advertencia, que detiene algunas compilaciones, o `✗` para un problema, que detiene una compilación, con lo que hay que hacer. Termina con el código de salida 1 si hay un problema. No pregunta nada ni cambia nada, así que también puede ejecutarse en CI; fuera de un proyecto solo comprueba el equipo. Para las tiendas y las claves que firman la app, ejecuta `crossbind app store` y `crossbind app key`.',
    'login, logout, usage, account': 'login, logout, usage, account',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'Inicia sesión en crossbind cloud: introduce el código impreso en crossbind.dev/device, con la sesión iniciada allí con Apple, Google o GitHub, y luego escribe el número que muestra la página, así que necesita una terminal. El token se guarda en `~/.crossbind/credentials.json`.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'Olvida y revoca el token de este equipo. `--all` revoca los tokens de todos los equipos con la sesión iniciada en la cuenta.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'El tiempo de compilación en la nube de este mes por imagen y lo que queda, y las compilaciones del playground que quedan hoy.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'Elimina la cuenta y cierra la sesión en todos los equipos. Sin `--yes` no elimina nada.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'Se comunican con `CLOUD_URL`: `https://api.crossbind.dev`, a menos que `~/.crossbind/config.json` o `CROSSBIND_CLOUD_URL` indiquen otra. Los límites, y lo que guarda la nube: [Compilaciones remotas](/guide/remote-builds/#cloud).',
    config: 'config',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        'Imprime el valor y el valor predeterminado de `<key>` y de cada clave cuyo nombre lo contiene.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        'Define una clave en `~/.crossbind/config.json`. Una clave desconocida se rechaza.',
    'Removes a key, so its default applies again.':
        'Elimina una clave, para que vuelva a aplicarse su valor predeterminado.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'Imprime los ajustes locales (`system`, el predeterminado). `all` añade la configuración resuelta del proyecto y `project` imprime solo esa, así que ambos necesitan un proyecto.',
    'Lists every key with its description and default.':
        'Enumera todas las claves con su descripción y su valor predeterminado.',
    'The keys:': 'Las claves:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'Dónde se ejecutan los pasos de la cadena de herramientas: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` o `REMOTE`. Entorno: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        'Direcciones de ejecutores para `RUNNER=REMOTE`. Entorno: los mismos nombres con el prefijo `CROSSBIND_`.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'El crossbind cloud de los comandos de cuenta y de las compilaciones en la nube. Entorno: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.':
        'El equipo de desarrollo de Xcode con el que firman las compilaciones de iOS.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        'Un wasi-sdk local, 34 o posterior, para las compilaciones WASI con `RUNNER=LOCAL`. Entorno: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        'Un prefijo de registro desde el que descargar las imágenes fijadas; el digest de la versión se mantiene. Entorno: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        'Una imagen que usar en lugar de la fijada. Sin el digest de la versión, las compilaciones dejan de ser reproducibles. Entorno: `CROSSBIND_IMAGE_WEB` y similares.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'Los tokens de ejecutor no son claves: `CROSSBIND_TOKEN` y `CROSSBIND_TOKEN_<IMAGE>` solo vienen del entorno.',
    'npm create crossbind': 'npm create crossbind',
    'A separate package, `create-crossbind`, scaffolds a project from a template. It asks for a name, a folder and a template, and arguments answer in order: `<dir> <group> <framework|variant> [<variant>]`. The groups are Web, Mobile, Desktop, Backend, Cloud, Native, Library and Extension; `-- --help` lists every template. It writes the folder and prints the next steps; it installs nothing.':
        'Un paquete aparte, `create-crossbind`, crea un proyecto a partir de una plantilla. Pide un nombre, una carpeta y una plantilla, y los argumentos responden en orden: `<dir> <group> <framework|variant> [<variant>]`. Los grupos son Web, Mobile, Desktop, Backend, Cloud, Native, Library y Extension; `-- --help` enumera todas las plantillas. Escribe la carpeta e imprime los siguientes pasos; no instala nada.',
};
