import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { nodePathCalls, TEST_DIR } from '../pre-commit.mjs';
import { CI_TESTED, pushedCommits, testedOn, testEnv } from '../pre-push.mjs';

const HOOKS = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const ZERO = '0'.repeat(40);

// A scratch repository with one commit, which git never looks above for another.
function scratchRepo(t) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-hooks-'));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    const env = { ...process.env, GIT_CEILING_DIRECTORIES: path.dirname(dir), GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_NOSYSTEM: '1' };
    const git = (...args) => {
        const run = spawnSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...args], { cwd: dir, env, encoding: 'utf8' });
        assert.equal(run.status, 0, run.stderr);
        return run.stdout.trim();
    };
    git('init', '-q', '-b', 'main');
    git('commit', '-q', '--allow-empty', '-m', 'first');
    const hook = (name, args = [], input = '') =>
        spawnSync(process.execPath, [path.join(HOOKS, name), ...args], { cwd: dir, env, input, encoding: 'utf8' });
    const write = (file, text) => {
        fs.mkdirSync(path.join(dir, path.dirname(file)), { recursive: true });
        fs.writeFileSync(path.join(dir, file), text);
    };
    return { dir, git, hook, write };
}

test('the node:path calls a diff adds are found by file and line, and no other', () => {
    const diff = [
        'diff --git a/core/crossbind/test/a.test.js b/core/crossbind/test/a.test.js',
        '--- a/core/crossbind/test/a.test.js',
        '+++ b/core/crossbind/test/a.test.js',
        '@@ -3,0 +4,6 @@',
        "+const root = path.join(tmp, 'root');",
        "+const same = upath.join(tmp, 'root');",
        "+const win = path.win32.join('C:', 'x');",
        "+const own = this.path.join('x');",
        "+const other = somepath.resolve('x');",
        '+const dir = path.dirname(root);',
        '@@ -20 +25,0 @@',
        "-const gone = path.resolve('x');",
    ].join('\n');

    assert.deepEqual(nodePathCalls(diff), [
        { file: 'core/crossbind/test/a.test.js', line: 4, text: "const root = path.join(tmp, 'root');" },
        { file: 'core/crossbind/test/a.test.js', line: 9, text: 'const dir = path.dirname(root);' },
    ]);
});

test("a commit that adds a node:path call to the core's tests is refused, naming the line; one with upath is made", (t) => {
    const repo = scratchRepo(t);
    repo.write(`${TEST_DIR}/a.test.js`, "import path from 'node:path';\nconst root = path.join('a', 'b');\n");
    repo.write('core/crossbind/src/a.js', "const root = path.join('a', 'b');\n");
    repo.git('add', '-A');

    const refused = repo.hook('pre-commit.mjs');
    assert.equal(refused.status, 1);
    assert.match(refused.stderr, /core\/crossbind\/test\/a\.test\.js:2: const root = path\.join\('a', 'b'\);/);
    assert.doesNotMatch(refused.stderr, /src\/a\.js/);

    repo.write(`${TEST_DIR}/a.test.js`, "import upath from 'upath';\nconst root = upath.join('a', 'b');\n");
    repo.git('add', '-A');
    const made = repo.hook('pre-commit.mjs');
    assert.equal(made.status, 0, made.stderr);
});

test('a push sends the commits of the branches it updates, never of a branch it deletes or of a tag', () => {
    const lines = [
        `refs/heads/fix/a ${'a'.repeat(40)} refs/heads/fix/a ${ZERO}`,
        `(delete) ${ZERO} refs/heads/old ${'b'.repeat(40)}`,
        `refs/tags/v1 ${'c'.repeat(40)} refs/tags/v1 ${ZERO}`,
        '',
    ].join('\n');

    assert.deepEqual(pushedCommits(lines), [{ ref: 'refs/heads/fix/a', commit: 'a'.repeat(40) }]);
});

test('a push of a commit the work tree has not checked out is refused, as its tests would run on another', (t) => {
    const repo = scratchRepo(t);
    const first = repo.git('rev-parse', 'HEAD');
    repo.git('commit', '-q', '--allow-empty', '-m', 'second');

    const run = repo.hook('pre-push.mjs', ['origin', 'url'], `refs/heads/other ${first} refs/heads/other ${ZERO}\n`);

    assert.equal(run.status, 1);
    assert.match(run.stderr, /has not checked out refs\/heads\/other: push it from its own worktree/);
});

test('a push is refused while origin/main is unknown, as what it changes is', (t) => {
    const repo = scratchRepo(t);
    const head = repo.git('rev-parse', 'HEAD');

    const run = repo.hook('pre-push.mjs', ['origin', 'url'], `refs/heads/main ${head} refs/heads/main ${ZERO}\n`);

    assert.equal(run.status, 1);
    assert.match(run.stderr, /refs\/remotes\/origin\/main is unknown here.*git fetch origin main/);
});

test('a push that deletes a branch alone runs nothing', (t) => {
    const repo = scratchRepo(t);

    const run = repo.hook('pre-push.mjs', ['origin', 'url'], `(delete) ${ZERO} refs/heads/old ${'b'.repeat(40)}\n`);

    assert.equal(run.status, 0, run.stderr);
});

test("a push's tests reach no repository through what git gives the hook, as a test's own git init would", (t) => {
    const pushing = scratchRepo(t);
    const own = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-hooks-own-'));
    t.after(() => fs.rmSync(own, { recursive: true, force: true }));
    const config = path.join(pushing.dir, '.git', 'config');
    const before = fs.readFileSync(config, 'utf8');
    const hookEnv = { ...process.env, GIT_DIR: path.join(pushing.dir, '.git'), GIT_CEILING_DIRECTORIES: path.dirname(own) };
    const git = (...args) => spawnSync('git', args, { cwd: own, env: testEnv(hookEnv), encoding: 'utf8' });

    git('init', '-q');
    git('config', 'planted.by', 'a test');

    assert.ok(fs.existsSync(path.join(own, '.git')));
    assert.equal(fs.readFileSync(config, 'utf8'), before);
});

test('installing points the clone at .githooks, and a tree without git is left as it is', (t) => {
    const repo = scratchRepo(t);
    const install = (cwd) =>
        spawnSync(process.execPath, [path.join(HOOKS, 'install.mjs')], {
            cwd,
            encoding: 'utf8',
            env: { ...process.env, GIT_CEILING_DIRECTORIES: path.dirname(cwd) },
        });

    assert.equal(install(repo.dir).status, 0);
    assert.equal(repo.git('config', 'core.hooksPath'), '.githooks');

    const plain = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-hooks-plain-'));
    t.after(() => fs.rmSync(plain, { recursive: true, force: true }));
    const run = install(plain);
    assert.equal(run.status, 0, run.stderr);
    assert.ok(!fs.existsSync(path.join(plain, '.git')));
});

test('a push runs the tests of the packages whose tests a workflow runs, and of no other', () => {
    const workflows = path.join(HOOKS, '..', '..', '.github', 'workflows');
    const run = new Set();
    for (const file of fs.readdirSync(workflows)) {
        for (const [, name] of fs
            .readFileSync(path.join(workflows, file), 'utf8')
            .matchAll(/run: pnpm --filter[= ](\S+) (?:run )?test(?::coverage)?\s*$/gm))
            run.add(name);
    }

    assert.deepEqual([...run].sort(), [...CI_TESTED].sort());
});

test('the hooks keep LF line endings in every checkout, as a POSIX shell runs them', () => {
    for (const hook of ['pre-commit', 'pre-push']) {
        const attr = spawnSync('git', ['check-attr', 'eol', '--', `.githooks/${hook}`], { cwd: path.join(HOOKS, '..', '..'), encoding: 'utf8' });
        assert.equal(attr.stdout.trim(), `.githooks/${hook}: eol: lf`);
    }
});

test('on Windows a push leaves out the tests that cannot pass there, saying why; elsewhere it runs them all', () => {
    const packages = ['crossbind', '@crossbind/cloud', '@crossbind/landing', '@crossbind/app'];

    const windows = testedOn('win32', packages);
    const mac = testedOn('darwin', packages);

    assert.deepEqual(windows.tested, ['crossbind', '@crossbind/app']);
    assert.deepEqual(
        windows.left.map(([name]) => name),
        ['@crossbind/cloud', '@crossbind/landing'],
    );
    assert.ok(windows.left.every(([, why]) => why.length > 0));
    assert.deepEqual(mac, { tested: packages, left: [] });
});
