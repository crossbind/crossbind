import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { checkFiles, copyPage } from 'crossbind/kit';

const hostTarget = `${process.platform}-${process.arch}`;

// Resolve the launcher before switching to the isolated package directory.
function packager() {
    for (const directory of (process.env.PATH ?? '').split(path.delimiter).filter(Boolean)) {
        const file = path.resolve(directory, 'vsce');
        try {
            fs.accessSync(file, fs.constants.X_OK);
            if (!fs.statSync(file).isFile()) continue;
            // npm symlinks and pnpm wrappers can stay identical across upgrades.
            const dir = path.dirname(fs.realpathSync(file));
            const owner = path.basename(dir) === '.bin' ? path.resolve(dir, '../@vscode/vsce') : dir;
            const metadata = path.join(owner, 'package.json');
            return fs.statSync(metadata, { throwIfNoEntry: false })?.isFile() ? [file, metadata] : [file];
        } catch {
            // An inaccessible PATH entry must not hide a later installation.
        }
    }
    throw new Error('Put vsce from @vscode/vsce 4.1.1 on PATH.');
}

function select(options, { project, platform }) {
    const root = path.resolve(project.root, options.root);
    const web = platform === 'wasm';
    checkFiles(root, [options.manifest]);
    const file = path.join(root, options.manifest);
    const manifest = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const key of ['name', 'publisher']) {
        if (typeof manifest?.[key] !== 'string' || !/^[a-z0-9][a-z0-9-]*$/i.test(manifest[key])) {
            throw new Error('Invalid VS Code extension ' + key);
        }
    }
    const key = web ? 'browser' : 'main';
    const entry = manifest[key];
    if (typeof entry !== 'string' || !/\.c?js$/i.test(entry)) throw new Error('Expected a VS Code script in ' + key);
    const files = [entry.replace(/^\.\//, ''), ...options.files, ...options[web ? 'web' : 'host']];
    checkFiles(root, files);
    for (const asset of files) {
        if (/^package\.json$/i.test(asset)) throw new Error('VS Code generates package.json from the manifest.');
        if (/\.node$/i.test(asset)) {
            const target = /\.((?:darwin|linux|linuxmusl|win32|freebsd)-\w+)(?:\.debug)?\.node$/i.exec(asset)?.[1];
            if (web || (target && target !== hostTarget)) throw new Error('Unexpected native module for this VSIX: ' + asset);
        }
    }
    // vsce reads packaging options (including signing commands) and runs
    // vscode:prepublish from the manifest. This output consumes built files only.
    delete manifest.scripts;
    delete manifest.vsce;
    delete manifest[web ? 'main' : 'browser'];
    manifest.files = files;
    return { root, file, manifest, files, target: web ? 'web' : hostTarget };
}

export default function vscode({ root = '.', manifest = 'package.json', files = [], host = [], web = [] } = {}) {
    if (![files, host, web].every(Array.isArray)) throw new Error('Supply VS Code files, host and web as arrays.');
    const options = { root, manifest, files, host, web };
    const output = {
        runsOn: ({ platform, arch, threading, machine, buildType }) => buildType === 'release' && (platform === 'wasm'
            ? arch === 'wasm32' && threading === 'st'
            : machine?.name === hostTarget && arch === process.arch && threading === 'mt'),
        compiles: true,
        inputs(context) {
            const vsce = packager();
            const { root, file, files } = select(options, context);
            return [...vsce, file, ...files.map(asset => path.join(root, asset))];
        },
        build(context) {
            const { work, inputs: [vsce] } = context;
            const { root, manifest, files, target } = select(options, context);
            using scratch = fs.mkdtempDisposableSync(path.join(work, 'vsix-'));
            const cwd = path.join(scratch.path, 'extension');
            copyPage(root, cwd, files);
            for (const asset of files.filter(file => /\.wasm$/i.test(file))) {
                if (!WebAssembly.validate(fs.readFileSync(path.join(cwd, asset)))) throw new Error('Invalid VSIX Wasm: ' + asset);
            }
            fs.writeFileSync(path.join(cwd, 'package.json'), JSON.stringify(manifest, null, 4) + '\n', { flag: 'wx' });
            const archive = `${manifest.name}-${target}.vsix`;
            const result = path.join(scratch.path, archive);
            execFileSync(vsce, ['package', '--no-dependencies', '--target', target, '--out', result], {
                cwd, stdio: ['ignore', 'inherit', 'inherit'], env: { ...process.env, SOURCE_DATE_EPOCH: '315532800', TZ: 'UTC' },
            });
            if (!fs.lstatSync(result, { throwIfNoEntry: false })?.isFile()) throw new Error('Missing VSIX: ' + archive);
            fs.renameSync(result, path.join(work, archive));
            return [archive];
        },
    };
    return { name: 'vscode', contract: 13, root: import.meta.dirname, options, outputs: { vscode: output } };
}
