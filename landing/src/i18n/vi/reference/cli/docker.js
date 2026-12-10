// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Vietnamese, keyed by its English.
export default {
    'crossbind docker': 'crossbind docker',
    docker: 'docker',
    'Manages the long-lived toolchain containers RUNNER=DOCKER_EXEC runs steps in.':
        'Quản lý các container toolchain chạy lâu dài mà RUNNER=DOCKER_EXEC dùng để chạy các bước.',
    '`crossbind docker` manages the toolchain containers `RUNNER=DOCKER_EXEC` runs build steps in.':
        '`crossbind docker` quản lý các container toolchain mà `RUNNER=DOCKER_EXEC` dùng để chạy các bước build.',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'Một container cho mỗi image toolchain và dự án. `[image]` là `web` (mặc định), `android`, `android-app`, `linux` hoặc `windows`.',
    Command: 'Lệnh',
    Does: 'Chức năng',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        'tạo container tồn tại lâu dài mà `RUNNER=DOCKER_EXEC` chạy các bước trong đó',
    'starts it': 'khởi động nó',
    'stops it': 'dừng nó',
    'removes it': 'xóa nó',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'chạy một chương trình trong image web như một bước build, trong `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'Mặc định, `RUNNER=DOCKER_RUN`, không cần lệnh nào trong số này: nó khởi động một container mới của image được ghim cho mỗi bước.',
};
