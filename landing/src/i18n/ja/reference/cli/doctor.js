// The reference's "crossbind doctor" page (src/reference/pages/cli/doctor.js) in Japanese, keyed by its English.
export default {
    'crossbind doctor': 'crossbind doctor',
    doctor: 'doctor',
    'Checks this machine and the project for what a build needs.': 'ビルドに必要なものがこのマシンとプロジェクトにそろっているかをチェックします。',
    "`crossbind doctor` checks this machine and the project for what crossbind's builds need.":
        '`crossbind doctor` は、crossbind のビルドに必要なものがこのマシンとプロジェクトにそろっているかをチェックします。',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'crossbind のビルドに必要なものが、このマシンと現在のフォルダーのプロジェクトにそろっているかをチェックします。対象は Node、Docker（または `RUNNER=REMOTE` のランナー）、Mac では Xcode、CMake、`@crossbind/bridge-tools`、プロジェクトの設定と拡張機能が読み込めるか、アプリではそのツール、`adb`、各インストーラーに必要なものです。拡張機能は独自のチェックを加えられます。たとえば `@crossbind/extension-conan` は `PATH` 上の `conan` をチェックします。',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'チェックごとに 1 行を表示します。成功すれば `✓`、一部のビルドを止める警告なら `!`、ビルドを止める問題なら `✗` で、警告と問題には対処法が添えられます。問題があれば終了コード 1 で終了します。何も尋ねず何も変更しないので、CI でも実行できます。プロジェクトの外ではマシンだけをチェックします。ストアとアプリに署名する鍵については、`crossbind app store` と `crossbind app key` を実行してください。',
};
