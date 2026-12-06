// The conan extension's page, its README (extensions/conan/README.md), in German, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'C- und C++-Pakete aus ConanCenter, jedes mit der Toolchain des Ziels gebaut, in das es gelinkt wird.',
    npm: 'npm',
    Source: 'Quelle',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the packages the project uses:":
        'Das installiert sie mit dem Paketmanager des Projekts und listet sie in `crossbind.config.js`, wo sie die Pakete aufnimmt, die das Projekt nutzt:',
    Use: 'Verwendung',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'Ein Build installiert die Pakete für jedes seiner Ziele mit den Compilern und Flags von crossbind und schreibt die verwendeten Versionen in `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) enthält die Optionen, die ein Paket annimmt, was ein Build tut, und die Lizenzzeilen.',
    Platforms: 'Plattformen',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes. No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Web-, Android- und iOS-Builds sowie Node.js-Add-ons für Linux, macOS und Windows. Die Toolchain-Images bringen Conan mit; iOS- und macOS-Pakete werden auf Ihrem Mac gebaut, mit dem Conan aus dessen `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) sagt, welches Conan das voraussetzt. Kein WASI: Conan hat kein WASI-Ziel, daher stoppt `crossbind build -p wasi`, solange conan gelistet ist.',
    'A library may declare Conan packages too. The build takes each package once: at the version the project declares, else at the highest one declared, while their options agree.':
        'Auch eine Bibliothek kann Conan-Pakete deklarieren. Der Build nimmt jedes Paket einmal: in der Version, die das Projekt deklariert, sonst in der höchsten deklarierten, solange ihre Optionen übereinstimmen.',
};
