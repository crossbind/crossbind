// The reference's "login, logout, usage and account" page (src/reference/pages/cli/account.js) in Chinese (China), keyed by its English.
export default {
    'login, logout, usage and account': 'login、logout、usage 和 account',
    account: 'account',
    'The commands of your crossbind cloud account.': '你的 crossbind cloud 账号的命令。',
    'Sign in to crossbind cloud, see what you used, sign out, and delete the account.':
        '登录 crossbind cloud、查看用量、退出登录，以及删除账号。',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        '登录 crossbind cloud：在 crossbind.dev/device 上用 Apple、Google 或 GitHub 登录，输入终端中显示的验证码，然后在终端中输入页面显示的数字，因此它需要在终端中运行。令牌保存在 `~/.crossbind/credentials.json` 中。',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        '清除并吊销本机的令牌。`--all` 会吊销已登录该账号的所有机器的令牌。',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        '按镜像显示本月的云端构建时长及剩余时长，以及今天剩余的演练场编译次数。',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        '删除账号并让所有机器退出登录。不加 `--yes` 时，它不会删除任何内容。',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        '它们与 `CLOUD_URL` 通信：默认为 `https://api.crossbind.dev`，除非 `~/.crossbind/config.json` 或 `CROSSBIND_CLOUD_URL` 指定了其他地址。限制以及云端保存的内容：[远程构建](/guide/remote-builds/#cloud)。',
};
