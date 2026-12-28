// Build e2e/backend-nodejs-native for this host first. Put @vscode/vsce 4.1.1
// and the Wasm compiler on PATH, then run node e2e/platform-vscode/package.mjs.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { name } from '../backend-nodejs-native/addon.mjs';
import { pluginWasm } from '../platform-web/plugin-tools.mjs';

const root = import.meta.dirname;
const dist = path.join(root, 'dist');
const native = path.resolve(root, '../backend-nodejs-native/dist');
export const host = `${process.platform}-${process.arch}`;
export const archive = target => path.join(dist, `crossbind-double-${target}.vsix`);
export const hostFiles = [`${name}.${host}.node`, `${name}.native.cjs`];

export function entry(web) {
    const files = [web ? 'browser.js' : 'desktop.js', 'command.js'];
    // The web extension host loads a single CommonJS script. Only vscode is external.
    return files.map(file => fs.readFileSync(path.join(root, file), 'utf8')).join('\n');
}

function desktop(folder) {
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
    fs.writeFileSync(path.join(folder, 'extension.js'), entry(false));
    // Confirm this is the local addon before labelling the package with this machine.
    const probe = "require('node:assert/strict').equal(require(process.argv[1]).sync().doubleIt(21), 42)";
    execFileSync(process.execPath, ['-e', probe, `./${name}.native.cjs`], { cwd: folder, timeout: 30000 });
}

export function build(...args) {
    const { values } = parseArgs({ args, strict: false, options: { platform: { type: 'string', short: 'p', multiple: true } } });
    const targets = values.platform?.flatMap(list => list.split(',')) ?? ['host', 'wasm'];
    using scratch = fs.mkdtempDisposableSync(path.join(root, '.build-'));
    const folder = scratch.path;
    fs.copyFileSync(path.resolve(root, '../../LICENSE'), path.join(folder, 'LICENSE'));
    fs.copyFileSync(path.join(root, 'extension/manifest.json'), path.join(folder, 'package.json'));
    if (targets.some(target => target !== 'wasm')) desktop(folder);
    if (targets.includes('wasm')) {
        const run = ([command, ...args], options) => execFileSync(command, args, { cwd: options.in });
        fs.writeFileSync(path.join(folder, 'browser.js'), entry(true));
        fs.writeFileSync(path.join(folder, 'add.wasm'), pluginWasm({ work: folder, run }));
    }
    const pkg = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg)).bin.crossbind, pkg));
    execFileSync(process.execPath, [cli, 'build', '-o', 'vscode', ...args], {
        cwd: path.join(root, 'extension'), stdio: 'inherit', timeout: 60000,
        env: { ...process.env, CROSSBIND_VSIX_SOURCE: folder },
    });
}

if (import.meta.main) build(...process.argv.slice(2));
