import { expect, test } from 'vitest';
import { listedExtension } from '../src/utils/extensions.js';
import { builtins } from '../../../extensions/app/src/product/builtins.js';
import { extensionsInStore, partsFor, partsOf } from '../../../extensions/app/src/product/parts.js';

const defaults = builtins().map(item => ({ ...listedExtension(item, item.name, item.root), by: 'app' }));
const mac = { sources: ['native/menu.cpp'] };
function provider(name, fields) {
    const { root } = defaults.find(item => item.name === 'menu');
    return listedExtension({ contract: 13, name, root, gives: { 'app:part': fields } }, name, root);
}
const parts = (platform, extra, options = {}) => partsFor(partsOf([...defaults, ...extra]), {
    platform, options, app: { id: 'org.example.test', name: 'Demo', fileTypes: [], urlSchemes: [] }, project: { name: 'example' },
});

test('only a part with code here takes a role and receives its options', () => {
    const tray = provider('acme', {
        roles: ['tray'], macos: mac, update: { url: 'https://example.org' },
        options: ({ platform, app, project }) => ({ platform, from: app.name, name: project.name }),
    });
    const onMac = parts('macos', [tray]);
    expect(onMac.find(item => item.name === 'menu').given).toEqual(['tray']);
    expect(onMac.find(item => item.name === 'acme')).toMatchObject({
        roles: ['tray'], options: { platform: 'macos', from: 'Demo', name: 'example' }, update: { url: 'https://example.org' },
    });
    const onWindows = parts('windows', [tray]);
    expect(onWindows.find(item => item.name === 'menu').roles).toContain('tray');
    const inactive = onWindows.find(item => item.name === 'acme');
    expect(inactive.roles).toEqual([]);
    expect(inactive.options).toBeUndefined();
    expect(inactive.update).toBeUndefined();
});

test('a store that updates its apps leaves out a part that does, or has the one it gives for a store', () => {
    const update = { url: 'https://example.org' };
    const packager = { from: { macos: 'app' }, makes: 'update', make() {} };
    const whole = provider('whole', { macos: mac, update });
    const both = { ...provider('both', { macos: mac, update, options: { by: 'app' }, inStore: { macos: { sources: ['native/darwin.mm'] }, options: { by: 'page' } } }), packager };
    const other = provider('other', { macos: mac });

    const extensions = extensionsInStore([whole, both, other, { name: 'packer', packager }]);

    expect(extensions.map(({ name }) => name)).toEqual(['both', 'other']);
    expect(extensions[0].packager).toBeUndefined();
    const [kept] = partsFor(partsOf(extensions), { platform: 'macos', options: {}, app: {}, project: {} });
    expect(kept).toMatchObject({ name: 'both', options: { by: 'page' }, app: { macos: { sources: ['native/darwin.mm'] } } });
    expect(kept.update).toBeUndefined();
    const [own] = partsFor(partsOf([both]), { platform: 'macos', options: {}, app: {}, project: {} });
    expect(own).toMatchObject({ update, options: { by: 'app' }, app: { macos: mac } });
    expect(own.app.inStore).toBeUndefined();
});

test('two providers of a role conflict only on platforms where both run', () => {
    const first = provider('first', { roles: ['tray'], macos: mac });
    const other = provider('other', { roles: ['tray'], macos: mac });
    expect(() => parts('windows', [first, other])).not.toThrow();
    expect(() => parts('macos', [first, other])).toThrow(/first and other.*tray on macos/);
    expect(() => parts('macos', [provider('bad', { roles: ['trya'] })])).toThrow(/trya/);
});

test('the host selects optional parts and sees the launch metadata of another part', () => {
    expect(parts('macos', []).some(item => item.name === 'links')).toBe(false);
    expect(parts('macos', [], { urlSchemes: ['demo'] }).some(item => item.name === 'links')).toBe(true);
    expect(partsOf([provider('other', { urlSchemes: ['other'] })])[0].app.urlSchemes).toEqual(['other']);
});
