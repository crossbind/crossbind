// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Russian, keyed by its English.
export default {
    'crossbind docker-exec': 'crossbind docker-exec',
    'docker-exec': 'docker-exec',
    'Reuse a Docker container across builds in a workspace.':
        'Повторно используйте контейнер Docker между сборками в рабочем пространстве.',
    'Reuse a Docker container across builds in a workspace. Select the runner with `CROSSBIND_RUNNER=docker-exec`.':
        'Повторно используйте контейнер Docker между сборками в рабочем пространстве. Выберите раннер с помощью `CROSSBIND_RUNNER=docker-exec`.',
    'The first build starts the container and leaves it available. A stopped container with the same name can block a later build. Remove it when no builds are running.':
        'Первая сборка запускает контейнер и оставляет его доступным. Остановленный контейнер с тем же именем может заблокировать последующую сборку. Удаляйте его, когда сборки не выполняются.',
    'Show the commands for reusable containers.': 'Показывает команды для контейнеров повторного использования.',
    'Remove the containers owned by this workspace. This can interrupt a running build in another project in the same workspace.':
        'Удаляет контейнеры этого рабочего пространства. Это может прервать выполняющуюся сборку другого проекта в том же рабочем пространстве.',
};
