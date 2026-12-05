import { describe, test, expect } from 'vitest';
import { extensionLines } from '../src/actions/doctor.js';

const API = Object.freeze({ project: { root: '/app', name: 'demo' } });
const linesOf = (doctor) => extensionLines({ name: 'acme', doctor }, API);

describe("an extension's doctor", () => {
    test('gives lines that crossbind doctor shows under its name, each at its level', async () => {
        const lines = await linesOf(async (api) => [{ ok: `ready for ${api.project.name}` }, { warn: 'crossbind: slow' }, { fail: 'no acme-tool' }]);
        expect(lines).toEqual([
            { level: 'ok', text: 'acme: ready for demo' },
            { level: 'warn', text: 'acme: slow' },
            { level: 'fail', text: 'acme: no acme-tool' },
        ]);
        expect(await linesOf(() => undefined)).toEqual([]);
    });

    test('that throws, or gives what is no line, is a problem of its own', async () => {
        expect(await linesOf(() => { throw new Error('crossbind: broke'); })).toEqual([{ level: 'fail', text: "acme's doctor failed: broke" }]);
        const notLines = "acme's doctor gives no list of lines, as [{ ok: 'text' }, { warn: 'text' }, { fail: 'text' }] are.";
        for (const given of [{ ok: 'one' }, [{ ok: 'one', warn: 'two' }], [{ info: 'one' }], [{ ok: 1 }], ['ok']]) {
            expect(await linesOf(() => given)).toEqual([{ level: 'fail', text: notLines }]);
        }
    });
});
