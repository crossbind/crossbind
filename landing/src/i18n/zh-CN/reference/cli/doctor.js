// The reference's "crossbind doctor" page (src/reference/pages/cli/doctor.js) in Chinese (China), keyed by its English.
export default {
    'crossbind doctor': 'crossbind doctor',
    doctor: 'doctor',
    'Checks this machine and the project for what a build needs.': '检查本机和项目是否具备构建所需的条件。',
    "`crossbind doctor` checks this machine and the project for what crossbind's builds need.":
        '`crossbind doctor` 检查本机和项目是否具备 crossbind 构建所需的条件。',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        '检查本机和当前文件夹中的项目是否具备 crossbind 构建所需的条件：Node；Docker，或 `RUNNER=REMOTE` 的运行器；在 Mac 上还有 Xcode、CMake 和 `@crossbind/bridge-tools`；项目的配置和扩展能否加载；对于应用，还有它的工具、`adb` 以及每个安装程序所需的条件。扩展可以加入自己的检查，例如 `@crossbind/extension-conan` 会检查 `PATH` 上的 `conan`。',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        '每项检查输出一行：通过时为 `✓`；警告为 `!`，会让部分构建停止；问题为 `✗`，会让构建停止；警告和问题都会说明该怎么做。有问题时以退出代码 1 退出。它不询问任何内容，也不修改任何内容，因此也可以在 CI 中运行；在项目之外，它只检查本机。关于应用商店和为应用签名的密钥，请运行 `crossbind app store` 和 `crossbind app key`。',
};
