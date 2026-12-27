import { expect, test } from 'vitest';
import { mendLoader } from '../../../extensions/wasm/link.js';

const replaceStep = (from, to) => function mendSome(glue) {
    return { text: glue.replace(from, to), missed: !glue.includes(from) };
};
const namedStep = (missed) => function mendNamed(glue) {
    return { text: glue, missed };
};

test('each step gets the loader the one before it left', () => {
    expect(mendLoader('a', [replaceStep('a', 'b'), replaceStep('b', 'c'), namedStep([])])).toBe('c');
});

test('a step that does not recognise the loader stops the build and names itself', () => {
    expect(() => mendLoader('a', [replaceStep('b', 'c')])).toThrow('does not recognise (mendSome). Build with the Emscripten of crossbind\'s own image.');
    expect(() => mendLoader('a', [namedStep(['_embind_register_integer'])])).toThrow('(mendNamed _embind_register_integer)');
});
