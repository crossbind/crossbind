// Run the packaged applications on an idle Windows desktop. Keep raw data
// outside the packages, and never substitute the runner's ABI for the app's.
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { mkdir, writeFile, readFile, stat } from 'node:fs/promises';
import { cpus } from 'node:os';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { promisify } from 'node:util';

const arch = process.argv[2];
assert.equal(process.platform, 'win32');
assert.ok(['x64', 'arm64'].includes(arch));
const output = resolve('windows-reports');
await mkdir(output, { recursive: true });
const automationExe = resolve(output, 'windows-uia.exe');
const save = (name, data) => writeFile(resolve(output, name + '.json'), JSON.stringify(data));

async function run(dir, name, args, devUrl, debug = false) {
    const cwd = resolve(import.meta.dirname, dir, name + '-win32-' + arch + (debug ? '.debug' : ''));
    const result = promisify(execFile)(resolve(cwd, name + '.exe'), args, {
        cwd, env: { ...process.env, CROSSBIND_APP_CONSOLE: '1', CROSSBIND_APP_URL: devUrl }, timeout: 120000, maxBuffer: 4 * 1024 * 1024,
    });
    if (args.includes('--test-uia')) {
        const automation = (async () => {
            let messages = '';
            for await (const data of result.child.stdout.iterator({ destroyOnReturn: false })) {
                messages += data;
                const handle = messages.match(/UIA_HANDLE (\d+)\r?\n/);
                if (handle) return promisify(execFile)(automationExe,
                    [String(result.child.pid), handle[1]], { timeout: 32000 });
            }
            throw Error('Missing toolbar HWND ' + messages.slice(-300));
        })();
        const [, check] = await Promise.allSettled([result, automation]);
        if (check.status === 'rejected') throw check.reason;
        console.log(check.value.stdout);
    }
    const { stdout, stderr } = await result;
    if (stderr) console.error(stderr.slice(-2000));
    assert.doesNotMatch(stdout, /NATIVE_UI Failed|BINDING_FAILURE/);
    return stdout;
}

function counter() {
    const values = cpus().map(cpu => cpu.times);
    assert.ok(values.length);
    const sum = f => values.reduce((n, times) => n + f(times), 0);
    return { idle: sum(t => t.idle), total: sum(t => t.idle + t.sys + t.user + t.nice + t.irq) };
}
function load(start, end) {
    assert.ok(end.total > start.total);
    return 1 - (end.idle - start.idle) / (end.total - start.total);
}

async function desktop() {
    await promisify(execFile)('powershell.exe', ['-NoProfile', '-NonInteractive', '-File',
        resolve(import.meta.dirname, 'windows-uia.ps1')], { timeout: 90000 });

    assert.ok((await stat(automationExe)).isFile());
    const packaged = resolve(import.meta.dirname, 'release/crossbind-e2e-native-ui-win32-' + arch);
    await save('package', { arch, exeBytes: (await stat(resolve(packaged, 'crossbind-e2e-native-ui.exe'))).size });

    for (const [flag, name] of [['toolbar', 'Toolbar'], ['jobs', 'Jobs'], ['windows', 'Windows'],
        ['tasks', 'Tasks'], ['tasks-restore', 'Tasks'], ['uia', 'UIA']]) {
        try {
            const runs = flag === 'jobs' ? 5 : 1;
            for (let i = 0; i < runs; ++i) {
                const result = await run('release', 'crossbind-e2e-native-ui', ['--test-' + flag]);
                console.log(flag, result.slice(-800));
                assert.ok(result.split(/\r?\n/).includes('NATIVE_UI ' + name + ' passed'));
            }
        } catch (error) {
            console.error(flag, error.message.slice(-1000), error.stdout?.slice(-800));
            process.exitCode = 1;
        }
    }

    if (process.argv.includes('--debug-host')) {
        const root = resolve(packaged, 'resources/page');
        let pages = 0;
        const server = createServer(async (req, res) => {
            const path = req.url.split('?')[0];
            const file = path === '/' ? 'index.html' : path.slice(1);
            if (!/^[a-zA-Z0-9_/.-]+$/.test(file) || file.split('/').some(part => !part || part.startsWith('.'))) {
                res.writeHead(400).end();
                return;
            }
            try {
                const data = await readFile(resolve(root, file));
                if (file === 'index.html') pages++;
                const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', png: 'image/png' };
                res.writeHead(200, { 'Content-Type': types[file.split('.').pop()] ?? 'application/octet-stream',
                    'Cache-Control': 'no-store' }).end(data);
            } catch {
                res.writeHead(404).end();
            }
        });
        server.listen(0, '127.0.0.1');
        await once(server, 'listening');
        try {
            const url = 'http://127.0.0.1:' + server.address().port + '/';
            const production = await run('release', 'crossbind-e2e-native-ui', ['--test-toolbar'], url);
            assert.match(production, /NATIVE_UI Toolbar passed/);
            assert.equal(pages, 0);
            const debug = await run('release', 'crossbind-e2e-native-ui', ['--test-reload'], url, true);
            console.log(debug.slice(-500));
            assert.match(debug, /NATIVE_UI Reload passed/);
            assert.equal(pages, 2);
            console.log('Local-only Release and Debug reload passed');
        } finally {
            server.close();
        }
    }
}

if (!process.argv.includes('--heap-only')) await desktop();
if (!process.argv.includes('--desktop-only')) await benchmark();

async function benchmark() {
    for (let attempt = 1; attempt <= 3; ++attempt) {
        let last = counter();
        const samples = [];
        for (let clear = 0; clear < 5; ) {
            if (samples.length >= 90) throw Error('No idle measurement window');
            await delay(1000);
            const current = counter();
            const busy = load(last, current);
            samples.push(busy);
            clear = busy < 0.2 ? clear + 1 : 0;
            last = current;
        }
        const stdout = await run('../binding-bench/release', 'crossbind-binding-bench', ['--spans', '--long-blocks']);
        const busy = load(last, counter());
        const line = stdout.split(/\r?\n/).find(s => s.startsWith('BINDING_RESULT '));
        if (!line) throw Error('No WebView2 report ' + stdout.slice(-512));
        const report = JSON.parse(line.slice('BINDING_RESULT '.length));
        const { spans, observer } = report;
        assert.equal(report.platform, 'windows');
        assert.equal(spans.environment.abi, arch);
        assert.equal(spans.single.count, 128);
        assert.equal(spans.rows.filter(row => row.native).length, 8);
        assert.deepEqual(spans.bufferBytes, { allocated: 1024, copiedIn: 1024, copiedOut: 1024, scanned: 1024 });
        assert.ok(spans.host.after.residentBytes > 0 && observer.host.after.peakBytes > 0);
        if (process.argv.includes('--heap-only')) {
            for (const { host } of [spans, observer]) {
                const { start, end, afterGC, allocated, gcCount, retainedDelta } = host.hermes;
                assert.ok(allocated > 0 && gcCount >= 0 && afterGC.hermes_numCollections > end.hermes_numCollections);
                assert.equal(retainedDelta, afterGC.hermes_allocatedBytes - start.hermes_allocatedBytes);
                assert.ok(['HeapSummary', 'HeapWalk'].includes(host.before.defaultHeapMethod));
                assert.equal(host.before.defaultHeapMethod, host.after.defaultHeapMethod);
                assert.ok(host.before.allocatorInUseBytes > 0 && host.after.allocatorInUseBytes > 0);
            }
        }
        assert.equal(observer.rounds.length, 48);
        for (const arm of ['raw', 'recorded']) {
            assert.equal(observer.singles[arm].length, 128);
            for (const kind of ['serial', 'parallel', 'batch']) {
                const blocks = observer.rounds.filter(row => row.arm === arm && row.kind === kind);
                assert.equal(blocks.length, 8);
                for (const row of blocks) {
                    assert.equal(row.count, 512);
                    assert.equal(row.calls, kind === 'batch' ? 64 : 512);
                }
            }
        }
        // During the run the total includes the fixture's own host and renderer.
        await save('load-' + attempt, { samples, busy, cores: cpus().length });
        if (busy < 0.65) {
            await save('spans', report);
            console.log('WebView2', arch, spans.single, spans.bufferBytes);
            break;
        }
        await save('noisy-' + attempt, report);
        if (attempt === 3) throw Error('Busy runner, results quarantined');
    }
}
