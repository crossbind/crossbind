import { describe, expect, test, vi } from 'vitest';

vi.mock('../src/integration/api.js', () => ({ default: () => ({}) }));
const { optionOf, withoutOptions } = await import('../../../extensions/app/src/actions/appSessionSetup.js');

describe("the command line of an app's dev session", () => {
    test('reads an option with its value after it or after an equals sign, and a bare one as true', () => {
        expect(optionOf(['--port', '3000'], 'port')).toBe('3000');
        expect(optionOf(['--port=3000'], 'port')).toBe('3000');
        expect(optionOf(['--host', '--mode', 'dev'], 'host')).toBe(true);
        expect(optionOf(['--host'], 'host')).toBe(true);
        expect(optionOf(['--mode', 'dev'], 'port')).toBeUndefined();
    });

    test("leaves out the session's own options, which the page's build does not take, and keeps the rest", () => {
        const args = ['--port', '3000', '--minify', '--host=0.0.0.0', '--mode', 'dev', '--host', '--sourcemap'];

        expect(withoutOptions(args, ['port', 'host'])).toEqual(['--minify', '--mode', 'dev', '--sourcemap']);
    });
});
