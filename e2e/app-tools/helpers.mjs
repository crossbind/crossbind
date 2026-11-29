// What the checks of e2e/app-tools share: the crossbind they run, the environment, and a process whose lines they await.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';

export const BUILD_TIMEOUT_MS = 600000;
export const APP_TIMEOUT_MS = 60000;
export const DEV_TIMEOUT_MS = 600000;
export const CROSSBIND = path.join(import.meta.dirname, 'node_modules', '.bin', 'crossbind');
// The page's console reaches a built app's output with CROSSBIND_APP_CONSOLE alone. Next asks for no telemetry.
export const ENV = { ...process.env, CROSSBIND_APP_CONSOLE: '1', NEXT_TELEMETRY_DISABLED: '1' };

export const assert = (isTrue, message) => {
    if (!isTrue) throw new Error(message);
};

export const filesUnder = (dir) => fs.readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => (entry.isDirectory() ? filesUnder(path.join(dir, entry.name)) : [path.join(dir, entry.name)]));

export const timedOut = (promise, ms, what) => Promise.race([
    promise,
    new Promise((resolve, reject) => {
        setTimeout(() => reject(new Error(`${what} took over ${ms / 1000} s`)), ms).unref();
    }),
]);

export const wait = (ms) => new Promise((resolve) => {
    setTimeout(resolve, ms);
});

export const accepts = (port) => new Promise((resolve) => {
    const socket = net.connect({ port, host: 'localhost' });
    socket.once('connect', () => {
        socket.destroy();
        resolve(true);
    });
    socket.once('error', () => resolve(false));
});

// A process whose output goes on to this one's and is kept, for a line of it to be awaited: the first that matches, from
// a mark() on or from the start, and the lines that match from one, each.
export function started(command, args, options) {
    const child = spawn(command, args, { ...options, stdio: ['ignore', 'pipe', 'pipe'] });
    let output = '';
    const checks = new Set();
    const take = (chunk) => {
        output += chunk;
        process.stdout.write(chunk);
        checks.forEach((check) => check());
    };
    child.stdout.on('data', take);
    child.stderr.on('data', take);
    const exited = new Promise((resolve) => {
        child.on('exit', (code, signal) => resolve(code ?? signal));
    });
    const line = (pattern, timeoutMs, from = 0) => new Promise((resolve, reject) => {
        const fail = (reason) => {
            checks.delete(check);
            clearTimeout(timer);
            reject(new Error(`${reason} with no line matching ${pattern}`));
        };
        const timer = setTimeout(() => fail(`${timeoutMs / 1000} s went by`), timeoutMs);
        function check() {
            const match = output.slice(from).match(pattern);
            if (!match) return;
            checks.delete(check);
            clearTimeout(timer);
            resolve(match[0]);
        }
        checks.add(check);
        check();
        exited.then((code) => {
            check();
            if (checks.has(check)) fail(`${command} ended with ${code}`);
        });
    });
    const lines = (pattern, from = 0) => output.slice(from).split('\n').filter((text) => pattern.test(text));
    return {
        child, exited, line, lines, mark: () => output.length, output: () => output,
    };
}
