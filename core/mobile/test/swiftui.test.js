import assert from 'node:assert/strict';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { buildApp, project } from '../swiftui/app.js';
import { swiftui } from '../swiftui/output.js';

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
        assert.deepEqual(output.forms[key], ['unsigned-apple-app', 'apple-archive']);
        const spec = project(extension.options, { archive: '/local/libtime.a' }, name);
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

test('Swift can import a bridging header that includes declared headers in sibling directories', () => {
    const options = swiftui({
        ...app, header: 'api/clock.h', headers: ['config/points.h', 'config/units.h', 'types.h'],
    }).options;
    const { settings } = project(options, { archive: '/local/libtime.a' }, 'tvOS').targets.Clock;
    assert.deepEqual(settings.USER_HEADER_SEARCH_PATHS, [
        '$(inherited)', '$(SRCROOT)/inputs/api', '$(SRCROOT)/inputs/config', '$(SRCROOT)/inputs',
    ]);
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
    fs.mkdirSync(join(work, 'swiftui-previous'), { recursive: true });
    assert.throws(() => buildApp(work, 'watchos', { ...app, root }, ['link.h']), /unsafe/);
    assert.deepEqual(fs.readdirSync(work), ['swiftui-previous']);
});
