import { execFile } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { checkPcmReport, profiles } from './src/pcm-profile.mjs';
import { checkPageReport } from './src/callbacks.mjs';
import { attachmentSizes } from './src/buffers.mjs';
import { checkSqlite } from './src/sqlite.mjs';
import { checkDrawInput, checkFlowInput, checkInput } from './src/input.mjs';
import { checkInterleave } from './src/interleave.mjs';
import { checkContention } from './src/contention.mjs';
import { checkPressure } from './src/pressure.mjs';

const bin = new URL('./release/crossbind-binding-bench.app/Contents/MacOS/crossbind-binding-bench', import.meta.url);
const options = process.argv.slice(2);
const args = options.filter(arg => arg === '--turn' || arg === '--contract' || arg === '--attachments' || arg === '--spans' || arg === '--long-blocks' || arg === '--sqlite' || arg.startsWith('--preload=') || arg.startsWith('--delivery=')
    || [...profiles, '--draw-control', '--draw-input', '--window-input', '--flow-input', '--frame-input', '--visible-input', '--interleave', '--contention', '--callback-windows', '--pressure', '--callbacks', '--lifetime', '--fields', '--output', '--sweep', '--latency', '--buffers', '--frames'].includes(arg));
if (args.includes('--long-blocks') && !args.includes('--spans')) throw Error('Use --long-blocks with --spans');
const presets = args.filter(arg => arg.startsWith('--preload='));
if (presets.length && (!args.includes('--frames') || presets.length !== 1 ||
    !/^--preload=(idle|(few|many)-(small|large))$/.test(presets[0]) || args.includes('--buffers'))) {
    throw Error('Use one preload profile with --frames only');
}
const control = args.includes('--draw-control');
const draw = control || args.includes('--draw-input');
const windowed = args.includes('--window-input');
const flow = draw || windowed || args.includes('--flow-input');
const visible = options.includes('--visible') || args.includes('--visible-input') || args.includes('--frame-input') || flow;
const run = promisify(execFile);
const timeout = 150000;

// Direct execution can leave the bundled WKWebView occluded. Launch a
// private instance through Launch Services and wait for that app to quit.
async function launchVisible() {
    const folder = await mkdtemp(join(import.meta.dirname, '.binding-log-'));
    const out = join(folder, 'stdout');
    const err = join(folder, 'stderr');
    try {
        await run('/usr/bin/open', ['-n', '-W', '--env', 'CROSSBIND_APP_CONSOLE=1',
            '--stdout', out, '--stderr', err, fileURLToPath(new URL('../../', bin)), '--args', ...args], { timeout });
        return { stdout: await readFile(out, 'utf8'), stderr: await readFile(err, 'utf8') };
    } finally {
        await rm(folder, { recursive: true, force: true });
    }
}
const { stdout, stderr } = visible ? await launchVisible() : await run(fileURLToPath(bin), args, {
    env: { ...process.env, CROSSBIND_APP_CONSOLE: '1' }, timeout,
});
const marker = 'BINDING_RESULT ';
const line = stdout.split('\n').find(row => row.startsWith(marker));
if (!line) throw Error(stderr || stdout || 'Missing benchmark result');
const report = JSON.parse(line.slice(marker.length));
if (visible && (report.platform !== 'macos' || report.visibility?.length !== 1 || report.visibility[0] !== 'visible')) {
    throw Error('Expected a continuously visible macOS WebView');
}
if (args.includes('--turn')) {
    if (report.turn?.join() !== 'sent,before,reply') throw Error('Unexpected App turn');
} else if (args.includes('--spans')) {
    if (report.spans?.single.count !== 128 || !report.spans.rows.find(row => row.kind === 'single')?.async)
        throw Error('Incomplete App spans');
    const count = args.includes('--long-blocks') ? 512 : 32;
    if (report.observer?.rounds.length !== 48 || report.observer.rounds.some(row => row.count !== count))
        throw Error('Unexpected App observer block size');
} else if (args.includes('--contract')) {
    if (report.contract?.error !== 'rejection' || report.contract?.method !== 'promise') throw Error('Wrong App contract');
} else if (args.includes('--attachments')) {
    const expected = attachmentSizes.flatMap(n => [[n, 1], [n, 2]]);
    if (JSON.stringify(report.attachments) !== JSON.stringify(expected)) throw Error('Missing attachment checks');
} else if (args.includes('--sqlite')) {
    checkSqlite(report.sqlite, true);
} else if (args.includes('--delivery=paired') || args.includes('--delivery=sustained')) {
    const rounds = args.includes('--delivery=paired') ? 48 : 256;
    if (report.paired?.direct.samples.length !== rounds || report.paired.separate.samples.length !== rounds) throw Error('Incomplete pairs');
} else if (args.some(arg => arg.startsWith('--delivery='))) {
    if (report.delivery?.us.samples.length !== 31) throw Error('Incomplete delivery profile');
} else if (args.some(arg => profiles.includes(arg))) {
    checkPcmReport(report, args.find(arg => profiles.includes(arg)));
} else if (args.includes('--lifetime')) {
    if (report.lifetime?.final !== 0) throw Error('Build with VITE_BENCH_LIFETIME=1 for lifetime checks');
} else if (draw) {
    checkDrawInput(report.input, !control);
} else if (flow) {
    checkFlowInput(report.input, windowed);
} else if (args.includes('--visible-input') || args.includes('--frame-input')) {
    checkInput(report.input, args.includes('--frame-input'));
} else if (args.includes('--interleave')) {
    checkInterleave(report.interleave);
} else if (args.includes('--contention')) {
    checkContention(report.contention);
} else if (args.includes('--pressure') || args.includes('--callback-windows')) {
    checkPressure(report.pressure, args.includes('--callback-windows'));
} else if (args.includes('--callbacks')) {
    checkPageReport(report.callbacks);
} else if (args.includes('--fields')) {
    if (report.fields?.mode !== 'promise' || report.fields.ns.apply.samples.length !== 30) throw Error('Incomplete fields');
} else if (args.includes('--output')) {
    if (report.output?.mode !== 'promise' || report.output.sizes.length !== 5) throw Error('Incomplete output checks');
} else if (args.includes('--frames')) {
    const [preset] = presets;
    if (preset && preset !== '--preload=' + report.warmup?.profile) throw Error('Wrong preload');
    if (report.frames?.length !== 300) throw Error('Incomplete frame trace');
} else if (args.includes('--buffers')) {
    if (report.buffers?.length !== 4) throw Error('Incomplete buffer measurements');
} else if (args.includes('--latency')) {
    const { batches, total } = report.latency;
    if (!total || batches.reduce((n, batch) => n + batch.count, 0) !== total) throw Error('Incomplete batches');
} else {
    if (report.target !== 'app' || report.local.mode !== 'sync' || report.modes.add !== 'promise') {
        throw Error('Unexpected WebView contract');
    }
    const traces = report.routes.traces;
    if (traces.length !== 84 || new Set(traces.map(row => row.id)).size !== 84) throw Error('Incomplete traces');
    if (args.length && !report.sweep?.length) throw Error('Missing buffer sweep');
}
console.log(JSON.stringify(report));
