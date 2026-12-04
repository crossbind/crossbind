// npm, pnpm and a package's bins are .cmd shims on Windows, which Node runs only through cmd.exe. cross-spawn writes that
// command line with each argument quoted, where Node's shell option joins them as they are (DEP0190); elsewhere it
// changes nothing.

import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';
import crossSpawn from 'cross-spawn';

const execFileAsync = promisify(execFile);

export const spawnCommand = crossSpawn;
export const spawnCommandSync = crossSpawn.sync;

// The command, arguments and options to hand execFile for this command.
export function parseCommand(command, args, options) {
    return crossSpawn._parse(command, args, options);
}

// execFile's promise, with its stdout, stderr and the error it rejects with.
export function execCommand(command, args, options) {
    const parsed = parseCommand(command, args, options);
    return execFileAsync(parsed.command, parsed.args, parsed.options);
}

// execFileSync, with its output and the error it throws.
export function execCommandSync(command, args, options) {
    const parsed = parseCommand(command, args, options);
    return execFileSync(parsed.command, parsed.args, parsed.options);
}
