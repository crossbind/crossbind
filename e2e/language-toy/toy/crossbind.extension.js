import language from './language.js';

// toy, a made-up language of int functions, as a project lists an extension of its own folder: crossbind knows nothing
// of it.
export default function toy() {
    return {
        name: 'toy',
        contract: 11,
        root: import.meta.dirname,
        language,
    };
}
