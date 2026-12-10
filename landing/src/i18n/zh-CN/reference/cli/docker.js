// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Chinese (China), keyed by its English.
export default {
    'crossbind docker': 'crossbind docker',
    docker: 'docker',
    'Manages the long-lived toolchain containers RUNNER=DOCKER_EXEC runs steps in.':
        '管理 RUNNER=DOCKER_EXEC 在其中运行步骤的长期运行的工具链容器。',
    '`crossbind docker` manages the toolchain containers `RUNNER=DOCKER_EXEC` runs build steps in.':
        '`crossbind docker` 管理 `RUNNER=DOCKER_EXEC` 在其中运行构建步骤的工具链容器。',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        '每个工具链镜像和项目对应一个容器。`[image]` 可以是 `web`（默认）、`android`、`android-app`、`linux` 或 `windows`。',
    Command: '命令',
    Does: '作用',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in': '创建 `RUNNER=DOCKER_EXEC` 运行步骤所用的长期运行容器',
    'starts it': '启动它',
    'stops it': '停止它',
    'removes it': '删除它',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        '像构建步骤那样，在 web 镜像中运行一个程序，工作目录为 `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        '默认的 `RUNNER=DOCKER_RUN` 不需要这些命令：它会为每个步骤启动固定版本镜像的一个新容器。',
};
