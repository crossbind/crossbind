// Run after package.mjs. Only use the installed CLI and Electron's Node mode.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import { archive, host } from './package.mjs';

const app = '/Applications/Visual Studio Code.app/Contents';
const cli = join(app, 'Resources/app/bin/code');
const plugin = join(app, 'Frameworks/Code Helper (Plugin).app/Contents/MacOS/Code Helper (Plugin)');
if (process.platform !== 'darwin' || !fs.existsSync(cli)) throw new Error('Install VS Code in /Applications first.');
if (fs.existsSync('/Applications/code-portable-data')) throw new Error('Portable mode overrides the isolated profile.');
const scratch = join(import.meta.dirname, 'tmp');
fs.mkdirSync(scratch, { recursive: true });
const work = fs.mkdtempSync(join(scratch, 'code-cli-'));
try {
    const extensions = join(work, 'extensions');
    const env = { HOME: work, TMPDIR: work, PATH: '/usr/bin:/bin' };
    const code = (...args) => execFileSync(cli, [
        '--user-data-dir', join(work, 'data'), '--extensions-dir', extensions, '--disable-telemetry', ...args,
    ], { env, cwd: work, timeout: 30000, encoding: 'utf8' });
    console.log('VS Code ' + code('--version').split('\n')[0]);
    code('--install-extension', archive(host));
    const id = 'crossbind.crossbind-double';
    assert.ok(code('--list-extensions', '--show-versions').trim().split(/\r?\n/).includes(id + '@0.0.1'));
    const folder = fs.readdirSync(extensions).find(item => item.startsWith(id + '-'));
    const script = join(extensions, folder, 'extension.js');
    // The editor never starts. The command receives a virtual workspace from the test harness.
    execFileSync(plugin, [join(import.meta.dirname, 'exercise.mjs'), script], {
        env: { ...env, ELECTRON_RUN_AS_NODE: '1' }, cwd: work, timeout: 30000, stdio: 'inherit',
    });
    code('--uninstall-extension', id);
    assert.ok(!code('--list-extensions').split(/\r?\n/).includes(id));
} finally {
    fs.rmSync(work, { recursive: true, force: true });
}
