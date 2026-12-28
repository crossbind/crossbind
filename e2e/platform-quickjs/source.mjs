import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

// Buildroot independently recorded this MIT-licensed release's checksum.
// https://lists.buildroot.org/pipermail/buildroot/2026-August/807876.html
export const version = '2026-06-04';
export const sources = ['quickjs.c', 'libunicode.c', 'libregexp.c', 'cutils.c', 'dtoa.c'];
const sha256 = 'b376e839b322978313d929fd20663b11ba58b75df5a46c126dd19ea2fa70ad2a';
const archive = 'quickjs-' + version + '.tar.xz';
const cache = resolve(import.meta.dirname, '../../.chatgpt/validation/quickjs');

// Share only the verified archive. Each host gets its own extracted tree and compiler outputs.
export function quickjsSource(extractTo) {
    mkdirSync(cache, { recursive: true });
    const work = extractTo ?? mkdtempSync(join(cache, 'source-'));
    const file = join(cache, archive);
    const cached = existsSync(file);
    const bytes = cached ? readFileSync(file) : execFileSync('curl', [
        '--fail', '--silent', '--show-error', '--max-time', '60', 'https://bellard.org/quickjs/' + archive,
    ]);
    if (createHash('sha256').update(bytes).digest('hex') !== sha256) throw new Error('Unexpected SHA-256 for ' + archive);
    if (!cached) {
        const staged = join(work, archive);
        writeFileSync(staged, bytes, { flag: 'wx' });
        renameSync(staged, file);
    }
    execFileSync('tar', ['-xJf', '-'], { cwd: work, input: bytes });
    return join(work, 'quickjs-' + version);
}
