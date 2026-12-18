// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Spanish, keyed by its English.
export default {
    'Remote builds': 'Compilaciones remotas',
    'Run toolchain commands on crossbind cloud or on a server you operate.':
        'Ejecuta los comandos de la cadena de herramientas en crossbind cloud o en un servidor que administres.',
    'Run toolchain commands on crossbind cloud or on a server you operate. Crossbind cloud includes 60 build minutes a month per account. Select a runner in the environment or in [machine settings](/reference/cli/config/).':
        'Ejecuta los comandos de la cadena de herramientas en crossbind cloud o en un servidor que administres. crossbind cloud incluye 60 minutos de compilación al mes por cuenta. Selecciona un ejecutor en el entorno o en los [ajustes locales](/reference/cli/config/).',
    'Where compilation runs': 'Dónde se compila',
    'Docker runs container steps by default. macOS and iOS steps that use Xcode still run on your Mac. A runner changes where a tool runs and leaves the project’s outputs in the usual folder.':
        'Docker ejecuta los pasos de contenedor de forma predeterminada. Los pasos de macOS e iOS que usan Xcode siguen ejecutándose en tu Mac. Un ejecutor cambia dónde se ejecuta una herramienta y deja las salidas del proyecto en la carpeta habitual.',
    'Crossbind cloud': 'Crossbind cloud',
    'Use `CROSSBIND_CLOUD_TOKEN` for a cloud token in CI. Keep it in the job’s secret settings.':
        'Usa `CROSSBIND_CLOUD_TOKEN` para un token de la nube en CI. Guárdalo en los ajustes de secretos del trabajo.',
    'Your own server': 'Tu propio servidor',
    'Keep the token generated at startup. For a hosted service, [crossbind remote init](/reference/cli/runner/) writes deployment files. Set `CROSSBIND_REMOTE_URL` to the server address and `CROSSBIND_REMOTE_TOKEN` to its token. For several servers, supply comma-separated addresses and tokens in matching order. Give each server its own token.':
        'Guarda el token que se genera al iniciar. Para un servicio alojado, [crossbind remote init](/reference/cli/runner/) escribe los archivos de despliegue. Define `CROSSBIND_REMOTE_URL` con la dirección del servidor y `CROSSBIND_REMOTE_TOKEN` con su token. Para varios servidores, indica direcciones y tokens separados por comas en el mismo orden. Da a cada servidor su propio token.',
    'Reuse a local container': 'Reutilizar un contenedor local',
    '[docker-exec](/reference/cli/docker/) reuses a container in the workspace. Deleting it also interrupts any other projects currently using it.':
        '[docker-exec](/reference/cli/docker/) reutiliza un contenedor en el workspace. Eliminarlo también interrumpe cualquier otro proyecto que lo esté usando.',
    'What travels': 'Qué viaja',
    'A remote build sends the files needed by the step, including the packages it uses. Keep private keys outside the project and use a runner you trust.':
        'Una compilación remota envía los archivos que necesita el paso, incluidos los paquetes que usa. Guarda las claves privadas fuera del proyecto y usa un ejecutor de confianza.',
    'See [runner limits](/reference/cli/runner/#limits) for image versions, concurrency and file transfers.':
        'Consulta los [límites del ejecutor](/reference/cli/runner/#limits) para ver las versiones de imagen, la concurrencia y las transferencias de archivos.',
};
