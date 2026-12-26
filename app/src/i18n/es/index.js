import tutorial from '@crossbind/learn/src/i18n/es/tutorial/index.js';
import packages from '@crossbind/learn/src/i18n/es/playground-packages.js';
import service from '@crossbind/learn/src/i18n/es/playground-service.js';
import runner from '@crossbind/learn/src/i18n/es/runner.js';
import samples from '@crossbind/learn/src/i18n/es/samples.js';
import app from './app.js';
import device from './device.js';
import native from './native.js';

export default Object.assign({}, ...Object.values(tutorial), packages, service, runner, samples, app, device, native);
