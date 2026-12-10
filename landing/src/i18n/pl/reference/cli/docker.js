// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Polish, keyed by its English.
export default {
    'crossbind docker': 'crossbind docker',
    docker: 'docker',
    'Manages the long-lived toolchain containers RUNNER=DOCKER_EXEC runs steps in.':
        'Zarządza długo działającymi kontenerami łańcucha narzędzi, w których RUNNER=DOCKER_EXEC wykonuje kroki.',
    '`crossbind docker` manages the toolchain containers `RUNNER=DOCKER_EXEC` runs build steps in.':
        '`crossbind docker` zarządza kontenerami łańcucha narzędzi, w których `RUNNER=DOCKER_EXEC` wykonuje kroki budowania.',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'Jeden kontener na obraz łańcucha narzędzi i projekt. `[image]` to `web` (domyślnie), `android`, `android-app`, `linux` lub `windows`.',
    Command: 'Polecenie',
    Does: 'Działanie',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        'tworzy długo działający kontener, w którym `RUNNER=DOCKER_EXEC` uruchamia kroki',
    'starts it': 'uruchamia go',
    'stops it': 'zatrzymuje go',
    'removes it': 'usuwa go',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'uruchamia jeden program w obrazie web tak, jak zrobiłby to krok budowania, w `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'Domyślny `RUNNER=DOCKER_RUN` nie wymaga żadnego z nich: dla każdego kroku uruchamia nowy kontener przypiętego obrazu.',
};
