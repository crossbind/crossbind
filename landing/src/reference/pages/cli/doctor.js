export default {
    slug: 'cli/doctor',
    title: 'crossbind doctor',
    label: 'doctor',
    description: 'Checks this machine and the project for what a build needs.',
    lede: '`crossbind doctor` checks this machine and the project for what crossbind\'s builds need.',
    blocks: [
        { type: 'code', file: 'shell', code: 'crossbind doctor' },
        {
            type: 'p',
            text: 'Checks this machine and the project in the current folder for what crossbind\'s builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project\'s config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.',
        },
        {
            type: 'p',
            text: 'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.',
        },
    ],
};
