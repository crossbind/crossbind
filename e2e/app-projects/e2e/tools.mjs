import { execFile } from 'node:child_process';

// CI's runner has taken over a minute for one command of simctl's.
const TOOL_MS = 180000;

// What a program printed. The run goes on beside it, as the app's pages and its calls wait for the run's answers.
export function tool(program, args, ms = TOOL_MS) {
    return new Promise((done, fail) => {
        execFile(program, args, { encoding: 'utf8', timeout: ms }, (error, stdout, stderr) => {
            if (!error) done(stdout.trim());
            else fail(new Error(`${program} ${args.join(' ')} ${error.killed ? `did not end in ${ms / 1000} s` : `failed: ${stderr.trim() || error.message}`}`));
        });
    });
}

export const simctl = (...args) => tool('xcrun', ['simctl', ...args]);
