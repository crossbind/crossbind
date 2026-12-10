// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Chinese (Taiwan), keyed by its English.
export default {
    'crossbind docker': 'crossbind docker',
    docker: 'docker',
    'Manages the long-lived toolchain containers RUNNER=DOCKER_EXEC runs steps in.':
        '管理 RUNNER=DOCKER_EXEC 在其中執行步驟的長期執行工具鏈容器。',
    '`crossbind docker` manages the toolchain containers `RUNNER=DOCKER_EXEC` runs build steps in.':
        '`crossbind docker` 會管理 `RUNNER=DOCKER_EXEC` 在其中執行建置步驟的工具鏈容器。',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        '每個工具鏈映像檔和專案對應一個容器。`[image]` 可以是 `web`（預設）、`android`、`android-app`、`linux` 或 `windows`。',
    Command: '指令',
    Does: '作用',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in': '建立 `RUNNER=DOCKER_EXEC` 執行步驟用的長期執行容器',
    'starts it': '啟動它',
    'stops it': '停止它',
    'removes it': '移除它',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        '像建置步驟那樣，在 web 映像檔中執行一個程式，工作目錄為 `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        '預設的 `RUNNER=DOCKER_RUN` 不需要這些指令：它會為每個步驟啟動固定版本映像檔的一個新容器。',
};
