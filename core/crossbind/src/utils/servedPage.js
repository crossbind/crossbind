import fs from 'node:fs';

// Where a dev run of a tool with no dev server of its own wrote the page, which crossbind's own session serves. The
// tool's plugin records it in the file the session names in CROSSBIND_APP_DEV_PAGE, as the tool's process is not
// crossbind's; a run with no session to tell records nothing.
export function recordServedPage(dir) {
    const file = process.env.CROSSBIND_APP_DEV_PAGE;
    if (file) fs.writeFileSync(file, JSON.stringify({ dir }));
}

// The folder a dev run recorded in the file, or null, taken as it is read: each build that ends well records its own,
// and one that records none is no build of crossbind()'s.
export function takeServedPageDir(file) {
    try {
        return JSON.parse(fs.readFileSync(file, 'utf8')).dir;
    } catch {
        return null;
    } finally {
        fs.rmSync(file, { force: true });
    }
}
