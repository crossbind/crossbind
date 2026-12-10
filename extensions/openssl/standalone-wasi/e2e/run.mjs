import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer as createNetServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createServer as createTlsServer, connect as tlsConnect } from 'node:tls';

const P = 'wasi-wasm32-st-release';
// The network crossbind's wasi runner grants every command.
const NETWORK = ['-S', 'inherit-network=y', '-S', 'allow-ip-name-lookup=y', '-S', 'tcp=y'];
const NETWORK_TIMEOUT_MS = 60000;
const pkgDir = resolve(import.meta.dirname, '..');
const own = join(pkgDir, 'dist/prebuilt', P);
const binJson = join(own, 'crossbind-bin.json');

try {
    execFileSync('wasmtime', ['--version'], { stdio: 'ignore' });
} catch {
    console.log('SKIP: wasmtime not installed (brew install wasmtime).');
    process.exit(0);
}
if (!existsSync(binJson)) {
    console.log('SKIP: prebuilt missing - run `pnpm build` first.');
    process.exit(0);
}
const { tools } = JSON.parse(readFileSync(binJson, 'utf8'));
const hostTool = Object.keys(tools).find((name) => tools[name].kind === 'binary');

const work = mkdtempSync(join(tmpdir(), 'crossbind-bin-e2e-'));
const wasmtimeArgs = (name, args, flags = []) => {
    const entry = tools[name];
    const file = join(own, 'bin', entry?.kind === 'multicall-entry' ? hostTool : name);
    const prefix = entry?.kind === 'multicall-entry' ? [name] : [];
    return [
        'run',
        ...flags,
        `--dir=${work}::/work`,
        ...(existsSync(join(own, 'share/proj')) ? [`--dir=${join(own, 'share/proj')}::/proj`, '--env', 'PROJ_DATA=/proj'] : []),
        file, ...prefix, ...args,
    ];
};
const runWasm = (name, args, { input } = {}) => execFileSync('wasmtime', wasmtimeArgs(name, args), { encoding: 'utf8', timeout: 120000, input });
// A networked tool runs beside this process's event loop, which serves its TLS peer.
const running = new Set();
process.on('exit', () => running.forEach((child) => child.kill()));
const startNetworked = (name, args) => {
    const child = spawn('wasmtime', wasmtimeArgs(name, args, NETWORK), { stdio: ['pipe', 'pipe', 'pipe'] });
    const run = { child, out: '' };
    const collect = (data) => { run.out += data; };
    child.stdout.on('data', collect);
    child.stderr.on('data', collect);
    child.stdin.end();
    running.add(child);
    const timer = setTimeout(() => child.kill(), NETWORK_TIMEOUT_MS);
    run.exited = new Promise((done, fail) => child.on('error', fail).on('close', (code) => {
        clearTimeout(timer);
        running.delete(child);
        done(code);
    }));
    return run;
};
const outputOf = (run, marker) => new Promise((done, fail) => {
    const check = () => {
        if (run.out.includes(marker)) done();
        else if (run.child.exitCode !== null || run.child.signalCode !== null) fail(new Error(run.out));
        else setTimeout(check, 50);
    };
    check();
});
const freePort = () => new Promise((done, fail) => {
    const probe = createNetServer().on('error', fail).listen(0, '127.0.0.1', () => {
        const { port } = probe.address();
        probe.close(() => done(port));
    });
});
const httpsGet = (port) => new Promise((done) => {
    let text = '';
    const socket = tlsConnect({ host: '127.0.0.1', port, servername: 'localhost', ca: readFileSync(join(work, 'cert.pem')) },
        () => socket.write('GET / HTTP/1.0\r\n\r\n'));
    socket.setEncoding('utf8');
    socket.on('data', (data) => { text += data; }).on('error', () => done(text)).on('close', () => done(text));
});
const tool = (name, args) => runWasm(name, args);
const toolIn = (name, args, input) => runWasm(name, args, { input });
const toolFail = (name, args) => {
    try {
        runWasm(name, args);
        console.error('FAIL: expected non-zero exit for', name, args.join(' '));
        process.exit(1);
    } catch (e) {
        return `${e.stdout || ''}${e.stderr || ''}`;
    }
};
const toolAny = (name, args) => {
    try { return runWasm(name, args); } catch (e) { return `${e.stdout || ''}${e.stderr || ''}`; }
};
const expect = (cond, label, detail) => {
    if (!cond) {
        console.error('FAIL:', label, '\n', String(detail).slice(0, 400));
        process.exit(1);
    }
};
const ppm = (w, h) => {
    const header = Buffer.from(`P6\n${w} ${h}\n255\n`);
    const pixels = Buffer.alloc(w * h * 3);
    for (let i = 0; i < pixels.length; i += 1) pixels[i] = (i * 37) % 256;
    return Buffer.concat([header, pixels]);
};

try {
    writeFileSync(join(work, 'data.txt'), 'crossbind');
    const ver = tool('openssl', ['version']);
    expect(ver.includes('OpenSSL 4'), 'openssl version', ver);
    const dgst = tool('openssl', ['dgst', '-sha256', '/work/data.txt']);
    expect(dgst.includes('748283c4'), 'sha256(crossbind) prefix', dgst);

    // req reads its configuration from the folder openssl-wasi mounts: the path compiled in is where the build ran.
    execFileSync(process.execPath, [
        join(pkgDir, 'bin', 'openssl-wasi.mjs'),
        'req', '-x509', '-newkey', 'ec', '-pkeyopt', 'ec_paramgen_curve:P-256', '-nodes',
        '-subj', '/CN=localhost', '-addext', 'subjectAltName=DNS:localhost', '-days', '1',
        '-keyout', 'key.pem', '-out', 'cert.pem',
    ], { cwd: work, encoding: 'utf8', timeout: 120000 });

    // s_server answers one HTTPS request from Node's TLS client, then exits.
    const serverPort = await freePort();
    const server = startNetworked('openssl', [
        's_server', '-accept', `127.0.0.1:${serverPort}`, '-cert', '/work/cert.pem', '-key', '/work/key.pem',
        '-www', '-naccept', '1',
    ]);
    await outputOf(server, 'ACCEPT').catch((e) => expect(false, 's_server listens', e.message));
    const page = await httpsGet(serverPort);
    expect(page.includes('HTTP/1.0 200 ok'), 's_server answers an HTTPS request', page);
    expect((await server.exited) === 0, 's_server exits after its one connection', server.out);

    // s_client reads what Node's TLS server sends, then exits when it closes.
    const peer = createTlsServer({
        key: readFileSync(join(work, 'key.pem')),
        cert: readFileSync(join(work, 'cert.pem')),
    }, (socket) => socket.end('crossbind-s_client-ok\n'));
    await new Promise((ready) => peer.listen(0, '127.0.0.1', ready));
    const client = startNetworked('openssl', [
        's_client', '-connect', `127.0.0.1:${peer.address().port}`, '-servername', 'localhost', '-quiet',
    ]);
    await client.exited;
    peer.close();
    expect(client.out.includes('crossbind-s_client-ok'), 's_client reads over TLS', client.out);

    console.log('openssl-standalone-wasi: PASS (' + ver.trim() + '; s_server and s_client over TLS)');
    } finally {
    rmSync(work, { recursive: true, force: true });
}
