import { execFile, execFileSync } from 'node:child_process';
import path from 'node:path';
import { promisify } from 'node:util';

export const run = promisify(execFile);
const compiler = process.env.CXX || 'c++';

export function hasCompiler() {
    try {
        execFileSync(compiler, ['--version'], { stdio: 'ignore' });
        return true;
    } catch (error) {
        if (error.code === 'ENOENT' && !process.env.CXX && !process.env.CI) return false;
        throw error;
    }
}

// A program of a test's own file with these of the updater's.
export async function compile(name, sources, work) {
    const executable = path.join(work, `${name}.exe`);
    const files = [`${name}.cpp`, ...sources.map((source) => `../native/${source}.cpp`)];
    await run(compiler, ['-std=c++20', '-O1', '-pthread', ...files, '-o', executable], { cwd: import.meta.dirname });
    return executable;
}
