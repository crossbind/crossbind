import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { pathToFileURL } from 'node:url';
import upath from 'upath';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import startPageServer from '../src/page/server.js';
import { makeRoot, writeFiles } from './libraryTree.js';

const cli = upath.resolve(import.meta.dirname, '../src/cli.js');
const plugin = pathToFileURL(upath.resolve(import.meta.dirname, '../src/integration/page.js')).href;
const project = `import fs from 'node:fs';
const output = {
    runsOn: () => true, page: true, forms: { wasm: ['kiosk'] },
    assemble({ page, work }) {
        if (page !== undefined) throw new Error('dev passes the URL at open');
        if (process.env.FAIL_ASSEMBLE) throw new Error('invalid kiosk config');
        fs.mkdirSync(work + '/kiosk', { recursive: true });
        return { kiosk: { name: 'test.kiosk', form: 'kiosk' } };
    },
};
const command = {
    help: 'test a session',
    async run({ dev, page }) {
        if (process.env.SERVE) {
            const server = await page.serve({}, { port: 0, host: '127.0.0.1' });
            console.log('OPEN ' + server.url);
            return server.ended;
        }
        return dev({
            output: 'kiosk', platform: 'wasm', arch: 'wasm32', form: 'kiosk', host: '127.0.0.1', port: 0,
            async prepare({ file }) {
                console.log('PREPARE');
                while (fs.existsSync('.hold')) await new Promise((resolve) => { setTimeout(resolve, 30); });
                return file;
            },
            async open({ url }) {
                console.log('OPEN ' + url);
                console.log('PAGE ' + await (await fetch(url)).text());
                let finish;
                let timer;
                const ended = new Promise((resolve, reject) => {
                    finish = resolve;
                    if (process.env.REJECT) reject(new Error('app failed'));
                    timer = setInterval(() => { if (fs.existsSync('.quit')) resolve(3); }, 30);
                });
                return { ended, close() { clearInterval(timer); console.log('CLOSED'); finish(0); } };
            },
        });
    },
};
export default {
    platforms: ['wasm'], output: 'kiosk', outDir: 'release', page: [process.execPath, 'make.js'],
    extensions: [{ name: 'demo', root: import.meta.dirname, contract: 13, outputs: { kiosk: output }, commands: { dev: command } }],
};
`;

let root, child, ended, log;
beforeEach(() => {
    root = makeRoot();
    writeFiles(root, {
        'package.json': { type: 'module', name: 'demo', version: '1.0.0' },
        'crossbind.config.mjs': project,
        'src/page.txt': 'one',
        'make.js': `import fs from 'node:fs';
import page from '${plugin}';
const text = fs.readFileSync('src/page.txt', 'utf8');
const dir = page.into('dist');
fs.writeFileSync(dir + '/index.html', text);
if (text.startsWith('bad')) { console.error('failed ' + text); process.exit(1); }
page.written(dir);`,
    });
});
afterEach(async () => {
    if (child && child.exitCode === null && !child.signalCode) child.kill();
    await ended;
    fs.rmSync(root, { recursive: true, force: true });
});
function launch(env = {}) {
    log = '';
    child = spawn(process.execPath, [cli, 'demo', 'dev'], { cwd: root, env: { ...process.env, ...env }, timeout: 15000 });
    ended = once(child, 'close').then(([code]) => code);
    for (const stream of [child.stdout, child.stderr]) stream.on('data', chunk => { log += chunk; });
}
const until = callback => vi.waitFor(callback, { timeout: 5000, interval: 30 });
async function address() {
    await until(() => expect(log).toMatch(/OPEN http:.*\n/));
    return log.match(/OPEN (http:.*)\n/)[1].trim();
}

test.each(['dev', 'serve'])('%s keeps the last whole page across two failed builds and reloads after a good edit', async mode => {
    launch({ SERVE: mode === 'serve' ? '1' : '' });
    const url = await address();
    const text = async () => (await fetch(url)).text();
    const first = await text();
    expect(first).toContain('one');
    expect(first).toContain('/_crossbind/reload.js?pair=1');
    for (const value of ['bad1', 'bad2']) {
        writeFiles(root, { 'src/page.txt': value });
        await until(() => expect(log).toContain('failed ' + value));
        expect(await text()).toBe(first);
    }
    writeFiles(root, { 'src/page.txt': 'two' });
    await until(async () => expect(await text()).toContain('two'));
    const events = await fetch(url + '_crossbind/events?pair=1');
    const reader = events.body.getReader();
    try {
        expect(new TextDecoder().decode((await reader.read()).value)).toContain('event: reload');
    } finally { await reader.cancel(); }
    expect(log.match(/OPEN /g)).toHaveLength(1);
    if (mode === 'dev') {
        writeFiles(root, { '.quit': 'quit' });
        expect(await ended, log).toBe(3);
        expect(log).toContain('CLOSED');
    }
}, 20000);

// A tool such as esbuild writes to its own folder, already there from a production build.
// Hold the build beyond the watcher's settle time before the session learns which folder it used.
function launchWithPageFolder(env = {}) {
    writeFiles(root, {
        'www/index.html': 'old',
        'make.js': `import fs from 'node:fs';
import page from '${plugin}';
page.into('www');
const text = fs.readFileSync('src/page.txt', 'utf8');
fs.writeFileSync('www/index.html', text);
if (text === 'one') {
    if (process.env.EDIT_SOURCE) fs.writeFileSync('src/page.txt', 'two');
    await new Promise(resolve => setTimeout(resolve, 500));
}
page.written('www');`,
    });
    launch(env);
}

test.each(['dev', 'serve'])('%s ignores output written before the page tool reports its folder', async mode => {
    launchWithPageFolder({ SERVE: mode === 'serve' ? '1' : '' });
    const url = await address();
    const text = async () => (await fetch(url)).text();
    await new Promise(resolve => setTimeout(resolve, 900));
    expect(await text()).toContain('/_crossbind/reload.js?pair=1');
    writeFiles(root, { 'src/page.txt': 'two' });
    await until(async () => expect(await text()).toContain('two'));
    expect(await text()).toContain('/_crossbind/reload.js?pair=2');
}, 20000);

test('a source edit alongside the first page output still triggers a rebuild', async () => {
    launchWithPageFolder({ EDIT_SOURCE: '1' });
    const url = await address();
    await until(async () => {
        const text = await (await fetch(url)).text();
        expect(text).toContain('two');
        expect(text).toContain('/_crossbind/reload.js?pair=2');
    });
}, 20000);

test('an edit of the native code with the page opens the app anew on the new page, which the app that ran never loads', async () => {
    writeFiles(root, { 'src/native/sample.txt': 'one' });
    launch();
    const url = await address();
    const events = await fetch(url + '_crossbind/events?pair=1');
    const reader = events.body.getReader();
    try {
        await reader.read();
        writeFiles(root, { 'src/native/sample.txt': 'two', 'src/page.txt': 'two' });
        await until(() => expect(log).toContain('PAGE two'));
        const next = await Promise.race([reader.read(), new Promise((resolve) => { setTimeout(resolve, 300, 'none'); })]);
        expect(next).toBe('none');
        expect(log.match(/OPEN /g)).toHaveLength(2);
    } finally { await reader.cancel(); }
}, 20000);

test('a page edited while the native code builds goes into the app that opens anew, which opens once', async () => {
    writeFiles(root, { 'src/native/sample.txt': 'one' });
    launch();
    await address();
    writeFiles(root, { '.hold': '', 'src/native/sample.txt': 'two' });
    await until(() => expect(log.match(/PREPARE/g)).toHaveLength(2));
    writeFiles(root, { 'src/page.txt': 'three' });
    await new Promise((resolve) => { setTimeout(resolve, 1000); });
    fs.rmSync(upath.join(root, '.hold'));
    await until(() => expect(log).toContain('PAGE three'));
    expect(log.match(/OPEN /g)).toHaveLength(2);
}, 20000);

test('an error thrown by the config ends dev instead of waiting on a stale config', async () => {
    launch({ FAIL_ASSEMBLE: '1' });
    await until(() => expect(log).toContain('invalid kiosk config'));
    await until(() => expect(child.exitCode).toBe(1));
    expect(log).not.toContain('OPEN ');
}, 12000);

test('a rejected app ends the session with a failure and closes the app', async () => {
    launch({ REJECT: '1' });
    expect(await ended).toBe(1);
    expect(log).toContain('app failed');
    expect(log).toContain('CLOSED');
}, 20000);

test.skipIf(process.platform === 'win32')('an interrupt closes the open app and returns the interrupt code', async () => {
    launch();
    await address();
    child.kill('SIGINT');
    expect(await ended).toBe(130);
    expect(log).toContain('CLOSED');
}, 20000);

test('shutting down while the page is being published also releases the waiting build', async () => {
    const server = await startPageServer({ host: '127.0.0.1', port: 0 });
    const publishing = server.serve(root);
    await server.close();
    await publishing;
});

test('dev stops for a callback imported from a local module by the config', async () => {
    writeFiles(root, {
        'crossbind.config.mjs': project.replace(/const output = [\s\S]*?\n};/, "import output from './config parts/kiosk.mjs';"),
        'config parts/kiosk.mjs': `export default {
            runsOn: () => true, page: true, forms: { wasm: ['kiosk'] },
            assemble() { throw new Error('invalid imported config'); },
        };`,
    });
    launch();
    await until(() => expect(log).toContain('invalid imported config'));
    await until(() => expect(child.exitCode).toBe(1));
    expect(log).not.toContain('OPEN ');
}, 12000);

test('page.serve uses the path a tool reports after it starts listening', async () => {
    const config = project.replace("page: [process.execPath, 'make.js']", "page: 'demo'").replace('outputs: { kiosk: output }', `
        integration: {
            claims: () => true, plugin() {},
            tool: {
                owns: () => true, build: () => [process.execPath, 'make.js'],
                serve: ({ port }) => [process.execPath, 'serve.js', String(port)],
            },
        }, outputs: { kiosk: output }`);
    writeFiles(root, {
        'crossbind.config.mjs': config,
        'serve.js': `import http from 'node:http';
            import page from '${plugin}';
            http.createServer((req, res) => {
                page.served('/app/');
                res.writeHead(req.url === '/app/' ? 200 : 404).end('demo');
            }).listen(Number(process.argv[2]), '127.0.0.1');`,
    });
    launch({ SERVE: '1' });
    const url = await address();
    expect(new URL(url).pathname).toBe('/app/');
    expect((await fetch(url, { redirect: 'error' })).status).toBe(200);
}, 12000);
