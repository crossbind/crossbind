// The milliseconds that 100,000 calls of `greet` take, several times over.
const CALLS = 100_000;
const [WARMUP, RUNS] = [2, 5];
const LETTERS = CALLS * 'Hello, crossbind!'.length;

async function timeOf(callAll) {
    const times = [];
    for (let run = 0; run < WARMUP + RUNS; run++) {
        const started = performance.now();
        const letters = await callAll();
        const ms = performance.now() - started;
        if (letters !== LETTERS) throw new Error(`${CALLS} calls answered ${letters} letters, not ${LETTERS}`);
        if (run >= WARMUP) times.push(Math.round(ms * 100) / 100);
    }
    return times;
}

export const timeCalls = (greet) => timeOf(() => {
    let letters = 0;
    for (let i = 0; i < CALLS; i++) letters += greet('crossbind').length;
    return letters;
});

// A function that answers with a promise is waited for each time.
export const timeAsyncCalls = (greet) => timeOf(async () => {
    let letters = 0;
    for (let i = 0; i < CALLS; i++) letters += (await greet('crossbind')).length;
    return letters;
});
