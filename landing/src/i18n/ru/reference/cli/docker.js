// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Russian, keyed by its English.
export default {
    'crossbind docker': 'crossbind docker',
    docker: 'docker',
    'Manages the long-lived toolchain containers RUNNER=DOCKER_EXEC runs steps in.':
        'Управляет долгоживущими контейнерами тулчейна, в которых RUNNER=DOCKER_EXEC выполняет шаги.',
    '`crossbind docker` manages the toolchain containers `RUNNER=DOCKER_EXEC` runs build steps in.':
        '`crossbind docker` управляет контейнерами тулчейна, в которых `RUNNER=DOCKER_EXEC` выполняет шаги сборки.',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'Один контейнер на каждый образ тулчейна и проект. `[image]`\u00a0— это `web` (по умолчанию), `android`, `android-app`, `linux` или `windows`.',
    Command: 'Команда',
    Does: 'Что делает',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        'создаёт долгоживущий контейнер, в котором `RUNNER=DOCKER_EXEC` выполняет шаги',
    'starts it': 'запускает его',
    'stops it': 'останавливает его',
    'removes it': 'удаляет его',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'запускает одну программу в образе web так, как это сделал бы шаг сборки, в `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'Вариант по умолчанию, `RUNNER=DOCKER_RUN`, ничего из этого не требует: он запускает новый контейнер закреплённого образа для каждого шага.',
};
