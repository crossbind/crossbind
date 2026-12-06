// The guide's "GitHub Releases" page (src/guide/pages/github-releases.js) in Chinese (China), keyed by its English.
export default {
    'GitHub Releases': 'GitHub Releases',
    "Put a desktop app's installers and its update into the GitHub release of its version, from your machine or a workflow.":
        '从你的机器或工作流中，把桌面应用的安装包及其更新放进对应版本的 GitHub release。',
    "`crossbind app upload github` builds a desktop app and uploads its installers to the GitHub release of its version, tagged `v` and `package.json`'s version. `crossbind add @crossbind/extension-github` installs it and lists it. With the updater listed, the release also carries the update, so apps can update from the newest release.":
        '`crossbind app upload github` 会构建桌面应用，并把它的安装程序上传到对应版本的 GitHub Release，其标签为 `v` 加上 `package.json` 中的版本。`crossbind add @crossbind/extension-github` 会安装它并把它列出。列出了更新程序时，该发布还会带上更新，这样应用就能从最新发布更新。',
    Publish: '发布',
    "`-p` names the platform: `macos`, `linux` or `windows`; without it, `CROSSBIND_APP_PLATFORM`, else this machine's. A Mac builds all three, Linux and Windows in Docker:":
        '`-p` 指定平台：`macos`、`linux` 或 `windows`；未指定时使用 `CROSSBIND_APP_PLATFORM`，再没有则使用本机的平台。Mac 可以构建全部三个平台，其中 Linux 和 Windows 在 Docker 中构建：',
    "The release gets every installer's files: the macOS ones named with platform and arch, such as `<name>-darwin-<arch>.dmg`, so one release holds both arches, and the others under their own names. Two files with one name stop the upload before anything uploads.":
        'release 会得到每个安装程序生成的文件：macOS 的文件以平台和架构命名，例如 `<name>-darwin-<arch>.dmg`，这样一个 release 可以同时容纳两种架构；其他文件则使用各自的名称。如果有两个文件同名，上传会在上传任何内容之前停止。',
    "Without a release for the tag, the upload makes one, a draft, which the repository's collaborators see and `crossbind app release github` puts out with no build. The tag points at `GITHUB_SHA` in a workflow of the repository, else at the project's commit when its git origin is the repository, else at the default branch. GitHub writes the notes from the changes since the last release, and a version such as 1.2.3-beta.1 makes a prerelease.":
        '如果该标签没有对应的 release，上传会创建一个草稿 release，仓库的协作者可以看到它，`crossbind app release github` 会在无需构建的情况下发布它。在该仓库的工作流中，标签指向 `GITHUB_SHA`；否则，如果项目的 git origin 就是该仓库，则指向项目的提交；再否则指向默认分支。GitHub 会根据上一个 release 以来的变更撰写说明，1.2.3-beta.1 这样的版本会成为预发布版本。',
    "Publishes that run at once, as a matrix's jobs do, share one release. A file with a name the release already has replaces the old one, so an upload can run again, unless the repository's releases are immutable.":
        '同时运行的发布（例如矩阵中的各个作业）共享同一个 release。与 release 中已有文件同名的文件会替换旧文件，因此上传可以重新运行，除非仓库的 release 是不可变的。',
    'Updates from the release': '从 release 更新',
    'With `updater()` listed the release takes the [update](/guide/updates/) too: its manifest and the file it names, which `CROSSBIND_UPDATER_PRIVATE_KEY` signs. Point the updater at the newest release:':
        '列出了 `updater()` 时，该发布还会包含[更新](/guide/updates/)：它的清单以及清单指向的文件，由 `CROSSBIND_UPDATER_PRIVATE_KEY` 签名。让更新程序指向最新发布：',
    "Apps update from the newest published release, so upload each platform first, as above, and then put the release out with `crossbind app release github`. An upload to a release that is out already stops before its build, as it would change what every user has. (`gh release edit --draft=false` and GitHub's page make a release the latest whatever its version.)":
        '应用会从最新发布的 release 更新，因此请先按上述方式上传每个平台，再用 `crossbind app release github` 发布该 release。向已发布的 release 上传会在构建前停止，因为这会改变所有用户已有的内容。（`gh release edit --draft=false` 和 GitHub 网页都会把 release 设为最新，无论其版本如何。）',
    "GitHub makes a published release the latest unless a newer version is out, so a fix of an older line leaves the newest one latest. It never makes a prerelease the latest, so apps do not update to one, and apps cannot fetch a release of a private repository, which takes a token. The upload warns of both, and when the updater's `url` is not the newest release's address.":
        '除非已有更新的版本，GitHub 会把已发布的 release 设为最新，因此为旧版本线发布修复时，最新的那个仍是最新。它绝不会把预发布版本设为最新，所以应用不会更新到预发布版本；应用也无法获取私有仓库的 release，因为那需要令牌。上传时会对这两种情况发出警告，并在更新程序的 `url` 不是最新发布的地址时发出警告。',
    'The token and the repository': '令牌与仓库',
    "The upload needs a token with write access to the repository's contents: `GH_TOKEN` or `GITHUB_TOKEN`, else the sign-in of the GitHub CLI, `gh`. The build itself never gets the token. The repository is `CROSSBIND_GITHUB_REPOSITORY`, else `GITHUB_REPOSITORY` (GitHub Actions sets it), else `package.json`'s `repository`. The upload checks them all before the build, with the updater's private key where a listed updater needs one.":
        '上传需要一个对仓库内容有写权限的令牌：`GH_TOKEN` 或 `GITHUB_TOKEN`，否则使用 GitHub CLI（`gh`）的登录。构建本身永远拿不到令牌。仓库为 `CROSSBIND_GITHUB_REPOSITORY`，否则为 `GITHUB_REPOSITORY`（由 GitHub Actions 设置），否则为 `package.json` 中的 `repository`。上传会在构建前检查所有这些，并在列出的更新程序需要时检查更新程序的私钥。',
    'From CI': '在 CI 中',
    "In a workflow, the job's own token works: pass `GITHUB_TOKEN: ${{ github.token }}` to the step, with `permissions: contents: write` on the job, and with the updater listed the private key from a secret in `CROSSBIND_UPDATER_PRIVATE_KEY`.":
        '在工作流中，可以使用作业自身的令牌：把 `GITHUB_TOKEN: ${{ github.token }}` 传给步骤，在作业上设置 `permissions: contents: write`，列出了更新程序时，再把 secret 中的私钥传给 `CROSSBIND_UPDATER_PRIVATE_KEY`。',
    '[winget and the Microsoft Store](/guide/winget-microsoft-store/) take the Windows setups from each release that is out.':
        '[winget 和 Microsoft Store](/guide/winget-microsoft-store/) 会从每个已发布的 release 中获取 Windows 安装程序。',
    'The [github](/extensions/github/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/extensions/#replace)). Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases).':
        '这个发布器就是 [github](/extensions/github/) 扩展；你自己的同名扩展会替换它（[扩展](/guide/extensions/#replace)）。完整参考：[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases)。',
};
