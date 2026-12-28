// Read only the generated, single-script preview subset. Never interpret arbitrary VDF paths.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { depotEntry, id } from './preview.mjs';

function requirePreview(condition) {
    if (!condition) throw new Error('Invalid offline Steam preview.');
}

function parse(script) {
    const stat = fs.lstatSync(script);
    requirePreview(stat.isFile() && stat.size <= 8192);
    const tokens = fs.readFileSync(script, 'utf8').match(/"[^"\\\r\n]*"|[{}]|\S+/g) ?? [];
    let index = 0;
    function expect(...values) {
        for (const value of values) requirePreview(tokens[index++] === value);
    }
    function number(name) {
        const match = /^"([1-9]\d{0,9})"$/.exec(tokens[index++]);
        requirePreview(match);
        return id(Number(match[1]), name);
    }
    expect('"AppBuild"', '{', '"AppID"');
    const appId = number('AppID');
    requirePreview(basename(script) === 'app_build_' + appId + '.vdf');
    expect('"Preview"', '"1"', '"ContentRoot"', '"content"', '"BuildOutput"', '"output"', '"Depots"', '{');
    const depots = [];
    while (tokens[index] !== '}') {
        const depotId = number('DepotID');
        expect('{', '"FileMapping"', '{', '"LocalPath"');
        const target = /^"((?:windows|linux)-(?:x64|arm64))\/\*"$/.exec(tokens[index++])?.[1];
        requirePreview(target && !depots.some(item => item.target === target || item.depotId === depotId));
        expect('"DepotPath"', '"."', '"Recursive"', '"1"', '}', '}');
        depots.push({ depotId, target, files: [] });
    }
    expect('}', '}');
    requirePreview(depots.length && index === tokens.length);
    return { appId, depots };
}

async function inventory(directory, depot, prefix = '') {
    requirePreview(fs.lstatSync(directory).isDirectory());
    for (const name of fs.readdirSync(directory).sort()) {
        const file = join(directory, name);
        const entry = depotEntry(file);
        if (entry.isDirectory()) {
            await inventory(file, depot, prefix + name + '/');
        } else {
            const digest = createHash('sha256');
            for await (const chunk of fs.createReadStream(file)) digest.update(chunk);
            const item = { name: prefix + name, bytes: entry.size, sha256: digest.digest('hex') };
            // Relocating a game can strip its executable permissions without changing a byte.
            if (depot.target.startsWith('linux-')) item.executeBits = entry.mode & 0o111;
            depot.files.push(item);
        }
    }
}

export async function readInventory(script) {
    const root = dirname(script);
    requirePreview(/^app_build_[1-9]\d{0,9}\.vdf$/.test(basename(script)) && fs.lstatSync(root).isDirectory());
    const preview = parse(script);
    const content = join(root, 'content');
    requirePreview(fs.lstatSync(content).isDirectory());
    const targets = fs.readdirSync(content);
    if (targets.length !== preview.depots.length || preview.depots.some(depot => !targets.includes(depot.target))) {
        throw new Error('Steam content directories do not match the VDF depot mappings.');
    }
    for (const depot of preview.depots) {
        await inventory(join(content, depot.target), depot);
        requirePreview(depot.files.length);
    }
    return preview;
}
