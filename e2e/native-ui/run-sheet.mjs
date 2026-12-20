import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';

// Windows runs the same case in run-windows.mjs alongside the toolbar and UIA checks.
const name = 'crossbind-e2e-native-ui';
const folder = process.platform === 'darwin' ? name + '.app/Contents/MacOS' : name + '-linux-' + process.arch;
const executable = resolve(import.meta.dirname, 'release', folder, name);
const output = execFileSync(executable, ['--test-sheet'], {
    env: { ...process.env, CROSSBIND_APP_CONSOLE: '1' },
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'inherit'],
    timeout: 60000,
});
console.log(output);
assert.match(output, /^NATIVE_UI Sheet passed$/m);
