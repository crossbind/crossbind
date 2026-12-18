// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Korean, keyed by its English.
export default {
    'crossbind docker-exec': 'crossbind docker-exec',
    'docker-exec': 'docker-exec',
    'Reuse a Docker container across builds in a workspace.': '워크스페이스의 빌드 사이에서 Docker 컨테이너를 재사용합니다.',
    'Reuse a Docker container across builds in a workspace. Select the runner with `CROSSBIND_RUNNER=docker-exec`.':
        '워크스페이스의 빌드 사이에서 Docker 컨테이너를 재사용합니다. 러너는 `CROSSBIND_RUNNER=docker-exec`으로 선택하세요.',
    'The first build starts the container and leaves it available. A stopped container with the same name can block a later build. Remove it when no builds are running.':
        '첫 빌드가 컨테이너를 시작하고 쓸 수 있는 상태로 둡니다. 이름이 같은 멈춘 컨테이너가 있으면 이후 빌드가 막힐 수 있습니다. 실행 중인 빌드가 없을 때 삭제하세요.',
    'Show the commands for reusable containers.': '재사용할 수 있는 컨테이너의 명령을 보여 줍니다.',
    'Remove the containers owned by this workspace. This can interrupt a running build in another project in the same workspace.':
        '이 워크스페이스가 소유한 컨테이너를 삭제합니다. 같은 워크스페이스에 있는 다른 프로젝트의 실행 중인 빌드가 중단될 수 있습니다.',
};
