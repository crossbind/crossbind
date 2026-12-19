import languageApi from '../src/utils/languageApi.js';
import { connect } from '../../../extensions/cpp/src/services.js';

const CONFIG = { paths: { native: [] } };

// C++'s code takes crossbind's services as a project's state loads; a test that loads none connects them, with the
// config it builds with.
export default function connectCpp(config = () => CONFIG) {
    connect(languageApi({ config }));
}

// A test that mocks the state connects them as the state would, to its mock and to the steps of the core it mocks or
// keeps, each from the modules as they are now: after vi.resetModules, the fresh ones C++'s code then imports.
export async function connectCppToState() {
    // Each read as it is used: a mock that leaves a member out stops at a read of it.
    const state = await import('./projectFixture.js');
    const run = await import('../src/actions/run.js');
    const dependFile = await import('../src/integration/getDependFilePath.js');
    const nativeImport = await import('../src/integration/resolveNativeImport.js');
    const services = await import('../../../extensions/cpp/src/services.js');
    const { default: api } = await import('../src/utils/languageApi.js');
    services.connect(api({
        config: () => state.default.config,
        targets: () => state.default.targets,
        cache: () => state.default.cache,
        saveCache: () => state.saveCache(),
        steps: {
            getDependFilePath: (...args) => dependFile.default(state.default.config, ...args),
            resolveNativeImport: (...args) => nativeImport.default(state.default.config, ...args),
            run: (...args) => run.default(state.default.config, ...args),
            cxxPreprocessorFor: (...args) => run.cxxPreprocessorFor(state.default.config, ...args),
        },
    }));
}
