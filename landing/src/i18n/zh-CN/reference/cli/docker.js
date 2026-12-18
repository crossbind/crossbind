// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Chinese (China), keyed by its English.
export default {
    'crossbind docker-exec': 'crossbind docker-exec',
    'docker-exec': 'docker-exec',
    'Reuse a Docker container across builds in a workspace.': '在工作空间中的多次构建之间复用一个 Docker 容器。',
    'Reuse a Docker container across builds in a workspace. Select the runner with `CROSSBIND_RUNNER=docker-exec`.':
        '在工作空间中的多次构建之间复用一个 Docker 容器。用 `CROSSBIND_RUNNER=docker-exec` 选择该运行器。',
    'The first build starts the container and leaves it available. A stopped container with the same name can block a later build. Remove it when no builds are running.':
        '第一次构建会启动容器并让它保持可用。同名的已停止容器可能会阻碍之后的构建。请在没有构建运行时删除它。',
    'Show the commands for reusable containers.': '显示可复用容器的命令。',
    'Remove the containers owned by this workspace. This can interrupt a running build in another project in the same workspace.':
        '删除属于本工作空间的容器。这可能会中断同一工作空间中另一个项目正在运行的构建。',
};
