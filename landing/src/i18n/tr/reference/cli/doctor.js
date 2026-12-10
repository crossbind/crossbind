// The reference's "crossbind doctor" page (src/reference/pages/cli/doctor.js) in Turkish, keyed by its English.
export default {
    'crossbind doctor': 'crossbind doctor',
    doctor: 'doctor',
    'Checks this machine and the project for what a build needs.':
        'Bu makinede ve projede bir derlemenin ihtiyaç duyduklarını denetler.',
    "`crossbind doctor` checks this machine and the project for what crossbind's builds need.":
        '`crossbind doctor` bu makinede ve projede crossbind derlemelerinin ihtiyaç duyduklarını denetler.',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        "Bu makinede ve geçerli klasördeki projede crossbind derlemelerinin ihtiyaç duyduğu her şeyin olup olmadığını denetler. Şunlara bakar: Node; Docker ya da `RUNNER=REMOTE` çalıştırıcıları; Mac'te Xcode, CMake ve `@crossbind/bridge-tools`; projenin yapılandırmasının ve uzantılarının yüklenip yüklenmediği; bir uygulamada da aracı, `adb` ve her yükleyicinin ihtiyaçları. Bir uzantı kendi denetimlerini ekleyebilir; örneğin `@crossbind/extension-conan`, `PATH` üzerindeki `conan` komutunu denetler.",
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        "Her denetim bir satır yazdırır: başarılıysa `✓`, bazı derlemeleri durduran bir uyarıysa `!`, bir derlemeyi durduran bir sorunsa `✗`; uyarılar ve sorunlar ne yapılacağını da söyler. Bir sorun bulursa 1 çıkış koduyla sonlanır. Hiçbir şey sormaz ve hiçbir şeyi değiştirmez, bu yüzden CI'da da çalıştırılabilir; bir projenin dışında yalnızca makineyi denetler. Mağazalar ve uygulamayı imzalayan anahtarlar için `crossbind app store` ve `crossbind app key` komutlarını çalıştırın.",
};
