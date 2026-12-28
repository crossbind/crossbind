// Build e2e/backend-nodejs-native for this host first. Put @vscode/vsce 4.1.1
// and the Wasm compiler on PATH, then run node e2e/platform-vscode/package.mjs.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { name } from '../backend-nodejs-native/addon.mjs';
import { addSource, buildAdd } from '../platform-web/wasm.mjs';
import { executable, pluginCompiler } from '../platform-web/plugin-tools.mjs';

const root = import.meta.dirname;
const dist = path.join(root, 'dist');
const native = path.resolve(root, '../backend-nodejs-native/dist');
export const host = `${process.platform}-${process.arch}`;
export const archive = target => path.join(dist, `crossbind-double-${target}.vsix`);
const hostFiles = [`${name}.${host}.node`, `${name}.native.cjs`];
const license = path.resolve(root, '../../LICENSE');
const packager = () => executable('vsce', 'Put the vsce executable from @vscode/vsce 4.1.1 on PATH.');

export function entry(web) {
    const files = [web ? 'browser.js' : 'desktop.js', 'command.js'];
    // The web extension host loads a single CommonJS script. Only vscode is external.
    return files.map(file => fs.readFileSync(path.join(root, file), 'utf8')).join('\n');
}

function stage(target, work) {
    const web = target === 'web';
    const vsce = packager();
    const folder = path.join(work, target);
    fs.mkdirSync(folder);
    const manifest = {
        name: 'crossbind-double', publisher: 'crossbind', version: '0.0.1',
        displayName: 'Crossbind Double', engines: { vscode: '^1.85.0' },
        description: 'Double an integer read through the workspace file provider.',
        repository: { type: 'git', url: 'https://github.com/crossbind/crossbind.git' },
        [web ? 'browser' : 'main']: './extension.js',
        files: ['extension.js', 'LICENSE', ...(web ? ['add.wasm'] : hostFiles)],
        contributes: { commands: [{ command: 'crossbind.double', title: 'Crossbind: Double the Integer in the Active File' }] },
    };
    fs.writeFileSync(path.join(folder, 'package.json'), JSON.stringify(manifest, null, 4) + '\n');
    fs.writeFileSync(path.join(folder, 'extension.js'), entry(web));
    fs.copyFileSync(license, path.join(folder, 'LICENSE'));
    if (web) {
        const run = ([command, ...args], options) => execFileSync(pluginCompiler(command), args, { cwd: options.in });
        fs.writeFileSync(path.join(folder, 'add.wasm'), buildAdd({ work, run }));
    } else {
        if (!fs.lstatSync(native, { throwIfNoEntry: false })?.isDirectory()) {
            throw new Error(`Build e2e/backend-nodejs-native for ${host} first.`);
        }
        for (const file of hostFiles) {
            const source = path.join(native, file);
            if (!fs.lstatSync(source, { throwIfNoEntry: false })?.isFile()) {
                throw new Error(`Missing or unsafe ${file}. Build e2e/backend-nodejs-native for ${host}.`);
            }
            fs.copyFileSync(source, path.join(folder, file));
        }
        // Exercise the staged loader before letting vsce label the archive with this machine.
        const probe = "require('node:assert/strict').equal(require(process.argv[1]).sync().doubleIt(21), 42)";
        execFileSync(process.execPath, ['-e', probe, `./${name}.native.cjs`], { cwd: folder, timeout: 30000 });
    }
    const output = path.join(work, path.basename(archive(target)));
    execFileSync(vsce, ['package', '--no-dependencies', '--target', target, '--out', output], { cwd: folder, stdio: 'inherit' });
    return output;
}

// Package only the current host's addon. The web variant has no dependency on the native build.
export const vscode = {
    runsOn: ({ platform, arch, threading, machine, buildType }) => buildType === 'release' && (platform === 'wasm'
        ? arch === 'wasm32' && threading === 'st'
        : machine.name === host && threading === 'mt'),
    compiles: true,
    inputs({ platform }) {
        const web = platform === 'wasm';
        const vsce = packager();
        const scripts = ['package.mjs', '../platform-web/plugin-tools.mjs', 'command.js', web ? 'browser.js' : 'desktop.js'];
        const files = web ? [addSource, path.join(root, '../platform-web/wasm.mjs'), pluginCompiler()] : hostFiles.map(file => path.join(native, file));
        return [license, vsce, ...scripts.map(file => path.join(root, file)), ...files];
    },
    build({ platform, work }) {
        const scratch = fs.mkdtempSync(path.join(work, 'vsix-'));
        try {
            const file = stage(platform === 'wasm' ? 'web' : host, scratch);
            const basename = path.basename(file);
            fs.renameSync(file, path.join(work, basename));
            return [basename];
        } finally {
            fs.rmSync(scratch, { recursive: true, force: true });
        }
    },
};

export function build(...args) {
    const pkg = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg)).bin.crossbind, pkg));
    execFileSync(process.execPath, [cli, 'build', '-o', 'vscode', ...args], { cwd: path.join(root, 'extension'), stdio: 'inherit', timeout: 60000 });
}

if (import.meta.main) build(...process.argv.slice(2));
