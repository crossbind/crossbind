import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { deck, steamDeck } from './deck.mjs';

function game(t, machine = 62) {
    const root = fs.mkdtempSync(path.join(import.meta.dirname, 'test-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const source = path.join(root, 'game');
    const work = path.join(root, 'out');
    fs.mkdirSync(source);
    fs.mkdirSync(work);
    const name = "Pilot's Game.x86_64";
    const file = path.join(source, name);
    const elf = Buffer.alloc(288);
    elf.write('\x7fELF\x02\x01\x01');
    elf.writeUInt16LE(3, 16);
    elf.writeUInt16LE(machine, 18);
    elf.writeUInt32LE(1, 20);
    elf.writeBigUInt64LE(0x1100n, 24);
    elf.writeBigUInt64LE(64n, 32);
    elf.writeUInt16LE(64, 52);
    elf.writeUInt16LE(56, 54);
    elf.writeUInt16LE(1, 56);
    elf.writeUInt32LE(1, 64); // PT_LOAD, readable and executable
    elf.writeUInt32LE(5, 68);
    elf.writeBigUInt64LE(0x1000n, 80);
    elf.writeBigUInt64LE(BigInt(elf.length), 96);
    elf.writeBigUInt64LE(BigInt(elf.length), 104);
    fs.writeFileSync(file, elf, { mode: 0o644 });
    fs.writeFileSync(path.join(source, 'game.pck'), 'levels');
    return { root, source, work, file, name };
}

test('the portable game includes data, a quoted launcher and an executable without changing the source', t => {
    const { root, source, work, file, name } = game(t);
    const { directory, launcher } = deck(file, work);
    assert.equal(fs.readFileSync(path.join(directory, 'game.pck'), 'utf8'), 'levels');
    assert.deepEqual(fs.readFileSync(path.join(directory, name)), fs.readFileSync(file));
    assert.ok(!fs.existsSync(path.join(source, 'launch.sh')));
    if (process.platform === 'win32') return;
    assert.equal(fs.statSync(file).mode & 0o111, 0);
    fs.accessSync(path.join(directory, name), fs.constants.X_OK);
    fs.accessSync(launcher, fs.constants.X_OK);
    // Exercise the launcher after relocation with a shell probe in place of the synthetic ELF.
    const moved = path.join(root, 'deck game');
    fs.mkdirSync(moved);
    fs.copyFileSync(launcher, path.join(moved, 'launch.sh'));
    fs.writeFileSync(path.join(moved, name), '#!/bin/sh\nprintf "%s\\n" "$PWD" "$@"\n', { mode: 0o755 });
    const result = execFileSync(path.join(moved, 'launch.sh'), ['one two', '$HOME'], { cwd: root, encoding: 'utf8' });
    assert.equal(result, moved + '\none two\n$HOME\n');
});

test('refuses ARM64 and an existing launcher before copying files', t => {
    const arm = game(t, 183);
    assert.throws(() => deck(arm.file, arm.work), /Linux x64/);
    const x64 = game(t);
    fs.writeFileSync(path.join(x64.source, 'launch.sh'), 'keep');
    assert.throws(() => deck(x64.file, x64.work), /launch.sh/);
    assert.deepEqual(fs.readdirSync(x64.work), []);
});

test('a truncated or non-executable load segment and a foreign interpreter fail before staging', t => {
    const { file, work } = game(t);
    const elf = fs.readFileSync(file);
    fs.writeFileSync(file, elf.subarray(0, 128));
    assert.throws(() => deck(file, work), /beyond the file/);
    elf.writeUInt32LE(4, 68);
    fs.writeFileSync(file, elf);
    assert.throws(() => deck(file, work), /executable PT_LOAD/);
    elf.writeUInt32LE(5, 68);
    elf.writeUInt16LE(2, 56);
    elf.writeUInt32LE(3, 120); // PT_INTERP
    elf.writeBigUInt64LE(176n, 128);
    const loader = '/lib/ld-musl-x86_64.so.1\0';
    elf.writeBigUInt64LE(BigInt(loader.length), 152);
    elf.write(loader + '/lib64/ld-linux-x86-64.so.2\0', 176);
    fs.writeFileSync(file, elf);
    assert.throws(() => deck(file, work), /ld-linux-x86-64/);
    assert.deepEqual(fs.readdirSync(work), []);
});

test('the offline packager rejects unsafe product facts and removes staging after a tar failure', t => {
    const { root, source, work, name } = game(t);
    const { packager } = steamDeck({ root, appId: 1234, depotId: 4321 });
    const make = changes => packager.make({
        project: { root }, file: source, work, platform: 'linux', arch: 'x64', name: 'demo', product: { executable: name },
        run(argv, { image }) {
            assert.equal(image, null);
            const folder = argv[argv.indexOf('-C') + 1];
            const script = fs.readFileSync(path.join(folder, 'app_build_1234.vdf'), 'utf8');
            assert.match(script, /"4321"/);
            assert.match(script, /"Preview" "1"/);
            fs.writeFileSync(argv[argv.indexOf('-czf') + 1], 'partial');
            throw new Error('tar failed');
        },
        ...changes,
    });
    assert.throws(() => make({ arch: 'arm64' }), /Linux x64/);
    assert.throws(() => make({ platform: 'linuxmusl' }), /Linux x64/);
    assert.throws(() => make({ name: '../escape' }), /archive name/);
    for (const executable of ['../outside', 'dir\\file', '.', 'bad\nname']) {
        assert.throws(() => make({ product: { executable } }), /executable filename/);
    }
    assert.throws(() => make({ run() {} }), /Missing or empty/);
    assert.deepEqual(fs.readdirSync(work), []);
    const archive = path.join(work, 'demo.steam.tar.gz');
    fs.writeFileSync(archive, 'previous');
    assert.throws(() => make({}), /tar failed/);
    assert.equal(fs.readFileSync(archive, 'utf8'), 'previous');
    assert.deepEqual(fs.readdirSync(work), ['demo.steam.tar.gz']);
    assert.deepEqual(fs.readdirSync(source).sort(), [name, 'game.pck'].sort());
});

test('the local tar contains the game, data, preview and launcher without staging artifacts', t => {
    const { root, source, work, name } = game(t);
    const { packager } = steamDeck({ root, appId: 1234, depotId: 4321 });
    const [archive] = packager.make({
        project: { root }, file: source, work, platform: 'linux', arch: 'x64', name: 'demo', product: { executable: name },
        run([command, ...args], { env }) { execFileSync(command, args, { env: { ...process.env, ...env } }); },
    });
    const entries = execFileSync('tar', ['-tzf', archive], { encoding: 'utf8' }).trim().split(/\r?\n/)
        .map(entry => entry.replace(/^\.\//, '')).filter(entry => !entry.endsWith('/'));
    assert.deepEqual(entries.sort(), ['app_build_1234.vdf', ...[name, 'game.pck', 'launch.sh'].map(f => 'content/linux-x64/' + f)].sort());
    assert.deepEqual(fs.readdirSync(work), ['demo.steam.tar.gz']);
});
