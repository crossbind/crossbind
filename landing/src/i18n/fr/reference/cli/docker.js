// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in French, keyed by its English.
export default {
    'crossbind docker': 'crossbind docker',
    docker: 'docker',
    'Manages the long-lived toolchain containers RUNNER=DOCKER_EXEC runs steps in.':
        'Gère les conteneurs de toolchain de longue durée dans lesquels RUNNER=DOCKER_EXEC exécute les étapes.',
    '`crossbind docker` manages the toolchain containers `RUNNER=DOCKER_EXEC` runs build steps in.':
        '`crossbind docker` gère les conteneurs de toolchain dans lesquels `RUNNER=DOCKER_EXEC` exécute les étapes de build.',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'Un conteneur par image de toolchain et par projet. `[image]` vaut `web` (par défaut), `android`, `android-app`, `linux` ou `windows`.',
    Command: 'Commande',
    Does: 'Rôle',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        'crée le conteneur persistant dans lequel `RUNNER=DOCKER_EXEC` exécute les étapes',
    'starts it': 'le démarre',
    'stops it': 'l’arrête',
    'removes it': 'le supprime',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'exécute un programme dans l’image web comme le ferait une étape de build, dans `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'Le mode par défaut, `RUNNER=DOCKER_RUN`, n’a besoin d’aucune de ces commandes\u00a0: il démarre un nouveau conteneur de l’image épinglée à chaque étape.',
};
