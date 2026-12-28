import fs from 'node:fs';
import { join } from 'node:path';
import { name } from '../backend-nodejs-native/addon.mjs';

export const loader = name + '.native.cjs';
export const addon = arch => name + '.linux-' + arch + '.node';

// Exercise the two ELF header variants without loading foreign code on this host.
export function elf(machine, libc = 'libc.so.6') {
    const header = Buffer.alloc(64);
    header.write('\x7fELF\x02\x01\x01');
    header.writeUInt16LE(3, 16);
    header.writeUInt16LE(machine, 18);
    return Buffer.concat([header, Buffer.from(libc + '\0napi_register_module_v1\0')]);
}

export function workspace(t) {
    const root = fs.mkdtempSync(join(import.meta.dirname, '.test-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    return root;
}

export function fixture(t) {
    const root = workspace(t);
    const source = join(root, 'source');
    const out = join(root, 'out');
    fs.mkdirSync(join(source, 'data', 'local'), { recursive: true });
    fs.writeFileSync(join(source, 'data', 'local', 'prefix'), 'prefix:');
    fs.writeFileSync(join(source, '.env'), 'not for the archive');
    fs.writeFileSync(join(source, addon('x64')), elf(0x3e));
    fs.writeFileSync(join(source, addon('arm64')), elf(0xb7));
    fs.writeFileSync(join(source, loader), [
        "const prefix = require('node:fs').readFileSync(__dirname + '/data/local/prefix', 'utf8');",
        'let started = false;',
        'module.exports = async () => {',
        "    if (started) throw new Error('duplicate initialization');",
        '    started = true;',
        '    return { ConfOps: { echo: s => prefix + s }, doubleIt: n => 2 * n };',
        '};',
    ].join('\n'));
    return { root, source, out };
}
