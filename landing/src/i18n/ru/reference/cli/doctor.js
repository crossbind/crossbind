// The reference's "crossbind doctor" page (src/reference/pages/cli/doctor.js) in Russian, keyed by its English.
export default {
    'crossbind doctor': 'crossbind doctor',
    doctor: 'doctor',
    'Checks this machine and the project for what a build needs.':
        'Проверяет, есть ли у этой машины и проекта всё, что нужно для сборки.',
    "`crossbind doctor` checks this machine and the project for what crossbind's builds need.":
        '`crossbind doctor` проверяет, есть ли у этой машины и проекта всё, что нужно для сборок crossbind.',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'Проверяет, есть ли у этой машины и у проекта в текущей папке всё, что нужно для сборок crossbind: Node; Docker или раннеры из `RUNNER=REMOTE`; на Mac\u00a0— Xcode, CMake и `@crossbind/bridge-tools`; загружаются ли конфигурация и расширения проекта; а для приложения\u00a0— его инструмент, `adb` и то, что нужно каждому установщику. Расширение может добавить свои проверки: например, `@crossbind/extension-conan` проверяет `conan` из `PATH`.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'Каждая проверка выводит строку: `✓`, если она пройдена, `!` для предупреждения, из-за которого останавливаются некоторые сборки, или `✗` для проблемы, из-за которой останавливается сборка, вместе с тем, что делать. При проблеме команда завершается с кодом выхода 1. Она ничего не спрашивает и ничего не меняет, поэтому её можно запускать и в CI; вне проекта она проверяет только машину. Для магазинов приложений и ключей, которыми подписывается приложение, запустите `crossbind app store` и `crossbind app key`.',
};
