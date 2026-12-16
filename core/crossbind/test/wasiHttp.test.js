import { fileURLToPath } from 'node:url';
import upath from 'upath';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { stageWasiHttpLink, wasiHttpFiles } from '@crossbind/extension-wasi-http/http';

describe('wasi http runtime', () => {
    let work;

    beforeEach(() => {
        work = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-wasi-http-'));
    });

    afterEach(() => {
        fs.rmSync(work, { recursive: true, force: true });
    });

    test('ships every file an http link needs', () => {
        for (const file of wasiHttpFiles()) {
            expect(fs.existsSync(file), file).toBe(true);
        }
    });

    test('the link compiles the handler as C++ and the generated bindings as C, into a reactor with a 1 MiB stack', () => {
        const dir = `${work}/http`;
        expect(stageWasiHttpLink(dir)).toEqual([
            `-I${dir}/include`,
            `-I${dir}/bindings`,
            `${dir}/handler.cpp`,
            '-x', 'c', `${dir}/bindings/crossbind_http.c`, '-x', 'none',
            `${dir}/bindings/crossbind_http_component_type.o`,
            '-mexec-model=reactor',
            '-Wl,-z,stack-size=1048576',
        ]);
        for (const file of wasiHttpFiles()) {
            const staged = `${dir}/${upath.relative(fileURLToPath(new URL('./http', import.meta.resolve('@crossbind/extension-wasi-http'))), file)}`;
            expect(fs.readFileSync(staged)).toEqual(fs.readFileSync(file));
        }
    });
});
