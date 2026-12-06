// The guide's "GitHub Releases" page (src/guide/pages/github-releases.js) in Korean, keyed by its English.
export default {
    'GitHub Releases': 'GitHub Releases',
    "Put a desktop app's installers and its update into the GitHub release of its version, from your machine or a workflow.":
        '내 컴퓨터나 워크플로에서 데스크톱 앱의 설치 파일과 업데이트를 그 버전의 GitHub 릴리스에 올리세요.',
    "`crossbind app upload github` builds a desktop app and uploads its installers to the GitHub release of its version, tagged `v` and `package.json`'s version. `crossbind add @crossbind/extension-github` installs it and lists it. With the updater listed, the release also carries the update, so apps can update from the newest release.":
        '`crossbind app upload github`는 데스크톱 앱을 빌드하고 설치 프로그램을 해당 버전의 GitHub Release에 올립니다. 이 릴리스의 태그는 `v`와 `package.json`의 버전입니다. `crossbind add @crossbind/extension-github`가 이 확장을 설치하고 나열합니다. 업데이터가 나열되어 있으면 릴리스에 업데이트도 실리므로, 앱이 최신 릴리스에서 업데이트할 수 있습니다.',
    Publish: '게시',
    "`-p` names the platform: `macos`, `linux` or `windows`; without it, `CROSSBIND_APP_PLATFORM`, else this machine's. A Mac builds all three, Linux and Windows in Docker:":
        '`-p`가 플랫폼을 지정합니다: `macos`, `linux`, `windows`. 없으면 `CROSSBIND_APP_PLATFORM`을, 그것도 없으면 이 컴퓨터의 플랫폼을 씁니다. Mac은 세 플랫폼을 모두 빌드하며, Linux와 Windows는 Docker에서 빌드합니다.',
    "The release gets every installer's files: the macOS ones named with platform and arch, such as `<name>-darwin-<arch>.dmg`, so one release holds both arches, and the others under their own names. Two files with one name stop the upload before anything uploads.":
        '릴리스는 모든 설치 프로그램의 파일을 받습니다. macOS 파일은 `<name>-darwin-<arch>.dmg`처럼 플랫폼과 아키텍처를 이름에 넣으므로 한 릴리스에 두 아키텍처가 모두 들어가고, 나머지 파일은 자체 이름을 씁니다. 이름이 같은 파일이 둘 있으면 아무것도 업로드하기 전에 멈춥니다.',
    "Without a release for the tag, the upload makes one, a draft, which the repository's collaborators see and `crossbind app release github` puts out with no build. The tag points at `GITHUB_SHA` in a workflow of the repository, else at the project's commit when its git origin is the repository, else at the default branch. GitHub writes the notes from the changes since the last release, and a version such as 1.2.3-beta.1 makes a prerelease.":
        '태그에 대한 릴리스가 없으면 업로드가 초안 릴리스를 만듭니다. 저장소의 협업자가 볼 수 있으며, `crossbind app release github`가 빌드 없이 공개합니다. 태그는 저장소의 워크플로에서는 `GITHUB_SHA`를, 그렇지 않으면 프로젝트의 git origin이 그 저장소일 때 프로젝트의 커밋을, 그것도 아니면 기본 브랜치를 가리킵니다. GitHub가 마지막 릴리스 이후의 변경 사항으로 노트를 작성하며, 1.2.3-beta.1 같은 버전은 프리릴리스가 됩니다.',
    "Publishes that run at once, as a matrix's jobs do, share one release. A file with a name the release already has replaces the old one, so an upload can run again, unless the repository's releases are immutable.":
        '매트릭스의 작업처럼 동시에 실행되는 게시는 하나의 릴리스를 공유합니다. 릴리스에 이미 있는 이름의 파일은 이전 파일을 대체하므로, 저장소의 릴리스가 변경 불가능하지 않다면 업로드를 다시 실행할 수 있습니다.',
    'Updates from the release': '릴리스에서 업데이트하기',
    'With `updater()` listed the release takes the [update](/guide/updates/) too: its manifest and the file it names, which `CROSSBIND_UPDATER_PRIVATE_KEY` signs. Point the updater at the newest release:':
        '`updater()`가 나열되어 있으면 릴리스에 [업데이트](/guide/updates/)도 들어갑니다. 업데이트의 매니페스트와 매니페스트가 가리키는 파일이며, `CROSSBIND_UPDATER_PRIVATE_KEY`가 서명합니다. 업데이터가 최신 릴리스를 가리키게 하세요.',
    "Apps update from the newest published release, so upload each platform first, as above, and then put the release out with `crossbind app release github`. An upload to a release that is out already stops before its build, as it would change what every user has. (`gh release edit --draft=false` and GitHub's page make a release the latest whatever its version.)":
        '앱은 최신 게시 릴리스에서 업데이트하므로, 먼저 위와 같이 각 플랫폼을 업로드한 다음 `crossbind app release github`로 릴리스를 공개하세요. 이미 공개된 릴리스에 업로드하면 모든 사용자가 가진 것을 바꾸게 되므로 빌드 전에 멈춥니다. (`gh release edit --draft=false`와 GitHub 페이지는 버전에 관계없이 릴리스를 최신으로 만듭니다.)',
    "GitHub makes a published release the latest unless a newer version is out, so a fix of an older line leaves the newest one latest. It never makes a prerelease the latest, so apps do not update to one, and apps cannot fetch a release of a private repository, which takes a token. The upload warns of both, and when the updater's `url` is not the newest release's address.":
        'GitHub는 더 새로운 버전이 나오지 않았다면 게시한 릴리스를 최신으로 만듭니다. 그래서 오래된 버전 라인의 수정을 내도 가장 새로운 릴리스가 최신으로 남습니다. 프리릴리스는 절대 최신이 되지 않으므로 앱이 프리릴리스로 업데이트되지 않으며, 앱은 비공개 저장소의 릴리스를 가져올 수 없습니다(토큰이 필요합니다). 업로드는 이 두 경우와, 업데이터의 `url`이 최신 릴리스의 주소가 아닐 때 경고합니다.',
    'The token and the repository': '토큰과 저장소',
    "The upload needs a token with write access to the repository's contents: `GH_TOKEN` or `GITHUB_TOKEN`, else the sign-in of the GitHub CLI, `gh`. The build itself never gets the token. The repository is `CROSSBIND_GITHUB_REPOSITORY`, else `GITHUB_REPOSITORY` (GitHub Actions sets it), else `package.json`'s `repository`. The upload checks them all before the build, with the updater's private key where a listed updater needs one.":
        '업로드에는 저장소 콘텐츠에 쓰기 권한이 있는 토큰이 필요합니다. `GH_TOKEN` 또는 `GITHUB_TOKEN`, 없으면 GitHub CLI(`gh`)의 로그인입니다. 빌드 자체는 토큰을 받지 않습니다. 저장소는 `CROSSBIND_GITHUB_REPOSITORY`, 없으면 `GITHUB_REPOSITORY`(GitHub Actions가 설정), 없으면 `package.json`의 `repository`입니다. 업로드는 빌드 전에 이것들을 모두 확인하고, 나열된 업데이터에 필요하면 업데이터의 개인 키도 확인합니다.',
    'From CI': 'CI에서',
    "In a workflow, the job's own token works: pass `GITHUB_TOKEN: ${{ github.token }}` to the step, with `permissions: contents: write` on the job, and with the updater listed the private key from a secret in `CROSSBIND_UPDATER_PRIVATE_KEY`.":
        '워크플로에서는 잡 자체의 토큰을 쓸 수 있습니다. 스텝에 `GITHUB_TOKEN: ${{ github.token }}`을 넘기고, 잡에 `permissions: contents: write`를 지정하며, 업데이터가 나열되어 있으면 시크릿의 개인 키를 `CROSSBIND_UPDATER_PRIVATE_KEY`에 넘기세요.',
    '[winget and the Microsoft Store](/guide/winget-microsoft-store/) take the Windows setups from each release that is out.':
        '[winget과 Microsoft Store](/guide/winget-microsoft-store/)는 공개된 각 릴리스에서 Windows 설치 프로그램을 가져갑니다.',
    'The [github](/extensions/github/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/extensions/#replace)). Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases).':
        '[github](/extensions/github/) 확장이 이 게시자이며, 같은 이름의 내 확장이 이를 대체합니다([확장](/guide/extensions/#replace)). 전체 레퍼런스: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases).',
};
