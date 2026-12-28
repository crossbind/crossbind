import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, cpSync, mkdirSync, mkdtempDisposableSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { copyPage } from '../platform-web/page.mjs';
import { packageAssets } from './tools.mjs';

const root = import.meta.dirname;

export function stageApp(target, project, java) {
    const watch = target === 'wear';
    const main = join(project, 'app/src/main');
    cpSync(join(root, watch ? 'wear/src' : 'app/src'), join(project, 'app/src'), { recursive: true });
    const resources = join(main, 'res/drawable-xhdpi');
    mkdirSync(resources, { recursive: true });
    execFileSync(java, ['-Djava.awt.headless=true', join(root, 'Banner.java'), resources, target], { cwd: project });
    const assets = join(main, 'assets');
    if (!watch) {
        copyPage(join(root, '../platform-web/tv'), assets, ['index.html', 'tv.js']);
        const html = join(assets, 'index.html');
        const page = readFileSync(html, 'utf8');
        assert.match(page, /<\/body>/, 'Expected the TV page to have a place for the Android bridge.');
        assert.doesNotMatch(page, /src="\.\/bridge\.js"/, 'The TV page already includes the Android bridge.');
        writeFileSync(html, page.replace('</body>', '<script src="./bridge.js"></script></body>'));
        copyFileSync(join(root, 'bridge.js'), join(assets, 'bridge.js'));
    }
    return main;
}

// Apply the same package checks to the Gradle baseline and the public CLI outputs.
export function verifyPackages(target, { tools, api, jdk, compilers, bin }, main, apk, bundle) {
    const watch = target === 'wear';
    const run = (tool, args, options) => execFileSync(tool, args, { encoding: 'utf8', ...options });
    const manifest = run(join(tools, 'aapt2'), ['dump', 'badging', apk]);
    assert.ok(manifest.includes(`minSdkVersion:'${api}'`));
    if (watch) {
        assert.match(manifest, /launchable-activity: name='dev\.crossbind\.wear\.MainActivity'/);
        assert.match(manifest, /uses-feature: name='android\.hardware\.type\.watch'/);
        const tree = run(join(tools, 'aapt2'), ['dump', 'xmltree', apk, '--file', 'AndroidManifest.xml']);
        assert.match(tree, /com\.google\.android\.wearable\.standalone.*\n.*android:value\(\w+\)=true/);
    } else {
        assert.match(manifest, /leanback-launchable-activity: name='dev\.crossbind\.tv\.MainActivity'/);
        assert.match(manifest, /uses-feature: name='android\.software\.leanback'/);
        assert.match(manifest, /uses-feature-not-required: name='android\.hardware\.touchscreen'/);
        assert.match(manifest, /banner='res\/drawable-xhdpi-v4\/banner\.png'/);
    }
    assert.doesNotMatch(manifest, /android\.permission\.INTERNET/);
    const signature = run(join(tools, 'apksigner'), ['verify', '--print-certs', apk]);
    const digest = signature.match(/certificate SHA-256 digest: ([0-9a-f]{64})/)[1];
    const jarsigner = run(join(jdk, 'bin/jarsigner'), ['-J-Duser.language=en', '-verify', bundle]);
    assert.match(jarsigner, /jar verified\./);
    const signer = run(join(jdk, 'bin/keytool'), ['-J-Duser.language=en', '-printcert', '-jarfile', bundle]);
    assert.equal(signer.match(/SHA256: ([\dA-F:]+)/)[1].replaceAll(':', '').toLowerCase(), digest);
    run(join(tools, 'zipalign'), ['-c', '-P', '16', '4', apk]);
    const libraries = watch ? ['libscreen.so', 'libhermesvm.so', 'libjsi.so', 'libfbjni.so', 'libc++_shared.so'] : ['libscreen.so'];
    const system = ['libc.so', 'libdl.so', 'libm.so', 'libandroid.so', 'liblog.so'];
    const machines = { 'armeabi-v7a': 'ARM', 'arm64-v8a': 'AArch64', x86_64: 'Advanced Micro Devices X86-64' };
    // Large Hermes libraries can block readelf on a synchronous stdin pipe on macOS.
    using scratch = mkdtempDisposableSync(join(root, 'dist/inspect-'));
    const library = join(scratch.path, 'library.so');
    for (const file of [apk, bundle]) {
        const prefix = file === bundle ? 'base/' : '';
        const entries = run('unzip', ['-Z1', file]).trim().split('\n');
        const bytes = name => run('unzip', ['-p', file, prefix + name], { encoding: 'buffer', maxBuffer: 16 * 1024 * 1024 });
        if (file === bundle) assert.ok(entries.includes('BundleConfig.pb') && entries.includes('base/manifest/AndroidManifest.xml'));
        const dex = entries.filter(name => /(^|\/)classes\d*\.dex$/.test(name));
        assert.ok(dex.some(name => bytes(name.slice(prefix.length)).includes('Ldev/crossbind/' + target + '/MainActivity;')));
        if (watch) assert.ok(dex.some(name => bytes(name.slice(prefix.length)).includes('Lcom/facebook/jni/HybridData$Destructor;')));
        for (const asset of packageAssets(target, entries, prefix)) {
            const component = asset.split('-')[0];
            const file = asset.endsWith('-LICENSE.txt') ? join(root, '../../extensions/app/third_party', component, component === 'libcxx' ? 'LICENSE.TXT' : 'LICENSE')
                : join(main, 'assets', asset);
            assert.deepEqual(bytes('assets/' + asset), readFileSync(file));
        }
        const image = bytes('res/drawable-xhdpi-v4/' + (watch ? 'icon.png' : 'banner.png'));
        assert.deepEqual([image.readUInt32BE(16), image.readUInt32BE(20)], watch ? [96, 96] : [320, 180]);
        assert.deepEqual(entries.filter(name => name.endsWith('.so')).sort(),
            Object.keys(compilers).flatMap(abi => libraries.map(name => prefix + 'lib/' + abi + '/' + name)).sort());
        for (const abi of Object.keys(compilers)) for (const name of libraries) {
            writeFileSync(library, bytes('lib/' + abi + '/' + name));
            const elf = run(join(bin, 'llvm-readelf'), ['-hlWd', library]);
            assert.equal(elf.match(/Machine:\s+(.+)/)[1], machines[abi]);
            if (name === 'libscreen.so') {
                const symbols = run(join(bin, 'llvm-readelf'), ['--dyn-syms', library]);
                assert.match(symbols, /GLOBAL\s+DEFAULT\s+\d+ JNI_OnLoad/);
                assert.match(symbols, /UND __android_log_print/);
                assert.match(symbols, /UND ALooper_forThread/);
                assert.equal(elf.includes('[libc++_shared.so]'), watch);
                if (!watch) assert.doesNotMatch(symbols, /\b_Znw[ijm]\b/); // No exported operator new from static libc++.
                assert.match(symbols, watch ? /GLOBAL\s+DEFAULT\s+\d+ Java_dev_crossbind_wear_Counter_step/
                    : /GLOBAL\s+DEFAULT\s+\d+ Java_dev_crossbind_tv_Screenings_add/);
            }
            const segments = elf.split('\n').filter(line => /^\s*LOAD\s/.test(line));
            assert.ok(segments.length && segments.every(line => Number(line.trim().split(/\s+/).at(-1)) >= 16384));
            for (const [, dependency] of elf.matchAll(/NEEDED.*\[(.+?)\]/g)) assert.ok(system.includes(dependency) || libraries.includes(dependency), dependency);
        }
        console.log(`PASS ${file} (${statSync(file).size} bytes)`);
    }
}
