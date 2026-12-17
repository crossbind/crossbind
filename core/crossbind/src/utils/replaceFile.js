import fs from 'node:fs';
import path from 'node:path';

// macOS keeps the code signature of a loaded binary per inode: a rebuilt addon or command copied over
// one that already ran gets the next process that loads it killed. A new file gets a new inode.
export default function replaceFile(source, destination) {
    // Stage beside the destination so a failed copy leaves the running version intact.
    const stage = fs.mkdtempSync(path.join(path.dirname(destination), '.crossbind-file-'));
    const file = path.join(stage, 'new');
    try {
        fs.copyFileSync(source, file);
        fs.renameSync(file, destination);
    } finally {
        fs.rmSync(stage, { recursive: true, force: true });
    }
}
