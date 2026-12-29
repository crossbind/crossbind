import { unavailable } from '../src/page/native.js';
import { describe, expect, test } from 'vitest';
import { identityLine, previewBlockers, webPreviewBlockers } from '../../../extensions/app/src/utils/previewBlockers.js';
import openxr from '../../../extensions/openxr/app.js';
import quest from '../../../extensions/quest/index.js';

const web = { platform: 'wasm', arch: 'wasm32', runtime: 'st', output: 'browser' };
const project = (more = {}) => ({ unavailable: unavailable(more, web), extensions: [], app: {}, ...more });
// A package of a dependency, as loadConfig gives it, that serves the targets isEnabled takes.
const packageOf = (name, isEnabled, type = 'cmake') => ({
    general: { name: 'acme-x' }, package: { name }, export: { type }, functions: { isEnabled },
});

describe('what a preview cannot run', () => {
    test('requires a web build and checks the threading of the selected page', () => {
        expect(previewBlockers(project(), undefined)).toEqual([expect.stringContaining('needs a browser build')]);
        expect(previewBlockers(project(), { ...web, runtime: 'mt' })).toEqual([
            "crossbind: a preview runs single-threaded WebAssembly. Use threading: 'st' or run crossbind app dev.",
        ]);
    });

    test('accepts built-in parts brought by the app, but checks replacements even with the same name', () => {
        const dialog = { name: 'dialog', gives: { 'app:part': { sources: ['dialog.cpp'] } } };
        expect(previewBlockers(project({ extensions: [{ ...dialog, by: 'app' }] }), web)).toEqual([]);
        expect(previewBlockers(project({ extensions: [dialog] }), web)).toEqual([expect.stringContaining('the extension dialog')]);
    });

    test('Lab carries OpenXR with or without a Quest panel, while the browser simulator cannot supply the runtime', () => {
        for (const extensions of [[openxr()], [quest({ hybrid: true }), openxr({ handTracking: true })]]) {
            const native = project({ extensions, target: web });
            expect(previewBlockers(native, web)).toEqual([]);
            expect(webPreviewBlockers(native)).toEqual([expect.stringContaining('--web cannot simulate the native extension openxr')]);
        }
    });

    test('stops each extension with native code the crossbind app does not carry, by its name', () => {
        const extensions = [
            { name: 'acme-camera', gives: { 'app:part': { sources: ['camera.cpp'] } } },
            { name: 'acme-plist', gives: { 'app:part': { ios: { plist: { NSCameraUsageDescription: 'x' } } } } },
            { name: 'acme-java', gives: { 'app:part': { android: { java: 'native/android', class: 'dev.acme.Camera' } } } },
            { name: 'acme-page', gives: { 'app:part': {} } },
            { name: 'acme-files', gives: { 'app:part': { files: ['data.txt'] } } },
            { name: 'acme-manifest', gives: { 'app:part': { android: { manifest: 'AndroidManifest.xml' } } } },
            { name: 'clipboard', gives: { 'app:part': { sources: ['native/clipboard.cpp'] } } },
        ];
        expect(previewBlockers(project({ extensions }), web)).toEqual(['acme-camera', 'acme-plist', 'acme-java'].map((name) => `crossbind: the extension ${name} has native code, which the crossbind app does not carry: crossbind app dev runs it.`));
    });

    test("stops a dependency none of whose packages serves the web build's target, naming them", () => {
        const native = (name) => packageOf(name, (target) => target.platform !== 'wasm');
        const allDependencies = [native('@acme/port-x-android'), native('@acme/port-x-ios')];
        expect(previewBlockers(project({ allDependencies }), web)).toEqual([
            "crossbind: crossbind app preview runs the project's web build, and @acme/port-x-android and @acme/port-x-ios have no WebAssembly build: install its wasm package, or run crossbind app dev.",
        ]);
        const withWasm = [...allDependencies, packageOf('@acme/port-x-wasm', (target) => target.platform === 'wasm')];
        expect(previewBlockers(project({ allDependencies: withWasm }), web)).toEqual([]);
    });

    test('takes a cargo dependency, which builds for the target as the build needs it, and the project itself', () => {
        const config = project();
        config.allDependencies = [config, packageOf('acme-crate', () => false, 'cargo')];
        expect(previewBlockers(config, web)).toEqual([]);
    });

    test('runs a project of none of them', () => {
        expect(previewBlockers(project(), web)).toEqual([]);
    });
});

describe("what is the crossbind app's in a preview", () => {
    test('names what of the app its identity holds, and stops nothing', () => {
        const app = {
            urlSchemes: ['acme'], links: ['acme.example/open'], name: 'Acme', icon: 'icon.png',
        };
        expect(identityLine(project({ app }))).toBe("in a preview these are the crossbind app's: app({ urlSchemes }) (links of acme open nothing of this project), app({ links }) (acme.example/open open nothing of this project), app({ name }), app({ icon })");
        expect(previewBlockers(project({ app }), web)).toEqual([]);
    });

    test('says nothing of an app without them', () => {
        expect(identityLine(project({ app: { urlSchemes: [] } }))).toBeNull();
        expect(identityLine(project())).toBeNull();
    });
});
