import { EXTENSIONS_URL } from '../../data.js';

export default {
    slug: 'github-releases',
    title: 'GitHub Releases',
    description: "Put a desktop app's installers and its update into the GitHub release of its version, from your machine or a workflow.",
    lede: "`crossbind upload github` builds a desktop app and uploads its installers to the GitHub release of its version, tagged `v` and `package.json`'s version. `crossbind add @crossbind/extension-github` installs it and lists it. With the updater listed, the release also carries the update, so apps can update from the newest release.",
    blocks: [
        { type: 'h2', id: 'publish', text: 'Publish' },
        {
            type: 'p',
            text: "`-p` names the platform: `macos`, `linux` or `windows`; without it, `CROSSBIND_PLATFORM`, then `platforms` in the config. A Mac builds all three, Linux and Windows in Docker:",
        },
        {
            type: 'code',
            file: 'shell',
            code: `crossbind upload github -p macos
crossbind upload github -p linux
crossbind upload github -p windows
crossbind release github`,
        },
        {
            type: 'p',
            text: "The release gets every installer's files: the macOS ones named with platform and arch, such as `<name>-darwin-<arch>.dmg`, so one release holds both arches, and the others under their own names. Two files with one name stop the upload before anything uploads.",
        },
        {
            type: 'p',
            text: "Without a release for the tag, the upload makes one, a draft, which the repository's collaborators see and `crossbind release github` puts out with no build. The tag points at `GITHUB_SHA` in a workflow of the repository, else at the project's commit when its git origin is the repository, else at the default branch. GitHub writes the notes from the changes since the last release, and a version such as 1.2.3-beta.1 makes a prerelease.",
        },
        {
            type: 'p',
            text: "Publishes that run at once, as a matrix's jobs do, share one release. A file with a name the release already has replaces the old one, so an upload can run again, unless the repository's releases are immutable.",
        },

        { type: 'h2', id: 'updates', text: 'Updates from the release' },
        {
            type: 'p',
            text: 'With `updater()` listed the release takes the [update](/guide/updates/) too: its manifest and the file it names, which `CROSSBIND_UPDATER_PRIVATE_KEY` signs. Point the updater at the newest release:',
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import app from '@crossbind/extension-app';
import github from '@crossbind/extension-github';
import updater from '@crossbind/extension-updater';

export default {
    name: 'my-app',
    extensions: [
        app({ id: 'com.example.myapp' }),
        github(),
        updater({
            url: 'https://github.com/<owner>/<repo>/releases/latest/download/my-app-{platform}-{arch}.update.json',
            publicKey: '<what crossbind key create updater prints>',
        }),
    ],
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
};`,
        },
        {
            type: 'p',
            text: 'Apps update from the newest published release, so upload each platform first, as above, and then put the release out with `crossbind release github`. An upload to a release that is out already stops before its build, as it would change what every user has. (`gh release edit --draft=false` and GitHub\'s page make a release the latest whatever its version.)',
        },
        {
            type: 'p',
            text: 'GitHub makes a published release the latest unless a newer version is out, so a fix of an older line leaves the newest one latest. It never makes a prerelease the latest, so apps do not update to one, and apps cannot fetch a release of a private repository, which takes a token. The upload warns of both, and when the updater\'s `url` is not the newest release\'s address.',
        },

        { type: 'h2', id: 'token', text: 'The token and the repository' },
        {
            type: 'p',
            text: "The upload needs a token with write access to the repository's contents: `GH_TOKEN` or `GITHUB_TOKEN`, else the sign-in of the GitHub CLI, `gh`. The build itself never gets the token. The repository is `CROSSBIND_GITHUB_REPOSITORY`, else `GITHUB_REPOSITORY` (GitHub Actions sets it), else `package.json`'s `repository`. The upload checks them all before the build, with the updater's private key where a listed updater needs one.",
        },

        { type: 'h2', id: 'ci', text: 'From CI' },
        {
            type: 'p',
            text: "In a workflow, the job's own token works: pass `GITHUB_TOKEN: ${{ github.token }}` to the step, with `permissions: contents: write` on the job, and with the updater listed the private key from a secret in `CROSSBIND_UPDATER_PRIVATE_KEY`.",
        },
        {
            type: 'p',
            text: '[winget and the Microsoft Store](/guide/winget-microsoft-store/) take the Windows setups from each release that is out.',
        },
        {
            type: 'p',
            text: `The [github](${EXTENSIONS_URL}github/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).`,
        },
    ],
};
