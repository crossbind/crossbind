// The conan extension's page, its README (extensions/conan/README.md), in Japanese, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'リンク先のターゲットのツールチェーンでそれぞれビルドされる、ConanCenter の C と C++ のパッケージ。',
    npm: 'npm',
    Source: 'ソース',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind の依存関係に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'ビルドは、crossbind のコンパイラーとフラグで各ターゲット向けにパッケージをインストールし、使ったバージョンを `conan.lock` に書き込みます。パッケージのオプション、ビルドの処理内容、ライセンスの行は [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) にあります。',
    Platforms: 'プラットフォーム',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes.':
        'Web、Android、iOS のビルドと、Linux、macOS、Windows 向けの Node.js アドオン。ツールチェーンイメージには Conan が入っています。iOS と macOS のパッケージは、手元の Mac 上で、`PATH` にある Conan を使ってビルドします。必要な Conan のバージョンは [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) にあります。',
    Replace: '置き換え',
    'An extension named `conan` that `crossbind.config.js` lists with a package source of its own takes its place. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) says what one gives.':
        '`crossbind.config.js` に記載された、独自のパッケージソースを持つ `conan` という名前の拡張機能が、これを置き換えます。パッケージソースが提供するものは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) にあります。',
};
