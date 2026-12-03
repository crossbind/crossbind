// The guide's "GitHub Releases" page (src/guide/pages/github-releases.js) in Japanese, keyed by its English.
export default {
    'GitHub Releases': 'GitHub Releases',
    "Put a desktop app's installers and its update into the GitHub release of its version, from your machine or a workflow.":
        'デスクトップアプリのインストーラーとアップデートを、手元のマシンやワークフローから、そのバージョンの GitHub Release に入れます。',
    "`crossbind app upload github` builds a desktop app and uploads its installers to the GitHub release of its version, tagged `v` and `package.json`'s version. With `app.updater` the release also carries the update, so apps can update from the newest release.":
        '`crossbind app upload github` は、デスクトップアプリをビルドし、そのインストーラーを、`v` と `package.json` のバージョンをタグとする、そのバージョンの GitHub Release にアップロードします。`app.updater` があるとリリースにはアップデートも入るので、アプリは最新のリリースから更新できます。',
    Publish: '公開',
    "`-p` names the platform: `macos`, `linux` or `windows`; without it, `CROSSBIND_APP_PLATFORM`, else this machine's. A Mac builds all three, Linux and Windows in Docker:":
        '`-p` はプラットフォームを指定します：`macos`、`linux`、`windows` のいずれか。指定しなければ `CROSSBIND_APP_PLATFORM`、それもなければこのマシンのプラットフォームです。Mac は 3 つすべてをビルドでき、Linux と Windows は Docker でビルドします：',
    "The release gets every installer's files: the macOS ones named with platform and arch, such as `<name>-darwin-<arch>.dmg`, so one release holds both arches, and the others under their own names. Two files with one name stop the upload before anything uploads.":
        'リリースにはすべてのインストーラーのファイルが入ります。macOS のものは `<name>-darwin-<arch>.dmg` のようにプラットフォームとアーキテクチャを含む名前になるので、1 つのリリースに両方のアーキテクチャが入ります。ほかのものはそれぞれの名前のままです。同じ名前のファイルが 2 つあると、何かをアップロードする前にアップロードは止まります。',
    "Without a release for the tag, the upload makes one, a draft, which the repository's collaborators see and `crossbind app release github` puts out with no build. The tag points at `GITHUB_SHA` in a workflow of the repository, else at the project's commit when its git origin is the repository, else at the default branch. GitHub writes the notes from the changes since the last release, and a version such as 1.2.3-beta.1 makes a prerelease.":
        'タグのリリースがなければ、アップロードは下書きのリリースを作ります。下書きはリポジトリのコラボレーターに表示され、`crossbind app release github` がビルドを行わずに公開します。タグは、リポジトリのワークフローでは `GITHUB_SHA` を、プロジェクトの git の origin がそのリポジトリならプロジェクトのコミットを、それ以外では既定のブランチを指します。GitHub は前回のリリース以降の変更からノートを書き、1.2.3-beta.1 のようなバージョンはプレリリースになります。',
    "Publishes that run at once, as a matrix's jobs do, share one release. A file with a name the release already has replaces the old one, so an upload can run again, unless the repository's releases are immutable.":
        'マトリックスのジョブのように同時に実行される公開は、1 つのリリースを共有します。リリースにすでにある名前のファイルは古いものを置き換えるので、アップロードはやり直せます。ただし、リポジトリのリリースがイミュータブルな場合は除きます。',
    'Updates from the release': 'リリースからのアップデート',
    'With `app.updater` the release takes the [update](/guide/updates/) too: its manifest and the file it names, which `CROSSBIND_UPDATER_PRIVATE_KEY` signs. Point the updater at the newest release:':
        '`app.updater` があると、リリースには[アップデート](/guide/updates/)も入ります：`CROSSBIND_UPDATER_PRIVATE_KEY` が署名するマニフェストと、それが指定するファイルです。アップデーターを最新のリリースに向けます：',
    "Apps update from the newest published release, so upload each platform first, as above, and then put the release out with `crossbind app release github`. An upload to a release that is out already stops before its build, as it would change what every user has. (`gh release edit --draft=false` and GitHub's page make a release the latest whatever its version.)":
        'アプリは公開済みの最新のリリースから更新されるので、まず上記のように各プラットフォームをアップロードし、その後 `crossbind app release github` でリリースを公開します。公開済みのリリースへのアップロードは、すべてのユーザーが持つものを変えてしまうので、ビルドの前に止まります。なお、`gh release edit --draft=false` や GitHub のページで公開すると、バージョンに関係なくそのリリースが最新になります。',
    "GitHub makes a published release the latest unless a newer version is out, so a fix of an older line leaves the newest one latest. It never makes a prerelease the latest, so apps do not update to one, and apps cannot fetch a release of a private repository, which takes a token. The upload warns of both, and when `app.updater.url` is not the newest release's address.":
        'GitHub は、より新しいバージョンが公開されていない限り、公開したリリースを最新にするので、古い系列の修正をリリースしても最新のものが最新のまま残ります。プレリリースが最新になることはないので、アプリがプレリリースに更新されることはありません。また、プライベートリポジトリのリリースの取得にはトークンが必要なので、アプリはそれを取得できません。アップロードは、この 2 つと、`app.updater.url` が最新のリリースのアドレスでない場合に警告します。',
    'The token and the repository': 'トークンとリポジトリ',
    "The upload needs a token with write access to the repository's contents: `GH_TOKEN` or `GITHUB_TOKEN`, else the sign-in of the GitHub CLI, `gh`. The build itself never gets the token. The repository is `CROSSBIND_GITHUB_REPOSITORY`, else `GITHUB_REPOSITORY` (GitHub Actions sets it), else `package.json`'s `repository`. The upload checks them all before the build, with the updater's private key where `app.updater` needs one.":
        'アップロードには、リポジトリのコンテンツへの書き込み権限を持つトークンが必要です：`GH_TOKEN` か `GITHUB_TOKEN`、なければ GitHub CLI（`gh`）のサインイン。ビルド自体がトークンを受け取ることはありません。リポジトリは `CROSSBIND_GITHUB_REPOSITORY`、なければ `GITHUB_REPOSITORY`（GitHub Actions が設定します）、それもなければ `package.json` の `repository` です。アップロードは、`app.updater` が必要とする場合はアップデーターの秘密鍵も含めて、これらすべてをビルドの前に確認します。',
    'From CI': 'CI から',
    "In a workflow, the job's own token works: pass `GITHUB_TOKEN: ${{ github.token }}` to the step, with `permissions: contents: write` on the job, and with `app.updater` the private key from a secret in `CROSSBIND_UPDATER_PRIVATE_KEY`.":
        'ワークフローでは、ジョブ自身のトークンが使えます：ジョブに `permissions: contents: write` を付けてステップに `GITHUB_TOKEN: ${{ github.token }}` を渡し、`app.updater` がある場合はシークレットから秘密鍵を `CROSSBIND_UPDATER_PRIVATE_KEY` に渡します。',
    '[winget and the Microsoft Store](/guide/winget-microsoft-store/) take the Windows setups from each release that is out.':
        '[winget と Microsoft Store](/guide/winget-microsoft-store/) は、公開された各リリースから Windows のセットアッププログラムを取得します。',
    'The [github](/extensions/github/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/extensions/#replace)). Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases).':
        '[github](/extensions/github/) の拡張機能がこのパブリッシャーです。同じ名前の独自の拡張機能がこれを置き換えます（[拡張機能](/guide/extensions/#replace)）。完全なリファレンス：[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases)。',
};
