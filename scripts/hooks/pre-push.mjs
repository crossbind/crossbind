// A push runs the unit tests CI runs of each package it changes since it left origin/main, or that depends on one it
// changes, and is not sent while one fails. They run on the work tree, so it pushes the commit checked out there.
import { execFileSync, spawnSync } from 'node:child_process';
import { runAsScript } from '../ci/github-api.mjs';
import { spawnCommandSync } from '../lib/command.mjs';

export const MAIN = 'refs/remotes/origin/main';
// The packages whose `test` a workflow runs; the others' are not kept to pass.
export const CI_TESTED = Object.freeze(['crossbind', '@crossbind/app', '@crossbind/cloud', '@crossbind/learn', '@crossbind/landing']);
const LANDING = '@crossbind/landing';
const SITE_FIXTURE = 'scripts/release/test/fixtures/site-release/beta.json';
const NO_COMMIT = /^0+$/;

// The commits a push sends, from the lines git gives the hook: a branch it deletes and a tag are none to test.
export function pushedCommits(lines) {
    return lines
        .split('\n')
        .map((line) => line.trim().split(/\s+/))
        .filter((parts) => parts.length === 4 && !NO_COMMIT.test(parts[1]) && !parts[0].startsWith('refs/tags/'))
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

// The commit the push left origin/main at, refusing a push whose tests could not run on this work tree.
function pushBase(pushed) {
    const head = git('rev-parse', 'HEAD');
    const elsewhere = pushed.filter(({ commit }) => commit !== head).map(({ ref }) => ref);
    if (elsewhere.length > 0) {
        throw new Error(
            `pre-push: the tests run on this work tree, which has not checked out ${elsewhere.join(', ')}: push it from its own worktree.`,
        );
    }
    if (spawnSync('git', ['rev-parse', '--verify', '--quiet', MAIN]).status !== 0) {
        throw new Error(`pre-push: ${MAIN} is unknown here, so what the push changes is too: run git fetch origin main.`);
    }
    return git('merge-base', head, MAIN);
}

// Of the packages changed since base, or depending on one changed, those whose tests CI runs.
function packagesToTest(base) {
    const listed = pnpm(['--filter', `...[${base}]`, 'ls', '--depth', '-1', '--json'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    if (listed.status !== 0) throw new Error(`pre-push: pnpm could not list the packages the push changes: ${listed.stderr}`);
    const names = new Set(JSON.parse(listed.stdout).map(({ name }) => name));
    return CI_TESTED.filter((name) => names.has(name));
}

runAsScript(import.meta.url, async () => {
    let lines = '';
    for await (const chunk of process.stdin) lines += chunk;
    const pushed = pushedCommits(lines);
    if (pushed.length === 0) return;
    const packages = packagesToTest(pushBase(pushed));
    if (packages.length === 0) return;
    if (git('status', '--porcelain', '--untracked-files=no')) {
        process.stderr.write('pre-push: the work tree has changes no commit holds, and the tests run on them as well.\n');
    }
    process.stderr.write(`pre-push: testing ${packages.join(', ')}\n`);
    const env = testEnv(process.env);
    if (packages.includes(LANDING)) {
        // The site's tests load the modules its prepare step writes, from the offline release fixture as CI does;
        // its dev and build write them again.
        const prepared = spawnSync('node', ['../scripts/site/prepare-site.mjs', '--config', './release.config.js', '--out-dir', './generated'], {
            cwd: 'landing',
            stdio: 'inherit',
            env: { ...env, CROSSBIND_SITE_RELEASE_FIXTURE: `${process.cwd()}/${SITE_FIXTURE}` },
        });
        if (prepared.status !== 0) throw new Error('pre-push: the site could not be prepared for its tests, so the push is not sent.');
    }
    const run = pnpm([...packages.flatMap((name) => ['--filter', name]), 'run', 'test'], {
        stdio: 'inherit',
        env: { ...env, CROSSBIND_APP_SAMPLES: 'optional' },
    });
    if (run.status !== 0) throw new Error('pre-push: a test failed, so the push is not sent.');
});
