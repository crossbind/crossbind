import { DEFAULT_LANGUAGE, LANGUAGES } from '@crossbind/learn/src/i18n/languages.js';
import ar from './src/i18n/ar/system.js';
import de from './src/i18n/de/system.js';
import es from './src/i18n/es/system.js';
import fr from './src/i18n/fr/system.js';
import id from './src/i18n/id/system.js';
import it from './src/i18n/it/system.js';
import ja from './src/i18n/ja/system.js';
import ko from './src/i18n/ko/system.js';
import pl from './src/i18n/pl/system.js';
import ptBR from './src/i18n/pt-BR/system.js';
import ru from './src/i18n/ru/system.js';
import tr from './src/i18n/tr/system.js';
import vi from './src/i18n/vi/system.js';
import zhCN from './src/i18n/zh-CN/system.js';
import zhTW from './src/i18n/zh-TW/system.js';

// What the system shows before the app uses a device or reaches the local network, which the build writes into the app:
// each text in every language of the app's, as crossbind.config.js takes it.
export const SYSTEM_TEXTS = Object.freeze({
    camera: 'Learn’s camera step takes one picture, and a project you open in crossbind Lab may use the camera. crossbind Lab asks you first.',
    microphone: 'A project you open in crossbind Lab may use the microphone. crossbind Lab asks you again for each project.',
    location: 'A project you open in crossbind Lab may use your location. crossbind Lab asks you again for each project.',
    localNetwork: 'crossbind Lab connects to your computer over the local network to open your project.',
});

export const CODES = LANGUAGES.map(({ code }) => code);

const catalogs = {
    ar, de, es, fr, id, it, ja, ko, pl, 'pt-BR': ptBR, ru, tr, vi, 'zh-CN': zhCN, 'zh-TW': zhTW,
};

export const systemText = (name) => {
    const english = SYSTEM_TEXTS[name];
    return Object.fromEntries(CODES.map((code) => [code, code === DEFAULT_LANGUAGE ? english : catalogs[code][english]]));
};
