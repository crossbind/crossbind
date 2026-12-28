import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { dirname, isAbsolute, join } from 'node:path';
import { checkFiles } from 'crossbind/kit';
import { checkSize, creator, layout, sha256 } from './src/package.js';

export { install } from './src/install.js';

export default function cocos({ root = process.cwd(), name, files } = {}) {
    if (typeof root !== 'string' || !isAbsolute(root)) throw new Error('Supply an absolute Creator source root.');
    if (files !== undefined && (!files || typeof files !== 'object' || Array.isArray(files))) {
        throw new Error('Map Creator destinations to source files.');
    }
    const sources = Object.freeze({ ...files });
    const entries = Object.keys(sources).sort();
    // The CLI calls the factory without arguments during discovery.
    const manifest = name === undefined && files === undefined ? null : layout(name, entries);
    function inputs() {
        if (!manifest) throw new Error('Supply a Creator plugin name and files.');
        const files = Object.values(sources);
        checkFiles(root, files);
        let total = 0;
        return files.map(file => {
            const path = join(root, file);
            total = checkSize(file, fs.statSync(path).size, total);
            return path;
        });
    }

    const output = {
        native: false,
        runsOn: ({ platform, arch, buildType }) => platform === 'macos' && arch === process.arch
            && ['arm64', 'x64'].includes(arch) && buildType === 'release',
        product: { facts: () => ({}) },
        forms: { macos: ['cocos-plugin'] },
        inputs,
        build({ work, run }) {
            inputs();
            using temporary = fs.mkdtempDisposableSync(join(work, 'creator-'));
            const cwd = temporary.path;
            const meta = { creator, sha256: {} };
            for (const entry of entries) {
                const source = join(root, sources[entry]);
                const data = fs.readFileSync(source);
                const target = join(cwd, entry);
                fs.mkdirSync(dirname(target), { recursive: true });
                fs.writeFileSync(target, data, { flag: 'wx' });
                meta.sha256[entry] = sha256(data);
            }
            fs.writeFileSync(join(cwd, manifest), JSON.stringify(meta), { flag: 'wx' });
            const members = [manifest, ...entries];
            // ZIP's DOS timestamps start in 1980. Rebuilding identical sources gives the same archive.
            for (const file of members) {
                fs.chmodSync(join(cwd, file), 0o644);
                fs.utimesSync(join(cwd, file), 315532800, 315532800);
            }
            const archive = name + '-Creator-' + creator + '.zip';
            run(['zip', '-qX', '-MM', archive, ...members], { in: cwd, env: { ZIPOPT: '', TZ: 'UTC' }, image: null });
            fs.renameSync(join(cwd, archive), join(work, archive));
            return { [archive]: { name: archive, form: 'cocos-plugin' } };
        },
    };
    return {
        name: 'cocos', contract: 13, root: import.meta.dirname, options: manifest ? { root, name, files: sources } : {},
        doctor({ config }) {
            if (config.output && ![config.output].flat().includes('cocos')) return [];
            try {
                inputs();
                if (process.platform !== 'darwin' || !['arm64', 'x64'].includes(process.arch)) {
                    throw new Error('Use a macOS arm64 or x64 host for Creator.');
                }
                const missing = ['zip', 'unzip'].filter(tool => spawnSync('which', [tool], { stdio: 'ignore', timeout: 5000 }).status !== 0);
                if (missing.length) throw new Error('Missing Creator packaging tools: ' + missing.join(', '));
                return [{ ok: 'Creator sources and macOS packaging tools found.' }];
            } catch (error) {
                return [{ fail: error.message }];
            }
        },
        outputs: { cocos: output },
    };
}
