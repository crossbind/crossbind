import tutorial from '@crossbind/learn/src/i18n/de/tutorial/index.js';
import packages from '@crossbind/learn/src/i18n/de/playground-packages.js';
import service from '@crossbind/learn/src/i18n/de/playground-service.js';
import runner from '@crossbind/learn/src/i18n/de/runner.js';
import samples from '@crossbind/learn/src/i18n/de/samples.js';
import app from './app.js';
import device from './device.js';
import native from './native.js';

export default Object.assign({}, ...Object.values(tutorial), packages, service, runner, samples, app, device, native);
