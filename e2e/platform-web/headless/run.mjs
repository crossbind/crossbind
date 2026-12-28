// First run e2e/platform-web/bindings/run.mjs. Then pass chrome or firefox and the
// absolute path to Chrome for Testing or Firefox. For Firefox point WEB_EXT_BIN
// at web-ext 10.5.0's executable. Only temporary profiles are used.
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';
import { archive, cli } from '../chrome/exercise.mjs';
import { copyPage } from '../page.mjs';

const [name, binary] = process.argv.slice(2);
if (!['chrome', 'firefox'].includes(name) || !path.isAbsolute(binary ?? '')) {
    throw new Error('Pass chrome or firefox and the absolute path to a headless executable.');
}
const chrome = name === 'chrome';
fs.accessSync(binary, fs.constants.X_OK);
const root = path.resolve(import.meta.dirname, '..');
const cwd = path.join(root, name);
execFileSync(process.execPath, [cli, 'build'], {
    cwd, timeout: 30000, env: { ...process.env, EXTENSION_BINDINGS: '1' },
});
const dist = path.join(cwd, 'dist/offline');
const staging = path.resolve(root, '../../.chatgpt/validation');
fs.mkdirSync(staging, { recursive: true });
using temporary = fs.mkdtempDisposableSync(path.join(staging, name + '-headless-'));
const work = temporary.path;
const folder = path.join(work, 'package');
const prefix = '/' + crypto.randomUUID() + '/';
const files = [
    'add.wasm', 'bindings.js', 'bindings/crossbind.js', 'bindings/crossbind.wasm',
    'manifest.json', 'popup.html', 'popup.js', 'worker.js',
];
const bundle = archive(dist, name + '.zip');
assert.deepEqual(bundle.names, files);
copyPage(path.join(dist, name), folder, files);
for (const file of files) assert.deepEqual(fs.readFileSync(path.join(folder, file)), bundle.read(file), file);
const wasm = path.join(folder, 'bindings/crossbind.wasm');
const good = fs.readFileSync(wasm);

// Only attach the local reporter. Keep the ZIP's entry point, CSP, code and bytes.
fs.copyFileSync(path.join(import.meta.dirname, 'check.js'), path.join(folder, 'check.js'));
const manifest = path.join(folder, 'manifest.json');
const data = JSON.parse(fs.readFileSync(manifest));
assert.deepEqual(data.background, chrome ? { service_worker: 'bindings.js' } :
    { scripts: ['worker.js', 'bindings/crossbind.js', 'bindings.js'] });
assert.equal(data.content_scripts, undefined);
data.content_scripts = [{ matches: ['http://127.0.0.1' + prefix], js: ['check.js'] }];
fs.writeFileSync(manifest, JSON.stringify(data));

const installed = Promise.withResolvers();
const result = Promise.withResolvers();
const reports = [];
let damaged = false;
const server = createServer(async (request, response) => {
    const file = request.url.slice(prefix.length);
    if (!request.url.startsWith(prefix)) return response.writeHead(404).end();
    if (!file) {
        console.log(name, 'self-test requested');
        // Start a new document after web-ext completes temporary installation.
        if (chrome) await delay(2500);
        else await installed.promise;
        return response.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8', 'Content-Security-Policy': data.content_security_policy.extension_pages,
        }).end('<!doctype html>');
    }
    if (request.method === 'POST') {
        try {
            // Exercise real extension URL failures in the disposable copy only.
            if (file === 'damage' && !damaged) {
                if (reports.length) fs.writeFileSync(wasm, good.subarray(0, 5));
                else fs.unlinkSync(wasm);
                damaged = true;
                return response.writeHead(204).end();
            }
            if (file === 'restore' && damaged) {
                fs.writeFileSync(wasm, good);
                damaged = false;
                return response.writeHead(204).end();
            }
            if (file !== 'result') return response.writeHead(404).end();
            request.setEncoding('utf8');
            let body = '';
            for await (const chunk of request) {
                body += chunk;
                if (body.length > 4096) throw new Error('Unexpected result length');
            }
            response.writeHead(204).end();
            const report = JSON.parse(body);
            console.log(name, report);
            assert.ifError(report.error);
            assert.equal(damaged, false);
            assert.equal(report.sum?.value, 42);
            assert.match(report.bad.error, /integers/);
            const { id, protocol, failure, cpp, rust, cppError, rustError } = report;
            assert.equal(protocol, chrome ? 'chrome-extension:' : 'moz-extension:');
            if (!chrome) assert.equal(id, data.browser_specific_settings.gecko.id);
            else assert.match(id, /^[a-p]{32}$/);
            const { boot } = failure;
            assert.ok(boot && !reports.includes(boot), 'Expected a new background instance');
            assert.equal(failure.error, reports.length ? 'Invalid crossbind.wasm' : 'Cannot read crossbind.wasm');
            assert.deepEqual(cpp, { boot, half: 42, echo: 'İzmir ✓', sum: 256 });
            assert.deepEqual(rust, { boot, half: 42, echo: 'İzmir ✓', bytes: [1, 0, 255] });
            for (const rejected of [cppError, rustError]) {
                assert.equal(rejected.boot, boot);
                assert.match(rejected.error, /expected an even number/);
            }
            reports.push(boot);
            if (reports.length === 2) result.resolve();
        } catch (error) {
            result.reject(error);
        }
        return;
    }
    response.writeHead(404).end();
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const url = 'http://127.0.0.1:' + server.address().port + prefix;
const profile = path.join(work, 'profile');
fs.mkdirSync(profile);
function launchChrome() {
    const args = [
        '--headless', '--disable-background-networking', '--disable-sync', '--no-first-run', '--no-default-browser-check',
        '--user-data-dir=' + profile, '--disable-extensions-except=' + folder, '--load-extension=' + folder, url,
    ];
    const child = spawn(binary, args, { cwd: work, stdio: ['ignore', 'ignore', 'inherit'] });
    return { ended: once(child, 'exit'), exit: () => child.kill('SIGTERM') };
}

async function launchFirefox() {
    if (!process.env.WEB_EXT_BIN) throw new Error('Set WEB_EXT_BIN to the installed web-ext executable');
    const entry = createRequire(fs.realpathSync(process.env.WEB_EXT_BIN)).resolve('web-ext');
    Object.assign(process.env, { HOME: profile, TMPDIR: profile, MOZ_HEADLESS: '1', NO_UPDATE_NOTIFIER: '1' });
    const { cmd } = await import(pathToFileURL(entry));
    const runner = await cmd.run({
        sourceDir: folder, firefox: binary, startUrl: [url], args: ['--headless', '--no-remote'],
        noInput: true, noReload: true,
    });
    installed.resolve();
    const ended = new Promise(resolve => runner.registerCleanup(resolve));
    return { ended, exit: () => runner.exit() };
}

let runner;
const timer = setTimeout(() => result.reject(new Error('Missing headless report')), 120000);
try {
    runner = chrome ? launchChrome() : await launchFirefox();
    runner.ended.then(() => result.reject(new Error('Exited before reporting')), result.reject);
    await result.promise;
} finally {
    clearTimeout(timer);
    server.close();
    server.closeAllConnections();
    if (runner) {
        await runner.exit();
        await runner.ended;
    }
}
