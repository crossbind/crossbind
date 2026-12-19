import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import crossbind from 'crossbind';

const app = process.env.BENCH_APP === '1';
const localBindings = {
    name: 'bench-local-wasm',
    buildStart() {
        for (const name of ['crossbind.js', 'crossbind.wasm']) {
            this.emitFile({ type: 'asset', fileName: 'local/' + name,
                source: readFileSync(new URL('./dist/web/' + name, import.meta.url)) });
        }
    },
};

export default defineConfig({
    define: { 'import.meta.env.BENCH_APP': JSON.stringify(app) },
    plugins: [app && localBindings, crossbind()],
    build: { outDir: app ? 'dist/host-page' : 'dist/web' },
});
