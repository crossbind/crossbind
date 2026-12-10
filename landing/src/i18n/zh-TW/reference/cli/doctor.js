// The reference's "crossbind doctor" page (src/reference/pages/cli/doctor.js) in Chinese (Taiwan), keyed by its English.
export default {
    'crossbind doctor': 'crossbind doctor',
    doctor: 'doctor',
    'Checks this machine and the project for what a build needs.': '檢查這台機器和專案是否具備建置所需的條件。',
    "`crossbind doctor` checks this machine and the project for what crossbind's builds need.":
        '`crossbind doctor` 會檢查這台機器和專案是否具備 crossbind 建置所需的條件。',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        '檢查這台機器和目前資料夾中的專案是否具備 crossbind 建置所需的條件：Node；Docker，或 `RUNNER=REMOTE` 的執行器；在 Mac 上還有 Xcode、CMake 和 `@crossbind/bridge-tools`；專案的設定和擴充功能能否載入；對於應用程式，還有它的工具、`adb` 以及每個安裝程式所需的條件。擴充功能可以加入自己的檢查，例如 `@crossbind/extension-conan` 會檢查 `PATH` 上的 `conan`。',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        '每項檢查會輸出一行：通過時為 `✓`；警告為 `!`，會讓部分建置停止；問題為 `✗`，會讓建置停止；警告和問題都會說明該怎麼做。有問題時以結束代碼 1 結束。它不詢問任何內容，也不修改任何內容，因此也能在 CI 中執行；在專案之外，它只檢查這台機器。關於商店和為應用程式簽署的金鑰，請執行 `crossbind app store` 和 `crossbind app key`。',
};
