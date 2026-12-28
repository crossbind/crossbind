// The Windows runner receives the project and both games from this run's Linux builds.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const host = import.meta.dirname;
const project = path.join(host, 'project');
const bin = path.join(project, 'addons/crossbind/bin');
const editor = path.resolve(process.argv[2]);
const tools = path.dirname(editor);
const templates = path.join(tools, 'editor_data/export_templates/4.6.1.stable');
const arch = process.arch;
const cpu = { x64: 'x86_64', arm64: 'arm64' }[arch];
assert.equal(process.platform, 'win32');
assert.equal(arch, process.env.RUNNER_ARCH.toLowerCase());
assert.ok(cpu);

function godot(program, step, args) {
    console.log(`Running ${step} with ${program}`);
    const log = path.join(host, `${step}.log`);
    const result = spawnSync(program, ['--headless', '--log-file', log, ...args], {
        cwd: path.dirname(program), encoding: 'utf8', timeout: 120000, windowsHide: true,
    });
    if (result.error) throw result.error;
    const text = fs.existsSync(log) ? fs.readFileSync(log, 'utf8') : '';
    console.log(text || result.stdout);
    if (result.stderr) console.error(result.stderr);
    assert.equal(result.status, 0, `${step} failed`);
    assert.doesNotMatch([text, result.stdout, result.stderr].join('\n'), /^(SCRIPT )?ERROR:/m);
    return text;
}

function play(folder, step) {
    const text = godot(path.join(folder, 'godot-probe.exe'), step, ['--quit-after', '120']);
    assert.ok(text.includes('CrossbindProbe.add(17, 25) = 42'));
    assert.ok(text.includes('CrossbindProbe.read_data() = 42'));
}

// Keep the editor self-contained. Only the two original template EXEs and the native DLLs
// are reused. The editor must make its own PCK from the staged project.
fs.writeFileSync(path.join(tools, '_sc_'), '');
fs.cpSync(path.join(host, 'templates'), templates, { recursive: true });
const profiles = ['debug', 'release'];
const library = profile => `libcrossbind.windows.${profile}.${cpu}.dll`;
for (const profile of profiles) {
    const game = path.resolve(host, '..', `windows-${arch}-${profile}`);
    play(game, `linux-export-${profile}`);
    fs.copyFileSync(path.join(game, 'godot-probe.exe'), path.join(templates, `windows_${profile}_${cpu}.exe`));
    fs.copyFileSync(path.join(game, library(profile)), path.join(bin, library(profile)));
}

// A first import in recovery mode registers the GDExtension without loading it.
godot(editor, 'recovery', ['--recovery-mode', '--path', project, '--import']);
godot(editor, 'import', ['--path', project, '--import']);
for (const profile of profiles) {
    const folder = path.join(host, `export-${profile}`);
    fs.mkdirSync(folder);
    godot(editor, `export-${profile}`, ['--path', project, `--export-${profile}`, `Windows ${arch}`, path.join(folder, 'godot-probe.exe')]);
    assert.ok(fs.statSync(path.join(folder, 'godot-probe.pck')).size > 0);
    assert.ok(fs.readFileSync(path.join(folder, library(profile))).equals(fs.readFileSync(path.join(bin, library(profile)))));
    play(folder, `windows-export-${profile}`);
}
