import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, test } from 'node:test';
import { compile, hasCompiler, run } from './compile.js';

describe("the updater's native code", { concurrency: true, skip: hasCompiler() ? false : 'requires a C++20 compiler' }, () => {
    const cases = {
        'page-rules': { says: 'no order of events breaks the rules, and the walk finds each fault', sources: ['page_rules', 'version'] },
        'page-keeper': { says: 'an update stays once its page is ready, and goes when it is not', sources: ['page_keeper', 'page_rules', 'version'] },
    };
    for (const [name, { says, sources }] of Object.entries(cases)) {
        test(says, async (t) => {
            const work = fs.mkdtempSync(path.join(os.tmpdir(), `crossbind-${name}-`));
            t.after(() => fs.rmSync(work, { recursive: true, force: true }));
            const { stdout } = await run(await compile(name, sources, work), [path.join(work, 'data')]);
            t.diagnostic(stdout.trim());
        });
    }
});
