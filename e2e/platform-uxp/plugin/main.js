const { entrypoints } = require('uxp');
const check = require('./check.js');

entrypoints.setup({
    commands: {
        checkNative() {
            const result = check(require('crossbind.uxpaddon'));
            console.log('Crossbind C++ and Rust', result);
        },
    },
});
