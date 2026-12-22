// The waits of the app's own run in its page (e2e/page.js): plain logic, so Node tests it.
export const POLL_MS = 50;

export const sleep = (ms) => new Promise((done) => {
    setTimeout(done, ms);
});
// What `read` gives once it gives something, or after `ms` of polls: their time, not the clock's, which runs on while
// CI's Simulator stands still, at times for over a minute.
export async function pollFor(read, ms, every = POLL_MS) {
    for (let waited = 0; ; waited += every) {
        const found = await read();
        if (found || waited >= ms) return found;
        await sleep(every);
    }
}
export async function waitFor(test, ms, what) {
    const found = await pollFor(test, ms);
    if (!found) throw new Error(`${what} did not come in ${ms / 1000} s`);
    return found;
}
