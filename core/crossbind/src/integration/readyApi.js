import state from '../state/index.js';
import { loadAppHost } from '../utils/appProject.js';
import integrationApi from './api.js';

// The host can supply native includes and license rows to the build and its workers.
await loadAppHost(state.config.extensions);

export default integrationApi;
