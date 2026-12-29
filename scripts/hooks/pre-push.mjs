// Some tests read other packages by path. Run every suite selected by CI against the commit being pushed.
import { execFileSync, spawnSync } from 'node:child_process';
import { runAsScript } from '../ci/github-api.mjs';
import { spawnCommandSync } from '../lib/command.mjs';

// The packages whose `test` a workflow runs; the others' are not kept to pass.
export const CI_TESTED = Object.freeze([
    'crossbind',
    '@crossbind/app',
    '@crossbind/example-mobile-services',
    '@crossbind/extension-updater',
    '@crossbind/learn',
    '@crossbind/landing',
    '@crossbind/playground',
    '@crossbind/signing-kit',
    '@crossbind/cloud-contracts',
    'create-crossbind',
]);
const SITE_FIXTURE = 'scripts/release/test/fixtures/site-release/beta.json';
const NO_COMMIT = /^0+$/;

// The commits a push sends, from the lines git gives the hook: a branch it deletes and a tag are none to test. The
// remote ref tells a tag, as the release train pushes its tags from a bare commit.
export function pushedCommits(lines) {
    return lines
        .split('\n')
        .map((line) => line.trim().split(/\s+/))
        .filter((parts) => parts.length === 4 && !NO_COMMIT.test(parts[1]) && !parts[2].startsWith('refs/tags/'))
        .map(([ref, commit]) => ({ ref, commit }));
}

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const pnpm = (args, options = {}) => spawnCommandSync('pnpm', args, options);

// The environment the tests run in, without the repository git gives the hook (GIT_DIR, GIT_INDEX_FILE and the rest):
// through it a test's git in a scratch folder of its own reaches this repository, as a `git init` once made it bare.
export function testEnv(env) {
    const repository = new Set(git('rev-parse', '--local-env-vars').split(/\s+/));
    return Object.fromEntries(Object.entries(env).filter(([name]) => !repository.has(name)));
}

// Refuses a push whose tests could not run on this work tree, which has not checked out what it sends.
function assertCheckedOut(pushed) {
    const head = git('rev-parse', 'HEAD');
    const elsewhere = pushed.filter(({ commit }) => commit !== head).map(({ ref }) => ref);
    if (elsewhere.length > 0) {
        throw new Error(
            `pre-push: the tests run on this work tree, which has not checked out ${elsewhere.join(', ')}: push it from its own worktree.`,
        );
    }
}

runAsScript(import.meta.url, async () => {
    let lines = '';
    for await (const chunk of process.stdin) lines += chunk;
    const pushed = pushedCommits(lines);
    if (pushed.length === 0) return;
    assertCheckedOut(pushed);
    if (git('status', '--porcelain', '--untracked-files=no')) {
        process.stderr.write('pre-push: the work tree has changes no commit holds, and the tests run on them as well.\n');
    }
    process.stderr.write(`pre-push: testing ${CI_TESTED.join(', ')}\n`);
    const env = testEnv(process.env);
    // The site's tests load the modules its prepare step writes, from the offline release fixture as CI does; its dev
    // and build write them again.
    const prepared = spawnSync('node', ['../scripts/site/prepare-site.mjs', '--config', './release.config.js', '--out-dir', './generated'], {
        cwd: 'landing',
        stdio: 'inherit',
        env: { ...env, CROSSBIND_SITE_RELEASE_FIXTURE: `${process.cwd()}/${SITE_FIXTURE}` },
    });
    if (prepared.status !== 0) throw new Error('pre-push: the site could not be prepared for its tests, so the push is not sent.');
    const run = pnpm([...CI_TESTED.flatMap((name) => ['--filter', name]), 'run', 'test'], {
        stdio: 'inherit',
        env: { ...env, CROSSBIND_APP_SAMPLES: 'optional' },
    });
    if (run.status !== 0) throw new Error('pre-push: a test failed, so the push is not sent.');
});
