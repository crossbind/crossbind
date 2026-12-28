import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { isAbsolute, join } from 'node:path';
import { checkFiles, copyPage } from 'crossbind/kit';

const win64 = platforms => Array.isArray(platforms) && platforms.length === 1 && platforms[0] === 'Win64';

function checkPlugin(file, name) {
    const plugin = JSON.parse(fs.readFileSync(file, 'utf8'));
    const modules = plugin?.Modules;
    const entry = modules?.[0];
    const denied = entry?.PlatformDenyList ?? [];
    if (plugin?.FileVersion !== 3 || !win64(plugin.SupportedTargetPlatforms)
        || !Array.isArray(modules) || modules.length !== 1 || entry?.Name !== name || entry.Type !== 'Runtime'
        || !win64(entry.PlatformAllowList) || !Array.isArray(denied)
        || denied.some(platform => typeof platform !== 'string' || platform.toLowerCase() === 'win64')) {
        throw new Error('Expected one Win64 runtime module named ' + name + ' in ' + file);
    }
}

// Inspect the image without loading project code. A machine identifier alone also
// matches COFF objects, executables and DLLs truncated before their section data.
function checkLibrary(file) {
    const bytes = fs.readFileSync(file);
    const invalid = () => { throw new Error('Expected a complete Windows x64 DLL at ' + file); };
    if (bytes.length < 64 || bytes.readUInt16LE(0) !== 0x5a4d) invalid();
    const pe = bytes.readUInt32LE(60);
    if (pe < 64 || pe + 26 > bytes.length || bytes.readUInt32LE(pe) !== 0x4550
        || bytes.readUInt16LE(pe + 4) !== 0x8664 || (bytes.readUInt16LE(pe + 22) & 0x2002) !== 0x2002
        || bytes.readUInt16LE(pe + 24) !== 0x20b) invalid();
    const sections = bytes.readUInt16LE(pe + 6);
    const size = bytes.readUInt16LE(pe + 20);
    const table = pe + 24 + size;
    const end = table + sections * 40;
    if (!sections || size < 112 || end > bytes.length || 112 + bytes.readUInt32LE(pe + 24 + 108) * 8 > size) invalid();
    let code = false;
    for (let header = table; header < end; header += 40) {
        const length = bytes.readUInt32LE(header + 16);
        if (!length) continue;
        const start = bytes.readUInt32LE(header + 20);
        if (start < end || start + length > bytes.length) invalid();
        if (bytes.readUInt32LE(header + 36) & 0x20000000) code = true;
    }
    if (!code) invalid();
}

function checkList({ root, name, files }) {
    if (typeof root !== 'string' || !isAbsolute(root)) throw new Error('Supply an absolute Unreal project root.');
    if (typeof name !== 'string' || !/^[a-z_][a-z0-9_]*$/i.test(name)) throw new Error('Invalid Unreal plugin name.');
    if (!files.length) throw new Error('Supply Unreal plugin files.');
    const descriptor = name + '/' + name + '.uplugin';
    const source = name + '/Source/' + name + '/';
    const rules = source + name + '.Build.cs';
    const binaries = name + '/Binaries/Win64/';
    if (!files.includes(descriptor) || !files.includes(rules)) throw new Error('Declare ' + descriptor + ' and ' + rules);
    let cpp = false;
    let dll = false;
    for (const file of files) {
        if (file === descriptor || file === rules) continue;
        if (typeof file === 'string' && file.startsWith(source) && /\.(cpp|h|hpp|inl)$/.test(file)) {
            if (file.endsWith('.cpp')) cpp = true;
        } else if (typeof file === 'string' && file.startsWith(binaries) && /^[^/]+\.dll$/i.test(file.slice(binaries.length))) {
            dll = true;
        } else throw new Error('Unexpected Unreal plugin file: ' + file);
    }
    if (!cpp || !dll) throw new Error('Declare a C++ source and at least one Win64 DLL.');
}

function archive({ root, name, files }, work) {
    using staging = fs.mkdtempDisposableSync(join(work, 'plugin-'));
    const cwd = staging.path;
    copyPage(root, cwd, files);
    for (const file of files) {
        const copy = join(cwd, file);
        if (file.endsWith('.uplugin')) checkPlugin(copy, name);
        else if (/\.dll$/i.test(file)) checkLibrary(copy);
        else if (!fs.readFileSync(copy, 'utf8').trim()) throw new Error('Empty Unreal source: ' + file);
        // Normalize permissions and ZIP's DOS timestamp to 1980-01-01 UTC.
        fs.chmodSync(copy, 0o644);
        fs.utimesSync(copy, 315532800, 315532800);
    }
    const zip = name + '-Win64.zip';
    execFileSync('zip', ['-qX', '-MM', zip, '-@'], {
        cwd, input: files.join('\n') + '\n', env: { ...process.env, TZ: 'UTC', ZIPOPT: '' }, timeout: 180000,
    });
    fs.renameSync(join(cwd, zip), join(work, zip));
    return zip;
}

export default function unreal({ root = process.cwd(), name, files = [] } = {}) {
    if (!Array.isArray(files)) throw new Error('Supply Unreal plugin files as an array.');
    const options = { root, name, files: [...files] };
    return {
        name: 'unreal', contract: 13, root: import.meta.dirname, options: name === undefined ? {} : options,
        outputs: {
            unreal: {
                native: false,
                runsOn: ({ platform, arch, buildType }) => platform === 'windows' && arch === 'x64' && buildType === 'release',
                product: { facts: () => ({}) },
                forms: { windows: ['unreal-plugin'] },
                inputs() {
                    checkList(options);
                    checkFiles(root, options.files);
                    return options.files.map(file => join(root, file));
                },
                build({ work, arch }) {
                    checkList(options);
                    const zip = archive(options, work);
                    return { [zip]: { name: zip, arch, form: 'unreal-plugin' } };
                },
            },
        },
    };
}
