// The standalone Hermes harness evaluates this twice. Capture the exact JSI
// invoker as it is registered, then compare it to the public wrapper after boot.
(function (scope) {
    if (!scope.__benchRegister) {
        const register = scope.__embind_register_function;
        scope.__benchRegister = register;
        scope.__embind_register_function = function (name, count, types, signature, invoker, fn, async) {
            if (name === 'benchAdd') {
                if (count !== 3 || async || scope.__benchInvoker) throw Error('Unexpected benchAdd registration');
                scope.__benchInvoker = invoker;
            }
            return register(name, count, types, signature, invoker, fn, async);
        };
        return;
    }
    scope.__embind_register_function = scope.__benchRegister;
    const raw = scope.__benchInvoker;
    if (typeof raw !== 'function') throw Error('Missing benchAdd invoker');
    function guarded(a, b) {
        scope.__crossbindParkedError = null;
        const result = raw(a, b);
        const failure = scope.__crossbindParkedError;
        if (failure) {
            scope.__crossbindParkedError = null;
            throw failure;
        }
        return result;
    }

    // Keep these bodies independent. Calling guarded() from another layer
    // would also measure the extra JS function call.
    const wrapper = scope.Module.benchAdd;
    function arity(a, b) {
        if (arguments.length !== 2) throw Error('Unexpected argument count');
        scope.__crossbindParkedError = null;
        const result = raw(a, b);
        if (scope.__crossbindParkedError) throw scope.__crossbindParkedError;
        return result;
    }
    function checked(a, b) {
        if (arguments.length !== 2 || typeof a !== 'number' || !(a >= -2147483648) ||
            typeof b !== 'number' || !(b >= -2147483648)) return wrapper.apply(this, arguments);
        scope.__crossbindParkedError = null;
        const result = raw(a, b);
        if (scope.__crossbindParkedError) throw scope.__crossbindParkedError;
        return result;
    }

    // Only known valid, bounded integer inputs. Raw paths are benchmarks,
    // not replacements for public argument conversion or exception handling.
    const calls = {
        js: (a, b) => a + b,
        jsi: scope.__benchAdd,
        invoker: raw,
        guarded,
        arity,
        checked,
        wrapper,
    };
    const names = Object.keys(calls);
    const timings = {};
    const count = 8192;
    const now = scope.__benchClock;
    for (const key of names) {
        if (calls[key](17, 25) !== 42 || calls[key](-19, 3) !== -16) throw Error('Invalid ' + key);
        timings[key] = { samples: [], batch: count };
    }
    for (let round = -5; round < 30; ++round) {
        for (let offset = 0; offset < names.length; ++offset) {
            const key = names[(offset + round + names.length) % names.length];
            const call = calls[key];
            const b = round + 13;
            let sum = 0;
            const start = now();
            for (let i = 0; i < count; ++i) sum += call(i, b);
            const elapsed = now() - start;
            if (sum !== count * (count - 1 + 2 * b) / 2 || scope.__crossbindParkedError) throw Error('Wrong ' + key);
            if (round >= 0) timings[key].samples.push(1000 * elapsed / count);
        }
    }
    for (const key of names) {
        const sorted = timings[key].samples.slice().sort((a, b) => a - b);
        timings[key].p50 = sorted[14];
        timings[key].p95 = sorted[28];
    }
    scope.__benchReport = JSON.stringify({ mode: 'sync', timings });
})(globalThis);
