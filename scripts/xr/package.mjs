import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export const archiveNames = ['Crossbind-Quest-Pico-Test.zip', 'Crossbind-VR.zip'];

// Only ship these files. The host build directories also contain private signing
// material, native debug symbols and intermediate files.
const headset = {
    'xr-android': ['Signal-Lights-Android-arm64.apk', 'Signal-Lights-Hands-Android-arm64.apk', 'notices/Android.md'],
    'xr-web': ['notices/Three.js.txt'],
};
const extra = {
    'xr-web': ['Ripple-WebXR.zip', 'notices/React.txt', 'notices/ReactDOM.txt'],
    'xr-windows': ['Signal-Lights-Windows-x64.zip', 'notices/Windows.md'],
    'xr-pulse': [
        'Pulse-Godot-Android-arm64.apk',
        'Pulse-Godot-Quest-arm64.apk',
        'Pulse-Godot-Pico-arm64.apk',
        'Pulse-Godot-Windows-x64.zip',
        'Pulse-Godot-Linux-x64.zip',
        'notices/Godot.txt',
        'notices/Godot-Third-Party.txt',
        'notices/Godot-OpenXR-Vendors.txt',
        'notices/godot-cpp.md',
        'notices/Khronos.txt',
        'notices/Meta-Loader.txt',
        'notices/Meta-SDK.txt',
        'notices/Pico.txt',
    ],
};

export async function sha256(file) {
    const hash = createHash('sha256');
    for await (const chunk of fs.createReadStream(file)) hash.update(chunk);
    return hash.digest('hex');
}

export async function packageExamples(input, output, commit) {
    if (!/^[a-f0-9]{40}$/.test(commit)) throw new Error('Expected the full Git commit for BUILD.txt.');
    fs.mkdirSync(output, { recursive: true });
    const stage = fs.mkdtempSync(path.join(output, '.staging-'));
    const sums = [];
    const add = async (file, name) => {
        const stat = fs.lstatSync(file);
        if (!stat.isFile() || !stat.size) throw new Error(`Missing or empty file: ${file}`);
        if (/\.(apk|zip)$/.test(name)) execFileSync('unzip', ['-tq', file]);
        const dest = path.join(stage, name);
        fs.copyFileSync(file, dest);
        sums.push(`${await sha256(dest)}  ${name}\n`);
    };
    const collect = async (groups) => {
        for (const [job, files] of Object.entries(groups)) {
            for (const name of files) await add(path.resolve(input, job, name), name);
        }
    };
    const archive = (name) => {
        fs.writeFileSync(path.join(stage, 'SHA256SUMS'), sums.sort().join(''));
        // Start fresh so rerunning the packager cannot retain files from an older bundle.
        const zip = path.resolve(output, name);
        if (fs.existsSync(zip)) throw new Error(`Refusing to replace ${zip}`);
        execFileSync('zip', ['-q', '-X', '-r', zip, '.'], { cwd: stage });
        execFileSync('unzip', ['-tq', zip]);
    };

    try {
        fs.mkdirSync(path.join(stage, 'notices'));
        const build = path.join(stage, 'BUILD.txt');
        fs.writeFileSync(build, `https://github.com/crossbind/crossbind/commit/${commit}\n`);
        sums.push(`${await sha256(build)}  BUILD.txt\n`);
        await add(path.resolve(import.meta.dirname, '../../LICENSE'), 'notices/crossbind.txt');
        await add(path.resolve(import.meta.dirname, '../../extensions/openxr/LICENSE-OpenXR'), 'notices/OpenXR.txt');
        for (const name of ['GOZLUK-TESTI.txt', 'TESTING.txt']) await add(path.join(import.meta.dirname, name), name);
        await collect(headset);
        archive(archiveNames[0]);
        for (const name of ['PAKETLER.txt', 'EXAMPLES.txt']) await add(path.join(import.meta.dirname, name), name);
        await collect(extra);
        archive(archiveNames[1]);
    } finally {
        fs.rmSync(stage, { recursive: true, force: true });
    }
}

if (import.meta.main) {
    const [input, output] = process.argv.slice(2);
    await packageExamples(input, output, process.env.GITHUB_SHA);
}
