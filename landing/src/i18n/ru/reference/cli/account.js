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
    "List workspaces, view usage and list or create projects.":
        "Показать рабочие области, расход ресурсов и проекты или создать проект.",
    "Build a Playground JSON file, list builds and read logs or results. Reuse the same key for retries.":
        "Собрать JSON из Playground, вывести список сборок, журналы или результаты. При повторе используйте тот же ключ.",
    "List shared previews or upload a web build for project members.":
        "Показать общие превью или загрузить веб-сборку для участников проекта.",
    "Select the workspace and project. For CI, set `CROSSBIND_API_KEY` or grant a GitHub Actions workflow `id-token: write` and set `CROSSBIND_OIDC_GRANT`.":
        "Выберите область и проект. Для CI задайте `CROSSBIND_API_KEY` или разрешите `id-token: write` для процесса GitHub Actions и задайте `CROSSBIND_OIDC_GRANT`.",
    'Limits of an upload': 'Ограничения загрузки',
    'At most 50 MB and 500 files, with `index.html` at the root.':
        'Не более 50 MB и 500 файлов, с `index.html` в корне.',
    'Each upload stays for 30 days. Your next upload to the same project replaces it.':
        'Каждая загрузка хранится 30 дней. Ваша следующая загрузка в тот же проект заменяет её.',
    'An account keeps ten uploads at a time, those of `crossbind app preview --cloud` included.':
        'Аккаунт хранит до десяти загрузок одновременно, включая сделанные через `crossbind app preview --cloud`.',
    'Every member of the workspace can open them. A viewer cannot upload.':
        'Открыть их может любой участник рабочей области. Участник с правом только на просмотр (viewer) загружать не может.',
};
