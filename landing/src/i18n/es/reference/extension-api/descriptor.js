// The reference's "Descriptor and roles" page (src/reference/pages/extension-api/descriptor.js) in Spanish, keyed by its English.
export default {
    'Extension descriptors': 'Descriptores de extensión',
    'Import the package root in the build config and call its default export.':
        'Importa la raíz del paquete en la configuración de compilación y llama a su exportación predeterminada.',
    'Import the package root in the build config and call its default export. The returned descriptor states what this extension supplies and which extensions it needs.':
        'Importa la raíz del paquete en la configuración de compilación y llama a su exportación predeterminada. El descriptor devuelto indica lo que aporta esta extensión y qué extensiones necesita.',
    'A native app part': 'Una parte nativa de la app',
    'Stable extension name used in diagnostics, `without` and extension commands.':
        'Nombre estable de la extensión que se usa en los diagnósticos, en `without` y en los comandos de la extensión.',
    'Absolute package folder for the extension’s files.':
        'Carpeta absoluta del paquete para los archivos de la extensión.',
    'Other extensions this one brings. Declare the packages it imports as dependencies.':
        'Otras extensiones que trae esta. Declara como dependencias los paquetes que importa.',
    'Platforms where the extension works.': 'Plataformas en las que funciona la extensión.',
    'Options received from the project.': 'Opciones que recibe del proyecto.',
    'Contributions to a channel opened by another extension. An app opens `app:part`.':
        'Contribuciones a un canal que abre otra extensión. Una app abre `app:part`.',
    '`contract` names the version of this API the extension is written for. This crossbind takes versions `13` to `15`. Name the oldest one that has everything the extension uses, so it builds with as many crossbind versions as it can.':
        '`contract` indica la versión de esta API para la que está escrita la extensión. Este crossbind admite las versiones de `13` a `15`. Indica la más antigua que tenga todo lo que usa la extensión, para que compile con el mayor número posible de versiones de crossbind.',
    'The oldest version this crossbind takes.': 'La versión más antigua que admite este crossbind.',
    'Adds `usePage()` and `nativePart()` to the [native code](/reference/extension-api/native/), `assets`, `hybridManifests` and `window.hybrid` to the [Android part](/reference/extension-api/mobile/), `inStore` to [a part](/reference/extension-api/descriptor/#parts) and `output()` to [a command](/reference/extension-api/publishers/#commands).':
        'Añade `usePage()` y `nativePart()` al [código nativo](/reference/extension-api/native/), `assets`, `hybridManifests` y `window.hybrid` a la [parte de Android](/reference/extension-api/mobile/), `inStore` a [una parte](/reference/extension-api/descriptor/#parts) y `output()` a [un comando](/reference/extension-api/publishers/#commands).',
    'Adds `tv` and the Java class `BackHolder` to the [Android part](/reference/extension-api/mobile/), and `optIn: false` to [an output](/reference/extension-api/api/#the-api). The `install` of a [package source](/reference/extension-api/libraries/#package-sources) receives `libraries`, those the project links.':
        'Añade `tv` y la clase de Java `BackHolder` a la [parte de Android](/reference/extension-api/mobile/), y `optIn: false` a [una salida](/reference/extension-api/api/#the-api). El `install` de una [fuente de paquetes](/reference/extension-api/libraries/#package-sources) recibe `libraries`, las bibliotecas que enlaza el proyecto.',
    'On any other version the build stops and says what to update: the extension or crossbind. An extension that also works with versions from before a breaking change lists them, as in `contract: [12, 13]`. To use a newer function only where the host has it, check `#if CROSSBIND_EXTENSION_CONTRACT >= 15` in C++ and `Extension.CONTRACT` in Java. [The contract](/guide/using-extensions/#contract) says which changes raise the version.':
        'Con cualquier otra versión, la compilación se detiene e indica qué hay que actualizar: la extensión o crossbind. Una extensión que también funciona con versiones anteriores a un cambio incompatible las enumera, como en `contract: [12, 13]`. Para usar una función más reciente solo donde el host la tenga, comprueba `#if CROSSBIND_EXTENSION_CONTRACT >= 15` en C++ y `Extension.CONTRACT` en Java. [El contrato](/guide/using-extensions/#contract) explica qué cambios suben la versión.',
    'Parts and roles': 'Partes y roles',
    'Set `roles` to the roles a part implements. If a part takes `tray` only on macOS, other platforms keep the host’s tray. Set `app:part.options` to a JSON value or return one from a function of `{ platform, app, project }`. The native entry reads it through `registry.options()`. A part that updates the app provides `update`. List third-party code in `bundled` so `crossbind licenses` can include it.':
        'Define `roles` con los roles que implementa una parte. Si una parte asume `tray` solo en macOS, las demás plataformas conservan el icono en la bandeja del host. Define `app:part.options` con un valor JSON o devuélvelo desde una función de `{ platform, app, project }`. El punto de entrada nativo lo lee mediante `registry.options()`. Una parte que actualiza la app proporciona `update`. Enumera el código de terceros en `bundled` para que `crossbind licenses` pueda incluirlo.',
    'A build for a store that updates its apps itself leaves out an extension whose part has `update`. To have another part there instead, give it as `inStore` beside `update`.':
        'Una compilación para una tienda que actualiza sus apps ella misma deja fuera una extensión cuya parte tiene `update`. Para que allí haya otra parte en su lugar, dala como `inStore` junto a `update`.',
    'Put shared files under `sources` and platform-specific files under `macos`, `linux`, `windows`, `ios` or `android`. A platform may add `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` and `maven` as appropriate. See [mobile parts](/reference/extension-api/mobile/), [native code](/reference/extension-api/native/) and [page requests](/reference/extension-api/page/).':
        'Pon los archivos compartidos en `sources` y los específicos de cada plataforma en `macos`, `linux`, `windows`, `ios` o `android`. Una plataforma puede añadir `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` y `maven` según corresponda. Consulta [partes móviles](/reference/extension-api/mobile/), [código nativo](/reference/extension-api/native/) y [solicitudes de la página](/reference/extension-api/page/).',
    "On macOS and iOS, `localizedPlist` gives a text of the `plist` in the app’s other languages, as `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. The build writes those of the languages `app({ languages })` lists.":
        "En macOS e iOS, `localizedPlist` da un texto del `plist` en los demás idiomas de la app, como `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. La compilación escribe los de los idiomas que enumera `app({ languages })`.",
    'In `app:part`, use `ios.swiftPackages` for Swift products pinned to an exact version, `ios.xcodeSources` for Swift files compiled in the app target and `android.strings` for public identifiers in Android resources.':
        'En `app:part`, usa `ios.swiftPackages` para productos de Swift con una versión exacta, `ios.xcodeSources` para archivos Swift compilados en el destino de la aplicación y `android.strings` para identificadores públicos en los recursos de Android.',
    'Other contributions': 'Otras contribuciones',
    '[Archives, recipes and package sources](/reference/extension-api/libraries/).':
        '[Bibliotecas estáticas, recetas y fuentes de paquetes](/reference/extension-api/libraries/).',
    '[Source files and bindings](/reference/extension-api/languages/).':
        '[Archivos de código fuente y bindings](/reference/extension-api/languages/).',
    '[Build and serve a page](/reference/extension-api/languages/#integrations).':
        '[Compilar y servir una página](/reference/extension-api/languages/#integrations).',
    'Describe a platform’s machines and toolchain.':
        'Describe los equipos y la cadena de herramientas de una plataforma.',
    'Return one command as an array of strings for each step. The step supplies `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (names only), `hasNetwork` and `isHeavy`. For package sources, `step.sourceRoot` gives a stable `{ host, container }` mount that covers the store and the work directory. A persistent runner can use it in place of the separate mounts. The runner decides how to mount tools and whether heavy jobs must take turns. The app extension requires `runner.usesDocker = true` for its local Docker image builds. It can read its own `settings`. These are omitted when serializing the step. A runner that transfers files sets `runner.transfersFiles = true` so package sources must declare the store folders to return. A runner that handles `step.cache` (the local directory and sccache variable names) sets `runner.supportsSccache = true`. An optional `runner.describe(settings, { exec, hasImage })` returns lines for `crossbind doctor`.':
        'Devuelve un comando como array de cadenas para cada paso. El paso proporciona `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (solo los nombres), `hasNetwork` e `isHeavy`. Para las fuentes de paquetes, `step.sourceRoot` da un montaje estable `{ host, container }` que abarca el almacén y el directorio de trabajo. Un ejecutor persistente puede usarlo en lugar de los montajes separados. El ejecutor decide cómo montar las herramientas y si los trabajos pesados deben turnarse. La extensión de app exige `runner.usesDocker = true` para sus compilaciones de imágenes locales de Docker. El ejecutor puede leer sus propios `settings`. Estos se omiten al serializar el paso. Un ejecutor que transfiere archivos define `runner.transfersFiles = true`, de modo que las fuentes de paquetes deben declarar las carpetas del almacén que se devuelven. Un ejecutor que gestiona `step.cache` (el directorio local y los nombres de las variables de sccache) define `runner.supportsSccache = true`. Un `runner.describe(settings, { exec, hasImage })` opcional devuelve líneas para `crossbind doctor`.',
    '[Build files for selected targets](/reference/extension-api/api/).':
        '[Compilar archivos para los destinos seleccionados](/reference/extension-api/api/).',
    '[Make a distribution file](/reference/extension-api/publishers/#installers).':
        '[Crear un archivo de distribución](/reference/extension-api/publishers/#installers).',
    '[Send files or a project](/reference/extension-api/publishers/).':
        '[Enviar archivos o un proyecto](/reference/extension-api/publishers/).',
    '[Add commands](/reference/extension-api/publishers/#commands) under the extension name.':
        '[Añadir comandos](/reference/extension-api/publishers/#commands) con el nombre de la extensión.',
    'Declare settings the extension reads on this machine.': 'Declara los ajustes que la extensión lee en este equipo.',
    'Describe keys the project can manage with `crossbind key`.':
        'Describe las claves que el proyecto puede administrar con `crossbind key`.',
};
