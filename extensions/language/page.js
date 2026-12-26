import { invoke } from '@crossbind/core-app-page';
import { matchedLanguage } from './match.js';

const ONE_LANGUAGE = 'crossbind: this app lists no languages: app({ languages }) in crossbind.config.js gives it those its page has, as [\'en\', \'tr\'].';
// Windows and Linux have no setting of one app's language, so the page keeps the choice there.
const KEPT = 'crossbind.language';

async function ofLanguage(name, options) {
    try {
        return await invoke(name, options);
    } catch (error) {
        throw error?.message === `crossbind: an app has no function ${name}` ? new Error(ONE_LANGUAGE) : error;
    }
}

function stateOf({ languages, preferred, chosen }) {
    const own = preferred ? chosen : localStorage.getItem(KEPT);
    const named = own ? matchedLanguage(languages, [own]) : null;
    return { current: named ?? matchedLanguage(languages, preferred ?? [...navigator.languages]) ?? languages[0], chosen: named, languages };
}

export const language = {
    read: async () => stateOf(await ofLanguage('language.read')),
    choose: async (code) => {
        const setting = await ofLanguage('language.choose', { language: code });
        if (!setting.preferred && code === null) localStorage.removeItem(KEPT);
        else if (!setting.preferred) localStorage.setItem(KEPT, code);
        return stateOf(setting);
    },
};
