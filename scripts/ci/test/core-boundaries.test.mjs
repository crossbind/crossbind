import assert from 'node:assert/strict';
import test from 'node:test';
import { boundaryIssues } from '../../check-core-boundaries.mjs';

test('the driver must not select a platform, output, tool, or extension by name', () => {
    const check = (source) => boundaryIssues('core/crossbind/src/build/new.js', source);
    for (const source of [
        "job.platform === 'linux'",
        "runner === 'DOCKER_RUN'",
        "runner === 'DOCKER_EXEC'",
        "runner === 'REMOTE'",
        "platform.name.startsWith('wasi')",
        'const flags = settings.platforms.ios',
        "const flags = table['android']",
        "'ios' in byPlatform",
        "new Set(['ios', 'macos']).has(target)",
        "const ROOT_OUTPUTS = new Set(['ios']);",
        "const KEPT_NAMES = new Set(['windows']);",
        'const pkg = `@crossbind/extension-${name}`',
        "const pkg = '@crossbind/' + 'extension-cloud'",
        "switch (name) { case 'browser': break; }",
        "['vite', 'rspack'].includes(tool)",
        'const flags = { ios: 1, android: 2 };',
        "outputs.get('node-addon')",
        "import provider from '@crossbind/extension-cpp';",
        "const job = { platform: 'wasm' };",
    ])
        assert.match(check(source).join(), /provider/, source);
    assert.deepEqual(check("process.platform === 'win32'"), []);
    assert.deepEqual(check('const flags = { files: [] };'), []);
});

test('external callers can import public modules and discuss private files without importing them', () => {
    const check = (source) => boundaryIssues('extensions/example/index.js', source);
    for (const source of [
        "import 'crossbind/src/bin.js';",
        "import '../../core/crossbind/scripts/workspace.mjs';",
        "import 'crossbind/runtime/../src/state.js';",
        "export { x } from '../../core/crossbind/src/state.js';",
        "import('crossbind/src/hidden.mjs');",
        "require.resolve('crossbind/src/file.js');",
    ])
        assert.match(check(source).join(), /public crossbind/, source);
    assert.deepEqual(check("import 'crossbind/kit'; // import 'crossbind/src/hidden.js'"), []);
});
