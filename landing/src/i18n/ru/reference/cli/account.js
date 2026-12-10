// The reference's "login, logout, usage and account" page (src/reference/pages/cli/account.js) in Russian, keyed by its English.
export default {
    'login, logout, usage and account': 'login, logout, usage и account',
    account: 'account',
    'The commands of your crossbind cloud account.': 'Команды вашего аккаунта в облаке crossbind.',
    'Sign in to crossbind cloud, see what you used, sign out, and delete the account.':
        'Вход в облако crossbind, просмотр использования, выход и удаление аккаунта.',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'Выполняет вход в crossbind cloud: введите выведенный код на crossbind.dev/device, войдя там через Apple, Google или GitHub, затем наберите число, которое показывает страница, поэтому нужен терминал. Токен хранится в `~/.crossbind/credentials.json`.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'Забывает и отзывает токен этой машины. `--all` отзывает токены всех машин, вошедших в аккаунт.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'Время облачной сборки за этот месяц по образам и остаток, а также оставшиеся на сегодня компиляции в песочнице.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'Удаляет аккаунт и завершает вход на всех машинах. Без `--yes` ничего не удаляет.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'Они обращаются к `CLOUD_URL`: `https://api.crossbind.dev`, если `~/.crossbind/config.json` или `CROSSBIND_CLOUD_URL` не называет другой. Ограничения и то, что хранит облако: [Удалённые сборки](/guide/remote-builds/#cloud).',
};
