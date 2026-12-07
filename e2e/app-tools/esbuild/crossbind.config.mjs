import app from '@crossbind/extension-app/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// The e2e's hold of a host's build, on the build's own path: while APP_TOOLS_HOLD names a file that is there, a library's
// build waits, its wait marked beside the file. A command with no program runs its first parameter on this Mac for a
// macOS or an iOS host, and in the android-app image for an Android one, which finds the hold in the project at its own
// path; one with a program would run in the toolchain's image.
const HOLD = process.env.APP_TOOLS_HOLD;
const HOLDING = 'if [ -e "$0" ]; then touch "$0.waiting"; while [ -e "$0" ]; do sleep 0.1; done; rm -f "$0.waiting"; fi';

export default {
    general: {
        name: 'crossbind-e2e-app-esbuild',
    },
    target: {
        runtimeEnv: 'app',
    },
    build: {
        beforeRun: () => (HOLD ? [{ program: null, parameters: ['sh', '-c', HOLDING, HOLD] }] : []),
    },
    extensions: [
        // The command crossbind app build runs, as no integration finds esbuild's or Bun's script by a config file.
        app({
            build: ['node', 'build.mjs'],
        }),
        cpp(),
    ],
    paths: {
        config: import.meta.url,
        base: '../../..',
    },
};
