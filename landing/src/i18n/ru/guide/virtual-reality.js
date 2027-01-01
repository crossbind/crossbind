export default {
    "Virtual reality": "Виртуальная реальность",
    "Run a VR scene in a browser, a native app or Godot.":
        "Запустите сцену VR в браузере, нативном приложении или Godot.",
    "Run the [Three.js example](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) from the repository root. Select a bar to start a wave. Try `?view=react` for the JSX version.":
        "Запустите [пример Three.js](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) из корня репозитория. Выберите столбик, чтобы вызвать волну. Чтобы попробовать версию на JSX, добавьте `?view=react`.",
    "Check the [GitHub release]({release}) for `Crossbind-Quest-Pico-Test.zip` (two Android APKs) or `Crossbind-VR.zip` (all examples). The APKs use test keys.":
        "Найдите в [релизе на GitHub]({release}) файл `Crossbind-Quest-Pico-Test.zip` (два APK для Android) или `Crossbind-VR.zip` (все примеры). APK подписаны тестовыми ключами.",
    "WebXR": "WebXR",
    "Serve the page over HTTPS. In a headset browser, start VR directly from a click. On a desktop without a headset, use the preview. Select the orange cube to turn it green.":
        "Отдавайте страницу по HTTPS. В браузере гарнитуры запускайте VR прямо в обработчике нажатия. На компьютере без гарнитуры используйте предпросмотр. Выберите оранжевый куб, чтобы он стал зелёным.",
    "Android / Windows": "Android / Windows",
    "In [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), pull the trigger to light each cube. Set `VITE_XR_FEATURES=1` to try hand tracking and passthrough.":
        "В [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr) нажимайте на курок, чтобы зажечь каждый куб. Задайте `VITE_XR_FEATURES=1`, чтобы проверить отслеживание рук и сквозной обзор.",
    "In a [crossbind app](/guide/apps/), add the native OpenXR extension. Wait for `initNative()` before starting the [scene](/reference/js/xr/). Check head tracking, selection and exit on a headset with an active OpenXR runtime.":
        "Добавьте нативное расширение OpenXR в [приложение crossbind](/guide/apps/). Перед запуском [сцены](/reference/js/xr/) дождитесь завершения `initNative()`. На гарнитуре с активной средой выполнения OpenXR проверьте отслеживание движений головы, выбор объектов и выход.",
    "An app in a window on Quest":
        "Приложение в окне на Quest",
    "Quest shows an Android app in a window that its user moves and resizes. Add the extension to a [crossbind app](/guide/apps/). The same APK still runs on phones:":
        "Quest показывает приложение Android в окне, которое пользователь перемещает и меняет в размере. Добавьте расширение в [приложение crossbind](/guide/apps/). Тот же APK по-прежнему работает на телефонах:",
    "The window opens at 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` sets another size and the least it shrinks to. A window is 320 to 1600 dp wide and 500 to 960 dp high. Check the page at 800 × 500 dp too, the size Meta VR Glasses open the default window at.":
        "Окно открывается в размере 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` задаёт другой размер и наименьший, до которого оно сжимается. Ширина окна — от 320 до 1600 dp, высота — от 500 до 960 dp. Проверьте страницу и в размере 800 × 500 dp: в нём Meta VR Glasses открывают окно по умолчанию.",
    "On Quest 3, Quest 3S and Meta VR Glasses, `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` gives the page a camera that shows the room. A request that names no direction gets the front camera, which shows the user's avatar.":
        "На Quest 3, Quest 3S и Meta VR Glasses `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` даёт странице камеру, которая показывает комнату. Запрос без направления получает фронтальную камеру, которая показывает аватар пользователя.",
    "On Quest, extensions that depend on Google services, including `admob`, `firebase-messaging` and `in-app-review`, do not work. The build warns about permissions that Meta’s store prohibits.":
        "На Quest не работают расширения, зависящие от сервисов Google, в том числе `admob`, `firebase-messaging` и `in-app-review`. При сборке вы увидите предупреждения о разрешениях, запрещённых в магазине Meta.",
    "Enter VR from a Quest window":
        "Переход в VR из окна на Quest",
    "This Android APK opens in a 2D window. If `XR.isSupported()` succeeds, let the user click a button to call `XR.start()`. Selecting the cube calls `session.end()`. Both that action and the system Back button return to the same window.":
        "Приложение из этого APK для Android открывается в окне 2D. Если `XR.isSupported()` подтверждает поддержку VR, активируйте кнопку, которая при нажатии вызывает `XR.start()`. При выборе куба вызывается `session.end()`. Это действие и системная кнопка «Назад» возвращают пользователя в то же окно.",
    "On a supported headset with a hybrid build of crossbind Lab, try **Playground → Light grid → Enter VR** even with Projects off. To test your own page, run `npx crossbind app preview` and choose **Open with VR** in [Projects](/reference/cli/app/#lab-xr). Your page still needs to call `XR.start()`.":
        "На поддерживаемой гарнитуре с гибридной сборкой crossbind Lab попробуйте **Песочница → Световая сетка → Войти в VR**, даже если раздел «Проекты» отключён. Чтобы проверить свою страницу, выполните `npx crossbind app preview` и выберите **Открыть с поддержкой VR** в разделе [Проекты](/reference/cli/app/#lab-xr). Страница должна сама вызвать `XR.start()`.",
    'To publish the app, follow [Meta Horizon Store](/guide/meta-horizon-store/).':
        'Чтобы опубликовать приложение, следуйте странице [Meta Horizon Store](/guide/meta-horizon-store/).',
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "Для [примера Godot](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr) установите Docker, Godot 4.8 и шаблоны экспорта той же версии. Для Quest или Pico настройте в Godot Android SDK и JDK 17. Для SteamVR соберите версию под Windows или Linux.",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "Сначала соберите GDExtension для редактора с помощью `addonOnly`, затем экспортируйте игру. Поочерёдно нажимайте левый и правый курки, чтобы увеличить счёт.",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "Об отслеживании рук и показе окружающего пространства см. [настройки OpenXR](/reference/js/xr/#godot).",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "Если гарнитура подключена по USB, `godot open` устанавливает и открывает последнюю сборку для Android и показывает её журнал, а на Quest и частоту кадров. Без гарнитуры Mac с Apple silicon запускает проект в [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), который вы устанавливаете сами. Симулятор показывает сцену и управление, но не частоту кадров на гарнитуре.",
    "While you work on the game, `godot dev` keeps it open on the headset and shows each edit as you save it. The [Godot extension](/extensions/godot/) says which edits restart the scene or the game:":
        "Пока вы работаете над игрой, `godot dev` держит её открытой на гарнитуре и показывает каждое изменение сразу после сохранения. Какие изменения перезапускают сцену или игру, описано в [расширении Godot](/extensions/godot/):",
    "**Record session** in the simulator's header saves what your head, hands and buttons did. With `--replay`, the same moves test the game after each change. The command fails if the game logs an error, as `push_error()` does, if it crashes, or if it no longer has an action of the recording:":
        "**Record session** в верхней панели симулятора записывает движения головы и рук и нажатия кнопок. С `--replay` те же движения проверяют игру после каждого изменения. Команда завершается с ошибкой, если игра записала в журнал ошибку, как это делает `push_error()`, если она аварийно завершилась или если в ней больше нет действия из записи:",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.":
        "Чтобы собрать Pulse для конкретной гарнитуры, установите [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) в проект и выполните `pnpm run build:android` с `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` или `PULSE_DEVICE=androidxr`.",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot's Mobile renderer. crossbind raises the export's minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "Для гарнитур Android XR укажите `androidxr` в `devices`. Google требует Godot 4.6.2 и OpenXR Vendors 5.1 или новее и рекомендует рендерер Mobile в Godot. crossbind поднимает минимальный SDK экспорта до 34, как требует Google. В Play Console добавьте Android XR в разделе Test and release > Advanced settings > Form factors. После этого [Google Play](/guide/google-play/) принимает игру на отдельный трек тестирования, а выпуск публикует её только на Android XR:",
    "For Steam Frame, add a Linux export preset with the architecture `arm64` in Godot. A Linux build without `-a arm64` stays x64:":
        "Для Steam Frame добавьте в Godot пресет экспорта для Linux с архитектурой `arm64`. Сборка для Linux без `-a arm64` остаётся x64:",
    'Share a Godot game': 'Как поделиться игрой на Godot',
    '`godot preview` writes the game as a preview that opens in VR in crossbind Lab. The players install no APK of the game. They need a build of Lab [with Godot in it](https://github.com/crossbind/crossbind/tree/main/app#with-godot), which the stores do not have yet. See [what a preview takes](/reference/cli/godot/#preview) first.':
        '`godot preview` записывает игру как превью, которое открывается в VR в crossbind Lab. Игроки не устанавливают APK игры. Им нужна сборка Lab, [в которую входит Godot](https://github.com/crossbind/crossbind/tree/main/app#with-godot); в магазинах её пока нет. Сначала посмотрите, [что нужно для превью](/reference/cli/godot/#preview).',
    'Create an organization in [crossbind cloud](https://cloud.crossbind.dev/) and invite the players. `cloud workspaces` lists its ID, and `cloud create` prints the ID of the project:':
        'Создайте организацию в [crossbind cloud](https://cloud.crossbind.dev/) и пригласите игроков. `cloud workspaces` показывает её ID, а `cloud create` выводит ID проекта:',
    'In Lab, each player signs in, chooses the organization in **Projects** and opens the game with **Open with VR**. To send a new version, run the last two commands again.':
        'В Lab каждый игрок входит в аккаунт, выбирает организацию в разделе **Проекты** и открывает игру кнопкой **Открыть с поддержкой VR**. Чтобы отправить новую версию, снова выполните две последние команды.',
    "A game's scripts run with Lab's own permissions, so open only the games of people you trust. See the [limits of an upload](/reference/cli/account/#uploads).":
        'Скрипты игры работают с разрешениями самого Lab, поэтому открывайте игры только тех, кому доверяете. См. также [ограничения загрузки](/reference/cli/account/#uploads).',
};
