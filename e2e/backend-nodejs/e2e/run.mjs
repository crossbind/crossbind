import { execFile } from 'node:child_process';
import { curlProbeMismatch, remoteRaster, startCurlProbeServer } from '../../config/curl-probe-server.mjs';

// Shared conformance list: pass must equal run (backreference); skips are explicit lines.
const conformance = /^CONFORMANCE (\d+)\/\1\b.*$/m;
// The lib-source and lib-cmake templates, which nothing else builds against.
const templates = 'TEMPLATES this message comes from basic sample lib | this message comes from basic cmake sample lib';
const fsync = /^FSYNC fsync=0 fdatasync=0 sqlite=kept$/m;
// What GDAL gives to threads elsewhere: 857 of 1000 rows stay in a filtered GeoPackage, and a plain is seen whole.
const oneThread = ['ONETHREAD filter=857 viewshed=4096', `STREAM ${remoteRaster.sum}`];

const server = await startCurlProbeServer();
const env = { ...process.env, CURL_PROBE_URL: server.url, CURL_PROBE_DEAD_URL: server.deadUrl };

execFile('node', ['--expose-gc', 'src/index.mjs'], { timeout: 120000, env }, async (err, stdout, stderr) => {
    await server.close();
    const out = `${stdout}\n${stderr}`;
    if (err) {
        console.error(out);
        console.error('run failed:', err.message);
        process.exit(1);
    }
    // Node's main thread cannot block, so curl waits for fetch by suspending (JSPI).
    const mismatch = curlProbeMismatch(out, { blocking: false });
    if (mismatch) {
        console.error(mismatch);
        process.exit(1);
    }
    if (!out.split('\n').includes('CURLPROBES equal')) {
        console.error(`two curl probes at once failed:\n${out}`);
        process.exit(1);
    }
    if (!conformance.test(out)) {
        console.error(`conformance failed:\n${out}`);
        process.exit(1);
    }
    if (!out.includes(templates)) {
        console.error(`template libraries failed:\n${out}`);
        process.exit(1);
    }
    if (!fsync.test(out)) {
        console.error(`fsync on a host file failed:\n${out}`);
        process.exit(1);
    }
    if (!oneThread.every((line) => out.split('\n').includes(line))) {
        console.error(`GDAL without threads failed, expected ${oneThread.join(' and ')}:\n${out}`);
        process.exit(1);
    }
    console.log('ok: curl probe, two at once');
    console.log('ok: fsync');
    console.log('ok: template libraries');
    console.log('ok: GDAL without threads');
    console.log('ok:', out.match(conformance)[0]);
});
