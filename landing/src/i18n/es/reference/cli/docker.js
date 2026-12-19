// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Spanish, keyed by its English.
export default {
    'crossbind docker-exec': 'crossbind docker-exec',
    'docker-exec': 'docker-exec',
    'Reuse a Docker container across builds in a workspace.':
        'Reutiliza un contenedor de Docker entre compilaciones de un workspace.',
    'Reuse a Docker container across builds in a workspace. Select the runner with `CROSSBIND_RUNNER=docker-exec`.':
        'Reutiliza un contenedor de Docker entre compilaciones de un workspace. Selecciona el ejecutor con `CROSSBIND_RUNNER=docker-exec`.',
    'The first build starts the container and leaves it available. A stopped container with the same name can block a later build. Remove it when no builds are running.':
        'La primera compilación inicia el contenedor y lo deja disponible. Un contenedor detenido con el mismo nombre puede bloquear una compilación posterior. Elimínalo cuando no haya compilaciones en curso.',
    'Show the commands for reusable containers.': 'Muestra los comandos de los contenedores reutilizables.',
    'Remove the containers owned by this workspace. This can interrupt a running build in another project in the same workspace.':
        'Elimina los contenedores de este workspace. Esto puede interrumpir una compilación en curso de otro proyecto del mismo workspace.',
};
