// Run on an isolated Linux test display after package.mjs. Pass the VS Code CLI and the VSIX directory.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { basename, join, resolve } from 'node:path';

if (process.platform !== 'linux' || !process.env.DISPLAY || !process.argv[2]) {
    throw new Error('Run xvfb-run -a node verify-linux.mjs /path/to/bin/code [vsix-folder] [results-folder] on Linux.');
}
const cli = fs.realpathSync(process.argv[2]);
if (fs.existsSync(resolve(cli, '../../data'))) throw new Error('Portable mode overrides the isolated profile.');
const archives = resolve(process.argv[3] ?? join(import.meta.dirname, 'dist'));
const results = resolve(process.argv[4] ?? join(import.meta.dirname, '.chatgpt', 'host'));
fs.mkdirSync(results, { recursive: true });
const work = fs.mkdtempSync(join(results, 'crossbind-host-'));
const { PATH, DISPLAY, XAUTHORITY, LD_LIBRARY_PATH } = process.env;
const env = { PATH, DISPLAY, XAUTHORITY, LD_LIBRARY_PATH, HOME: work, TMPDIR: work, LANG: 'C.UTF-8' };
// Only opt out in a disposable offline test container without a setuid sandbox helper.
const offline = fs.existsSync('/.dockerenv') && process.env.CROSSBIND_VSCODE_OFFLINE_CONTAINER === '1';
const code = (binary, ...args) => execFileSync(binary, ['--disable-telemetry', '--disable-updates', ...args], {
    env, cwd: work, stdio: 'inherit', timeout: 75000,
});

for (const kind of ['desktop', 'web']) {
    const target = kind === 'web' ? 'web' : 'linux-' + process.arch;
    const extensions = join(work, target);
    const flags = ['--user-data-dir', join(work, target + '-data'), '--extensions-dir', extensions];
    code(cli, ...flags, '--install-extension', join(archives, 'crossbind-double-' + target + '.vsix'));
    const folder = fs.readdirSync(extensions).find(file => file.startsWith('crossbind.crossbind-double-'));
    assert.ok(folder, 'VSIX was not installed for ' + target);
    const installed = join(extensions, folder);
    // VS Code uses the test module's owning extension to select the Node or web worker host.
    const suite = join(installed, 'host.js');
    fs.copyFileSync(join(import.meta.dirname, 'host.js'), suite, fs.constants.COPYFILE_EXCL);
    for (let attempt = 1; attempt <= 2; ++attempt) {
        const workspace = fs.mkdtempSync(join(work, 'crossbind-probe-'));
        for (const [name, value] of Object.entries({ input: '21\n', negative: '-42', fraction: '1.5', overflow: '1073741824' })) {
            fs.writeFileSync(join(workspace, name + '.txt'), value);
        }
        code(resolve(cli, '../../code'), ...flags, '--extensionDevelopmentPath=' + installed, '--extensionTestsPath=' + suite,
            ...(kind === 'web' ? ['--extensionDevelopmentKind=web'] : []),
            ...(offline ? ['--no-sandbox'] : []),
            '--disable-extensions', '--disable-gpu', '--skip-welcome', '--skip-release-notes', '--hidden-window', workspace);
        const proof = JSON.parse(fs.readFileSync(join(workspace, 'passed.json')));
        assert.equal(proof.host, kind);
        assert.equal(proof.folder, basename(workspace));
        console.log('PASS VS Code ' + proof.version + ' ' + target + ' activation ' + attempt);
    }
}
