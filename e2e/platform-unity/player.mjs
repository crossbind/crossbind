// node player.mjs [--package trusted-probe.tgz] [--out new-project] [--mono] [--batch]
// Only --batch invokes a licensed editor and the resulting Player.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { archive, checkMono, defaultApp, name, readPackage, sdk } from './check.mjs';

const cwd = import.meta.dirname;
const { values } = parseArgs({ options: {
    package: { type: 'string' }, out: { type: 'string' }, mono: { type: 'boolean' }, batch: { type: 'boolean' },
} });
const out = values.out === undefined ? undefined : resolve(values.out);
if (out && fs.lstatSync(out, { throwIfNoEntry: false })) throw new Error('Expected a new Unity project directory.');
const app = resolve(process.env.CROSSBIND_UNITY_APP ?? defaultApp);
const installed = sdk(app);
function buildPackage() {
    const pkg = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg, 'utf8')).bin.crossbind, pkg));
    execFileSync(process.execPath, [cli, 'build', '-o', 'unity'], {
        cwd, stdio: 'inherit', timeout: 120000, env: { ...process.env, CROSSBIND_UNITY_APP: app },
    });
    return join(cwd, 'dist', archive);
}
const upm = readPackage(values.package ?? buildPackage(), installed.cpu);
if (out) fs.mkdirSync(out);
else fs.mkdirSync(join(cwd, 'dist'), { recursive: true });
const project = out ?? fs.mkdtempSync(join(cwd, 'dist', 'player-'));
fs.cpSync(join(cwd, 'player'), join(project, 'Assets'), { recursive: true });
fs.mkdirSync(join(project, 'Packages'));
fs.writeFileSync(join(project, 'Packages', archive), upm.data);
fs.writeFileSync(join(project, 'Packages/manifest.json'), JSON.stringify({ dependencies: { [name]: 'file:' + archive } }));
fs.mkdirSync(join(project, 'ProjectSettings'));
fs.writeFileSync(join(project, 'ProjectSettings/ProjectVersion.txt'), 'm_EditorVersion: ' + installed.release + '\n');
console.log('Unity project', project);

if (values.mono) {
    const verify = join(project, 'Temp', 'Mono');
    upm.stage(verify);
    checkMono(installed, verify, join(project, 'Assets'));
}

if (values.batch) {
    const run = (program, args, log) => execFileSync(program, [
        '-batchmode', '-nographics', '-logFile', join(project, log), ...args,
    ], { cwd: project, stdio: 'inherit', timeout: 300000, env: { ...process.env, CROSSBIND_PROBE_CPU: process.arch } });
    run(installed.executable, ['-projectPath', project, '-executeMethod', 'BuildProbe.Run', '-quit'], 'editor.log');
    run(join(project, 'Build/Probe.app/Contents/MacOS/Probe'), [], 'player.log');
    const result = fs.readFileSync(join(project, 'player.log'), 'utf8');
    if (!result.includes('PASS Unity Player C++ and Rust')) throw new Error('Missing Player result in ' + project);
    console.log('PASS Unity Player C++ and Rust');
}
