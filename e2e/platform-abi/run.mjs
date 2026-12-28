// Run with node e2e/platform-abi/run.mjs on macOS or glibc Linux with C++ and Rust.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import config from './crossbind.config.mjs';
import { buildProducers } from './producers.mjs';

const cwd = import.meta.dirname;
const manifest = fileURLToPath(import.meta.resolve('crossbind/package.json'));
const cli = resolve(dirname(manifest), JSON.parse(readFileSync(manifest, 'utf8')).bin.crossbind);
const run = (tool, ...args) => execFileSync(tool, args, { cwd, stdio: 'inherit', timeout: 60000 });
const host = join(cwd, 'dist', `${config.name}.${process.platform}-${process.arch}`);

const producers = buildProducers(join(cwd, 'tmp'));
run(process.execPath, cli, 'build');
for (const [producer, library] of Object.entries(producers)) {
    run(host, library);
    console.log(`PASS ${producer} C ABI on ${process.platform}-${process.arch}`);
}
