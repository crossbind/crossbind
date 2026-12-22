import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { nativeShards } from '../dependencies/native-plan.mjs';
import { execCommandSync } from '../lib/command.mjs';
import { writeAggregateDistCMake } from './workspace-release.mjs';

const MODES = ['st', 'mt'];

// Only plain port builds can hand off just their prebuilt directory. Other lifecycles stay on
// the original runner, including the WASI commands that also derive licenses and edit manifests.
export function webBuilds(plan, root) {
    const { workspacePackages: workspace, buildOrderByRunner: order } = plan;
    const steps = (runner) => {
        const names = new Set(order[runner]);
        return order[runner].map((name) => {
            const pkg = workspace[name];
            const manifest = JSON.parse(fs.readFileSync(path.join(root, pkg.manifestPath), 'utf8'));
            const deps = ['dependencies', 'optionalDependencies', 'devDependencies'].flatMap((field) => Object.keys(manifest[field] ?? {}));
            return { type: 'build', name, requires: deps.filter((dep) => names.has(dep)) };
        });
    };
    const plain = (name, runner) => {
        const pkg = workspace[name];
        return (
            /^extensions\/[^/]+\/(wasm|wasi)$/.test(pkg.path) && pkg.path.endsWith('/' + runner) && pkg.prepublishOnly?.trim() === 'crossbind build'
        );
    };
    const wasm = {};
    if (order.wasm.length && order.wasm.every((name) => plain(name, 'wasm'))) {
        const { waves, byShard } = nativeShards(steps('wasm'));
        // Start independent branches together. After they join, keep the remaining chain on one
        // runner per threading mode, so a new runner and image pull are not needed at every edge.
        const branches = waves.branches.map((id) => byShard.get(id).map(({ name }) => name));
        const ready = new Set(branches.flat());
        const remaining = order.wasm.filter((name) => !ready.has(name));
        for (const mode of MODES) {
            branches.forEach((names, index) => {
                wasm[`${mode}-${index}`] = { mode, names };
            });
            if (remaining.length) wasm[`${mode}-join`] = { mode, names: remaining };
        }
    }

    // Commands and libraries can be siblings (e.g. GDAL). Build the archives the commands
    // actually link once, including their transitive prerequisites and unpublished build inputs.
    const commands = order.wasi.filter((name) => workspace[name].path.endsWith('/standalone-wasi'));
    const libraries = order.wasi.filter((name) => !commands.includes(name));
    let wasi = null;
    if (commands.length && libraries.every((name) => plain(name, 'wasi'))) {
        const graph = steps('wasi');
        const needed = new Set(commands);
        for (const { name, requires } of graph.toReversed()) {
            if (needed.has(name)) for (const dep of requires) needed.add(dep);
        }
        const inputs = libraries.filter((name) => needed.has(name));
        const independent = graph.every(({ name, requires }) => commands.includes(name) || !requires.some((dep) => commands.includes(dep)));
        if (independent && inputs.length < libraries.length) wasi = { commands, libraries, inputs };
    }
    return { wasm, wasi };
}

export function webMatrices({ wasm, wasi }) {
    const jobs = Object.entries(wasm).map(([id, { mode }]) => ({ shard: `wasm-${id}`, mode }));
    return {
        branches: jobs.filter(({ shard }) => !shard.endsWith('-join')),
        joins: jobs.filter(({ shard }) => shard.endsWith('-join')),
        splitWasi: Boolean(wasi),
        prepareWasi: Boolean(wasi?.inputs.length),
    };
}

// Tar preserves the mode bits and hidden files of a package's build tree. The reader only
// installs the exact target of the named package from the approved checkout.
function archive(directory, pkg, target) {
    return path.join(directory, `${path.basename(path.dirname(pkg.path))}-${target}.tar`);
}

function checkTarget(directory, target) {
    const lib = path.join(directory, target, 'lib');
    if (!fs.existsSync(lib) || !fs.readdirSync(lib).some((file) => file.endsWith('.a'))) throw new Error(`Missing archives under ${lib}.`);
    const source = path.join(directory, 'CMakeLists.txt');
    if (!fs.readFileSync(source, 'utf8').includes(`set(MY_LIST "${target}")`)) throw new Error(`${source}: expected only ${target}.`);
    return source;
}

function restore(root, input, pkg, targets) {
    const packageRoot = path.join(root, pkg.path);
    const prebuilt = path.join(packageRoot, 'dist', 'prebuilt');
    fs.mkdirSync(prebuilt, { recursive: true });
    const sources = targets.map((target) => {
        const file = archive(input, pkg, target);
        if (!fs.existsSync(file)) throw new Error(`Missing build input ${file}.`);
        const stage = fs.mkdtempSync(path.join(input, 'unpack-'));
        execFileSync('tar', ['-xf', file, '-C', stage]);
        const source = checkTarget(stage, target);
        fs.cpSync(path.join(stage, target), path.join(prebuilt, target), {
            recursive: true,
            force: false,
            errorOnExist: true,
            verbatimSymlinks: true,
        });
        return source;
    });
    writeAggregateDistCMake(packageRoot, sources);
}

const wasmTarget = (mode) => `wasm-wasm32-${mode}-release`;
const WASI_TARGET = 'wasi-wasm32-st-release';

export function buildWebInputs({ root, plan, job, input, output, run = execCommandSync }) {
    const { wasm, wasi } = webBuilds(plan, root);
    const shard = job === 'wasi' && wasi ? { names: wasi.inputs } : wasm[job];
    if (!shard?.names.length) throw new Error(`No planned Web build for ${job}.`);
    const target = shard.mode ? wasmTarget(shard.mode) : WASI_TARGET;
    if (job.endsWith('-join')) {
        for (const [id, branch] of Object.entries(wasm)) {
            if (id === job || branch.mode !== shard.mode) continue;
            for (const name of branch.names) restore(root, input, plan.workspacePackages[name], [target]);
        }
    }
    fs.mkdirSync(output, { recursive: true });
    for (const name of shard.names) {
        const pkg = plan.workspacePackages[name];
        const dir = path.join(root, pkg.path);
        const args = shard.mode ? ['-t', shard.mode] : [];
        process.stdout.write(`[${job}] build ${name} for ${target}\n`);
        run('pnpm', ['--dir', dir, 'run', 'prepublishOnly', ...args], { cwd: root, stdio: 'inherit' });
        const prebuilt = path.join(dir, 'dist', 'prebuilt');
        checkTarget(prebuilt, target);
        execFileSync('tar', ['-cf', archive(output, pkg, target), '-C', prebuilt, 'CMakeLists.txt', target]);
    }
}

export function restoreWebInputs({ root, plan, input, runner, part }) {
    const { wasm, wasi } = webBuilds(plan, root);
    if (runner === 'wasm' && Object.keys(wasm).length) {
        for (const name of plan.buildOrderByRunner.wasm) restore(root, input, plan.workspacePackages[name], MODES.map(wasmTarget));
        return { build: [], pack: plan.buildOrderByRunner.wasm };
    }
    if (runner === 'wasi' && wasi && ['commands', 'libraries'].includes(part)) {
        for (const name of wasi.inputs) restore(root, input, plan.workspacePackages[name], [WASI_TARGET]);
        return { build: wasi[part].filter((name) => !wasi.inputs.includes(name)), pack: wasi[part] };
    }
    throw new Error(`No planned Web inputs for ${runner} ${part ?? ''}.`);
}
