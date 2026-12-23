import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { buildWebInputs, restoreWebInputs, webBuilds, webMatrices } from '../web-builds.mjs';

const VENDORED = 'dist/licenses/vendored';

// Each call creates a fresh checkout. Only the intermediate tar files cross job boundaries.
function fixture(t, packages) {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-web-builds-'));
    t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
    const input = path.join(directory, 'inputs');
    const plan = { workspacePackages: {}, buildOrderByRunner: { wasm: [], wasi: [] } };
    for (const [name, platform] of packages) {
        const dir = `extensions/${name}/${platform}`;
        plan.workspacePackages[name] = { path: dir, manifestPath: `${dir}/package.json`, prepublishOnly: 'crossbind build' };
        plan.buildOrderByRunner[platform === 'wasm' ? 'wasm' : 'wasi'].push(name);
    }
    return () => {
        const root = fs.mkdtempSync(path.join(directory, 'checkout-'));
        for (const [name, , manifest = {}] of packages) {
            const pkg = plan.workspacePackages[name];
            fs.mkdirSync(path.join(root, pkg.path), { recursive: true });
            fs.writeFileSync(path.join(root, pkg.manifestPath), JSON.stringify(manifest));
        }
        return { root, plan, input, output: input, run: build };
    };
}

function build(command, args) {
    const [, dir, , , flag, mode] = args;
    assert.equal(command, 'pnpm');
    assert.deepEqual(args.slice(0, 4), ['--dir', dir, 'run', 'prepublishOnly']);
    assert.equal(flag, mode ? '-t' : undefined);
    const target = `${path.basename(dir)}-wasm32-${mode ?? 'st'}-release`;
    const prebuilt = path.join(dir, 'dist', 'prebuilt');
    fs.mkdirSync(path.join(prebuilt, target, 'lib'), { recursive: true });
    fs.writeFileSync(path.join(prebuilt, target, 'lib', 'lib.a'), target);
    fs.writeFileSync(path.join(prebuilt, target, '.stamp'), target);
    fs.writeFileSync(path.join(prebuilt, 'CMakeLists.txt'), `set(MY_LIST "${target}")\n    set(CROSSBIND_FILES_${target} "lib.a")\n`);
    // The text of a copy the library vendors, which a build leaves beside its archives.
    fs.mkdirSync(path.join(dir, VENDORED), { recursive: true });
    fs.writeFileSync(path.join(dir, VENDORED, 'COPYING'), 'vendored');
}

test('Wasm branches join in dependency order within one mode and pack both modes once', (t) => {
    const checkout = fixture(t, [
        ['a', 'wasm'],
        ['b', 'wasm'],
        ['c', 'wasm', { dependencies: { a: '*' } }],
        ['d', 'wasm', { dependencies: { b: '*' }, optionalDependencies: { c: '*' } }],
    ]);
    const { plan, root } = checkout();
    const jobs = webBuilds(plan, root);
    const { branches, joins } = webMatrices(jobs);
    assert.deepEqual(
        branches.map(({ shard }) => shard),
        ['wasm-st-0', 'wasm-st-1', 'wasm-mt-0', 'wasm-mt-1'],
    );
    assert.deepEqual(
        joins.map(({ shard }) => shard),
        ['wasm-st-join', 'wasm-mt-join'],
    );
    for (const mode of ['st', 'mt']) {
        assert.deepEqual(jobs.wasm[`${mode}-0`].names, ['a', 'c']);
        assert.deepEqual(jobs.wasm[`${mode}-join`].names, ['d']);
        for (const id of ['0', '1']) buildWebInputs({ ...checkout(), job: `${mode}-${id}` });
        const joined = checkout();
        buildWebInputs({ ...joined, job: `${mode}-join` });
        const cmake = fs.readFileSync(path.join(joined.root, 'extensions/c/wasm/dist/prebuilt/CMakeLists.txt'), 'utf8');
        assert.match(cmake, new RegExp(`MY_LIST "wasm-wasm32-${mode}-release"`));
        if (mode === 'st') assert.throws(() => restoreWebInputs({ ...checkout(), runner: 'wasm' }), /Missing build input .*mt-release/);
    }
    const pack = checkout();
    assert.deepEqual(restoreWebInputs({ ...pack, runner: 'wasm' }), { build: [], pack: ['a', 'b', 'c', 'd'] });
    for (const name of plan.buildOrderByRunner.wasm) {
        const packageRoot = path.join(pack.root, plan.workspacePackages[name].path);
        assert.equal(fs.readFileSync(path.join(packageRoot, VENDORED, 'COPYING'), 'utf8'), 'vendored');
        const dir = path.join(packageRoot, 'dist', 'prebuilt');
        assert.match(fs.readFileSync(path.join(dir, 'CMakeLists.txt'), 'utf8'), /MY_LIST "wasm-wasm32-mt-release;wasm-wasm32-st-release"/);
        for (const mode of ['st', 'mt']) {
            const target = `wasm-wasm32-${mode}-release`;
            for (const file of ['lib/lib.a', '.stamp']) assert.equal(fs.readFileSync(path.join(dir, target, file), 'utf8'), target);
        }
    }
});

test('WASI commands and sibling libraries share only the transitive archives the commands link', (t) => {
    const checkout = fixture(t, [
        ['a', 'wasi'],
        ['b', 'wasi', { dependencies: { a: '*' } }],
        ['command', 'standalone-wasi', { devDependencies: { b: '*' } }],
        ['c', 'wasi', { dependencies: { b: '*' } }],
    ]);
    const job = checkout();
    const jobs = webBuilds(job.plan, job.root);
    assert.deepEqual(jobs.wasi.inputs, ['a', 'b']);
    assert.deepEqual(webMatrices(jobs), { branches: [], joins: [], splitWasi: true, prepareWasi: true });
    buildWebInputs({ ...job, job: 'wasi' });
    for (const part of ['commands', 'libraries']) {
        const next = checkout();
        const result = restoreWebInputs({ ...next, runner: 'wasi', part });
        assert.deepEqual(result, part === 'commands' ? { build: ['command'], pack: ['command'] } : { build: ['c'], pack: ['a', 'b', 'c'] });
        for (const name of ['a', 'b'])
            for (const file of ['dist/prebuilt/wasi-wasm32-st-release/lib/lib.a', `${VENDORED}/COPYING`])
                assert.ok(fs.existsSync(path.join(next.root, `extensions/${name}/wasi`, file)), `${name}: ${file}`);
    }
});

test('independent jobs need no join and custom scripts use the original runner', (t) => {
    const { root, plan } = fixture(t, [
        ['a', 'wasm'],
        ['b', 'wasi'],
        ['command', 'standalone-wasi'],
    ])();
    const jobs = webMatrices(webBuilds(plan, root));
    assert.equal(jobs.joins.length, 0);
    assert.equal(jobs.splitWasi, true);
    assert.equal(jobs.prepareWasi, false);
    for (const name of ['a', 'b']) plan.workspacePackages[name].prepublishOnly = 'crossbind build && node other.mjs';
    assert.deepEqual(webBuilds(plan, root), { wasm: {}, wasi: null });
});
