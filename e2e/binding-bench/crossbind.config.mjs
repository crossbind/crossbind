import { readFileSync } from 'node:fs';
import webp from '@crossbind/extension-webp';
import sqlite3 from '@crossbind/extension-sqlite3';
import app from '@crossbind/extension-app';
import cpp from '@crossbind/extension-cpp';
import { bufferOutputPreamble } from '@crossbind/extension-cpp/src/bufferOutputPreamble.js';
import benchProbe from './probe/index.js';

const browser = process.env.BENCH_WEB === '1';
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
    name: 'crossbind-binding-bench',
    output: desktop ? 'app' : browser ? 'browser' : process.env.BENCH_WASM ? 'node' : 'node-addon',
    platforms: [!desktop && (browser || process.env.BENCH_WASM) ? 'wasm' : 'host'],
    ...(desktop && { without: ['dmg', 'deb', 'zip', 'tar-gz', 'nsis'] }),
    extensions: [
        ...(desktop ? [app({
            name: 'Binding Bench', jobs: { workers: 2, maxOutstanding: 8, bufferBudgetBytes: 33554432 },
        }), benchProbe()] : []),
        cpp(sqlite ? { headerDir: ['src/native', 'test/sqlite'] } : reuse ? {
            headerDir: ['src/native', 'test/headers'],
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
    outDir: desktop ? 'release' : browser ? 'dist/web' : sqlite ? 'dist/sqlite' : media ? 'dist/media' : reuse ? 'dist/reuse' : 'dist',
};
