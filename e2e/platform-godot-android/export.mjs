// Run with --release for a test-signed APK and AAB or without it for the debug APK.
// Use a self-contained Godot 4.6.1 editor with Android templates, JDK 17 and SDK Build Tools 35+.
// ANDROID_HOME and CROSSBIND_GODOT select the SDK and editor. BUNDLETOOL_CLASSPATH supplies bundletool for release.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import godot from '../../extensions/godot/index.js';
import googlePlay from '../../extensions/google-play/index.js';
import { templatesOf, versionOf } from '../../extensions/godot/src/editor.js';

const root = import.meta.dirname;
const desktop = path.resolve(root, '../../extensions/godot/test/desktop');
const profile = process.argv.includes('--release') ? 'release' : 'debug';
const project = path.join(root, 'dist/game');
const key = path.join(root, 'dist/test-only.p12');
function build() {
    const editor = process.env.CROSSBIND_GODOT;
    assert(editor && process.env.ANDROID_HOME, 'Set CROSSBIND_GODOT and ANDROID_HOME.');
    const version = versionOf(execFileSync(editor, ['--headless', '--version'], { encoding: 'utf8' }));
    const template = path.join(templatesOf(editor, version), `android_${profile}.apk`);
    fs.mkdirSync(path.join(project, 'src/native'), { recursive: true });
    for (const name of ['main.gd', 'main.tscn', 'src/native/probe.cpp', 'probe.txt']) fs.copyFileSync(path.join(desktop, name), path.join(project, name));
    fs.copyFileSync(path.join(root, 'export_presets.cfg'), path.join(project, 'export_presets.cfg'));
    fs.writeFileSync(path.join(project, 'icon.webp'), execFileSync('unzip', ['-p', template, 'res/mipmap/icon.webp']));
    const settings = fs.readFileSync(path.join(desktop, 'project.godot'), 'utf8')
        .replace('[application]', '[application]\nconfig/icon="res://icon.webp"')
        .replace('[rendering]', '[rendering]\nrenderer/rendering_method.mobile="gl_compatibility"\ntextures/vram_compression/import_etc2_astc=true');
    fs.writeFileSync(path.join(project, 'project.godot'), settings);
    fs.writeFileSync(path.join(project, 'package.json'), '{"private":true,"type":"module"}\n');
    fs.writeFileSync(path.join(project, 'crossbind.config.js'), "export { default } from '../../config.mjs';\n");

    // No machine signing credentials or account are used.
    if (!fs.existsSync(key)) {
        execFileSync('keytool', ['-genkeypair', '-alias', 'probe', '-dname', 'CN=Crossbind fixture only', '-keyalg', 'RSA', '-validity', '365',
            '-keystore', key, '-storetype', 'PKCS12', '-storepass', 'android', '-keypass', 'android']);
    }
    execFileSync(process.execPath, [path.resolve(root, '../../core/crossbind/src/cli.js'), 'build', '-o', 'godot', '-p', 'android', '-b', profile], {
        cwd: project, stdio: 'inherit',
        env: { ...process.env, CROSSBIND_ANDROID_KEYSTORE: key, CROSSBIND_ANDROID_KEY_ALIAS: 'probe',
            CROSSBIND_ANDROID_KEYSTORE_PASSWORD: 'android', CROSSBIND_ANDROID_KEY_PASSWORD: 'android' },
    });
}

if (!process.argv.includes('--verify-only')) build();

const terms = googlePlay().publisher.takes.android;
const targets = [['arm64-v8a', 'arm64'], ['x86_64', 'x86_64']];
if (profile === 'release') {
    const facts = godot({ androidBundle: true }).outputs.godot.product.facts({
        project: { root: project }, platform: 'android', buildType: profile, targets: [{ arch: 'arm64' }, { arch: 'x64' }],
        settings: { ANDROID_KEYSTORE: key, ANDROID_KEY_ALIAS: 'probe', ANDROID_KEYSTORE_PASSWORD: 'android' },
    });
    assert.equal(facts.id, 'dev.crossbind.godotprobe');
    for (const [name, requirement] of Object.entries(terms.needs)) {
        if ('is' in requirement) assert.equal(facts[name], requirement.is, requirement.why);
        else assert(facts[name], requirement.why);
    }
}
if (process.env.CROSSBIND_RUNNER === 'local') {
    const prebuilt = path.join(process.env.ANDROID_HOME, 'ndk/30.0.16248370/toolchains/llvm/prebuilt');
    const readelf = path.join(prebuilt, fs.readdirSync(prebuilt)[0], 'bin/llvm-readelf');
    for (const [, arch] of targets) {
        const file = path.join(project, 'addons/crossbind/bin', `libcrossbind.android.${profile}.${arch}.so`);
        const elf = execFileSync(readelf, ['-l', '-d', '--notes', '--dyn-syms', '--wide', file], { encoding: 'utf8' });
        assert.match(elf, /FUNC\s+GLOBAL\s+DEFAULT\s+\d+\s+crossbind_init\b/);
        assert.doesNotMatch(elf, /NEEDED.*libc\+\+_shared/);
        assert.match(elf, /NT_ANDROID_TYPE_IDENT\s+description data: 18 00 00 00/);
        const segments = [...elf.matchAll(/^\s*LOAD\s+.*\s+(0x[0-9a-f]+)$/gm)];
        assert(segments.length && segments.every(([, alignment]) => Number(alignment) >= 16384));
    }
}
for (const form of profile === 'release' ? ['apk', terms.form] : ['apk']) {
    const file = path.join(project, 'dist', `godot-probe.android${profile === 'debug' ? '.debug' : ''}.${form}`);
    const entries = execFileSync('unzip', ['-Z1', file], { encoding: 'utf8' }).split(/\r?\n/);
    const prefix = form === 'aab' ? 'base/' : '';
    for (const [abi, arch] of targets) {
        assert(entries.includes(`${prefix}lib/${abi}/libcrossbind.android.${profile}.${arch}.so`));
    }
    assert.equal(entries.filter(name => name === prefix + 'res/mipmap-anydpi-v26/themed_icon.xml').length, 1);
    assert(!entries.some(name => /\.(p12|pfx|jks|keystore)$/i.test(name)));
    assert(entries.includes(prefix + 'assets/main.gdc'));
    assert(execFileSync('unzip', ['-p', file, prefix + 'assets/_cl_']).includes('--headless'));
    assert.deepEqual(execFileSync('unzip', ['-p', file, prefix + 'assets/addons/crossbind/bin/data/probe.txt']), fs.readFileSync(path.join(desktop, 'probe.txt')));
    console.log(file, fs.statSync(file).size, 'bytes');
}
