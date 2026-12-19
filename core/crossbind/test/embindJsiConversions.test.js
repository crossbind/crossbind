import fs from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { describe, test, expect } from 'vitest';

// React Native converts arguments and fields in embind-jsi's JavaScript runtime. It takes what the wasm glue takes
// after embindArgumentGuards: an enum member as an integer, a number as an enum, a one-letter string as a char.
const runtime = fileURLToPath(new URL('../../embind-jsi/js/embind.js', import.meta.url));

function registerTypes() {
    const context = vm.createContext({ console });
    context.globalThis = context;
    vm.runInContext(fs.readFileSync(runtime, 'utf8').replace(/^export default .*$/m, ''), context);
    context.__embind_register_integer('int', 'int', 4, -2147483648, 2147483647);
    context.__embind_register_integer('char', 'char', 1, -128, 127);
    context.__embind_register_integer('byte', 'unsigned char', 1, 0, 255);
    context.__embind_register_integer('uint', 'unsigned int', 4, 0, 4294967295);
    context.__embind_register_enum('hint', 'Hint', 4, false);
    const types = vm.runInContext('registeredTypes', context);
    return (id, value) => types[id].toWireType([], value);
}

// The wasm runtime takes a vector class by name, which is all code written for its worker can pass.
test('embind-jsi toVector takes a vector class or its name', () => {
    const context = vm.createContext({ console });
    context.globalThis = context;
    vm.runInContext(fs.readFileSync(runtime, 'utf8').replace(/^export default .*$/m, ''), context);
    vm.runInContext('Module.VectorInt = class { constructor() { this.items = []; } push_back(v) { this.items.push(v); } };', context);
    const { Module } = context;

    expect([...Module.toVector('VectorInt', [1, 2]).items]).toEqual([1, 2]);
    expect([...Module.toVector(Module.VectorInt, [3]).items]).toEqual([3]);
});

// An app's host returns a vector to its page as an array, as a worker does, and the page may pass it back.
test('embind-jsi toArray takes a vector or an array', () => {
    const context = vm.createContext({ console });
    context.globalThis = context;
    vm.runInContext(fs.readFileSync(runtime, 'utf8').replace(/^export default .*$/m, ''), context);
    const { Module } = context;
    const array = ['c'];

    expect([...Module.toArray({ size: () => 2, get: (i) => ['a', 'b'][i] })]).toEqual(['a', 'b']);
    expect(Module.toArray(array)).toBe(array);
});

// crossbind's vector coercion catches the BindingError a JS array meets and passes the vector it makes instead, so the
// error has nothing to tell the console; one nobody catches still reaches its caller with its message.
test('a binding error is thrown with its message and leaves the console alone', () => {
    const printed = [];
    const quiet = { ...console, log: (...args) => printed.push(args), warn: (...args) => printed.push(args), error: (...args) => printed.push(args) };
    const context = vm.createContext({ console: quiet });
    context.globalThis = context;
    vm.runInContext(fs.readFileSync(runtime, 'utf8').replace(/^export default .*$/m, ''), context);
    printed.length = 0;

    const caught = vm.runInContext(`(() => {
        try { throwBindingError('Cannot pass "-json" as a VectorString'); } catch (error) { return [error instanceof BindingError, error.message]; }
    })()`, context);

    expect([...caught]).toEqual([true, 'Cannot pass "-json" as a VectorString']);
    expect(printed).toEqual([]);
});

describe('embind-jsi conversions', () => {
    const toWire = registerTypes();
    const member = { value: 2 };

    test('an integer takes a number or an enum member', () => {
        expect(toWire('int', 5)).toBe(5);
        expect(toWire('int', member)).toBe(2);
    });

    test('keeps integer conversion and range checks for primitive and wrapped inputs', () => {
        for (const n of [-2147483648, -0, 1.25, 2147483647, NaN]) {
            expect(toWire('int', n)).toBe(n);
            expect(toWire('int', { value: n })).toBe(n);
        }
        expect(toWire('int', true)).toBe(true);
        expect(toWire('int', 2n)).toBe(2n);
        expect(toWire('byte', 255)).toBe(255);
        expect(toWire('byte', 3.75)).toBe(3);
        expect(toWire('byte', { value: 127 })).toBe(127);
        expect(toWire('byte', 'A')).toBe(65);
        expect(toWire('uint', 4294967297)).toBe(1);
        for (const [id, n] of [['char', -129], ['char', 128], ['byte', -1], ['byte', 256], ['int', -2147483649]]) {
            expect(() => toWire(id, n)).toThrow(/outside the valid range/);
            expect(() => toWire(id, { value: n })).toThrow(/outside the valid range/);
        }
        expect(() => toWire('byte', 'ş')).toThrow(/outside the valid range/);
        expect(() => toWire('byte', null)).toThrow(/Cannot convert "null" to unsigned char/);
    });

    test('a char takes a one-letter string as its code', () => {
        expect(toWire('char', 'A')).toBe(65);
        expect(() => toWire('char', 'AB')).toThrow(/Cannot convert "AB" to char/);
    });

    test('an integer rejects what is not a number', () => {
        expect(() => toWire('int', 'x')).toThrow(/Cannot convert "x" to int/);
    });

    test('an enum takes a member or its number and rejects the rest instead of crossing as undefined', () => {
        expect(toWire('hint', 3)).toBe(3);
        expect(toWire('hint', member)).toBe(2);
        expect(() => toWire('hint', 'x')).toThrow(/Hint takes a member of the enum or its number/);
        expect(() => toWire('hint', undefined)).toThrow(/got undefined/);
    });
});

test.each([false, true])('signed integer invokers keep arity, fallback conversion and native errors (Hermes %s)', hermes => {
    const context = vm.createContext({ console, HermesInternal: hermes ? {} : undefined });
    context.globalThis = context;
    vm.runInContext(fs.readFileSync(runtime, 'utf8').replace(/^export default .*$/m, ''), context);
    context.__embind_register_integer('int', 'int', 4, -2147483648, 2147483647);
    context.__embind_register_integer('byte', 'unsigned char', 1, 0, 255);
    const [add, byte, sameName] = vm.runInContext(`(() => {
        const { int, byte } = registeredTypes;
        const rawFunction = (x, y) => {
            if (x === 13) globalThis.__crossbindParkedError = new Error('native failure');
            return x + y;
        };
        return [
            craftInvokerFunction('add', [int, null, int, int], null, { rawFunction }, 0),
            craftInvokerFunction('byte', [byte, null, int, byte], null, { rawFunction }, 0),
            craftInvokerFunction('throwCount', [int, null, int, int], null, { rawFunction }, 0),
        ];
    })()`, context);
    expect(add(17, 25)).toBe(42);
    expect(add(-2147483648, 0)).toBe(-2147483648);
    expect(add({ value: -8 }, true)).toBe(-7);
    expect(() => add(1)).toThrow('function add called with 1 arguments, expected 2 args!');
    expect(() => sameName(1, 2, 3)).toThrow('function throwCount called with 3 arguments, expected 2 args!');
    expect(() => add(1, '3')).toThrow('Cannot convert "3" to int');
    expect(() => add(-2147483649, 0)).toThrow(/outside the valid range/);
    expect(() => add(13, 0)).toThrow('native failure');
    expect(add(0, 42)).toBe(42);
    expect(byte(256, 'A')).toBe(65);
    expect(() => byte(0, 256)).toThrow(/outside the valid range/);
});

test.each([false, true])('small native invokers preserve conversions and errors (Hermes %s)', hermes => {
    const context = vm.createContext({ console, HermesInternal: hermes ? {} : undefined });
    context.globalThis = context;
    vm.runInContext(fs.readFileSync(runtime, 'utf8').replace(/^export default .*$/m, ''), context);
    context.__embind_register_integer('int', 'int', 4, -2147483648, 2147483647);
    context.__embind_register_float('double', 'double', 8);
    context.__embind_register_void('void', 'void');
    const [identity, scale, mixed, noop, fail] = vm.runInContext(`(() => {
        const { int, double, void: nothing } = registeredTypes;
        const bind = (name, result, inputs, rawFunction) =>
            craftInvokerFunction(name, [result, null, ...inputs], null, { rawFunction }, 0);
        return [
            bind('identity', int, [int], x => x),
            bind('scale', double, [double, double], (x, y) => x * y),
            bind('mixed', double, [int, double], (x, y) => x + y),
            bind('noop', nothing, [], () => 123),
            bind('fail', nothing, [], () => { globalThis.__crossbindParkedError = Error('failed'); }),
        ];
    })()`, context);
    expect(vm.runInContext('invokerFactories.size', context) === 0).toBe(hermes);
    expect([identity.name, identity.length, scale.name, scale.length, noop.length]).toEqual(['identity', 1, 'scale', 2, 0]);
    expect(identity({ value: 3 })).toBe(3);
    expect(identity(7n)).toBe(7n);
    expect(() => identity()).toThrow('function identity called with 0 arguments, expected 1 args!');
    expect(() => identity(-2147483649)).toThrow(/outside the valid range/);
    expect(scale(1.5, -2)).toBe(-3);
    expect(scale(true, 2)).toBe(2);
    expect(scale(-Infinity, 0.5)).toBe(-Infinity);
    expect(scale(NaN, 2)).toBeNaN();
    expect(scale(-0, 2)).toBe(-0);
    expect(() => scale(1, { value: 1 })).toThrow(/Cannot convert/);
    expect(mixed({ value: 5 }, -3000000000)).toBe(-2999999995);
    expect(() => mixed(-3000000000, 'bad')).toThrow(/outside the valid range/);
    expect(noop()).toBeUndefined();
    expect(() => noop(1)).toThrow('function noop called with 1 arguments, expected 0 args!');
    expect(() => fail()).toThrow('failed');
    expect(context.__crossbindParkedError).toBeNull();
    expect(identity(42)).toBe(42);
});

test('shared invoker factories keep targets, names, converters and cleanup per binding', () => {
    const context = vm.createContext({ console });
    context.globalThis = context;
    vm.runInContext(fs.readFileSync(runtime, 'utf8').replace(/^export default .*$/m, ''), context);
    const { make, drops, size } = vm.runInContext(`(() => {
        const drops = [];
        function make(name, delta, factor) {
            const type = {
                name,
                toWireType: (_, x) => x + delta,
                fromWireType: x => x - delta,
                destructorFunction: x => drops.push([name, x]),
            };
            return craftInvokerFunction(name, [type, null, type], null,
                { rawFunction: x => x * factor }, 0);
        }
        return { make, drops, size: () => invokerFactories.size };
    })()`, context);
    const before = size();
    const a = make('left', 1, 2);
    const b = make('right', 4, 3);
    expect(size()).toBe(before + 1);
    expect(a).not.toBe(b);
    expect([a.name, b.name, a.length, b.length]).toEqual(['left', 'right', 1, 1]);
    expect([a(2), b(2), a(3)]).toEqual([5, 14, 7]);
    expect(Array.from(drops, row => [...row])).toEqual([['left', 3], ['right', 6], ['left', 4]]);
    expect(() => a()).toThrow('function left called with 0 arguments, expected 1 args!');
    expect(() => b()).toThrow('function right called with 0 arguments, expected 1 args!');
});

test('factory cache saturation never prevents registration of new signatures', () => {
    const context = vm.createContext({ console });
    context.globalThis = context;
    vm.runInContext(fs.readFileSync(runtime, 'utf8').replace(/^export default .*$/m, ''), context);
    context.__embind_register_integer('int', 'int', 4, -2147483648, 2147483647);
    const result = vm.runInContext(`(() => {
        const type = registeredTypes.int;
        const other = { name: 'custom', toWireType: (_, x) => x * 2, destructorFunction: null };
        const rawFunction = (...args) => args.reduce((a, b) => a + b, 0);
        for (let mask = 0; mask < 160; mask++) {
            const types = Array.from({ length: 8 }, (_, i) => mask & (1 << i) ? type : other);
            const fn = craftInvokerFunction('sum', [type, null, ...types], null, { rawFunction }, 0);
            const expected = types.reduce((n, t) => n + (t === type ? 1 : 2), 0);
            if (fn(1, 1, 1, 1, 1, 1, 1, 1) !== expected) throw Error('Wrong binding ' + mask);
        }
        return invokerFactories.size;
    })()`, context);
    expect(result).toBe(128);
});

// An empty std::optional is null, and a last optional argument may be left out, as on wasm.
test('an optional is null when empty and may be left out as the last argument', () => {
    const context = vm.createContext({ console });
    context.globalThis = context;
    vm.runInContext(fs.readFileSync(runtime, 'utf8').replace(/^export default .*$/m, ''), context);
    context.__embind_register_integer('int', 'int', 4, -2147483648, 2147483647);
    context.__embind_register_optional('optional int', 'int');
    // Each stands in for a C++ function, which gets the wire values: undefined for an empty optional.
    const [orMinusOne, sum, half] = vm.runInContext(`[
        craftInvokerFunction('orMinusOne', [registeredTypes.int, null, registeredTypes.int, registeredTypes['optional int']], null,
            (fn, base, value) => (value === undefined ? -1 : value), 0),
        craftInvokerFunction('sum', [registeredTypes.int, null, registeredTypes.int, registeredTypes.int], null, (fn, a, b) => a + b, 0),
        craftInvokerFunction('half', [registeredTypes['optional int'], null, registeredTypes.int], null,
            (fn, value) => (value % 2 ? undefined : value / 2), 0),
    ]`, context);

    expect([orMinusOne(1, 5), orMinusOne(1, undefined), orMinusOne(1, null), orMinusOne(1)]).toEqual([5, -1, -1, -1]);
    expect(() => orMinusOne()).toThrow('function orMinusOne called with 0 arguments, expected 1 to 2 args!');
    expect(() => sum(1)).toThrow('function sum called with 1 arguments, expected 2 args!');
    expect([half(8), half(7)]).toEqual([4, null]);
});
