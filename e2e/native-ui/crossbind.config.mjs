import app from '@crossbind/extension-app/crossbind.extension.js';
import nativeUI from '@crossbind/extension-native-ui/crossbind.extension.js';
// The verification branch carries only the Windows fixture sources.
function windowsOnly(extension) {
    return { ...extension, app: { windows: extension.app.windows } };
}
import accessibilityProbe from './probes/accessibility/crossbind.extension.js';
import jobProbe from './probes/jobs/crossbind.extension.js';

const workers = Number(process.env.VITE_TEST_JOB_WORKERS ?? 2);
const bufferBudgetBytes = Number(process.env.VITE_TEST_JOB_MIB ?? 32) * 1024 * 1024;

export default {
    general: { name: 'crossbind-e2e-native-ui' },
    target: { runtimeEnv: 'app' },
    extensions: [
        app({
            name: 'Native UI',
            window: { backgroundColor: '#ffffff' },
            jobs: { workers, maxOutstanding: workers + 2, bufferBudgetBytes },
        }),
        ...[nativeUI(), accessibilityProbe(), jobProbe()].map(windowsOnly),
    ],
    paths: { config: import.meta.url, base: '../..' },
};
