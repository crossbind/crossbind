import app from '@crossbind/extension-app';
import nativeUI from '@crossbind/extension-native-ui';
import calendar from './calendar/index.js';
import accessibilityProbe from './probes/accessibility/index.js';
import jobProbe from './probes/jobs/index.js';

const workers = Number(process.env.VITE_TEST_JOB_WORKERS ?? 2);
const bufferBudgetBytes = Number(process.env.VITE_TEST_JOB_MIB ?? 32) * 1024 * 1024;

export default {
    name: 'crossbind-e2e-native-ui',
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    without: ['dmg', 'deb', 'zip', 'tar-gz', 'nsis'],
    extensions: [
        app({
            name: 'Native UI',
            window: { backgroundColor: '#ffffff' },
            jobs: { workers, maxOutstanding: workers + 2, bufferBudgetBytes },
        }),
        nativeUI(), calendar(), accessibilityProbe(), jobProbe(),
    ],
};
