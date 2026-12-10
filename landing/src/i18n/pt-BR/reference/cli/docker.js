// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Brazilian Portuguese, keyed by its English.
export default {
    'crossbind docker': 'crossbind docker',
    docker: 'docker',
    'Manages the long-lived toolchain containers RUNNER=DOCKER_EXEC runs steps in.':
        'Gerencia os contêineres de longa duração da toolchain em que RUNNER=DOCKER_EXEC roda as etapas.',
    '`crossbind docker` manages the toolchain containers `RUNNER=DOCKER_EXEC` runs build steps in.':
        '`crossbind docker` gerencia os contêineres da toolchain em que `RUNNER=DOCKER_EXEC` roda as etapas de compilação.',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'Um contêiner por imagem da toolchain e por projeto. `[image]` é `web` (o padrão), `android`, `android-app`, `linux` ou `windows`.',
    Command: 'Comando',
    Does: 'O que faz',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        'cria o contêiner de longa duração em que o `RUNNER=DOCKER_EXEC` roda as etapas',
    'starts it': 'inicia o contêiner',
    'stops it': 'para o contêiner',
    'removes it': 'remove o contêiner',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'roda um programa na imagem web como uma etapa de compilação faria, em `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'O padrão, `RUNNER=DOCKER_RUN`, não precisa de nada disso: ele inicia um contêiner novo da imagem fixada para cada etapa.',
};
