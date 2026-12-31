import { execFile, execFileSync, spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { newUpdaterKey } from '../../../extensions/updater/src/update.js';
import { writePageUpdate } from '../../../extensions/updater/src/pageUpdate.js';
import { foregroundScript, holdFrontScript } from '../../app-projects/e2e/foreground.mjs';
import config from '../crossbind.config.mjs';
import { PORT, privateKey } from './key.mjs';

// Opens the app `pnpm build` made again and again, beside a server that offers it updates of its page: one shown at once,
// two whose pages are broken, from the next start on, and one after six the app must not take. With
// CROSSBIND_APP_PLATFORM=ios it opens in the Simulator, and with android on the attached device. The clock over a broken
// page runs while the app is in front; CROSSBIND_E2E_BEHIND=1 leaves the front to another app and that part out.
const RUN_TIMEOUT_MS = 45000;
const CLICK_AGAIN_MS = 5000;
const phone = process.env.CROSSBIND_APP_PLATFORM;
const root = path.join(import.meta.dirname, '..');
const { name } = config;
const ID = 'dev.crossbind.e2e.pageupdates';
const target = phone ?? process.platform;
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-page-updates-'));
process.on('exit', () => fs.rmSync(work, { recursive: true, force: true }));

function fail(reason, out = '') {
    console.error(`FAIL: ${reason}\n${out}`);
    process.exit(1);
}
const show = (value) => JSON.stringify(value, null, 1);
function expect(what, is, wanted, out) {
    if (JSON.stringify(is) !== JSON.stringify(wanted)) fail(`${what}: ${show(is)}, not ${show(wanted)}`, out);
}

// The update `crossbind updater build` made of the app's own page, taken apart again.
const updates = path.join(root, 'release/updates');
const listName = fs.existsSync(updates) && fs.readdirSync(updates).filter((file) => file.startsWith(`${target}-`) && file.endsWith('.page-update'))
    .sort((a, b) => fs.statSync(path.join(updates, b)).mtimeMs - fs.statSync(path.join(updates, a)).mtimeMs)[0];
if (!listName) fail(`${updates} has no update for ${target}: run \`pnpm build\` first.`);
const [, id, part, own, ...files] = fs.readFileSync(path.join(updates, listName), 'utf8').trim().split('\n').slice(0, -1);
expect('the update the build made', [id, part, own], [ID, listName.slice(0, -'.page-update'.length), '1.0.0']);

// An update of the own page with these files changed, put on the server.
const served = path.join(work, 'served');
let made = 0;
function update(version, changes, { as = ID, key = privateKey } = {}) {
    const page = path.join(work, `page-${made += 1}`);
    for (const line of files) {
        const [hash, , ...rest] = line.split(' ');
        const file = path.join(page, rest.join(' '));
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.copyFileSync(path.join(updates, hash), file);
    }
    for (const [file, text] of Object.entries(changes)) fs.writeFileSync(path.join(page, file), text);
    writePageUpdate({ page, to: served, name: 'list', id: as, target: part, version, privateKey: key });
    return fs.readFileSync(path.join(served, 'list'));
}
const hashOf = (text) => crypto.createHash('sha512').update(text).digest('hex').slice(0, 64);
const plan = (version, more = '') => `globalThis.plan = { version: '${version}', restart: false };\n${more}`;
const otherKey = crypto.createPrivateKey({
    key: Buffer.concat([Buffer.from('302e020100300506032b657004220420', 'hex'), Buffer.from(newUpdaterKey().privateKey, 'base64')]), format: 'der', type: 'pkcs8',
});

const broken = (version) => ({
    'index.html': '<!doctype html><script src="/broken.js"></script>',
    'broken.js': `console.log('BROKEN "${version}"');\nthrow new Error('this page is broken');\n`,
});
const [planOf13, more] = [plan('1.3.0'), 'x'.repeat(300_000)];
const lists = {
    1.1: update('1.1.0', { 'plan.js': plan('1.1.0') }),
    1.2: update('1.2.0', broken('1.2.0')),
    '1.2.1': update('1.2.1', broken('1.2.1')),
    1.3: update('1.3.0', { 'plan.js': planOf13, 'more.txt': more }),
    otherKey: update('1.3.0', { 'plan.js': planOf13 }, { key: otherKey }),
    otherApp: update('1.3.0', { 'plan.js': planOf13 }, { as: 'dev.crossbind.e2e.other' }),
};

// Each ask for the list is answered with the next of the offers, and the last one stays.
let offers = [];
let asked = [];
const server = http.createServer((request, response) => {
    const file = request.url.replace(/^\/updates\//, '');
    if (file === listName) {
        const [offer] = offers.length > 1 ? offers.splice(0, 1) : offers;
        server.now = offer;
        if (offer.redirect) return response.writeHead(302, { location: offer.redirect }).end();
        return response.end(offer.list);
    }
    asked.push(file);
    const place = path.join(served, path.basename(file));
    if (!fs.existsSync(place)) return response.writeHead(404).end();
    const bytes = fs.readFileSync(place);
    if (server.now.changes === file) return response.end(Buffer.from(bytes).fill('y', 0, 1));
    if (server.now.cuts !== file) return response.end(bytes);
    response.writeHead(200, { 'content-length': bytes.length });
    response.write(bytes.subarray(0, 10));
    return setTimeout(() => response.destroy(), 100);
});
await new Promise((done, stop) => { server.on('error', stop).listen(PORT, done); });

const env = { CROSSBIND_APP_CONSOLE: '1', XDG_DATA_HOME: path.join(work, 'data') };
// What an earlier run left of the app's updates.
const DATA = {
    darwin: () => path.join(os.homedir(), 'Library/Application Support', ID), win32: () => path.join(process.env.APPDATA, ID), linux: () => path.join(env.XDG_DATA_HOME, ID),
};
if (!phone) fs.rmSync(path.join(DATA[process.platform](), 'updates/page'), { recursive: true, force: true });
if (phone === 'android') execFileSync('adb', ['reverse', `tcp:${PORT}`, `tcp:${PORT}`]);

const bundle = `${root}/release/${name}.app`;
async function open(clean) {
    if (phone) {
        const { default: openOnPhone } = await import('@crossbind/extension-app/src/actions/openOnPhone.js');
        return openOnPhone(root, phone, { env, clean });
    }
    const executable = process.platform === 'darwin'
        ? `${bundle}/Contents/MacOS/${name}`
        : `${root}/release/${name}-${process.platform}-${process.arch}/${name}${process.platform === 'win32' ? '.exe' : ''}`;
    if (!fs.existsSync(executable)) fail(`${executable} is missing: run \`pnpm build\` first.`);
    return { child: spawn(executable, [], { env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'] }), close: () => {} };
}

// macOS leaves an app a script starts behind the one in front, and so does Windows where another window opened meanwhile.
// There a second window opens first, which the click's Escape closes: no window is in front then, and Windows sends the
// app no message of its own as the click brings it. The click comes again until the run ends, as the page's clock stands
// still behind the windows that CI's runners open.
async function bringToFront(child) {
    if (process.platform === 'darwin') execFileSync('open', [bundle]);
    if (process.platform !== 'win32') return;
    await holdFront(true);
    while (!child.killed) {
        await new Promise((done) => {
            execFile('powershell', ['-NoProfile', '-Command', foregroundScript('Click', child.pid)], (error, said) => {
                if (!child.killed) console.log(`crossbind e2e: ${error?.message ?? said.trim()}`);
                setTimeout(done, CLICK_AGAIN_MS);
            });
        });
    }
}

// On Windows the app opens behind another window, from where the click brings it.
async function holdFront(closesOnEscape = false) {
    if (process.platform !== 'win32') return () => {};
    const holder = spawn('powershell', ['-NoProfile', '-Command', holdFrontScript(closesOnEscape)], { stdio: ['ignore', 'pipe', 'inherit'] });
    process.once('exit', () => holder.kill());
    await new Promise((done) => { holder.stdout.once('data', done); holder.once('exit', done); });
    await new Promise((done) => { setTimeout(done, 1000); });
    return () => holder.kill();
}

// What the app's pages say until one is settled, or says this, which ends the app.
async function run(offered, { clean = false, until = /SETTLED/, isInFront = false } = {}) {
    [offers, asked] = [[...offered], []];
    const { child, close } = await open(clean);
    if (isInFront && !phone) setTimeout(() => bringToFront(child), 2000);
    let out = '';
    let failure;
    try {
        await new Promise((done, stop) => {
            const timer = setTimeout(() => stop(new Error(`the app's page took over ${RUN_TIMEOUT_MS / 1000} s`)), RUN_TIMEOUT_MS);
            const read = (chunk) => {
                out += chunk;
                if (!until.test(out)) return;
                clearTimeout(timer);
                done();
            };
            child.stdout.on('data', read);
            child.stderr.on('data', read);
            child.on('exit', (code) => stop(new Error(`the app ended with ${code} before its page was settled`)));
        });
    } catch (error) {
        failure = error.message;
    } finally {
        child.removeAllListeners('exit');
        await close();
        child.kill();
    }
    if (failure) fail(failure, out);
    const said = out.split(/\r?\n/).flatMap((line) => {
        const [, word, value] = line.match(/(SHOWN|TAKEN|TRIED|BROKEN) (.*?)\s*$/) ?? [];
        return word && !line.includes('console.log') ? [[word, JSON.parse(value)]] : [];
    });
    return { said, out, asked };
}

const first = await run([{ list: lists['1.1'] }], { clean: true });
expect('the first start', first.said.filter(([word]) => word !== 'TRIED'), [['SHOWN', '1.0.0'], ['TAKEN', []], ['SHOWN', '1.1.0'], ['TAKEN', []]], first.out);
expect('what the first update fetched, which is what the app lacks', first.asked, [hashOf(plan('1.1.0'))], first.out);

const later = await run([{ list: lists['1.2'] }]);
expect('an update for the next start', later.said, [['SHOWN', '1.1.0'], ['TAKEN', []], ['TRIED', { version: '1.2.0' }], ['TRIED', null]], later.out);

for (const start of [1, 2, 3]) {
    const ended = await run([{ list: lists['1.2'] }], { until: /BROKEN .*\r?\n/ });
    expect(`start ${start} of a broken page, which ends before it is ready`, ended.said, [['BROKEN', '1.2.0']], ended.out);
}
const back = await run([{ list: lists['1.2'] }]);
expect('the start after those', back.said, [['SHOWN', '1.1.0'], ['TAKEN', [{ version: '1.2.0' }]], ['TRIED', null]], back.out);

const isBehind = Boolean(process.env.CROSSBIND_E2E_BEHIND);
if (!isBehind) {
    const next = await run([{ list: lists['1.2.1'] }]);
    expect('another broken page for the next start', next.said, [['SHOWN', '1.1.0'], ['TAKEN', []], ['TRIED', { version: '1.2.1' }], ['TRIED', null]], next.out);
    const letGo = await holdFront();
    const timed = await run([{ list: lists['1.2.1'] }], { isInFront: true });
    letGo();
    expect('its page, taken back while the app runs', timed.said, [['BROKEN', '1.2.1'], ['SHOWN', '1.1.0'], ['TAKEN', [{ version: '1.2.1' }]], ['TRIED', null]], timed.out);
}

const list = lists['1.3'];
const refused = await run([
    { list: lists.otherKey }, { list: lists.otherApp }, { list: Buffer.from('<html>') }, { redirect: `http://localhost:${PORT + 1}/elsewhere` },
    { list, changes: hashOf(more) }, { list, changes: hashOf(more) }, { list, cuts: hashOf(planOf13) }, { list, cuts: hashOf(planOf13) }, { list },
]);
const tried = refused.said.filter(([word]) => word === 'TRIED').map(([, value]) => value);
const wanted = [/did not sign it/, /another app's/, /is no list/, /answered 302/, /is not the file the update's list names/, /cannot download/];
if (tried.length !== wanted.length + 2 || !wanted.every((why, at) => typeof tried[at] === 'string' && why.test(tried[at]))) fail(`the app did not refuse what it must: ${show(tried)}`, refused.out);
expect('the update after those refused', tried.slice(wanted.length), [{ version: '1.3.0' }, null], refused.out);
expect('what was fetched, each file once more alone where it had failed', refused.asked,
    [hashOf(more), hashOf(more), hashOf(planOf13), hashOf(planOf13)], refused.out);

const last = await run([{ list }]);
expect('the last start', last.said, [['SHOWN', '1.3.0'], ['TAKEN', []], ['TRIED', null]], last.out);

server.close();
console.log(`ok: ${target} app: its page updated at once and from the next start on, a broken one was taken back after three starts${isBehind ? ' (not tried: while the app runs)' : ' and while the app ran'}, and six were refused; ${part}`);
process.exit(0);
