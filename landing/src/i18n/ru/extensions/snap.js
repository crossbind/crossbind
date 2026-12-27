// The snap extension's page, its README (extensions/snap/README.md), in Russian, keyed by its English.
export default {
    snap: 'snap',
    "A Linux app's snap, strictly confined, for the Snap Store.":
        'Snap приложения для Linux со строгой изоляцией, для Snap Store.',
    npm: 'npm',
    Source: 'Исходный код',
    Use: 'Использование',
    "A Linux build then writes a `.snap` named after the app and its architecture beside the app's folder. It holds the app alone: WebKitGTK and GTK come from the GNOME runtime snap, which snapd installs with it.":
        'После этого сборка для Linux записывает рядом с папкой приложения файл `.snap`, названный по приложению и его архитектуре. В нём только само приложение: WebKitGTK и GTK берутся из snap со средой выполнения GNOME, который snapd устанавливает вместе с ним.',
    'Try it on a Linux machine with `sudo snap install --dangerous ./my-app-linux-x64.snap`, then send it to the Snap Store with [`snapStore()`](/guide/snap-store/).':
        'Попробуйте его на компьютере с Linux командой `sudo snap install --dangerous ./my-app-linux-x64.snap`, затем отправьте в Snap Store с помощью [`snapStore()`](/guide/snap-store/).',
    'The Store updates the app. It keeps a prerelease, such as `1.2.3-beta.1`, to its `edge` and `beta` channels.':
        'Приложение обновляет магазин. Предварительную версию, например `1.2.3-beta.1`, он пускает только в каналы `edge` и `beta`.',
    Permissions: 'Разрешения',
    "A snap reaches only what its plugs name. The app gets its windows, sound, network, sign-in and the user's files without asking. `plugs` adds others by [snapd's names](https://snapcraft.io/docs/supported-interfaces), as `camera` and `audio-record`. The user turns those two on, in the system's settings or with `sudo snap connect my-app:camera`, and opens the app again.":
        'Snap получает доступ только к тому, что называют его plugs. Окна, звук, сеть, вход в аккаунт и файлы пользователя приложение получает без вопросов. `plugs` добавляет другие по [их именам в snapd](https://snapcraft.io/docs/supported-interfaces), например `camera` и `audio-record`. Эти два пользователь включает в настройках системы или командой `sudo snap connect my-app:camera` и открывает приложение снова.',
    Platforms: 'Платформы',
    'Linux, x64 and arm64.': 'Linux, x64 и arm64.',
    'Replace or leave out': 'Заменить или исключить',
    "An extension named `snap` with an installer takes its place, and `without: ['snap']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Его место занимает расширение с именем `snap` со своим установщиком, а `without: ['snap']` в `crossbind.config.js` исключает его. Что такое расширение даёт, сказано в [справочнике](/reference/extension-api/publishers/#installers).",
};
