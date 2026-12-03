// The conan extension's page, its README (extensions/conan/README.md), in German, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'C- und C++-Pakete aus ConanCenter, jedes mit der Toolchain des Ziels gebaut, in das es gelinkt wird.',
    npm: 'npm',
    Source: 'Quelle',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind hat sie als Abhängigkeit: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'Ein Build installiert die Pakete für jedes seiner Ziele mit den Compilern und Flags von crossbind und schreibt die verwendeten Versionen in `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) enthält die Optionen, die ein Paket annimmt, was ein Build tut, und die Lizenzzeilen.',
    Platforms: 'Plattformen',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes.':
        'Web-, Android- und iOS-Builds sowie Node.js-Add-ons für Linux, macOS und Windows. Die Toolchain-Images enthalten Conan; iOS- und macOS-Pakete werden auf deinem Mac gebaut, mit dem Conan aus seinem `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) sagt, welches Conan dafür nötig ist.',
    Replace: 'Ersetzen',
    'An extension named `conan` that `crossbind.config.js` lists with a package source of its own takes its place. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) says what one gives.':
        'Eine Erweiterung namens `conan`, die `crossbind.config.js` mit einer eigenen Paketquelle auflistet, nimmt ihren Platz ein. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) sagt, was eine Paketquelle liefert.',
};
