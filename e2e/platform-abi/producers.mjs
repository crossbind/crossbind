import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

// Give each consumer its own binaries so a second probe can run while the first has them open.
export function buildProducers(directory) {
    const mac = process.platform === 'darwin';
    if (!mac && (process.platform !== 'linux' || !process.report.getReport().header.glibcVersionRuntime)) {
        throw new Error('This dlopen probe requires macOS or glibc Linux.');
    }
    mkdirSync(directory, { recursive: true });
    const library = (name) => join(directory, name + (mac ? '.dylib' : '.so'));
    const options = { cwd: import.meta.dirname, stdio: 'inherit', timeout: 60000 };
    execFileSync('c++', ['-std=c++20', '-fPIC', mac ? '-dynamiclib' : '-shared', 'producer.cpp', '-o', library('cpp')], options);
    execFileSync('rustc', ['--edition=2024', '--crate-type=cdylib', 'producer.rs', '-o', library('rust')], options);
    return { cpp: library('cpp'), rust: library('rust') };
}
