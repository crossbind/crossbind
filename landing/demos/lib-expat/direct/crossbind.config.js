import expat from '@crossbind/port-expat/crossbind.extension.js';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    general: { name: 'expatdirect' },
    extensions: [expat()],
    paths: { config: import.meta.url },
};
