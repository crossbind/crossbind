// Keep the probe in a classic ES5 script. Older TVs must be able to display the diagnostic.
(function () {
    'use strict';

    function loadBindings() {
        var status = byId('features');
        var script = document.createElement('script');
        script.src = './native.js';
        script.onerror = function () { status.textContent += ' · Failed to load native.js'; };
        script.onload = function () {
            var encoded = window.tvWasm;
            delete window.tvWasm;
            return Promise.resolve().then(function () {
                if (!encoded || !window.Crossbind || typeof window.Crossbind.initNative !== 'function') {
                    throw new Error('Incomplete native.js');
                }
                var bytes = Uint8Array.from(atob(encoded), function (c) { return c.charCodeAt(0); });
                return WebAssembly.compile(bytes);
            }).then(function (wasm) {
                return window.Crossbind.initNative({
                    useWorker: false, fs: { opfs: false }, getWasmFunction: function () { return wasm; },
                });
            }).then(function (native) {
                var cpp = native.cppHalf(84);
                var rust = native.rustHalf(84);
                if (cpp !== 42 || rust !== 42) throw new Error('Expected 42 from C++ and Rust');
                status.textContent += ' · C++ ' + cpp + ' · Rust ' + rust;
            }).catch(function (error) { status.textContent += ' · Native check failed: ' + (error && error.message || error); });
        };
        document.body.appendChild(script);
    }

    function features() {
        if (typeof WebAssembly === 'undefined' || !WebAssembly.validate) return 'WebAssembly is unavailable.';
        // Two independent () -> () modules. Validate before requesting any crossbind payload.
        var module = [0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0];
        // i32.const 0, i8x16.splat, drop
        var simd = WebAssembly.validate(new Uint8Array(module.concat([10, 9, 1, 7, 0, 65, 0, 253, 15, 26, 11])));
        // Declare a tag with the same signature and throw it.
        var exceptions = WebAssembly.validate(new Uint8Array(module.concat([13, 3, 1, 0, 0, 10, 6, 1, 4, 0, 8, 0, 11])));
        if (simd && exceptions && document.currentScript && document.currentScript.hasAttribute('data-native')) {
            if (typeof Promise === 'undefined' || !WebAssembly.compile || typeof atob !== 'function') {
                return 'The offline native loader is unavailable.';
            }
            loadBindings();
        }
        return 'WebAssembly SIMD ' + (simd ? 'available' : 'unavailable') +
            ' · Exceptions ' + (exceptions ? 'available' : 'unavailable');
    }

    function byId(id) { return document.getElementById(id); }
    byId('features').textContent = features();
    var menu = byId('menu');
    var details = byId('details');
    var back = byId('back');
    var selected = 0;
    var films = [
        { title: 'Last Ferry', description: 'Two old friends cross the strait at dusk. · 18 min' },
        { title: 'The Kiln', description: 'A potter prepares for the first firing of spring. · 24 min' },
        { title: 'Night Shift', description: 'A baker starts work as the city falls asleep. · 12 min' },
        { title: 'First Light', description: 'A mountain refuge opens after the winter thaw. · 32 min' },
    ];
    var buttons = films.map(function (film, index) {
        var button = document.createElement('button');
        button.textContent = film.title;
        button.onfocus = function () { selected = index; };
        button.onclick = function () {
            selected = index;
            byId('title').textContent = film.title;
            byId('description').textContent = film.description;
            menu.hidden = true;
            details.hidden = false;
            back.focus();
        };
        byId('films').appendChild(button);
        return button;
    });
    back.onclick = function () {
        details.hidden = true;
        menu.hidden = false;
        buttons[selected].focus();
    };

    // Tizen Return and webOS Back (with disableBackHistoryAPI) may only have numeric codes.
    var keys = { 13: 'Enter', 37: 'ArrowLeft', 38: 'ArrowUp', 39: 'ArrowRight', 40: 'ArrowDown', 461: 'Back', 10009: 'Back' };
    document.addEventListener('keydown', function (event) {
        var key = keys[event.keyCode] || event.key;
        if (key === 'Escape' || key === 'Back' || key === 'BrowserBack' || key === 'Backspace') {
            if (details.hidden) return; // Leave exit handling to the host.
            back.click();
        } else if (key === 'Enter') {
            if (!event.repeat) (details.hidden ? buttons[selected] : back).click();
        } else if (!menu.hidden && /^Arrow(Left|Right|Up|Down)$/.test(key)) {
            var column = selected % 2;
            var row = selected - column;
            var next = { ArrowLeft: row, ArrowRight: row + 1, ArrowUp: column, ArrowDown: column + 2 };
            selected = next[key];
            buttons[selected].focus();
        } else return;
        event.preventDefault();
    });

    function restoreFocus() {
        if (!document.hidden) (details.hidden ? buttons[selected] : back).focus();
    }
    document.addEventListener('visibilitychange', restoreFocus);
    restoreFocus();
})();
