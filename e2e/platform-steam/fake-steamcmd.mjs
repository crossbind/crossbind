// Local test double for the generated single-script VDF subset. No account, client or service.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { readInventory } from './inventory.mjs';

try {
    const [command, script, quit] = process.argv.slice(2);
    assert.ok(process.argv.length === 5 && command === '+run_app_build' && quit === '+quit');
    assert.match(script, /^app_build_[1-9]\d{0,9}\.vdf$/);
    assert.ok(!Object.keys(process.env).some(key => /^(?:STEAM|CROSSBIND|NODE_OPTIONS)/i.test(key)));
    assert.ok(fs.lstatSync('output').isDirectory() && !fs.readdirSync('output').length);
    const preview = await readInventory(script);
    fs.writeFileSync('output/preview.json', JSON.stringify(preview, null, 2) + '\n', { flag: 'wx' });
} catch {
    console.error('Invalid offline SteamCMD preview.');
    process.exitCode = 1;
}
