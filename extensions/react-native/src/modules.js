import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'upath';
import { writeIfChanged } from 'crossbind/kit';

const ROOT = path.resolve(import.meta.dirname, '..');
const EMBIND = path.join(path.dirname(createRequire(import.meta.url).resolve('@crossbind/core-embind-jsi/package.json')), 'cpp/src');
const BIND = path.join(EMBIND, 'emscripten/bind.cpp');
const reactNative = project => path.dirname(createRequire(path.join(project.root, 'package.json')).resolve('react-native/package.json'));

// Metro's own resolver and transformer discover imports. Reuse the same bundle and bridge stamp as Gradle.
function imports({ platform, project }) {
    execFileSync(process.execPath, [path.join(ROOT, 'script/build_js.js'), platform], {
        cwd: project.root, stdio: 'inherit', env: { ...process.env, CROSSBIND_PLATFORM: platform },
    });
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

// Xcode tracks archives, but a library disappearing from the list changes no archive.
// On a changed list, touch the bridge (the last archive kept whole) to force a relink.
export function installLink(project, name, link) {
    const file = path.join(project, 'ios/.crossbind/ios', name + '.link');
    if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === link) return;
    const line = link.trimEnd().split('\n').findLast(arg => /^"?-Wl,-force_load,/.test(arg));
    if (!line) throw new Error('crossbind: the iOS link is missing the bridge archive.');
    const archive = (line.startsWith('"') ? JSON.parse(line) : line).slice('-Wl,-force_load,'.length);
    const now = new Date();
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
