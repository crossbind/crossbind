import assert from 'node:assert/strict';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { buildApp, project } from '../swiftui/app.js';
import { swiftui } from '../swiftui/output.js';
import { platforms } from '../swiftui/platform.js';
import { stageInputs } from '../swiftui/inputs.js';

const app = {
    id: 'org.example.Clock', name: 'Clock', swift: ['ui/Clock.swift'],
    cpp: 'clock.cpp', header: 'clock.h', resources: ['data/cities.txt'],
};

test('one SwiftUI output can serve all three Apple platform packages', () => {
    const swift = [...app.swift];
    const extension = swiftui({ ...app, swift });
    const output = extension.outputs.swiftui;
    assert.equal(extension.name, 'swiftui');
    assert.equal(extension.contract, 13);
    assert.deepEqual(output.product.facts(), { isSigned: false });
    assert.deepEqual(extension.doctor({ config: { platforms: ['ios'] } }), []);
    assert.deepEqual(extension.doctor({ config: { output: 'app' } }), []);
    swift.push('extra.swift');
    for (const [key, name] of [['tvos', 'tvOS'], ['watchos', 'watchOS'], ['visionos', 'visionOS']]) {
        assert.deepEqual(output.forms[key], ['unsigned-apple-app', 'apple-simulator-app', 'apple-archive']);
        const spec = project(extension.options, { archive: '/local/libtime.a', sdk: platforms[key].device }, name);
        const { platform, settings, sources } = spec.targets.Clock;
        assert.equal(platform, name);
        assert.equal(settings.INFOPLIST_KEY_WKWatchOnly, key === 'watchos' ? 'YES' : undefined);
        assert.equal(settings.INFOPLIST_KEY_UIApplicationSceneManifest_Generation, key === 'visionos' ? 'YES' : undefined);
        assert.equal(settings.PRODUCT_BUNDLE_IDENTIFIER, app.id);
        assert.equal(settings.CODE_SIGNING_ALLOWED, 'NO');
        assert.equal(settings.CODE_SIGNING_REQUIRED, 'NO');
        assert.match(settings.OTHER_LDFLAGS, /libtime\.a.*-no_adhoc_codesign/);
        assert.equal(settings.SWIFT_OBJC_BRIDGING_HEADER, '$(SRCROOT)/inputs/clock.h');
        assert.deepEqual(sources, ['inputs/ui/Clock.swift', { path: 'inputs/data/cities.txt', buildPhase: 'resources' }]);
    }
});

test('only simulator executables request a local linker signature, without an Xcode identity', () => {
    for (const [key, platform] of [['tvos', 'tvOS'], ['watchos', 'watchOS'], ['visionos', 'visionOS']]) {
        for (const [arch, sdk] of Object.entries(platforms[key])) {
            const { settings } = project(app, { sdk, archive: 'libtime.a' }, platform).targets.Clock;
            assert.equal(settings.CODE_SIGNING_ALLOWED, 'NO');
            assert.equal(settings.CODE_SIGNING_REQUIRED, 'NO');
            assert.equal(settings.OTHER_LDFLAGS.split(' ').at(-1),
                arch === 'simulator' ? '-adhoc_codesign' : '-no_adhoc_codesign', sdk);
        }
    }
});

test('Swift can import a bridging header that includes declared headers in sibling directories', () => {
    const options = swiftui({
        ...app, header: 'api/clock.h', headers: ['clock config/points.h', 'clock config/units.h', 'types.h'],
    }).options;
    const { settings } = project(options, { archive: '/local/libtime.a', sdk: 'appletvos' }, 'tvOS').targets.Clock;
    assert.deepEqual(settings.USER_HEADER_SEARCH_PATHS, [
        '$(inherited)', '"$(SRCROOT)/inputs/api"', '"$(SRCROOT)/inputs/clock config"', '"$(SRCROOT)/inputs"',
    ]);
});

test('SwiftUI accepts Swift extension files and spaces but rejects unsafe Xcode paths', t => {
    const root = fs.mkdtempSync(join(import.meta.dirname, 'swiftui-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const swift = ['UI files/Clock+Display.swift'];
    fs.mkdirSync(join(root, 'UI files'));
    for (const file of [...swift, app.cpp, app.header]) fs.writeFileSync(join(root, file), '');
    const input = source => swiftui({ ...app, root, resources: [], swift: [source] }).outputs.swiftui;
    const destination = join(root, 'staged');
    stageInputs(root, destination, swift);
    assert.ok(fs.statSync(join(destination, swift[0])).isFile());
    fs.writeFileSync(join(root, 'UI files/$(SRCROOT).swift'), '');
    fs.writeFileSync(join(root, '.hidden.swift'), '');
    fs.writeFileSync(join(root, 'Clock\n.swift'), '');
    for (const file of ['../Clock.swift', 'UI files/$(SRCROOT).swift', 'foo\\bar.swift', '.hidden.swift', 'Clock\n.swift']) {
        assert.throws(() => input(file).inputs({}), /unsafe SwiftUI/);
    }
});

test('invalid identifiers, ambiguous resource names and malformed options fail without invoking Xcode', () => {
    for (const invalid of [
        { id: 'org.$(other)' }, { name: '../Clock' }, { root: 'relative' }, { cpp: 'main.swift' },
        { swift: [] }, { swift: ['Clock.swift', 'ui/clock.swift'] }, { header: 'Clock.mm' }, { headers: 'time.h' },
        { resources: ['a/demo.txt', 'b/DEMO.txt'] }, { resources: ['ui/Info.plist'] }, { resources: ['clock'] },
        { deployment: '26.0-simulator' }, { deployment: 26 }, { rust: true },
    ]) assert.throws(() => swiftui({ ...app, ...invalid }));
});

test('selected files and crate sources cannot redirect a staged build', t => {
    const root = fs.mkdtempSync(join(import.meta.dirname, 'swiftui-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    for (const dir of ['ui', 'data', 'rust']) fs.mkdirSync(join(root, dir));
    for (const file of [...app.swift, app.cpp, app.header, ...app.resources, 'rust/Cargo.toml', 'rust/Cargo.lock']) {
        fs.writeFileSync(join(root, file), '');
    }
    fs.symlinkSync('data', join(root, 'alias'));
    fs.symlinkSync('clock.h', join(root, 'link.h'));
    fs.symlinkSync('../clock.cpp', join(root, 'rust/lib.rs'));
    for (const options of [
        { cpp: '../clock.cpp' }, { cpp: join(root, 'clock.cpp') }, { header: 'link.h' },
        { resources: ['alias/cities.txt'] }, { headers: ['missing.h'] }, { rust: '../rust' }, { rust: 'rust' },
    ]) {
        const output = swiftui({ ...app, root, ...options }).outputs.swiftui;
        assert.throws(() => output.inputs({}), /unsafe SwiftUI input/);
    }
    const work = join(root, 'work');
    const previous = join(work, 'swiftui', 'Clock.app', 'Clock');
    fs.mkdirSync(join(work, 'swiftui', 'Clock.app'), { recursive: true });
    fs.writeFileSync(previous, 'previous');
    assert.throws(() => buildApp(work, 'watchos', { ...app, root }, ['link.h']), /unsafe/);
    assert.equal(fs.readFileSync(previous, 'utf8'), 'previous');
    assert.deepEqual(fs.readdirSync(work), ['swiftui']);
});
