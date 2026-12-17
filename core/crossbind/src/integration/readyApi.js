import { loadProject } from '../config/project.js';
import { loadAppHost } from '../utils/appProject.js';
import integrationApi from './api.js';

const config = await loadProject();
await loadAppHost(config.extensions);

export default () => integrationApi(config);
