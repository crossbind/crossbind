// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Korean, keyed by its English.
export default {
    'Use HTTPS for `CROSSBIND_REMOTE_URL`. HTTP is allowed only on `localhost`, `127.0.0.1` and `[::1]`.':
        '`CROSSBIND_REMOTE_URL`에는 HTTPS를 사용하세요. HTTP는 `localhost`, `127.0.0.1`, `[::1]`에서만 허용됩니다.',
    'Remote builds': '원격 빌드',
    'Run toolchain commands on crossbind cloud or on a server you operate.':
        '툴체인 명령을 crossbind cloud나 직접 운영하는 서버에서 실행하세요.',
    'Run toolchain commands on crossbind cloud or on a server you operate. Crossbind cloud includes 60 build minutes a month per account. Select a runner in the environment or in [machine settings](/reference/cli/config/).':
        '툴체인 명령을 crossbind cloud나 직접 운영하는 서버에서 실행하세요. crossbind cloud는 계정마다 한 달에 60분의 빌드 시간을 포함합니다. 러너는 환경 변수나 [컴퓨터 설정](/reference/cli/config/)에서 선택하세요.',
    'Where compilation runs': '컴파일이 실행되는 곳',
    'Docker runs container steps by default. macOS and iOS steps that use Xcode still run on your Mac. A runner changes where a tool runs and leaves the project’s outputs in the usual folder.':
        '기본적으로 Docker가 컨테이너 단계를 실행합니다. Xcode를 쓰는 macOS와 iOS 단계는 여전히 내 Mac에서 실행됩니다. 러너는 도구가 실행되는 곳만 바꾸며, 프로젝트의 출력은 평소 폴더에 남습니다.',
    'Crossbind cloud': 'Crossbind cloud',
    'Use `CROSSBIND_CLOUD_TOKEN` for a cloud token in CI. Keep it in the job’s secret settings.':
        'CI의 클라우드 토큰에는 `CROSSBIND_CLOUD_TOKEN`을 쓰세요. 작업의 시크릿 설정에 보관하세요.',
    'Your own server': '내 서버',
    'Keep the token generated at startup. For a hosted service, [crossbind remote init](/reference/cli/runner/) writes deployment files. Set `CROSSBIND_REMOTE_URL` to the server address and `CROSSBIND_REMOTE_TOKEN` to its token. For several servers, supply comma-separated addresses and tokens in matching order. Give each server its own token.':
        '시작할 때 생성된 토큰을 보관하세요. 호스팅 서비스용으로는 [crossbind remote init](/reference/cli/runner/)이 배포 파일을 작성합니다. `CROSSBIND_REMOTE_URL`에 서버 주소를, `CROSSBIND_REMOTE_TOKEN`에 그 토큰을 설정하세요. 서버가 여러 대면 주소와 토큰을 같은 순서로 쉼표로 구분해 지정하세요. 서버마다 별도의 토큰을 주세요.',
    'Reuse a local container': '로컬 컨테이너 재사용하기',
    '[docker-exec](/reference/cli/docker/) reuses a container in the workspace. Deleting it also interrupts any other projects currently using it.':
        '[docker-exec](/reference/cli/docker/) 러너는 워크스페이스의 컨테이너를 재사용합니다. 컨테이너를 삭제하면 지금 그것을 쓰는 다른 프로젝트도 중단됩니다.',
    'What travels': '전송되는 것',
    'A remote build sends what its steps read: from the workspace, the source, header, build and output folders of the project and its dependencies, and the package that holds each file a command names; from outside the workspace, each package linked in, whole. JavaScript and TypeScript files, `node_modules`, `.git` and credential files such as `.env`, `.npmrc` and `.netrc` stay on the machine. Keep other private files out of those folders, and use a runner you trust.':
        '원격 빌드는 단계들이 읽는 것을 보냅니다. 워크스페이스에서는 프로젝트와 그 의존성의 소스, 헤더, 빌드, 출력 폴더와, 명령이 가리키는 각 파일을 담은 패키지를 보내고, 워크스페이스 밖에서는 링크한 각 패키지를 통째로 보냅니다. JavaScript와 TypeScript 파일, `node_modules`, `.git`, 그리고 `.env`, `.npmrc`, `.netrc` 같은 자격 증명 파일은 이 컴퓨터에 남습니다. 다른 비공개 파일은 그 폴더들 밖에 두고, 신뢰하는 러너를 쓰세요.',
    'See [runner limits](/reference/cli/runner/#limits) for image versions, concurrency and file transfers.':
        '이미지 버전, 동시 실행, 파일 전송은 [러너 제한](/reference/cli/runner/#limits)을 참고하세요.',
};
