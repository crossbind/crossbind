// All targets read the same SQLite rows. Keep row validation and joining
// the delivered strings outside the measured begin + page calls.
const sizes = [256, 4096];
const pages = [1, 16, 256, 4096];
const rounds = 8;
const now = () => performance.now();

export function expectedRows(count) {
    return Array.from({ length: count }, (_, i) => {
        const id = i + 1;
        return id + '\tGörev 🧩 ' + id + '\t' + (id * 17 % 997) + '\n';
    });
}

function validatePages(chunks, rows, limit) {
    for (let i = 0; i < chunks.length; ++i) {
        if (chunks[i] !== rows.slice(i * limit, (i + 1) * limit).join('')) throw Error('Wrong SQLite page');
    }
}

export async function measureSqlite(Query, remote) {
    const start = now();
    const created = new Query();
    const asyncConstructor = typeof created.then === 'function';
    const db = await created;
    const setupMs = now() - start;
    try {
        if (remote !== asyncConstructor) throw Error('Unexpected SQLite constructor');
        const version = await db.version();
        const series = [];
        for (const count of sizes) {
            const rows = expectedRows(count);
            const variants = pages.filter(page => page <= count).map(page => ({
                count, page, calls: count / page, samples: [],
            }));
            // Rotate the first page size. Every trial resets the statement.
            for (let round = -1; round < rounds; ++round) {
                for (let j = 0; j < variants.length; ++j) {
                    const v = variants[(j + round + 1) % variants.length];
                    const chunks = new Array(v.calls);
                    const begin = now();
                    if (remote) {
                        await db.begin(count);
                        for (let i = 0; i < chunks.length; ++i) chunks[i] = await db.read(v.page);
                    } else {
                        db.begin(count);
                        for (let i = 0; i < chunks.length; ++i) chunks[i] = db.read(v.page);
                    }
                    const elapsedMs = now() - begin;
                    const workUs = await db.workUs();
                    validatePages(chunks, rows, v.page);
                    if (round >= 0) v.samples.push({ elapsedMs, workUs });
                }
            }
            series.push(...variants);
        }
        const result = { version, remote, setupMs, series };
        checkSqlite(result, remote);
        return result;
    } finally {
        await db.delete();
    }
}

export function checkSqlite(report, remote) {
    const valid = n => Number.isFinite(n) && n >= 0;
    if (!report || report.remote !== remote || !/^\d+\.\d+\.\d+$/.test(report.version) ||
        !valid(report.setupMs) || !Array.isArray(report.series)) throw Error('Invalid SQLite report');
    let index = 0;
    for (const count of sizes) for (const page of pages) {
        if (page > count) continue;
        const v = report.series[index++];
        if (v?.count !== count || v.page !== page || v.calls !== count / page ||
            !Array.isArray(v.samples) || v.samples.length !== rounds) throw Error('Incomplete SQLite series');
        for (const sample of v.samples) {
            if (!valid(sample?.elapsedMs) || !valid(sample.workUs)) throw Error('Invalid SQLite time');
        }
    }
    if (index !== report.series.length) throw Error('Unexpected SQLite series');
}
