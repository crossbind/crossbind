// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Spanish, keyed by its English.
export default {
    'crossbind docker': 'crossbind docker',
    docker: 'docker',
    'Manages the long-lived toolchain containers RUNNER=DOCKER_EXEC runs steps in.':
        'Gestiona los contenedores de larga duración de la cadena de herramientas en los que RUNNER=DOCKER_EXEC ejecuta los pasos.',
    '`crossbind docker` manages the toolchain containers `RUNNER=DOCKER_EXEC` runs build steps in.':
        '`crossbind docker` gestiona los contenedores de la cadena de herramientas en los que `RUNNER=DOCKER_EXEC` ejecuta los pasos de compilación.',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'Un contenedor por imagen de la cadena de herramientas y proyecto. `[image]` es `web` (el predeterminado), `android`, `android-app`, `linux` o `windows`.',
    Command: 'Comando',
    Does: 'Qué hace',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        'crea el contenedor de larga duración en el que `RUNNER=DOCKER_EXEC` ejecuta los pasos',
    'starts it': 'lo inicia',
    'stops it': 'lo detiene',
    'removes it': 'lo elimina',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'ejecuta un programa en la imagen web como lo haría un paso de compilación, en `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'El predeterminado, `RUNNER=DOCKER_RUN`, no necesita ninguno de estos: inicia un contenedor nuevo de la imagen fijada para cada paso.',
};
