import os from 'node:os';
import { output } from './exec.mjs';

// A busy machine skews the benches, so a run starts only when its CPUs are this idle. macOS's load average stays high
// on an idle desktop, so a run samples the CPUs' own time instead.
const MAX_BUSY = 0.15;
const SETTLE_TIMEOUT = 600_000;

// The share of all CPU time spent outside idle over a few seconds.
export async function cpuBusy(ms = 3000) {
    const before = os.cpus();
    await new Promise((resolve) => setTimeout(resolve, ms));
    let busy = 0;
    let total = 0;
    os.cpus().forEach((cpu, index) => {
        const spent = Object.keys(cpu.times).reduce((sum, kind) => sum + cpu.times[kind] - before[index].times[kind], 0);
        total += spent;
        busy += spent - (cpu.times.idle - before[index].times.idle);
    });
    return busy / total;
}

// A set-up leaves the machine busy for a while, as macOS checks what it built, so a run waits up to ten minutes for it.
export async function requireIdle() {
    const deadline = Date.now() + SETTLE_TIMEOUT;
    let busy = await cpuBusy();
    while (busy > MAX_BUSY) {
        if (Date.now() > deadline) throw new Error(`the machine is busy (${Math.round(busy * 100)}% of its CPU time); measure when it is idle`);
        busy = await cpuBusy();
    }
}

// macOS stops a page nobody can see, so an app opened behind a locked screen never answers.
export function requireScreen() {
    if (/ScreenIsLocked<\/key>\s*<true\/>/.test(output('ioreg', ['-n', 'Root', '-d1', '-a']))) throw new Error('the screen is locked, and macOS stops a page nobody can see: unlock it and run the study again');
}

export function machine() {
    const system = process.platform === 'darwin' ? `macOS ${output('sw_vers', ['-productVersion'])}` : `${os.type()} ${os.release()}`;
    return { os: system, cpu: os.cpus()[0].model, cores: os.cpus().length, memoryGiB: Math.round(os.totalmem() / 2 ** 30) };
}
