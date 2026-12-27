// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Russian, keyed by its English.
export default {
    'Use HTTPS for `CROSSBIND_REMOTE_URL`. HTTP is allowed only on `localhost`, `127.0.0.1` and `[::1]`.':
        'Используйте HTTPS для `CROSSBIND_REMOTE_URL`. HTTP разрешён только для `localhost`, `127.0.0.1` и `[::1]`.',
    'Remote builds': 'Удалённые сборки',
    'Run toolchain commands on crossbind cloud or on a server you operate.':
        'Запускайте команды тулчейна в crossbind cloud или на сервере, которым вы управляете.',
    'Run toolchain commands on crossbind cloud or on a server you operate. Crossbind cloud includes 60 build minutes a month per account. Select a runner in the environment or in [machine settings](/reference/cli/config/).':
        'Запускайте команды тулчейна в crossbind cloud или на сервере, которым вы управляете. crossbind cloud включает 60 минут сборки в месяц на аккаунт. Выберите раннер в переменных окружения или в [настройках машины](/reference/cli/config/).',
    'Where compilation runs': 'Где выполняется компиляция',
    'Docker runs container steps by default. macOS and iOS steps that use Xcode still run on your Mac. A runner changes where a tool runs and leaves the project’s outputs in the usual folder.':
        'Docker по умолчанию выполняет шаги в контейнерах. Шаги для macOS и iOS, которые используют Xcode, по-прежнему выполняются на вашем Mac. Раннер меняет место, где работает инструмент, и оставляет результаты проекта в обычной папке.',
    'Crossbind cloud': 'Crossbind cloud',
    'Use `CROSSBIND_CLOUD_TOKEN` for a cloud token in CI. Keep it in the job’s secret settings.':
        'Используйте `CROSSBIND_CLOUD_TOKEN` для облачного токена в CI. Храните его в настройках секретов задания.',
    'Your own server': 'Ваш собственный сервер',
    'Keep the token generated at startup. For a hosted service, [crossbind remote init](/reference/cli/runner/) writes deployment files. Set `CROSSBIND_REMOTE_URL` to the server address and `CROSSBIND_REMOTE_TOKEN` to its token. For several servers, supply comma-separated addresses and tokens in matching order. Give each server its own token.':
        'Сохраните токен, сгенерированный при запуске. Для размещённого сервиса [crossbind remote init](/reference/cli/runner/) записывает файлы развёртывания. Задайте в `CROSSBIND_REMOTE_URL` адрес сервера, а в `CROSSBIND_REMOTE_TOKEN`\u00a0— его токен. Для нескольких серверов укажите адреса и токены через запятую в одинаковом порядке. Дайте каждому серверу собственный токен.',
    'Reuse a local container': 'Повторное использование локального контейнера',
    '[docker-exec](/reference/cli/docker/) reuses a container in the workspace. Deleting it also interrupts any other projects currently using it.':
        '[docker-exec](/reference/cli/docker/) повторно использует контейнер в рабочем пространстве. Его удаление прерывает и все другие проекты, которые сейчас его используют.',
    'What travels': 'Что передаётся',
    'A remote build sends what its steps read: from the workspace, the source, header, build and output folders of the project and its dependencies, and the package that holds each file a command names; from outside the workspace, each package linked in, whole. JavaScript and TypeScript files, `node_modules`, `.git` and credential files such as `.env`, `.npmrc` and `.netrc` stay on the machine. Keep other private files out of those folders, and use a runner you trust.':
        'Удалённая сборка отправляет то, что читают её шаги: из рабочего пространства\u00a0— папки исходников, заголовочных файлов, сборки и результатов проекта и его зависимостей, а также пакет, содержащий каждый файл, который называет команда; извне рабочего пространства\u00a0— каждый подключённый пакет целиком. Файлы JavaScript и TypeScript, `node_modules`, `.git` и файлы с учётными данными, такие как `.env`, `.npmrc` и `.netrc`, остаются на машине. Храните другие закрытые файлы вне этих папок и используйте раннер, которому доверяете.',
    'See [runner limits](/reference/cli/runner/#limits) for image versions, concurrency and file transfers.':
        'Версии образов, параллельность и передача файлов описаны в разделе [ограничения раннера](/reference/cli/runner/#limits).',
};
