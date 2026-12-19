import fs from 'node:fs';
import vm from 'node:vm';
import { expect, test } from 'vitest';

const source = fs.readFileSync(new URL('../../embind-jsi/js/embind.js', import.meta.url), 'utf8')
    .replace(/^export default .*$/m, '');

function fields() {
    const context = vm.createContext({ console });
    vm.runInContext('"use strict";\n' + source, context);
    return vm.runInContext(`(() => {
        class Box {}
        class Child extends Box {}
        const base = { constructor: Box, instancePrototype: Box.prototype };
        const child = { baseClass: base, upcast: p => p + 10 };
        const box = new Child();
        box.$$ = { ptr: 2, ptrType: { registeredClass: child }, count: {} };
        box.clone = () => 'held';
        const calls = [];
        const borrowed = { $$: { count: {} } };
        registerType('box', { name: 'Box', registeredClass: base, argPackAdvance: 8 });
        __embind_register_integer('int', 'int', 4, -2147483648, 2147483647);
        __embind_register_integer('byte', 'unsigned char', 1, 0, 255);
        __embind_register_float('number', 'double', 8);
        registerType('custom', {
            name: 'custom', argPackAdvance: 8,
            fromWireType: () => borrowed,
            toWireType: (drops, v) => {
                drops.push(x => calls.push(['drop', x]), v);
                return 41;
            },
        });
        function bind(name, type, writable = true) {
            __embind_register_class_property('box', name, type, 'get', (ctx, ptr) => {
                calls.push([ctx, ptr]);
                if (name === 'fail') __crossbind_park_error('bad read', 7);
                return type === 'byte' ? 298 : 42;
            }, 'read', type, 'set', (ctx, ptr, value) => {
                calls.push([ctx, ptr, value]);
                if (name === 'fail') __crossbind_park_error('bad write', 8);
            }, writable ? 'write' : 0);
        }
        for (const type of ['int', 'byte', 'number', 'custom']) bind(type, type);
        bind('fail', 'int');
        bind('constant', 'int', false);
        return { box, calls, borrowed, scope: globalThis, desc: Object.getOwnPropertyDescriptor(Box.prototype, 'int') };
    })()`, context);
}

test('numeric accessors upcast the receiver, preserve context and convert enum-like values', () => {
    const { box, calls } = fields();
    expect(box.int).toBe(42);
    box.int = -2147483648;
    box.int = { value: -4 };
    box.int = true;
    box.number = -0;
    box.number = NaN;
    box.number = -Infinity;
    expect(calls).toEqual([
        ['read', 12], ['write', 12, -2147483648], ['write', 12, -4], ['write', 12, true],
        ['write', 12, -0], ['write', 12, NaN], ['write', 12, -Infinity],
    ]);
    expect(() => { box.int = -2147483649; }).toThrow(/outside the valid range/);
    expect(() => { box.number = 1n; }).toThrow(/Cannot convert/);
    expect(() => { box.constant = 3; }).toThrow(/read-only/);
    expect(calls).toHaveLength(7);
});

test('bad receivers and deletion during value conversion cannot reach the native accessor', () => {
    const { box, calls, desc } = fields();
    expect(() => desc.get.call(null)).toThrow(/Box.int getter with invalid/);
    expect(() => desc.set.call(box.$$, 3)).toThrow(/Box.int setter incompatible/);
    expect(() => {
        box.int = { get value() { box.$$.ptr = 0; return 5; } };
    }).toThrow(/Box.int setter on deleted object/);
    expect(() => box.int).toThrow(/Box.int getter on deleted object/);
    expect(() => { box.int = 'bad'; }).toThrow(/Box.int setter on deleted object/);
    expect(calls).toHaveLength(0);
});

test('numeric accessors clear stale errors and rethrow the parked error with its code', () => {
    const { box, scope } = fields();
    scope.__crossbind_park_error('old', 1);
    expect(box.int).toBe(42);
    expect(() => box.fail).toThrow(expect.objectContaining({ message: 'bad read', code: 7 }));
    expect(scope.__crossbindParkedError).toBeNull();
    expect(() => { box.fail = 1; }).toThrow(expect.objectContaining({ message: 'bad write', code: 8 }));
    expect(scope.__crossbindParkedError).toBeNull();
});

test('other field types keep masking, owner retention, and temporary cleanup', () => {
    const { box, borrowed, calls } = fields();
    expect(box.byte).toBe(42);
    box.byte = 'A';
    expect(() => { box.byte = 256; }).toThrow(/outside the valid range/);
    expect(box.custom).toBe(borrowed);
    expect(borrowed.$$.count.owner).toBe('held');
    box.custom = 20;
    expect(calls).toEqual([['read', 12], ['write', 12, 65], ['read', 12], ['write', 12, 41], ['drop', 20]]);
});
