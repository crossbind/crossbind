import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';
import steamDeck, { deckGame } from '@crossbind/extension-steam-deck';
import { executable } from './elf.js';

const game = { source: 'export', executable: 'game.x86_64' };
const ids = { appId: 7000, depotId: 7001 };

test('Steam Deck discovers an offline Linux packager without native addons or Steam tools', () => {
    const script = `import steamDeck, { deckGame } from '@crossbind/extension-steam-deck';
        steamDeck();
        deckGame(${JSON.stringify(game)});`;
    execFileSync(process.execPath, ['--no-addons', '--input-type=module', '-e', script], {
        cwd: import.meta.dirname, env: { PATH: '' },
    });
    const { name, contract, root, packager, publisher } = steamDeck();
    assert.equal(name, 'steam-deck');
    assert.equal(contract, 13);
    assert.equal(root, dirname(import.meta.dirname));
    assert.deepEqual(packager.from, { linux: 'app' });
    assert.equal(packager.makes, 'steam-deck');
    assert.equal(publisher, undefined);
    assert.throws(() => packager.inputs({ platform: 'linux', arch: 'x64', name: 'pilot' }), /AppID/);
    const output = deckGame(game).outputs.game;
    assert.deepEqual(output.product.facts(), { executable: game.executable });
    const target = { platform: 'linux', arch: 'x64', buildType: 'release' };
    assert.ok(output.runsOn(target));
    for (const other of [{ arch: 'arm64' }, { platform: 'linuxmusl' }, { buildType: 'debug' }]) {
        assert.ok(!output.runsOn({ ...target, ...other }));
    }
});

test('the two factories reject invalid depot choices, publication settings and unsafe paths', () => {
    for (const invalid of [undefined, '1', -1, 0, 1.5, 0x100000000]) {
        assert.throws(() => steamDeck({ ...ids, appId: invalid }), /AppID/);
        assert.throws(() => steamDeck({ ...ids, depotId: invalid }), /DepotID/);
    }
    assert.throws(() => steamDeck({ ...ids, branch: 'public' }), /only appId and depotId/);
    assert.throws(() => deckGame({ ...game, root: 'relative' }), /absolute/);
    for (const source of ['', '.', '..', '/game', '../game', 'release/../game', 'C:\\game', 'release//game']) {
        assert.throws(() => deckGame({ ...game, source }), /relative game source/);
    }
    for (const executable of ['', '..', 'data/game', 'bad\nname', 'C:\\game', 'bad*name']) {
        assert.throws(() => deckGame({ ...game, executable }), /executable filename/);
    }
});

function project(t) {
    const root = fs.mkdtempSync(join(import.meta.dirname, '.test-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const folder = join(root, game.source);
    const data = join(folder, 'data/intro');
    fs.mkdirSync(dirname(data), { recursive: true });
    fs.writeFileSync(join(folder, game.executable), executable(), { mode: 0o644 });
    fs.writeFileSync(data, 'First', { mode: 0o644 });
    return { root, folder, data };
}

test('a prebuilt game refuses symlinked source directories, links, credentials and output overlap', t => {
    const { root, folder } = project(t);
    const work = join(root, 'work');
    fs.mkdirSync(work);
    const assemble = (source, outDir = join(root, 'dist')) => deckGame({ ...game, root, source }).outputs.game
        .assemble({ project: { name: 'pilot', root }, work, outDir });
    fs.symlinkSync(folder, join(root, 'alias'), 'junction');
    assert.throws(() => assemble('alias'), /unsafe game source/);
    assert.throws(() => assemble(game.source, folder), /separate/);
    // A second build would package its own previous archive, even when the output leaf is new.
    assert.throws(() => assemble(game.source, join(root, 'alias', 'nested')), /separate/);
    if (fs.existsSync(join(root, 'EXPORT'))) assert.throws(() => assemble(game.source, join(root, 'EXPORT', 'nested')), /separate/);
    assert.equal(fs.existsSync(join(folder, 'nested')), false);
    for (const name of ['.git', 'node_modules', '.crossbind', '.env.local', 'signing.pem']) {
        const file = join(folder, 'data', name);
        fs.writeFileSync(file, 'excluded');
        assert.throws(() => assemble(game.source), /credentials|Unsafe Steam/);
        fs.unlinkSync(file);
    }
    fs.symlinkSync(root, join(folder, 'link'), 'junction');
    assert.throws(() => assemble(game.source), /regular files/);
    assert.deepEqual(fs.readdirSync(work), []);
});

test('cold packages have stable bytes, anonymous owners and literal filenames without changing the source', t => {
    const { root, folder, data } = project(t);
    const name = "--exclude=Pilot's Game";
    fs.writeFileSync(join(folder, name), 'literal');
    const { packager } = steamDeck(ids);
    function cold(time) {
        const work = fs.mkdtempSync(join(root, 'work-'));
        fs.utimesSync(data, time, time);
        const [archive] = packager.make({
            file: folder, project: { root }, product: { executable: game.executable },
            work, name: 'pilot', platform: 'linux', arch: 'x64',
            run([command, ...args], { image, env }) {
                assert.equal(image, null);
                assert.equal(command, 'tar');
                assert.ok(!args.some(arg => arg.includes(name)));
                execFileSync(command, args, { env: { PATH: process.env.PATH, ...env } });
            },
        });
        assert.equal(fs.statSync(data).mtimeMs, time * 1000);
        assert.deepEqual(fs.readdirSync(work), ['pilot.steam.tar.gz']);
        return fs.readFileSync(archive);
    }
    const bytes = cold(1000000000);
    assert.deepEqual(cold(1500000000), bytes);
    assert.equal(bytes.readUInt32LE(4), 0); // gzip timestamp
    const tar = gunzipSync(bytes);
    const names = [];
    for (let offset = 0; tar[offset];) {
        const field = (at, size) => tar.toString('utf8', offset + at, offset + at + size).split('\0')[0];
        names.push(field(0, 100));
        for (const [at, size] of [[108, 8], [116, 8], [136, 12]]) assert.equal(parseInt(field(at, size), 8), 0);
        for (const at of [265, 297]) assert.ok(['', 'root'].includes(field(at, 32)));
        offset += 512 * (1 + Math.ceil(parseInt(field(124, 12), 8) / 512));
    }
    assert.ok(names.includes('./content/linux-x64/' + name));
    assert.ok(names.includes('./content/linux-x64/launch.sh'));
    assert.ok(!names.includes('./paths.list'));
});

test('CLI refreshes nested bytes, depot ID and permissions independently and preserves the last good package', t => {
    const { root, folder, data } = project(t);
    fs.writeFileSync(join(root, 'package.json'), JSON.stringify({ name: 'pilot', version: '1.0.0', private: true }));
    fs.writeFileSync(join(root, 'crossbind.config.mjs'), `import steamDeck, { deckGame } from '@crossbind/extension-steam-deck';
        export default {
            platforms: ['linux'], arch: 'x64', output: 'game',
            extensions: [deckGame(${JSON.stringify(game)}), steamDeck({ appId: 7000, depotId: Number(process.env.TEST_DEPOT) })],
        };`);
    const pkg = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg, 'utf8')).bin.crossbind, pkg));
    const archive = join(root, 'dist/pilot-linux-x64.steam.tar.gz');
    const build = (depot = 7001) => execFileSync(process.execPath, [cli, 'build'], {
        cwd: root, timeout: 30000, stdio: 'pipe',
        env: { PATH: process.env.PATH, HOME: root, TEST_DEPOT: String(depot), CROSSBIND_RUNNER: 'local', TAR_OPTIONS: '--exclude=intro' },
    });
    function unpack() {
        const destination = fs.mkdtempSync(join(root, 'library-'));
        execFileSync('tar', ['-xzf', archive, '-C', destination], { env: { PATH: process.env.PATH } });
        return destination;
    }
    const intro = location => join(location, 'content/linux-x64/data/intro');
    build();
    assert.equal(fs.readFileSync(intro(unpack()), 'utf8'), 'First');
    const time = fs.statSync(archive).mtimeMs;
    build();
    assert.equal(fs.statSync(archive).mtimeMs, time);
    const before = fs.statSync(data);
    fs.writeFileSync(data, 'Other');
    fs.utimesSync(data, before.atime, before.mtime);
    build();
    assert.equal(fs.readFileSync(intro(unpack()), 'utf8'), 'Other');
    build(7002);
    assert.match(fs.readFileSync(join(unpack(), 'app_build_7000.vdf'), 'utf8'), /"7002"/);
    if (process.platform !== 'win32') {
        fs.chmodSync(data, 0o755);
        build(7002);
        assert.equal(fs.statSync(intro(unpack())).mode & 0o111, 0o111);
    }
    const previous = fs.readFileSync(archive);
    fs.writeFileSync(join(folder, game.executable), executable(183));
    assert.throws(() => build(7002), /Linux x64 ELF/);
    assert.deepEqual(fs.readFileSync(archive), previous);
    assert.deepEqual(fs.readFileSync(join(root, 'dist/pilot.linux-x64', game.executable)), executable());
});
