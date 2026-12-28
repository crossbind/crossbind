import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const manifest = new URL(import.meta.resolve('crossbind/package.json'));
export const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(manifest, 'utf8')).bin.crossbind, manifest));

export function build(cwd, args = []) {
    execFileSync(process.execPath, [cli, 'build', ...args], { cwd, stdio: 'inherit' });
}

if (import.meta.main) build(import.meta.dirname, process.argv.slice(2));
