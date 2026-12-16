// The e2e's hold of a page's build: while the file APP_TOOLS_PAGE_HOLD names is there, the build waits, its wait marked
// beside the file.
import fs from 'node:fs';

const POLL_MS = 100;

export default async function pageHold() {
    const hold = process.env.APP_TOOLS_PAGE_HOLD;
    if (!hold || !fs.existsSync(hold)) return;
    fs.writeFileSync(`${hold}.waiting`, '');
    while (fs.existsSync(hold)) {
        await new Promise((resolve) => {
            setTimeout(resolve, POLL_MS);
        });
    }
    fs.rmSync(`${hold}.waiting`, { force: true });
}

// Only the native build waits. The page server must keep answering requests.
export function hostHold() {
    const hold = process.env.APP_TOOLS_HOLD;
    if (hold && fs.existsSync(hold)) {
        fs.writeFileSync(`${hold}.waiting`, '');
        const timer = new Int32Array(new SharedArrayBuffer(4));
        while (fs.existsSync(hold)) Atomics.wait(timer, 0, 0, POLL_MS);
        fs.rmSync(`${hold}.waiting`, { force: true });
    }
    return [];
}
