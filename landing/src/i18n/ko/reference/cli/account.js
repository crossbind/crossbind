// The reference's "login, logout, usage and account" page (src/reference/pages/cli/account.js) in Korean, keyed by its English.
export default {
    'login, logout, usage and account': 'login, logout, usage, account',
    account: 'account',
    'The commands of your crossbind cloud account.': 'crossbind 클라우드 계정의 명령.',
    'Sign in to crossbind cloud, see what you used, sign out, and delete the account.':
        'crossbind 클라우드에 로그인하고, 사용량을 확인하고, 로그아웃하고, 계정을 삭제합니다.',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'crossbind cloud에 로그인합니다. Apple, Google 또는 GitHub로 로그인한 상태에서 crossbind.dev/device에 출력된 코드를 입력한 다음, 페이지에 표시된 숫자를 입력하므로 터미널이 필요합니다. 토큰은 `~/.crossbind/credentials.json`에 보관됩니다.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        '이 컴퓨터의 토큰을 잊고 폐기합니다. `--all`은 계정에 로그인한 모든 컴퓨터의 토큰을 폐기합니다.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        '이번 달 이미지별 클라우드 빌드 시간과 남은 시간, 그리고 오늘 남은 플레이그라운드 컴파일 횟수.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        '계정을 삭제하고 모든 컴퓨터에서 로그아웃합니다. `--yes`가 없으면 아무것도 삭제하지 않습니다.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        '이 명령들은 `CLOUD_URL`과 통신합니다. `~/.crossbind/config.json`이나 `CROSSBIND_CLOUD_URL`이 다른 주소를 지정하지 않으면 `https://api.crossbind.dev`입니다. 한도와 클라우드가 보관하는 것: [원격 빌드](/guide/remote-builds/#cloud).',
    "List workspaces, view usage and list or create projects.":
        "워크스페이스와 사용량을 확인하고 프로젝트를 조회하거나 만듭니다.",
    "Build a Playground JSON file, list builds and read logs or results. Reuse the same key for retries.":
        "Playground JSON을 빌드하고 빌드 목록과 로그 또는 결과를 확인합니다. 재시도할 때 같은 키를 사용하세요.",
    "List shared previews or upload a web build for project members.":
        "공유된 미리보기를 조회하거나 프로젝트 멤버를 위해 웹 빌드를 업로드합니다.",
    "Select the workspace and project. For CI, set `CROSSBIND_API_KEY` or grant a GitHub Actions workflow `id-token: write` and set `CROSSBIND_OIDC_GRANT`.":
        "워크스페이스와 프로젝트를 선택하세요. CI에서는 `CROSSBIND_API_KEY`를 설정하거나 GitHub Actions 워크플로에 `id-token: write`를 허용하고 `CROSSBIND_OIDC_GRANT`를 설정하세요.",
    'Limits of an upload': '업로드 제한',
    'At most 50 MB and 500 files, with `index.html` at the root.': '최대 50MB, 파일 500개이며 루트에 `index.html`이 있어야 합니다.',
    'Each upload stays for 30 days. Your next upload to the same project replaces it.':
        '업로드는 30일 동안 보관됩니다. 같은 프로젝트에 다음 업로드를 하면 그것으로 바뀝니다.',
    'An account keeps ten uploads at a time, those of `crossbind app preview --cloud` included.':
        '한 계정은 `crossbind app preview --cloud`로 올린 것을 포함해 업로드를 동시에 10개까지 보관합니다.',
    'Every member of the workspace can open them. A viewer cannot upload.':
        '워크스페이스의 모든 구성원이 열 수 있습니다. 보기 권한만 있는 구성원(viewer)은 업로드할 수 없습니다.',
};
