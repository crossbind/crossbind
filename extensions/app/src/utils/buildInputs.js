import { createHash } from 'node:crypto';
import fs from 'node:fs';

export const EXEC_MAX_BUFFER = 512 * 1024 * 1024;
export const getContentHash = bytes => createHash('sha256').update(bytes).digest('hex');

export function getFilesFingerprint(files) {
    return getContentHash(files.map(file => file + ':' + (fs.existsSync(file) ? getContentHash(fs.readFileSync(file)) : 'missing'))
        .sort().join('\n'));
}

const SUPPRESSED_WARN_CODES = new Set([
    'MISSING_GLOBAL_NAME',
    'MISSING_NODE_BUILTINS',
    'MIXED_EXPORTS',
]);

export function suppressNodeBuiltinWarnings(warning, defaultHandler) {
    if (SUPPRESSED_WARN_CODES.has(warning.code)) return;
    if (warning.code === 'UNRESOLVED_IMPORT' && /^node:/.test(warning.exporter || warning.source || warning.id || '')) return;
    defaultHandler(warning);
}
