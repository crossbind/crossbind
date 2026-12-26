import tutorial from '@crossbind/learn/src/i18n/pt-BR/tutorial/index.js';
import packages from '@crossbind/learn/src/i18n/pt-BR/playground-packages.js';
import service from '@crossbind/learn/src/i18n/pt-BR/playground-service.js';
import runner from '@crossbind/learn/src/i18n/pt-BR/runner.js';
import samples from '@crossbind/learn/src/i18n/pt-BR/samples.js';
import app from './app.js';
import device from './device.js';
import native from './native.js';

export default Object.assign({}, ...Object.values(tutorial), packages, service, runner, samples, app, device, native);
