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
};
