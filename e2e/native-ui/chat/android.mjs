// Run the installed chat APK on a portrait test emulator with CHAT_ASSETS pointing to its source data.
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import assert from 'node:assert/strict';
import conversation from './src/conversation.js';
import { messageRows } from './src/message-rows.js';

const id = 'dev.crossbind.crossbind_native_chat';
const serial = process.env.ANDROID_SERIAL;
if (!/^emulator-\d+$/.test(serial)) throw new Error('Choose a test emulator with ANDROID_SERIAL');
const data = JSON.parse(await readFile(join(process.env.CHAT_ASSETS, 'messages.json'), 'utf8'));
const adb = (...args) => execFileSync('adb', ['-s', serial, ...args.map(String)], { encoding: 'utf8', timeout: 20000 });
const input = (...args) => adb('shell', 'input', ...args);
const [, width, height] = adb('shell', 'wm', 'size').match(/(\d+)x(\d+)/);
const x = (fraction) => Math.round(fraction * width);
const y = (fraction) => Math.round(fraction * height);

function snapshot() {
    const xml = adb('exec-out', 'uiautomator', 'dump', '/dev/tty');
    return Array.from(xml.matchAll(/<node ([^>]+)>/g), ([, attrs]) =>
        Object.fromEntries(Array.from(attrs.matchAll(/([\w-]+)="([^"]*)"/g), ([, key, value]) => [key, value])))
        .filter((node) => node.package === id);
}

function transcript() {
    const nodes = snapshot();
    const start = nodes.findIndex((node) => node['content-desc'] === 'Conversation');
    assert.ok(start >= 0, 'Missing native list');
    const rows = nodes.slice(start + 1).filter((node) => /(?:^|, )(?:Camille|Moi), /.test(node['content-desc']));
    assert.ok(rows.length && rows.every((node) => /, \d\d:\d\d$/.test(node['content-desc'])), 'Missing message labels');
    return rows.map((node) => ({ text: node['content-desc'], bounds: node.bounds }));
}

// Match whole accessible messages. Timestamps alone repeat across days.
const labels = messageRows(conversation(data), 0, data.length).map(({ spoken }) => spoken.replace(/\s+/g, ' '));
function locate(rows) {
    const visible = rows.map(({ text }) => text
        .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
        .replaceAll('&quot;', '"').replaceAll('&apos;', "'").replaceAll('&lt;', '<')
        .replaceAll('&gt;', '>').replaceAll('&amp;', '&').replace(/\s+/g, ' '));
    const matches = labels.flatMap((_, i) => visible.every((text, j) => labels[i + j] === text) ? [i] : []);
    assert.equal(matches.length, 1, 'Expected a contiguous, identifiable set of messages: ' + JSON.stringify(visible));
    return matches[0];
}

adb('shell', 'am', 'start', '-S', '-W', '-n', id + '/dev.crossbind.app.CrossbindActivity');
await wait(2200);
// Velocity varies by emulator. Cross the entire native window, then reverse
// until at least one batch that was discarded has been restored.
async function travel(older, reached) {
    for (let attempt = 0; attempt < 6; attempt++) {
        for (let i = 0; i < (older ? 8 : 4); i++) {
            input('swipe', x(.5), y(older ? .20 : .80), x(.5), y(older ? .80 : .20), 140);
            await wait(250);
        }
        await wait(1800);
        const rows = transcript();
        const offset = locate(rows);
        assert.ok(offset > data.length - 3000, 'A short scroll jumped through the entire history');
        if (reached(offset)) return { rows, offset };
    }
    assert.fail('Could not reach the next page of ' + (older ? 'older' : 'newer') + ' messages');
}
const first = await travel(true, (offset) => offset < data.length - 750);
await wait(2100);
assert.deepEqual(transcript(), first.rows, 'Incoming messages displaced the reader');
const back = await travel(false, (offset) => offset > first.offset + 450);
console.log('Reading position preserved and discarded history restored', first.offset, back.offset);
