// The guide's "Snap Store" page (src/guide/pages/snap-store.js) in Russian, keyed by its English.
export default {
    'Snap Store': 'Snap Store',
    'Release a Linux app in the Snap Store with one command, to its testers first and then to everyone, with its page kept in files.':
        'Выпустите приложение для Linux в Snap Store одной командой: сначала для тестировщиков, затем для всех, а его страница пусть хранится в файлах.',
    "`crossbind upload snap-store -p linux` builds the Linux app's snaps, x64 and arm64, and puts them out to the testers of a Snap Store channel, `edge` unless you name another; `crossbind release snap-store -p linux` then puts them out to everyone.":
        '`crossbind upload snap-store -p linux` собирает snap-пакеты приложения для Linux, x64 и arm64, и выкладывает их тестировщикам канала Snap Store: `edge`, если вы не назвали другой; затем `crossbind release snap-store -p linux` выпускает их для всех.',
    'What it needs': 'Что нужно',
    'Both extensions: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` installs and lists them.':
        'Оба расширения: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` устанавливает их и добавляет в список.',
    "The snap's name, registered to your account on [the Store's page](https://dashboard.snapcraft.io/register-snap/). It is the `name` in `crossbind.config.js`, in lower case with a hyphen for each underscore and dot.":
        'Имя snap, зарегистрированное за вашим аккаунтом на [странице магазина](https://dashboard.snapcraft.io/register-snap/). Это `name` из `crossbind.config.js` строчными буквами, с дефисом вместо каждого подчёркивания и точки.',
    'A [sign-in](#sign-in) to that account.': '[Вход](#sign-in) в этот аккаунт.',
    'The upload checks all of it before the build, and `crossbind store snap-store` lists it at any time, with what each channel has now.':
        'Загрузка проверяет всё это до сборки, а `crossbind store snap-store` в любой момент выводит это вместе с тем, что сейчас есть в каждом канале.',
    'Signing in': 'Вход',
    "The Snap Store takes uploads from an Ubuntu One account. The first upload in a terminal signs you in to it in your browser, on Ubuntu One's own page, so crossbind never sees your password. The browser has to run on the same machine. The system keychain keeps the sign-in, which lasts a year; `crossbind config delete SNAP_STORE_CREDENTIALS` removes it.":
        'Snap Store принимает загрузки от аккаунта Ubuntu One. Первая загрузка в терминале выполняет вход в него в вашем браузере, на странице самого Ubuntu One, поэтому crossbind никогда не видит ваш пароль. Браузер должен работать на той же машине. Вход действует год, и его хранит системная связка ключей; `crossbind config delete SNAP_STORE_CREDENTIALS` удаляет его.',
    'Channels and rollouts': 'Каналы и поэтапное развёртывание',
    'The testing channel an upload puts the snaps on: `edge`, `beta` or `candidate`. A prerelease version, such as `1.2.3-beta.1`, goes to `edge` and `beta` alone.':
        'Тестовый канал, в который загрузка помещает snap-пакеты: `edge`, `beta` или `candidate`. Предварительная версия, например `1.2.3-beta.1`, попадает только в `edge` и `beta`.',
    'Testers get the app with `sudo snap install <name> --edge`. The Store checks each snap, and a person may look at the first one and at one with a new permission: the upload says so, and the snap goes out to its channel once it is let through.':
        'Тестировщики получают приложение командой `sudo snap install <name> --edge`. Магазин проверяет каждый snap, а первый и тот, которому нужно новое разрешение, может посмотреть человек: загрузка сообщит об этом, и после одобрения snap появится в своём канале.',
    '`crossbind release snap-store` puts the newest snaps the testing channels have on `stable`, with no build, after the [page](#page). `--rollout 10` gives them to that percent of the devices first, and a release with a higher `--rollout`, or none, raises it.':
        '`crossbind release snap-store` сначала отправляет [страницу](#page), а затем без сборки помещает в `stable` самые новые snap-пакеты тестовых каналов. `--rollout 10` сначала отдаёт их этому проценту устройств, а выпуск с большим `--rollout` или без него повышает долю.',
    "The app's page": 'Страница приложения',
    "The first snap brings its title, summary and description to the page. A release or `crossbind store snap-store --send` adds the app's icon where the page has none. `store/snap-store` holds the rest, in one language, as the Snap Store shows a page in one:":
        'Первый snap приносит на страницу своё название, краткое описание и описание. Выпуск или `crossbind store snap-store --send` добавляет значок приложения, если на странице его нет. Остальное лежит в `store/snap-store` на одном языке, так как Snap Store показывает страницу только на одном:',
    '`crossbind store snap-store --send` sends what differs from the page the Store has, and a release sends it too. What the folder leaves out stays as the Store has it. Images are PNG or JPEG, and one the Store would refuse stops the command before anything goes.':
        '`crossbind store snap-store --send` отправляет то, что отличается от страницы в магазине, и выпуск тоже это отправляет. То, чего в папке нет, остаётся таким, как в магазине. Изображения\u00a0— PNG или JPEG, и то, которое магазин отклонил бы, останавливает команду до отправки чего-либо.',
    Permissions: 'Разрешения',
    "The user turns on the camera and the microphone of a snap, as [`snap()`](/extensions/snap/#permissions) says. The Store's reviewers can turn one on from the start for an app that needs it: ask in [the Store's forum](https://forum.snapcraft.io/c/store-requests/19).":
        'Камеру и микрофон для snap включает пользователь, как описано в [`snap()`](/extensions/snap/#permissions). Проверяющие магазина могут включить что-то из этого сразу для приложения, которому это нужно: попросите на [форуме магазина](https://forum.snapcraft.io/c/store-requests/19).',
    'From CI': 'Из CI',
    "CI asks nothing, so it takes the sign-in from `CROSSBIND_SNAP_STORE_CREDENTIALS`, a secret that holds what this command of Canonical's snapcraft prints:":
        'CI ничего не спрашивает, поэтому берёт вход из `CROSSBIND_SNAP_STORE_CREDENTIALS`\u00a0— секрета с тем, что выводит эта команда snapcraft, инструмента Canonical:',
    "The snaps build in crossbind's linux image, so any Linux runner with Docker uploads them. A release builds nothing and runs anywhere.":
        'Snap-пакеты собираются в образе linux из crossbind, поэтому их загрузит любой раннер Linux с Docker. Выпуск ничего не собирает и работает где угодно.',
    'The [snap-store](/extensions/snap-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'Этот публикатор\u00a0— расширение [snap-store](/extensions/snap-store/); ваше расширение с этим именем заменяет его ([Расширения](/guide/using-extensions/#replace)). Полный справочник: [Магазины](/reference/app/stores/).',
};
