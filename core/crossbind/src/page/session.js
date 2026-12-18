import os from 'node:os';
import { spawnSync } from 'node:child_process';
// A package's command is a .cmd on Windows, which cmd.exe alone runs: cross-spawn quotes each argument for it.
import { spawn } from 'cross-spawn';

const codeOf = signal => 128 + os.constants.signals[signal];
const open = new Set();
let interrupted;

export function running() {
    if (interrupted) throw new Error('crossbind: interrupted');
}

// The signal may arrive during a synchronous compiler invocation.
export const heard = () => new Promise(resolve => setImmediate(() => setImmediate(resolve)));

export function endsWithCommand({ ended, close, ...rest }) {
    let closing;
    const session = { ...rest, close: () => closing ??= Promise.resolve().then(close) };
    open.add(session);
    session.ended = ended.finally(() => open.delete(session));
    session.ended.catch(() => {});
    return session;
}

export function startProgram(command, args, options) {
    running();
    const child = spawn(command, args, options);
    const ended = new Promise((resolve, reject) => {
        child.once('error', reject);
        child.once('exit', (code, signal) => resolve(code ?? codeOf(signal)));
    });
    function kill(signal) {
        if (!child.pid || child.exitCode !== null || child.signalCode !== null) return;
        if (process.platform === 'win32') spawnSync('taskkill', ['/T', '/F', '/PID', String(child.pid)], { stdio: 'ignore' });
        else child.kill(signal);
    }
    return endsWithCommand({ child, ended, kill, async close() {
        const timer = setTimeout(() => kill('SIGKILL'), 5000);
        kill('SIGTERM');
        try { await ended.catch(() => {}); } finally { clearTimeout(timer); }
    } });
}

export async function runToEnd(run) {
    const signals = ['SIGINT', 'SIGTERM', 'SIGHUP'];
    let timer;
    const force = () => {
        for (const session of open) session.kill?.('SIGKILL');
        process.exit(interrupted ?? 1);
    };
    const closeAll = () => {
        timer ??= setTimeout(force, 10_000).unref();
        return Promise.allSettled([...open].reverse().map(session => session.close()));
    };
    const interrupt = signal => {
        if (interrupted) force();
        interrupted = codeOf(signal);
        if (!open.size) force();
        closeAll();
    };
    for (const signal of signals) process.on(signal, interrupt);
    let result;
    try {
        result = await run();
    } catch (error) {
        await heard();
        if (!interrupted) throw error;
    } finally {
        const closed = await closeAll();
        clearTimeout(timer);
        for (const signal of signals) process.off(signal, interrupt);
        for (const item of closed) if (item.status === 'rejected') console.error(item.reason.message);
    }
    return interrupted ?? result;
}
