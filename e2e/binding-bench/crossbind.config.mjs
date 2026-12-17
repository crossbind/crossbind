import { readFileSync } from 'node:fs';
import webp from '@crossbind/extension-webp/crossbind.extension.js';
import sqlite3 from '@crossbind/extension-sqlite3/crossbind.extension.js';
import app from '@crossbind/extension-app/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';
import { bufferOutputPreamble } from '@crossbind/extension-cpp/src/bufferOutputPreamble.js';
import benchProbe from './probe/crossbind.extension.js';

// The verification branch carries only the Windows fixture sources.
const probe = benchProbe();
const desktop = process.env.BENCH_APP === '1';
const sqlite = process.env.BENCH_SQLITE === '1';
// Only the opt-in local builds register the synchronous reader. The app
// exercises the remote reader with its ordinary pointer runtime.
const localPcm = !desktop && process.env.BENCH_LOCAL_PCM === '1';
const pcm = () => [
    readFileSync(new URL('./test/pcmKernel.hpp', import.meta.url), 'utf8'),
    readFileSync(new URL('./test/pcm.hpp', import.meta.url), 'utf8'),
];
const media = !desktop && process.env.BENCH_MEDIA === '1';
const reuse = media || (!desktop && process.env.BENCH_REUSE === '1');
const hostHeap = desktop && process.env.VITE_BENCH_HOST_HEAP === '1';
const pairs = desktop && process.env.BENCH_PAIRS === '1';
export default {
    general: { name: 'crossbind-binding-bench' },
    ...(desktop && { target: { runtimeEnv: 'app' }, dts: 'promise' }),
    extensions: [
        ...(desktop ? [app({
            name: 'Binding Bench', jobs: { workers: 2, maxOutstanding: 8, bufferBudgetBytes: 33554432 },
        }), { ...probe, app: { windows: probe.app.windows } }] : []),
        cpp(sqlite ? { paths: { header: ['src/native', 'test/sqlite'] } } : reuse ? {
            paths: { header: ['src/native', 'test/headers'] },
            swigPreamble: {
                'output.h': [
                    ...bufferOutputPreamble(),
                    ...(media ? [
                        '%insert("wrapper") %{',
                        ...pcm(),
                        readFileSync(new URL('./test/webp.hpp', import.meta.url), 'utf8'),
                        '%}',
                    ] : []),
                ],
                'bench.h': [
                    ...bufferOutputPreamble(),
                    '%insert("wrapper") %{',
                    ...(!media ? [readFileSync(new URL('./test/add-pairs.hpp', import.meta.url), 'utf8')] : []),
                    '#ifdef __EMSCRIPTEN__',
                    '#include <emscripten/heap.h>',
                    'EMSCRIPTEN_BINDINGS(BenchGrowth) { emscripten::function("benchHeapBytes", &emscripten_get_heap_size); }',
                    '#endif',
                    '%}',
                ],
            },
        } : hostHeap ? {
            swigPreamble: {
                'bench.h': [
                    '%insert("wrapper") %{',
                    readFileSync(new URL('./test/host-heap.hpp', import.meta.url), 'utf8'),
                    '%}',
                ],
            },
        } : localPcm || pairs ? {
            swigPreamble: {
                'bench.h': [
                    ...bufferOutputPreamble(),
                    '%insert("wrapper") %{',
                    ...(!pairs ? pcm() : []),
                    readFileSync(new URL(pairs ? './test/add-pairs.hpp' : './test/pcm-group.hpp', import.meta.url), 'utf8'),
                    '%}',
                ],
            },
        } : undefined),
        ...(media ? [webp()] : []),
        ...(sqlite ? [sqlite3()] : []),
    ],
    paths: { config: import.meta.url, base: '../..',
        output: desktop ? 'dist/app' : sqlite ? 'dist/sqlite' : media ? 'dist/media' : reuse ? 'dist/reuse' : 'dist' },
};
