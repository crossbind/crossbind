// Local test double for the generated single-script VDF subset. No account, client or service.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { join } from 'node:path';
import { depotEntry, id } from './preview.mjs';

function requirePreview(condition) {
    if (!condition) throw new Error('Invalid offline SteamCMD preview.');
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
    requirePreview(script === 'app_build_' + appId + '.vdf');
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

async function inventory(directory, files, prefix = '') {
    requirePreview(fs.lstatSync(directory).isDirectory());
    for (const name of fs.readdirSync(directory).sort()) {
        const file = join(directory, name);
        const entry = depotEntry(file);
        if (entry.isDirectory()) {
            await inventory(file, files, prefix + name + '/');
        } else {
            const digest = createHash('sha256');
            for await (const chunk of fs.createReadStream(file)) digest.update(chunk);
            files.push({ name: prefix + name, bytes: entry.size, sha256: digest.digest('hex') });
        }
    }
}

async function main(args) {
    const [command, script, quit] = args;
    requirePreview(args.length === 3 && command === '+run_app_build' && quit === '+quit');
    requirePreview(/^app_build_[1-9]\d{0,9}\.vdf$/.test(script));
    requirePreview(!Object.keys(process.env).some(key => /^(?:STEAM|CROSSBIND|NODE_OPTIONS)/i.test(key)));
    const preview = parse(script);
    requirePreview(fs.lstatSync('output').isDirectory() && !fs.readdirSync('output').length);
    requirePreview(fs.lstatSync('content').isDirectory() && fs.readdirSync('content').length === preview.depots.length);
    for (const depot of preview.depots) {
        await inventory(join('content', depot.target), depot.files);
        requirePreview(depot.files.length);
    }
    fs.writeFileSync('output/preview.json', JSON.stringify(preview, null, 2) + '\n', { flag: 'wx' });
}

try {
    await main(process.argv.slice(2));
} catch {
    console.error('Invalid offline SteamCMD preview.');
    process.exitCode = 1;
}
