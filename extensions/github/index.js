import { spawnSync } from 'node:child_process';
import {
    githubCaller, githubRepository as repositoryOf, newRelease, publishRelease, releaseOf, githubToken, uploadAsset,
} from './src/githubReleases.js';

const signedIn = () => githubToken({});
const githubRepository = (set, repository) => repositoryOf({ repository }, { GITHUB_REPOSITORY: set });
const NO_REPOSITORY = "crossbind: GitHub Releases takes the files to a repository of GitHub's, which neither CROSSBIND_GITHUB_REPOSITORY, GITHUB_REPOSITORY nor package.json's repository names: set repository to owner/name.";
const NO_TOKEN = 'crossbind: GitHub takes a release from a token with write access to the repository\'s contents: set GH_TOKEN or GITHUB_TOKEN, as a workflow does with its own, or sign in with `gh auth login`.';

const isSame = (one, other) => typeof one === 'string' && one.toLowerCase() === other.toLowerCase();
const git = (project, args) => {
    const result = spawnSync('git', args, { cwd: project.root, encoding: 'utf8' });
    return result.status === 0 ? result.stdout.trim() : null;
};
const isPrerelease = (version) => version.split('+')[0].includes('-');

// Stops an upload to a release that is out already, as an upload changes nothing public.
function assertDraft(release, repository, tag) {
    if (release && !release.draft) {
        throw new Error(`crossbind: ${repository}'s release ${tag} is out already, and an upload changes nothing public: raise the version in package.json for the next release.`);
    }
}

// The commit a new release's tag is made at where the repository has no such tag yet: the one a workflow of that
// repository runs for, else the project's own where its origin is that repository; else none, and GitHub makes it at its
// default branch.
function releaseCommit(project, repository) {
    if (process.env.GITHUB_SHA) return isSame(process.env.GITHUB_REPOSITORY, repository) ? process.env.GITHUB_SHA : null;
    const origin = git(project, ['remote', 'get-url', 'origin']);
    return origin && isSame(githubRepository(undefined, origin), repository) ? git(project, ['rev-parse', 'HEAD']) : null;
}

// What an app updates from the release misses: its manifest at the address of the newest release's, a version that
// release can be, and an address it can fetch with no token.
async function warnUpdates({ project, product, warn }, call, repository) {
    const { url } = product.update;
    const latest = `https://github.com/${repository}/releases/latest/download/${project.name}-{platform}-{arch}.update.json`;
    if (!isSame(url, latest)) {
        warn(`crossbind: the app looks for its updates at ${url}, not at ${latest}, so it does not update from the newest of ${repository}'s releases.`);
        return;
    }
    if (isPrerelease(product.version)) warn(`crossbind: ${product.version} is a prerelease, which GitHub never makes the latest release, so no app updates to it.`);
    if ((await call('GET', '')).private) warn(`crossbind: ${repository} is private, whose releases GitHub gives no app without a token, so none updates from them.`);
}

// A store of files for anyone: each goes to a draft GitHub release of the version, as its tag v<version> names it, made or taken
// as it is, where an asset of the same name gives way; the release puts the draft out.
export default function github() {
    return {
        name: 'github',
        contract: 13,
        root: import.meta.dirname,
        options: {},
        settings: {
            GITHUB_REPOSITORY: { help: 'the repository releases go to, as owner/name, where it is not package.json\'s', env: ['GITHUB_REPOSITORY'] },
            GITHUB_TOKEN: { help: "what writes to the repository's contents", isSecret: true, env: ['GH_TOKEN', 'GITHUB_TOKEN'], default: signedIn },
        },
        publisher: {
            store: 'GitHub Releases',
            takes: { any: {} },

            async check(context) {
                const { command, product, settings } = context;
                const repository = githubRepository(settings.GITHUB_REPOSITORY, product.repository);
                const token = settings.GITHUB_TOKEN;
                const missing = [...(repository ? [] : [NO_REPOSITORY]), ...(token ? [] : [NO_TOKEN])];
                if (missing.length > 0) return { missing };
                const call = githubCaller(repository, token);
                if (command !== 'upload') return { session: { call, repository } };
                const tag = `v${product.version}`;
                if (product.update?.url) await warnUpdates(context, call, repository);
                assertDraft(await releaseOf(call, tag), repository, tag);
                return { session: { call, repository } };
            },

            async upload({ project, product: { name: app, version }, session: { call, repository }, files, log }) {
                const tag = `v${version}`;
                // Another upload of the version may have made its release during this one's build.
                let release = await releaseOf(call, tag);
                assertDraft(release, repository, tag);
                if (!release) {
                    const commit = releaseCommit(project, repository);
                    if (!commit) log(`crossbind: ${repository} gets the tag ${tag} where it has none at its default branch, as it has no commit of this build's.`);
                    release = await newRelease(call, { tag, commit, isPrerelease: isPrerelease(version) });
                }
                for (const { file, name } of files) {
                    log(`crossbind: uploading ${name} to ${tag}.`);
                    await uploadAsset(call, release, file, name);
                }
                log(`crossbind: ${app} ${version} is on the draft release ${tag}, which crossbind release github puts out: ${release.html_url}`);
            },

            // Puts out the draft release of the version, with no build, which GitHub makes the latest unless it has a newer one out.
            async release({ product, session: { call, repository }, log }) {
                const tag = `v${product.version}`;
                const release = await releaseOf(call, tag);
                if (!release) throw new Error(`crossbind: ${repository} has no release ${tag}: crossbind upload github makes it a draft, with the files.`);
                if (!release.draft) {
                    log(`crossbind: ${repository}'s release ${tag} is out already: ${release.html_url}`);
                    return;
                }
                const out = await publishRelease(call, release);
                log(`crossbind: ${repository}'s release ${tag} is out: ${out.html_url}`);
            },
        },
    };
}
