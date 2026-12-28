// After the Godot Linux x64 desktop export. Add --play to run it inside a local, offline container.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deck } from './deck.mjs';
import { checkSteamCmd } from './publisher.mjs';
import { verifyDepots } from './verify.mjs';

const cwd = join(import.meta.dirname, 'game');
const pkg = new URL(import.meta.resolve('crossbind/package.json'));
const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg, 'utf8')).bin.crossbind, pkg));
execFileSync(process.execPath, [cli, 'build'], { cwd, stdio: 'inherit' });
const archive = join(cwd, 'dist/godot-probe-linux-x64.steam.tar.gz');
const game = join(cwd, 'dist/godot-probe.linux-x64');
const original = join(cwd, '../../../extensions/godot/test/desktop/dist/godot-probe.linux-x64');

// Build a separate inventory from the exported game and compare the entire unpacked depot.
{
    using work = fs.mkdtempDisposableSync(join(cwd, 'dist/verify-'));
    const { script } = deck(join(original, 'godot-probe.x86_64'), work.path);
    const report = checkSteamCmd(script, { appId: 1000, depots: { 'linux-x64': 1001 } });
    const moved = join(work.path, 'Steam Library');
    fs.mkdirSync(moved);
    execFileSync('tar', ['-xzf', archive, '-C', moved]);
    assert.deepEqual(fs.readdirSync(moved).sort(), ['app_build_1000.vdf', 'content', 'output']);
    assert.ok(fs.lstatSync(join(moved, 'output')).isDirectory());
    assert.deepEqual(fs.readdirSync(join(moved, 'output')), []);
    const verified = await verifyDepots(join(moved, 'app_build_1000.vdf'), { report });
    const read = file => fs.readFileSync(join(moved, file));
    const vdf = read('app_build_1000.vdf').toString();
    assert.match(vdf, /"Preview" "1"/);
    assert.match(vdf, /"1001"\s*\{\s*"FileMapping"\s*\{\s*"LocalPath" "linux-x64\/\*"/);
    assert.doesNotMatch(vdf, /SetLive/);
    const files = fs.readdirSync(original).sort();
    assert.deepEqual(fs.readdirSync(game).sort(), files);
    assert.deepEqual(fs.readdirSync(join(moved, 'content/linux-x64')).sort(), [...files, 'launch.sh'].sort());
    for (const file of files) {
        const source = fs.readFileSync(join(original, file));
        assert.ok(fs.readFileSync(join(game, file)).equals(source), 'Different game bytes for ' + file);
        assert.ok(read('content/linux-x64/' + file).equals(source), 'Different depot bytes for ' + file);
    }
    assert.match(read('content/linux-x64/launch.sh').toString(), /exec '\.\/godot-probe\.x86_64' "\$@"/);
    console.log('PASS Steam Deck preview', archive, verified);
}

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
