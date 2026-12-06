// The conan extension's page, its README (extensions/conan/README.md), in Japanese, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'リンク先のターゲットのツールチェーンでそれぞれビルドされる、ConanCenter の C と C++ のパッケージ。',
    npm: 'npm',
    Source: 'ソース',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the packages the project uses:":
        'これはプロジェクトのパッケージマネージャーでインストールし、`crossbind.config.js` に登録します。そこでプロジェクトが使うパッケージを受け取ります：',
    Use: '使い方',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'ビルドは、crossbind のコンパイラーとフラグで各ターゲット向けにパッケージをインストールし、使ったバージョンを `conan.lock` に書き込みます。パッケージのオプション、ビルドの処理内容、ライセンスの行は [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) にあります。',
    Platforms: 'プラットフォーム',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes. No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Web、Android、iOS のビルドと、Linux、macOS、Windows 向けの Node.js アドオン。ツールチェーンのイメージには Conan が入っています。iOS と macOS のパッケージはお使いの Mac 上で、その `PATH` にある Conan でビルドされます。必要な Conan は [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) にあります。WASI は対象外です。Conan には WASI ターゲットがないため、conan が登録されている間は `crossbind build -p wasi` が停止します。',
    'A library may declare Conan packages too. The build takes each package once: at the version the project declares, else at the highest one declared, while their options agree.':
        'ライブラリも Conan パッケージを宣言できます。ビルドは各パッケージを 1 回だけ取り込みます。バージョンはプロジェクトが宣言したもの、なければ宣言された中で最も高いもので、オプションが一致していることが条件です。',
};
