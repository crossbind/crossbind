import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const file = '.github/workflows/test-godot-ios.yml';
const workflow = fs.readFileSync(new URL('../../../' + file, import.meta.url), 'utf8');

test('Godot iOS runs the real CLI on macOS for its fixture, native inputs and staging code', () => {
    assert.match(workflow, /^ {4}workflow_dispatch:/m);
    assert.doesNotMatch(workflow, /^ {4}push:/m);
    const paths = workflow.match(/^ {4}pull_request:\n +branches: \[main\]\n +paths:\n((?: +- .+\n)+)/m)?.[1];
    assert.ok(paths);
    const globs = [...paths.matchAll(/^ +- (.+)$/gm)].map(([, glob]) => glob);
    for (const input of [
        file,
        'e2e/platform-godot-ios/cli.mjs',
        'e2e/desktop-app/icon.png',
        'extensions/godot/test/desktop/profile.json',
        'extensions/godot/cpp/merge-ios.cmake',
        'extensions/godot/src/ios.js',
        'extensions/ios/index.js',
        'extensions/macos/index.js',
        'extensions/app-store/src/archive.js',
        'core/crossbind/src/publish/staged.js',
    ]) {
        assert.ok(
            globs.some((glob) => path.posix.matchesGlob(input, glob)),
            input,
        );
    }
    assert.match(workflow, /runs-on: macos-/);
    assert.match(workflow, /run: node e2e\/platform-godot-ios\/cli\.mjs$/m);
    assert.doesNotMatch(workflow, /secrets\.|--upload|continue-on-error:/);
});

test('both Godot downloads have pinned SHA-512 checks before either archive is extracted', () => {
    const beforeExtraction = workflow.split(/^ +(?:ditto|unzip) /m)[0];
    const pins = [...beforeExtraction.matchAll(/echo '[a-f0-9]{128} {2}(\S+)' \| shasum -a 512 -c -$/gm)];
    assert.deepEqual(pins.map(([, name]) => name).sort(), ['editor.zip', 'templates.tpz']);
    assert.match(workflow, /unzip -qj templates\.tpz templates\/ios\.zip templates\/version\.txt/);
});
