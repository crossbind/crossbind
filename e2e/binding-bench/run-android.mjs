import { execFileSync, spawn } from 'node:child_process';
import { checkPcmReport, profiles } from './src/pcm-profile.mjs';
import { checkStages, inputStages } from './src/input-stages.mjs';
import { checkQueueInput } from './src/queue-input.mjs';
import { checkDrawInput, checkFlowInput, checkInput } from './src/input.mjs';
import { checkInterleave } from './src/interleave.mjs';
import { checkContention } from './src/contention.mjs';
import { checkPressure } from './src/pressure.mjs';
import { checkPageReport } from './src/callbacks.mjs';
import { createInterface } from 'node:readline';

const serial = process.env.ANDROID_SERIAL;
if (!serial) throw Error('Set ANDROID_SERIAL to the device with the fixture installed');
const adb = (...args) => execFileSync('adb', ['-s', serial, ...args], { encoding: 'utf8', timeout: 30000 });
const pkg = 'dev.crossbind.crossbind_binding_bench';
adb('shell', 'am', 'start', '-W', '-n', pkg + '/dev.crossbind.app.CrossbindActivity');
const pid = adb('shell', 'pidof', '-s', pkg).trim();
if (!/^\d+$/.test(pid)) throw Error('No benchmark process');
// Consume the stream once. Large tracing reports can roll out of logcat
// before a second dump completes. Include records logged before pidof.
const logger = spawn('adb', ['-s', serial, 'logcat', '-b', 'main', '--pid=' + pid, '-v', 'raw', 'CBBench:I', '*:S'],
    { stdio: ['ignore', 'pipe', 'inherit'] });
const lines = createInterface({ input: logger.stdout, crlfDelay: Infinity });
const timer = setTimeout(() => logger.kill(), 150000);
let result;
try {
    const parts = [];
    let count;
    let received = 0;
    for await (const line of lines) {
        if (line.startsWith('BINDING_FAILURE ')) throw Error(line);
        const match = /^BINDING_PART (\d+)\/(\d+) (.*)$/.exec(line);
        if (!match) continue;
        count ??= Number(match[2]);
        const index = Number(match[1]);
        if (index < count - 1 && match[3].length !== 800) throw Error('Truncated benchmark output');
        if (count !== Number(match[2]) || index >= count || parts[index] !== undefined) throw Error('Invalid report chunk');
        parts[index] = match[3];
        if (++received === count) {
            result = JSON.parse(parts.join(''));
            break;
        }
    }
} finally {
    clearTimeout(timer);
    lines.close();
    logger.kill();
}
if (result?.platform !== 'android') throw Error('Missing Android benchmark report');
const profile = process.argv.find(arg => profiles.includes(arg));
const queueStages = process.argv.includes('--queue-stages');
const queue = queueStages || process.argv.includes('--queue-input');
const control = process.argv.includes('--draw-control');
const draw = queue || control || process.argv.includes('--draw-input');
const windowed = process.argv.includes('--window-input');
const flow = draw || windowed || process.argv.includes('--flow-input');
if (process.argv.includes('--spans')) {
    if (result.spans?.single.count !== 128 || result.spans.rows.filter(row => row.native).length !== 8)
        throw Error('Missing Android native spans');
} else if (flow || process.argv.includes('--frame-input') || process.argv.includes('--visible-input') || process.argv.includes('--input-stages')) {
    if (result.visibility?.length !== 1 || result.visibility[0] !== 'visible') throw Error('Input lost visibility');
    if (queue) checkQueueInput(result.input);
    else if (draw) checkDrawInput(result.input, !control);
    else if (flow) checkFlowInput(result.input, windowed);
    else checkInput(result.input, process.argv.includes('--frame-input'));
    if (queueStages || process.argv.includes('--input-stages')) {
        const range = checkStages(result.input);
        result.input.clocks.range = range;
        // Derive durations on the runner, outside the measured WebView and logcat.
        for (const row of result.input.rows) {
            for (const sample of row.samples) sample.stagesMs = inputStages(sample, range);
        }
    }
} else if (process.argv.includes('--interleave')) {
    checkInterleave(result.interleave);
} else if (process.argv.includes('--contention')) {
    checkContention(result.contention);
} else if (process.argv.includes('--pressure') || process.argv.includes('--callback-windows')) {
    checkPressure(result.pressure, process.argv.includes('--callback-windows'));
} else if (process.argv.includes('--callbacks')) {
    checkPageReport(result.callbacks);
} else if (profile) {
    checkPcmReport(result, profile);
} else if (result.routes?.traces.length !== 84 || result.sweep?.length !== 15) {
    throw Error('Incomplete Android benchmark report');
}
console.log(JSON.stringify(result));
