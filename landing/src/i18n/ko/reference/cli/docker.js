// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Korean, keyed by its English.
export default {
    'crossbind docker': 'crossbind docker',
    docker: 'docker',
    'Manages the long-lived toolchain containers RUNNER=DOCKER_EXEC runs steps in.':
        'RUNNER=DOCKER_EXEC가 단계를 실행하는, 오래 유지되는 툴체인 컨테이너를 관리합니다.',
    '`crossbind docker` manages the toolchain containers `RUNNER=DOCKER_EXEC` runs build steps in.':
        '`crossbind docker`는 `RUNNER=DOCKER_EXEC`가 빌드 단계를 실행하는 툴체인 컨테이너를 관리합니다.',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        '툴체인 이미지와 프로젝트마다 컨테이너 하나. `[image]`는 `web`(기본값), `android`, `android-app`, `linux`, `windows` 중 하나입니다.',
    Command: '명령',
    Does: '하는 일',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        '`RUNNER=DOCKER_EXEC`가 단계를 실행하는 오래 유지되는 컨테이너를 만듭니다',
    'starts it': '컨테이너를 시작합니다',
    'stops it': '컨테이너를 멈춥니다',
    'removes it': '컨테이너를 제거합니다',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'web 이미지에서 빌드 단계처럼 `.crossbind/build`에서 프로그램 하나를 실행합니다',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        '기본값인 `RUNNER=DOCKER_RUN`에는 이 중 어느 것도 필요 없습니다. 단계마다 고정된 이미지의 새 컨테이너를 시작합니다.',
};
