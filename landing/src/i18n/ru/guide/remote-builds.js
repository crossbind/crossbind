// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Russian, keyed by its English.
export default {
    'Remote builds': 'Удалённые сборки',
    'Run the toolchain steps on crossbind cloud or on a runner of your own instead of the local Docker.':
        'Выполняйте шаги тулчейна в crossbind cloud или на собственном раннере вместо локального Docker.',
    'Each toolchain step of a build (compile, link, bindings, cargo, Conan) normally runs in a pinned Docker image on your machine. With `RUNNER=REMOTE` those steps run on a runner instead, crossbind cloud or one of your own, and your machine needs no Docker.':
        'Каждый шаг тулчейна в сборке (компиляция, линковка, биндинги, cargo, Conan) обычно выполняется в закреплённом Docker-образе на вашей машине. С `RUNNER=REMOTE` эти шаги выполняются на раннере\u00a0— в crossbind cloud или на вашем собственном,\u00a0— и вашей машине Docker не нужен.',
    'When it helps': 'Когда это полезно',
    '**A machine without Docker.** The build runs as usual; only its toolchain steps run elsewhere.':
        '**Машина без Docker.** Сборка идёт как обычно, только её шаги тулчейна выполняются в другом месте.',
    '**One build machine for several people.** `crossbind runner start --host 0.0.0.0` serves the other machines on a network you trust.':
        '**Одна машина сборки на несколько человек.** `crossbind runner start --host 0.0.0.0` обслуживает другие машины в сети, которой вы доверяете.',
    '**CI.** Environment variables choose the runner per job, with nothing written to `~/.crossbind/config.json`.':
        '**CI.** Переменные окружения выбирают раннер для каждой задачи, ничего не записывая в `~/.crossbind/config.json`.',
    'iOS and macOS builds still compile with Xcode on the Mac under every runner; only their bridge steps go to the web runner. Your JavaScript never leaves the machine.':
        'Сборки для iOS и macOS при любом раннере по-прежнему компилируются с Xcode на Mac; на веб-раннер уходят только шаги их мостов. Ваш JavaScript никогда не покидает машину.',
    'Apps for Android, Linux and Windows are the exception: `crossbind app` builds them only in the local Docker, under `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`.':
        'Исключение\u00a0— приложения для Android, Linux и Windows: `crossbind app` собирает их только в локальном Docker, при `RUNNER=DOCKER_RUN` или `DOCKER_EXEC`.',
    'crossbind cloud': 'crossbind cloud',
    'Sign in with Apple, Google or GitHub, and every toolchain image (web, android, linux and windows) builds on crossbind cloud:':
        'Войдите через Apple, Google или GitHub, и каждый образ тулчейна (web, android, linux и windows) будет собираться в crossbind cloud:',
    "`crossbind login` shows a code to enter on crossbind cloud's device page, [crossbind.dev/device](https://crossbind.dev/device/), where you sign in with Apple, Google or GitHub. Once you approve the code, the page shows a number to type at the terminal, which gets one try, so `crossbind login` needs a terminal. None of them is asked for a permission, and a GitHub account younger than 30 days signs in as a new account, with no build minutes until it is 30 days old. The token is kept in `~/.crossbind/credentials.json`, readable only by you, and stops working after 90 days unused. The cloud is used only while no runner address is set: setting one, for any image, keeps every image off the cloud.":
        '`crossbind login` показывает код, который нужно ввести на странице устройств crossbind cloud, [crossbind.dev/device](https://crossbind.dev/device/), где вы входите через Apple, Google или GitHub. Когда вы подтвердите код, страница покажет число, которое нужно набрать в терминале, и на это даётся одна попытка, поэтому `crossbind login` нужен терминал. Ни у одного из них не запрашиваются разрешения, а аккаунт GitHub младше 30 дней входит как новый аккаунт, без минут сборки, пока ему не исполнится 30 дней. Токен хранится в `~/.crossbind/credentials.json`, доступном для чтения только вам, и перестаёт работать после 90 дней без использования. Облако используется, только пока не задан адрес раннера: если задать его для любого образа, ни один образ не пойдёт в облако.',
    "**Time.** 60 build minutes a month per account, counted from a build's first step until a minute after its last. They reset on the 1st (UTC); `crossbind usage` shows them by image. An account made by signing in with Apple or Google gets them 30 days after it was made, or as soon as it links a GitHub account on its page.":
        '**Время.** 60 минут сборки в месяц на аккаунт, отсчитываемых от первого шага сборки до минуты после последнего. Они обнуляются 1-го числа (UTC); `crossbind usage` показывает их по образам. Аккаунт, созданный входом через Apple или Google, получает их через 30 дней после создания или сразу, как только на его странице будет привязан аккаунт GitHub.',
    "**Shared caps.** Everyone's build time together is capped per day and per month. When your minutes or a cap run out, steps stop with a message; `CROSSBIND_RUNNER=DOCKER_RUN` builds in the local Docker instead.":
        '**Общие лимиты.** Суммарное время сборок всех пользователей ограничено в день и в месяц. Когда заканчиваются ваши минуты или лимит, шаги останавливаются с сообщением; `CROSSBIND_RUNNER=DOCKER_RUN` собирает в локальном Docker.',
    '**Isolation.** Each account gets a microVM of its own per image, stopped and wiped a minute after its last step.':
        '**Изоляция.** Каждый аккаунт получает собственную microVM на каждый образ, которая останавливается и очищается через минуту после последнего шага.',
    '**Network.** A cloud runner downloads from crates.io, ConanCenter and GitHub and reaches nothing else, so a Conan recipe whose sources live on another host, or a step that uploads, fails there.':
        '**Сеть.** Облачный раннер скачивает с crates.io, ConanCenter и GitHub и больше ни к чему не обращается, поэтому рецепт Conan, исходники которого лежат на другом хосте, или шаг, который что-то загружает наружу, там не работает.',
    '**Versions.** The cloud runs the toolchain images of the current crossbind release; a crossbind that pins other images stops with `toolchain mismatch` until you upgrade.':
        '**Версии.** Облако запускает образы тулчейна текущего релиза crossbind; crossbind, закрепляющий другие образы, останавливается с `toolchain mismatch`, пока вы не обновитесь.',
    "The cloud keeps your GitHub id and name, or Apple's or Google's id for you, when you signed in, your tokens' hashes and how long your runners were up: no email, and none of your sources once a runner stops. `crossbind logout` revokes this machine's token (`--all` every machine's), and `crossbind account delete --yes` deletes the account; see [Privacy](/privacy/).":
        'Облако хранит ваши id и имя в GitHub или id от Apple или Google, время входа, хеши ваших токенов и то, сколько работали ваши раннеры: никакого email и никаких ваших исходников после остановки раннера. `crossbind logout` отзывает токен этой машины (`--all`\u00a0— всех машин), а `crossbind account delete --yes` удаляет аккаунт; см. [Конфиденциальность](/privacy/).',
    'A runner of your own': 'Собственный раннер',
    'A runner is the toolchain image your crossbind pins, plus a small server that ships inside the CLI. Start one in the local Docker to try it, or to build for other machines:':
        'Раннер\u00a0— это образ тулчейна, который закрепляет ваш crossbind, плюс небольшой сервер, поставляемый внутри CLI. Запустите его в локальном Docker, чтобы попробовать или собирать для других машин:',
    '`runner start` prints the next three commands, with its token. It listens on `127.0.0.1`; `--host 0.0.0.0` opens it to other machines over plain HTTP, so keep it on a network you trust or put TLS in front of it. `--role android`, `linux` or `windows` starts the other images, on ports 8788 to 8790; `runner delete` removes a runner.':
        '`runner start` выводит следующие три команды вместе со своим токеном. Он слушает `127.0.0.1`; `--host 0.0.0.0` открывает его другим машинам по обычному HTTP, поэтому держите его в сети, которой доверяете, или поставьте перед ним TLS. `--role android`, `linux` или `windows` запускает другие образы на портах с 8788 по 8790; `runner delete` удаляет раннер.',
    'To run one elsewhere, `crossbind runner init <platform>` writes a deploy folder and prints its steps with a new token:':
        'Чтобы запустить его в другом месте, `crossbind runner init <platform>` записывает папку развёртывания и выводит её шаги с новым токеном:',
    'Writes `Dockerfile` and `fly.toml`. One `performance-4x` machine with 16 GB, stopped when idle.':
        'Записывает `Dockerfile` и `fly.toml`. Одна машина `performance-4x` с 16 GB, которая останавливается при простое.',
    'Writes `Dockerfile`, `wrangler.jsonc` and `src/worker.js`. A `standard-4` container, or 1 to 4 vCPUs with `--vcpu`; it sleeps a minute after the last step.':
        'Записывает `Dockerfile`, `wrangler.jsonc` и `src/worker.js`. Контейнер `standard-4` или от 1 до 4 vCPU с `--vcpu`; засыпает через минуту после последнего шага.',
    'Writes `env.yaml`. 4 vCPU and 8 GiB, one instance, scaled to zero when idle.':
        'Записывает `env.yaml`. 4 vCPU и 8 GiB, один экземпляр, масштабируется до нуля при простое.',
    'Writes `containerapp.yaml`. 4 vCPU and 8 GiB, one replica, scaled to zero about five minutes after the last request; it wakes slower than the others.':
        'Записывает `containerapp.yaml`. 4 vCPU и 8 GiB, одна реплика, масштабируется до нуля примерно через пять минут после последнего запроса; просыпается медленнее остальных.',
    'Only the Cloudflare deploy needs the local Docker: `wrangler deploy` builds the image there. Fly, Cloud Run and Azure start a machine for any request, even one without the token, so keep the address private; the Cloudflare Worker refuses such a request before the container wakes.':
        'Локальный Docker нужен только для развёртывания в Cloudflare: `wrangler deploy` собирает там образ. Fly, Cloud Run и Azure запускают машину на любой запрос, даже без токена, поэтому держите адрес в тайне; Cloudflare Worker отклоняет такой запрос, прежде чем проснётся контейнер.',
    'How a build picks its runner': 'Как сборка выбирает раннер',
    '`RUNNER` in `~/.crossbind/config.json` decides where every toolchain step runs, and the `CROSSBIND_RUNNER` environment variable overrides it for one shell or CI job. `crossbind.config.js` has no runner setting; a project that should always build remotely sets the variables in the script that runs the build.':
        '`RUNNER` в `~/.crossbind/config.json` решает, где выполняется каждый шаг тулчейна, а переменная окружения `CROSSBIND_RUNNER` переопределяет его для одной оболочки или задачи CI. В `crossbind.config.js` нет настройки раннера; проект, который всегда должен собираться удалённо, задаёт переменные в скрипте, запускающем сборку.',
    'The default: a fresh container of the pinned image for each step.':
        'По умолчанию: новый контейнер закреплённого образа для каждого шага.',
    'In the long-lived container `crossbind docker create` made.':
        'В долгоживущем контейнере, созданном `crossbind docker create`.',
    'With the toolchain installed on the machine.': 'С тулчейном, установленным на машине.',
    "On a runner: the image's own address, else the shared one; with no address set at all, crossbind cloud.":
        'На раннере: собственный адрес образа, иначе общий; если адрес вообще не задан\u00a0— crossbind cloud.',
    "Under `REMOTE` each toolchain image has its own address: a key of `~/.crossbind/config.json`, overridden by the environment variable of the same name with a `CROSSBIND_` prefix (`CROSSBIND_REMOTE_URL_WEB`). Tokens are secrets and never live in the file: each comes only from the variable paired with its address, so one image's token never reaches another image's runner.":
        'При `REMOTE` у каждого образа тулчейна свой адрес: ключ в `~/.crossbind/config.json`, который переопределяется одноимённой переменной окружения с префиксом `CROSSBIND_` (`CROSSBIND_REMOTE_URL_WEB`). Токены\u00a0— это секреты, и в файле они не хранятся никогда: каждый берётся только из переменной, парной своему адресу, поэтому токен одного образа никогда не попадает на раннер другого.',
    Address: 'Адрес',
    Token: 'Токен',
    'Steps it takes': 'Какие шаги принимает',
    'wasm and wasi builds, and the bridge steps of every platform but android':
        'сборки wasm и wasi, а также шаги мостов для всех платформ, кроме android',
    'android builds and their bridge steps': 'сборки android и шаги их мостов',
    'linux and linuxmusl builds': 'сборки linux и linuxmusl',
    'win32 builds': 'сборки win32',
    'every image without an address of its own': 'все образы без собственного адреса',
    'A step whose image has no address stops before anything is sent; it never falls back to the local Docker or to the cloud.':
        'Шаг, у образа которого нет адреса, останавливается до отправки чего-либо; он никогда не переходит на локальный Docker или облако.',
    'A desktop build takes its bridges from the web image, so `-p linux` needs a web runner and a linux runner.':
        'Десктопная сборка берёт мосты из образа web, поэтому `-p linux` нужны веб-раннер и linux-раннер.',
    'Once per image, the build prints which runner its steps go to and which settings chose it.':
        'Для каждого образа сборка один раз выводит, на какой раннер уходят её шаги и какие настройки его выбрали.',
    'For a single build, the environment does the same without touching `~/.crossbind/config.json`:':
        'Для одной сборки окружение делает то же самое, не трогая `~/.crossbind/config.json`:',
    'What travels': 'Что передаётся',
    'Each step is its own request, made only when the build runs that step; a step skipped because nothing changed sends nothing.':
        'Каждый шаг\u00a0— отдельный запрос, который отправляется, только когда сборка выполняет этот шаг; шаг, пропущенный потому, что ничего не изменилось, ничего не отправляет.',
    "**Up:** the folders the step reads under `paths.base`: native sources and headers, the `.crossbind` cache, the output folder, the dependencies' prebuilt and header folders, crossbind's assets, and any file the command line names. JavaScript and TypeScript files, `.env` and `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` and `.git` never leave.":
        '**Туда:** папки, которые шаг читает внутри `paths.base`: нативные исходники и заголовочные файлы, кеш `.crossbind`, папка результатов, папки готовых сборок и заголовочных файлов зависимостей, ресурсы crossbind и любой файл, названный в командной строке. Файлы JavaScript и TypeScript, `.env` и `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` и `.git` никогда не уходят.',
    '**Once:** the runner keeps files by their hash and asks only for what it lacks, so an unchanged file never travels twice, and a cut-off upload resumes.':
        '**Один раз:** раннер хранит файлы по их хешу и запрашивает только недостающее, поэтому неизменённый файл никогда не передаётся дважды, а прерванная загрузка возобновляется.',
    '**Down:** what the step created or changed in the cache and output folders, checked by hash; files it deleted are deleted locally too. Cargo `target` folders stay on the runner; only the release static libraries come back.':
        '**Обратно:** то, что шаг создал или изменил в папках кеша и результатов, с проверкой по хешу; удалённые им файлы удаляются и локально. Папки `target` cargo остаются на раннере; возвращаются только релизные статические библиотеки.',
    'Versions, security and limits': 'Версии, безопасность и ограничения',
    'A runner serves the toolchain of the crossbind that started or generated it. After upgrading crossbind, run `runner delete` and `runner start` again, or rerun `runner init` and redeploy; until then builds stop with `toolchain mismatch`.':
        'Раннер обслуживает тулчейн того crossbind, который его запустил или сгенерировал. После обновления crossbind снова выполните `runner delete` и `runner start` или перезапустите `runner init` и разверните заново; до тех пор сборки останавливаются с `toolchain mismatch`.',
    'A runner runs any command a token holder sends, with internet access, and keeps what earlier builds left: treat the token like a deploy key, and restart the runner after building something you do not trust.':
        'Раннер выполняет любую команду, которую присылает владелец токена, с доступом в интернет и хранит то, что оставили предыдущие сборки: обращайтесь с токеном как с ключом развёртывания и перезапускайте раннер после сборки того, чему не доверяете.',
    'A runner token has at least 16 characters. The client follows no redirect and warns when an address is plain http to another machine.':
        'Токен раннера содержит не меньше 16 символов. Клиент не следует перенаправлениям и предупреждает, если адрес\u00a0— обычный http на другую машину.',
    'A runner runs one step at a time, so concurrent builds queue. Its disk is a cache: a container started fresh takes its inputs again.':
        'Раннер выполняет по одному шагу за раз, поэтому параллельные сборки встают в очередь. Его диск\u00a0— это кеш: заново запущенный контейнер снова получает свои входные данные.',
    "C and C++ outputs match a local build byte for byte. Rust archives built on an amd64 runner differ from ones built on arm64: a crate's metadata hash includes the machine that compiled it.":
        'Результаты C и C++ совпадают с локальной сборкой байт в байт. Архивы Rust, собранные на раннере amd64, отличаются от собранных на arm64: хеш метаданных крейта включает машину, которая его скомпилировала.',
    'Full reference, with the protocol: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).':
        'Полный справочник вместе с протоколом: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).',
};
