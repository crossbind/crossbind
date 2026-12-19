import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'upath';
import { withLockSync, writeIfChanged } from 'crossbind/kit';

const ROOT = path.resolve(import.meta.dirname, '..');
const EMBIND = path.join(path.dirname(createRequire(import.meta.url).resolve('@crossbind/core-embind-jsi/package.json')), 'cpp/src');
const BIND = path.join(EMBIND, 'emscripten/bind.cpp');
const reactNative = project => path.dirname(createRequire(path.join(project.root, 'package.json')).resolve('react-native/package.json'));

// Metro's transformer discovers the header imports. Gradle may configure two ABIs at once.
function imports({ platform, project, work, outDir, stamp, bridges, source, targets }) {
    const bundle = path.join(work, 'metro.js');
    const cache = path.join(work, 'metro.json');
    const revision = withLockSync(cache + '.lock', () => {
        let previous;
        try { previous = JSON.parse(fs.readFileSync(cache, 'utf8')); } catch { /* cold or interrupted */ }
        const current = stamp();
        if (process.env.CROSSBIND_NO_BRIDGE_CACHE !== '1' && fs.existsSync(bundle)
            && previous?.hash === current && Array.isArray(previous.outputs) && previous.outputs.every(file => fs.existsSync(file))) return current;
        execFileSync(process.execPath, [path.join(ROOT, 'script/build_js.js'), platform, bundle], {
            cwd: project.root, stdio: 'inherit', env: { ...process.env, CROSSBIND_PLATFORM: platform },
        });
        const hash = stamp();
        writeIfChanged(cache, JSON.stringify({ hash, outputs: bridges() }));
        return hash;
    });

    // Publish a pointer for Xcode and Gradle even when the module itself came from cache.
    for (const target of targets) {
        const name = moduleFile({ ...target, platform });
        writeIfChanged(path.join(project.root, '.crossbind', name + '.json'), JSON.stringify({
            file: path.join(outDir, name), source, data: target.data, stamp: revision,
        }));
    }
}

export function moduleFile({ platform, arch, buildType }) {
    return `react-native-module/${platform}-${arch}-${buildType}.${platform === 'ios' ? 'link' : 'args'}`;
}

function write(context, lines) {
    const name = moduleFile(context);
    const file = path.basename(name);
    fs.writeFileSync(path.join(context.work, file), lines.join('\n') + (context.platform === 'ios' ? '\n' : ''));
    return { [file]: name };
}

// Xcode passes this response file to clang. Keep an argument with spaces, quotes or backslashes intact.
export function responseLine(arg) {
    if (/[\r\n\0]/.test(arg)) throw new Error('react-native: invalid linker argument.');
    return /[\s"'\\]/.test(arg) ? '"' + arg.replace(/["\\]/g, '\\$&') + '"' : arg;
}

// The project's source and bridge archives have the same name, in that order. The bridge's
// directory changes with the header list. Xcode still watches the source at its stable path.
// The old builder instead links a single, fixed XCFramework slice.
function projectArchive(link) {
    const force = '-Wl,-force_load,';
    const args = link.trimEnd().split('\n').map(line => line.startsWith('"') ? JSON.parse(line) : line);
    const at = args.findLastIndex(arg => arg.startsWith(force));
    if (at < 0) return null;
    const bridge = args[at].slice(force.length);
    const source = args[at - 1]?.replace(/^-Wl,-force_load,/, '');
    return source && path.basename(source) === path.basename(bridge) ? source : bridge;
}

// A switch between the two builders can replace every archive. Only trust an old
// response file's path if it still resolves inside one of our build directories.
function previousArchive(project, previous) {
    try {
        const file = projectArchive(previous);
        if (!file?.endsWith('.a') || !fs.lstatSync(file).isFile()) return null;
        const resolved = path.normalize(fs.realpathSync(file));
        const roots = [path.join(project, '.crossbind/build'), path.join(ROOT, 'react-native-crossbind.xcframework')];
        return roots.some(dir => resolved.startsWith(dir + '/')) ? resolved : null;
    } catch {
        // The previous build or its response file may have been removed or damaged.
        return null;
    }
}

// A target's data, in the folder its app reads: Android's generated assets, iOS's folder that Xcode copies into the
// app. What an earlier build copied goes first, and a link arrives as the files it names.
export function copyData(data, dir) {
    const folder = path.resolve(dir);
    const copies = Object.entries(data ?? {}).map(([source, dest]) => {
        const target = path.resolve(folder, dest);
        if (target !== folder && !target.startsWith(folder + '/')) throw new Error("crossbind: data outside the app's data folder: " + dest);
        return { source, target };
    });
    fs.rmSync(folder, { recursive: true, force: true });
    fs.mkdirSync(folder, { recursive: true });
    const real = path.normalize(fs.realpathSync(folder));
    for (const { source, target } of copies) copyFollowingLinks(source, target, real);
}

// Node 24's cpSync keeps a link inside a folder as a link, dereference or not. A folder the copy reaches again, as its
// own folder or through a link back up, would copy without end.
function copyFollowingLinks(source, target, folder, walked = []) {
    if (!fs.statSync(source).isDirectory()) {
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.copyFileSync(source, target);
        return;
    }
    const real = path.normalize(fs.realpathSync(source));
    if (real === folder || real.startsWith(folder + '/')) throw new Error('crossbind: the data reaches the folder it is copied to, through ' + source);
    if (walked.includes(real)) throw new Error(`crossbind: the data reaches ${real} again, through ${source}`);
    fs.mkdirSync(target, { recursive: true });
    for (const name of fs.readdirSync(source)) copyFollowingLinks(path.join(source, name), path.join(target, name), folder, [...walked, real]);
}

export function installLink(project, name, link) {
    const file = path.join(project, 'ios/.crossbind/ios', name + '.link');
    const previous = fs.existsSync(file) && fs.readFileSync(file, 'utf8');
    if (previous === link) return;
    const archive = projectArchive(link);
    if (!archive) throw new Error('crossbind: the iOS link is missing the bridge archive.');
    const old = previous && previousArchive(project, previous);
    const now = new Date();
    if (old && old !== archive) fs.utimesSync(old, now, now);
    fs.utimesSync(archive, now, now);
    writeIfChanged(file, link);
}

const ios = {
    runsOn: ({ platform }) => platform === 'ios',
    binding({ project }) {
        const jsi = path.join(reactNative(project), 'ReactCommon/jsi');
        return { imports, compileFlags: ['-I' + EMBIND, '-I' + jsi], sources: [BIND, path.join(jsi, 'jsi/jsi.cpp')] };
    },
    build(context) {
        return write(context, context.link.map(responseLine));
    },
};

const android = {
    runsOn: ({ platform }) => platform === 'android',
    compiles: true,
    binding: {
        imports, compileFlags: ['-I' + ROOT + '/cpp/src', '-I' + EMBIND],
        sources: [ROOT + '/cpp/src/JSI_module.cpp', BIND],
    },
    build(context) {
        // The Java loader and the Gradle project both use the existing shared library name.
        const args = context.args.map(arg => arg.startsWith('-DPROJECT_NAME=') ? '-DPROJECT_NAME=react-native-crossbind' : arg);
        return write(context, [...args, '-DREACT_NATIVE_DIR=' + reactNative(context.project)]);
    },
};

export default [ios, android];
