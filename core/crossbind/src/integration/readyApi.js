import { loadBundlerProject } from '../config/project.js';
import { loadAppHost } from '../utils/appProject.js';
import integrationApi from './api.js';

// This module's own address says what the tool bundles for beside its page, in the tool's process and its workers alike.
const { page, beside } = await loadBundlerProject(new URL(import.meta.url).searchParams.getAll('platform'));
await loadAppHost(page.extensions);

export default () => integrationApi(page, beside);
