import state from '../state/index.js';
import { loadAppHost } from '../utils/appProject.js';
import integrationApi from './api.js';

// The api once the role of the project's app host has loaded, which it reads without waiting: what ready() gives, and what
// a tool's worker makes of its own. The role's modules import api.js, so api.js cannot wait for them itself.
await loadAppHost(state.config.extensions);

export default integrationApi;
