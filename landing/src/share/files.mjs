import { readFileSync } from 'node:fs';

export function shareFiles() {
    const files = new Map();
    for (const name of ['index.html', 'share.js', 'share.css', 'access.js']) {
        files.set('/share/' + name, readFileSync(new URL(name, import.meta.url), 'utf8'));
    }
    files.set('/share/snapshotFiles.js', readFileSync(new URL('../../../core/account/snapshotFiles.js', import.meta.url), 'utf8'));
    return files;
}
