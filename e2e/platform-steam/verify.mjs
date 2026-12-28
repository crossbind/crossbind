// node verify.mjs path/to/app_build_1000.vdf [--report trusted.json] [--sha256 trusted-report-digest]
// --inventory prints a new reference to stdout. Verification never refreshes an existing reference.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { dirname, join } from 'node:path';
import { isDeepStrictEqual, parseArgs } from 'node:util';
import { readInventory } from './inventory.mjs';

export async function verifyDepots(script, { report, sha256 } = {}) {
    if (report === undefined) {
        const output = join(dirname(script), 'output');
        if (!fs.lstatSync(dirname(script)).isDirectory() || !fs.lstatSync(output, { throwIfNoEntry: false })?.isDirectory()) {
            throw new Error('Missing Steam preview output directory.');
        }
        report = join(output, 'preview.json');
    }
    const stat = fs.lstatSync(report, { throwIfNoEntry: false });
    if (!stat?.isFile() || stat.size > (32 << 20)) throw new Error('Expected a regular Steam inventory up to 32 MiB.');
    const data = fs.readFileSync(report);
    const digest = createHash('sha256').update(data).digest('hex');
    if (sha256 !== undefined && sha256 !== digest) throw new Error('Steam inventory SHA-256 mismatch.');
    let expected;
    try {
        expected = JSON.parse(data);
    } catch {
        throw new Error('Invalid Steam inventory JSON.');
    }
    // Only the validated VDF selects directories. A report never supplies a path to open.
    const actual = await readInventory(script);
    if (!isDeepStrictEqual(actual, expected)) {
        for (const depot of actual.depots) {
            const previous = Array.isArray(expected?.depots) && expected.depots.find(item => item?.depotId === depot.depotId);
            if (!previous || previous.target !== depot.target || !Array.isArray(previous.files)) {
                throw new Error('Steam inventory does not match the depot mapping for ' + depot.target);
            }
            if (previous.files.length !== depot.files.length) throw new Error('Steam file count changed for ' + depot.target);
            const changed = depot.files.find((file, i) => !isDeepStrictEqual(file, previous.files[i]));
            if (changed) throw new Error('Steam file mismatch at ' + depot.target + '/' + changed.name);
        }
        throw new Error('Steam app or inventory metadata mismatch.');
    }
    const files = actual.depots.flatMap(depot => depot.files);
    return {
        appId: actual.appId, depots: actual.depots.length, files: files.length,
        bytes: files.reduce((sum, file) => sum + file.bytes, 0), sha256: digest,
    };
}

if (import.meta.main) {
    try {
        const { values, positionals } = parseArgs({ allowPositionals: true, options: {
            report: { type: 'string' }, sha256: { type: 'string' }, inventory: { type: 'boolean' },
        } });
        if (positionals.length !== 1 || values.report === '' || (values.inventory && Object.keys(values).length !== 1)) {
            throw new Error('Pass one preview VDF and either --inventory or optional --report and --sha256 checks.');
        }
        const [script] = positionals;
        const result = values.inventory ? await readInventory(script) : await verifyDepots(script, values);
        console.log(JSON.stringify(result, null, 2));
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}
