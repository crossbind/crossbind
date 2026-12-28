// After the Godot Linux x64 desktop export. Add --play to run it inside a local, offline container.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const cwd = join(import.meta.dirname, 'game');
const pkg = new URL(import.meta.resolve('crossbind/package.json'));
const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg, 'utf8')).bin.crossbind, pkg));
execFileSync(process.execPath, [cli, 'build'], { cwd, stdio: 'inherit' });
const archive = join(cwd, 'dist/godot-probe-linux-x64.steam.tar.gz');
const read = file => execFileSync('tar', ['-xzOf', archive, './' + file], { maxBuffer: 128 << 20 });
const vdf = read('app_build_1000.vdf').toString();
assert.match(vdf, /"Preview" "1"/);
assert.match(vdf, /"1001"\s*\{\s*"FileMapping"\s*\{\s*"LocalPath" "linux-x64\/\*"/);
assert.doesNotMatch(vdf, /SetLive/);
const original = join(cwd, '../../../extensions/godot/test/desktop/dist/godot-probe.linux-x64');
for (const file of fs.readdirSync(original)) {
    assert.ok(read('content/linux-x64/' + file).equals(fs.readFileSync(join(original, file))), 'Different depot bytes for ' + file);
}
assert.match(read('content/linux-x64/launch.sh').toString(), /exec '\.\/godot-probe\.x86_64' "\$@"/);
console.log('PASS Steam Deck preview', archive);

if (process.argv.includes('--play')) {
    const output = execFileSync('docker', [
        'run', '--rm', '--pull=never', '--network=none', '--platform=linux/amd64', '--read-only',
        '--user=65534:65534', '--tmpfs', '/game:exec,size=192m,mode=1777', '-e', 'HOME=/game',
        '--mount', 'type=bind,readonly,source=' + archive + ',target=/app.tar.gz',
        'debian:bookworm-slim', 'sh', '-ec',
        'tar -xzf /app.tar.gz -C /game && exec /game/content/linux-x64/launch.sh --headless --quit-after 120 --log-file /game/probe.log',
    ], { encoding: 'utf8', timeout: 60000 });
    assert.match(output, /CrossbindProbe\.add\(17, 25\) = 42/);
    assert.match(output, /CrossbindProbe\.read_data\(\) = 42/);
    console.log(output.trim());
}
