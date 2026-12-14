import rust from './crossbind.extension.js';

export default function extension(options) {
    return { ...rust(options), contract: 13 };
}
