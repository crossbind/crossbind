// The guide's "GitHub Releases" page (src/guide/pages/github-releases.js) in Chinese (Taiwan), keyed by its English.
export default {
    'GitHub Releases': 'GitHub Releases',
    "Put a desktop app's installers and its update into the GitHub release of its version, from your machine or a workflow.":
        '從你的電腦或工作流程，把桌面應用程式的安裝檔及其更新放進對應版本的 GitHub release。',
    "`crossbind app upload github` builds a desktop app and uploads its installers to the GitHub release of its version, tagged `v` and `package.json`'s version. `crossbind add @crossbind/extension-github` installs it and lists it. With the updater listed, the release also carries the update, so apps can update from the newest release.":
        '`crossbind app upload github` 會建置桌面應用程式，並把它的安裝程式上傳到對應版本的 GitHub Release，其標籤為 `v` 加上 `package.json` 中的版本。`crossbind add @crossbind/extension-github` 會安裝它並把它列出。列出了更新程式時，該 Release 也會帶上更新，讓應用程式能從最新的 Release 更新。',
    Publish: '發布',
    "`-p` names the platform: `macos`, `linux` or `windows`; without it, `CROSSBIND_APP_PLATFORM`, else this machine's. A Mac builds all three, Linux and Windows in Docker:":
        '`-p` 指定平台：`macos`、`linux` 或 `windows`；未指定時使用 `CROSSBIND_APP_PLATFORM`，再沒有則使用這台機器的平台。Mac 可以建置全部三個平台，其中 Linux 和 Windows 在 Docker 中建置：',
    "The release gets every installer's files: the macOS ones named with platform and arch, such as `<name>-darwin-<arch>.dmg`, so one release holds both arches, and the others under their own names. Two files with one name stop the upload before anything uploads.":
        'release 會取得每個安裝程式產生的檔案：macOS 的檔案以平台和架構命名，例如 `<name>-darwin-<arch>.dmg`，這樣一個 release 就能同時容納兩種架構；其他檔案則使用各自的名稱。如果有兩個檔案同名，上傳會在上傳任何內容之前停止。',
    "Without a release for the tag, the upload makes one, a draft, which the repository's collaborators see and `crossbind app release github` puts out with no build. The tag points at `GITHUB_SHA` in a workflow of the repository, else at the project's commit when its git origin is the repository, else at the default branch. GitHub writes the notes from the changes since the last release, and a version such as 1.2.3-beta.1 makes a prerelease.":
        '如果這個標籤沒有對應的 release，上傳會建立一個草稿 release，儲存庫的協作者看得到它，`crossbind app release github` 則會在不需要建置的情況下推出它。在該儲存庫的工作流程中，標籤會指向 `GITHUB_SHA`；否則，如果專案的 git origin 就是該儲存庫，則指向專案的提交；再否則指向預設分支。GitHub 會根據上一個 release 以來的變更撰寫說明，1.2.3-beta.1 這樣的版本會成為發行前版本。',
    "Publishes that run at once, as a matrix's jobs do, share one release. A file with a name the release already has replaces the old one, so an upload can run again, unless the repository's releases are immutable.":
        '同時執行的發布（例如矩陣中的各個作業）會共用同一個 release。與 release 中既有檔案同名的檔案會取代舊檔案，所以上傳可以重新執行，除非儲存庫的 release 是不可變更的。',
    'Updates from the release': '從 release 更新',
    'With `updater()` listed the release takes the [update](/guide/updates/) too: its manifest and the file it names, which `CROSSBIND_UPDATER_PRIVATE_KEY` signs. Point the updater at the newest release:':
        '列出了 `updater()` 時，該 Release 也會包含[更新](/guide/updates/)：它的資訊清單以及資訊清單指向的檔案，由 `CROSSBIND_UPDATER_PRIVATE_KEY` 簽署。讓更新程式指向最新的 Release：',
    "Apps update from the newest published release, so upload each platform first, as above, and then put the release out with `crossbind app release github`. An upload to a release that is out already stops before its build, as it would change what every user has. (`gh release edit --draft=false` and GitHub's page make a release the latest whatever its version.)":
        '應用程式會從最新發布的 release 更新，所以請先依上述方式上傳每個平台，再用 `crossbind app release github` 推出這個 release。上傳到已經推出的 release 會在建置前停止，因為這會改變所有使用者已有的內容。（`gh release edit --draft=false` 和 GitHub 網頁都會把 release 設為最新，不論它的版本為何。）',
    "GitHub makes a published release the latest unless a newer version is out, so a fix of an older line leaves the newest one latest. It never makes a prerelease the latest, so apps do not update to one, and apps cannot fetch a release of a private repository, which takes a token. The upload warns of both, and when the updater's `url` is not the newest release's address.":
        '除非已有更新的版本，GitHub 會把已發布的 Release 設為最新，因此為舊版本線發布修正時，最新的那個仍是最新。它絕不會把發行前版本設為最新，所以應用程式不會更新到發行前版本；應用程式也無法取得私人儲存庫的 Release，因為那需要權杖。上傳時會對這兩種情況發出警告，並在更新程式的 `url` 不是最新 Release 的位址時發出警告。',
    'The token and the repository': '權杖與儲存庫',
    "The upload needs a token with write access to the repository's contents: `GH_TOKEN` or `GITHUB_TOKEN`, else the sign-in of the GitHub CLI, `gh`. The build itself never gets the token. The repository is `CROSSBIND_GITHUB_REPOSITORY`, else `GITHUB_REPOSITORY` (GitHub Actions sets it), else `package.json`'s `repository`. The upload checks them all before the build, with the updater's private key where a listed updater needs one.":
        '上傳需要一個對儲存庫內容有寫入權限的權杖：`GH_TOKEN` 或 `GITHUB_TOKEN`，否則使用 GitHub CLI（`gh`）的登入。建置本身永遠拿不到權杖。儲存庫為 `CROSSBIND_GITHUB_REPOSITORY`，否則為 `GITHUB_REPOSITORY`（由 GitHub Actions 設定），否則為 `package.json` 中的 `repository`。上傳會在建置前檢查所有這些，並在列出的更新程式需要時檢查更新程式的私密金鑰。',
    'From CI': '在 CI 中',
    "In a workflow, the job's own token works: pass `GITHUB_TOKEN: ${{ github.token }}` to the step, with `permissions: contents: write` on the job, and with the updater listed the private key from a secret in `CROSSBIND_UPDATER_PRIVATE_KEY`.":
        '在工作流程中，可以使用作業本身的權杖：把 `GITHUB_TOKEN: ${{ github.token }}` 傳給步驟，在作業上設定 `permissions: contents: write`，列出了更新程式時，再把 secret 中的私密金鑰傳給 `CROSSBIND_UPDATER_PRIVATE_KEY`。',
    '[winget and the Microsoft Store](/guide/winget-microsoft-store/) take the Windows setups from each release that is out.':
        '[winget 和 Microsoft Store](/guide/winget-microsoft-store/) 會從每個已推出的 release 取得 Windows 安裝程式。',
    'The [github](/extensions/github/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/extensions/#replace)). Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases).':
        '這個發布器就是 [github](/extensions/github/) 擴充功能；你自己的同名擴充功能會取代它（[擴充功能](/guide/extensions/#replace)）。完整參考：[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases)。',
};
