import lerc from '@crossbind/port-lerc/crossbind.extension.js';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    general: { name: 'lercdirect' },
    extensions: [lerc()],
    paths: { config: import.meta.url },
};
