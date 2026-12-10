// The reference's "crossbind runner" page (src/reference/pages/cli/runner.js) in Russian, keyed by its English.
export default {
    'crossbind runner': 'crossbind runner',
    runner: 'runner',
    'Starts, removes or scaffolds a build runner; its versions, limits and protocol.':
        'Запускает, удаляет или создаёт раннер сборки; его версии, ограничения и протокол.',
    '`crossbind runner` starts a build runner in the local Docker, removes it, or writes a folder that deploys one. `RUNNER=REMOTE` sends builds to it.':
        '`crossbind runner` запускает раннер сборки в локальном Docker, удаляет его или записывает папку, которая развёртывает раннер. `RUNNER=REMOTE` отправляет на него сборки.',
    Commands: 'Команды',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        'Запускает `crossbind-local-runner-<role>` в локальном Docker и выводит команды, которые направляют на него сборки.',
    'Stops and removes that container.': 'Останавливает и удаляет этот контейнер.',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        'Записывает папку развёртывания для `fly`, `cloudflare`, `cloudrun` или `azure` и выводит её шаги с новым токеном. Ничего не запускает.',
    Options: 'Параметры',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        'Тулчейн раннера: `web`, `android`, `linux` или `windows`. Его принимает каждая команда runner.',
    '`start`: the port it listens on.': '`start`: порт, который он слушает.',
    '8787 to 8790, by role': 'от 8787 до 8790, по роли',
    '`start`: the address it listens on.': '`start`: адрес, который он слушает.',
    '`start`: the token builds send to it.': '`start`: токен, который ему отправляют сборки.',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`, иначе новый',
    '`init`: the folder to write.': '`init`: папка, в которую записывать.',
    "`init` for `cloudflare` only: the container's vCPUs, 1 to 4, with the least memory Cloudflare allows them.":
        'только `init` для `cloudflare`: число vCPU контейнера, от 1 до 4, с наименьшим объёмом памяти, который Cloudflare для них допускает.',
    "Cloudflare's `standard-4` instance": 'инстанс Cloudflare `standard-4`',
    '`start` and `init`: a tool image the builds pin to leave out of the runner, as `rust`. The runner holds every other one, and both commands name the ones it holds.':
        '`start` и `init`: закреплённый сборками образ инструмента, который не нужно включать в раннер, например `rust`. Раннер содержит все остальные, и обе команды называют те, которые он содержит.',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        'Как сборки используют раннер: [Удалённые сборки](/guide/remote-builds/#own-runner).',
    'A runner serves the image digest pinned by the crossbind that started or generated it. A build whose crossbind pins another digest stops with `toolchain mismatch: runner has <image>, build pins <image>`: after upgrading crossbind, `runner delete` and `runner start` again, or rerun `runner init` and redeploy. Images are compared by digest, so a runner pulled through a registry mirror serves builds that pin the release digest.':
        'Раннер обслуживает дайджест образа, закреплённый тем crossbind, который его запустил или сгенерировал. Сборка, crossbind которой закрепляет другой дайджест, останавливается с `toolchain mismatch: runner has <image>, build pins <image>`: после обновления crossbind выполните `runner delete` и снова `runner start` или заново запустите `runner init` и разверните раннер ещё раз. Образы сравниваются по дайджесту, поэтому раннер, полученный через зеркало реестра, обслуживает сборки, которые закрепляют дайджест релиза.',
    Limits: 'Ограничения',
    'A runner runs one step at a time; concurrent builds queue.':
        'Раннер выполняет по одному шагу за раз; параллельные сборки встают в очередь.',
    "A step's `make -jN` and `cmake --build -j N` run as many jobs as the runner has cores: the runner replaces the count the client computed for its own machine. On Cloud Run the container sees more cores than the service has (9 on 4 vCPU).":
        '`make -jN` и `cmake --build -j N` шага запускают столько заданий, сколько у раннера ядер: раннер заменяет число, которое клиент вычислил для своей машины. В Cloud Run контейнер видит больше ядер, чем есть у сервиса (9 при 4 vCPU).',
    "Its disk is a cache. When the platform starts the container fresh from its image, the next step uploads its inputs again. Cloud Run keeps that disk in memory, so it counts against the service's `--memory`.":
        'Его диск\u00a0— это кеш. Когда платформа заново запускает контейнер из образа, следующий шаг снова загружает свои входные данные. Cloud Run держит этот диск в памяти, поэтому он расходует `--memory` сервиса.',
    'Cloudflare Workers accept request bodies up to 100 MB on the Free and Pro plans, and Cloud Run 32 MiB per HTTP/1 request, so a large file travels in parts, which resume after a dropped connection. A runner deployed before parts existed (protocol 1) refuses such a file: the build stops naming it, and deploying the runner again with the current crossbind fixes it. Results are not limited.':
        'Cloudflare Workers принимают тела запросов до 100 MB на планах Free и Pro, а Cloud Run\u00a0— 32 MiB на запрос HTTP/1, поэтому большой файл передаётся частями, которые возобновляются после обрыва соединения. Раннер, развёрнутый до появления частей (протокол 1), отклоняет такой файл: сборка останавливается и называет его, а повторное развёртывание раннера с текущим crossbind это исправляет. Результаты не ограничены.',
    'A step answers at once, and heartbeats every 15 seconds while it waits behind another one or runs quietly, so proxies keep the response open.':
        'Шаг отвечает сразу и каждые 15 секунд отправляет сигнал активности, пока ждёт за другим шагом или работает без вывода, чтобы прокси держали ответ открытым.',
    'A request that never reached the runner, such as one whose name lookup failed for a moment, goes again up to twice, a second and then two seconds later. Once a connection opened, a failure stops the build, since the step may have started.':
        'Запрос, который так и не дошёл до раннера, например из-за кратковременного сбоя разрешения имени, отправляется повторно до двух раз\u00a0— через секунду, а затем через две. Если соединение уже открылось, сбой останавливает сборку, поскольку шаг мог начаться.',
    'Cloudflare stops a container whose Durable Object is idle, and the work inside a container does not count as activity. The generated Worker therefore keeps both up with an alarm while a step streams, and lets the container sleep a minute after the last one. The first start after `wrangler deploy` can take minutes while the image spreads, so the first step may fail; the next one finds the runner up.':
        'Cloudflare останавливает контейнер, Durable Object которого простаивает, а работа внутри контейнера не считается активностью. Поэтому сгенерированный Worker поддерживает оба в рабочем состоянии с помощью alarm, пока шаг передаёт поток, и позволяет контейнеру уснуть через минуту после последнего шага. Первый запуск после `wrangler deploy` может занять несколько минут, пока образ распространяется, поэтому первый шаг может завершиться ошибкой; следующий застанет раннер запущенным.',
    "Rust archives built on an amd64 runner (Cloudflare, Fly, Cloud Run, Azure) differ in bytes from ones built on arm64 (Docker on an Apple-silicon Mac), because a crate's metadata hash includes the machine that compiled it. C and C++ outputs match byte for byte.":
        'Архивы Rust, собранные на раннере amd64 (Cloudflare, Fly, Cloud Run, Azure), по байтам отличаются от собранных на arm64 (Docker на Mac с Apple silicon), поскольку хеш метаданных крейта включает машину, которая его скомпилировала. Результаты C и C++ совпадают байт в байт.',
    'Protocol (v2)': 'Протокол (v2)',
    'Every route but `/v1/health` needs `authorization: Bearer <token>`.':
        'Каждому маршруту, кроме `/v1/health`, нужен `authorization: Bearer <token>`.',
    '`GET /v1/health` answers `{ ok, protocol, role, image }`.':
        '`GET /v1/health` отвечает `{ ok, protocol, role, image }`.',
    '`POST /v1/missing` takes `{ hashes }` and answers `{ missing }`, the hashes the runner lacks.':
        '`POST /v1/missing` принимает `{ hashes }` и отвечает `{ missing }`\u00a0— хешами, которых нет у раннера.',
    '`POST /v1/blobs` takes JSON lines of `{ sha256, data }`, base64, and answers `{ stored }`, how many it stored.':
        '`POST /v1/blobs` принимает строки JSON `{ sha256, data }` в base64 и отвечает `{ stored }`\u00a0— сколько он сохранил.',
    "`PUT /v1/blobs/<sha256>` takes one file's bytes, or, with `content-range: bytes <start>-<end>/<total>` and `x-crossbind-upload: <id>`, the next part of one (v2). It answers `{ stored }` once the file is whole, or at once for a file the runner holds; `202 { received }` after an earlier part; and `409 { received }` for a part that does not start where its upload stands.":
        '`PUT /v1/blobs/<sha256>` принимает байты одного файла или, с `content-range: bytes <start>-<end>/<total>` и `x-crossbind-upload: <id>`, следующую часть файла (v2). Он отвечает `{ stored }`, когда файл собран целиком, или сразу для файла, который у раннера уже есть; `202 { received }` после промежуточной части; и `409 { received }` для части, которая начинается не там, где остановилась её загрузка.',
    "`GET /v1/blobs/<sha256>` answers the file's bytes.": '`GET /v1/blobs/<sha256>` отвечает байтами файла.',
    '`POST /v1/exec` takes `{ role, image, rules, mounts, cwd, argv, env }`, where each mount lists its roots, output roots, manifest, folders and present store units. It answers JSON lines: `stdout`, `stderr`, `heartbeat`, `file` (outputs up to 8 MB inline), then `{ exit, outputs, removed }`.':
        '`POST /v1/exec` принимает `{ role, image, rules, mounts, cwd, argv, env }`, где каждое монтирование перечисляет свои корни, корни вывода, манифест, папки и имеющиеся единицы хранилища. Он отвечает строками JSON: `stdout`, `stderr`, `heartbeat`, `file` (выводы до 8 MB прямо в ответе), затем `{ exit, outputs, removed }`.',
    'The server is `core/crossbind/src/runner/` and uses only Node.js built-ins, so the Node.js every crossbind image carries runs it.':
        'Сервер\u00a0— это `core/crossbind/src/runner/`; он использует только встроенные модули Node.js, поэтому его запускает Node.js, который есть в каждом образе crossbind.',
};
