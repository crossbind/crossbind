import fs from 'node:fs';
import upath from 'upath';
import { describe, expect, test } from 'vitest';
import quest from '../../../extensions/quest/index.js';
import { checkedPart, extensionPart, withPart } from '../../../extensions/app/src/utils/appExtensions.js';

const part = (options) => quest(options).gives['app:part'];

describe('quest()', () => {
    test("opens an Android app in a window of the size Meta asks for, and names Meta's headsets", () => {
        const { name, contract, root } = quest();
        expect({ name, contract }).toEqual({ name: 'quest', contract: 13 });
        expect(Object.keys(part())).toEqual(['android']);
        expect(part().android.window).toEqual({ width: 1024, height: 640 });
        const manifest = fs.readFileSync(upath.join(root, part().android.manifest), 'utf8');
        expect(manifest).toContain('<meta-data android:name="com.oculus.supportedDevices" android:value="quest2|questpro|quest3|quest3s|vrglasses" tools:replace="android:value" />');
        expect(manifest).toMatch(/<manifest [^>]*android:installLocation="auto"/);
        expect(manifest).not.toContain('headtracking');
    });

    test("is a part the app takes, with full names of the permissions Meta's store refuses", () => {
        const { android } = checkedPart(part(), quest().root, 'quest');
        expect(android.prohibitedPermissions).toContain('android.permission.READ_CONTACTS');
        expect(android.prohibitedPermissions).toContain('com.android.voicemail.permission.ADD_VOICEMAIL');
        for (const allowed of ['CAMERA', 'RECORD_AUDIO', 'ACCESS_FINE_LOCATION', 'POST_NOTIFICATIONS', 'INTERNET']) {
            expect(android.prohibitedPermissions).not.toContain(`android.permission.${allowed}`);
        }
        expect(new Set(android.prohibitedPermissions).size).toBe(android.prohibitedPermissions.length);
    });

    test('takes a window of its own size, with the least it shrinks to', () => {
        expect(part({ window: { width: 480, height: 800 } }).android.window).toEqual({ width: 480, height: 800 });
        expect(part({ window: { minWidth: 360, minHeight: 500 } }).android.window).toEqual({ width: 1024, height: 640, minWidth: 360, minHeight: 500 });
    });

    test('a hybrid window needs a separate immersive provider on Android only', () => {
        expect(part({ hybrid: false })).toEqual(part());
        expect(quest({ hybrid: true }).contract).toBe(14);
        const window = withPart(quest({ hybrid: true, window: { width: 900 } }));
        expect(window.app.android.window).toEqual({ width: 900, height: 640, hybrid: true });
        expect(() => extensionPart([window], 'android')).toThrow(/hybrid: true.*openxr\(\)/);
        expect(extensionPart([window], 'win32').window).toBeNull();
    });

    test.each([
        [{ window: { width: 1601 } }, 'crossbind: quest({ window: { width } }) 1601 is no size a headset gives a window, which is 320 to 1600 wide.'],
        [{ window: { height: 499 } }, 'crossbind: quest({ window: { height } }) 499 is no size a headset gives a window, which is 500 to 960 high.'],
        [{ window: { minWidth: '360' } }, 'crossbind: quest({ window: { minWidth } }) "360" is no size a headset gives a window, which is 320 to 1600 wide.'],
        [{ window: { maxWidth: 900 } }, 'crossbind: quest({ window }) takes width, height, minWidth and minHeight; maxWidth is none of them.'],
        [{ window: 1024 }, 'crossbind: quest({ window }) takes width, height, minWidth and minHeight.'],
        [{ hybrid: 'true' }, 'crossbind: quest() expects a boolean for hybrid.'],
        [{ window: { hybrid: true } }, 'crossbind: quest({ window }) takes width, height, minWidth and minHeight; hybrid is none of them.'],
        [{ width: 1024 }, 'crossbind: quest() takes { window, hybrid }; width is none of its options.'],
        [null, 'crossbind: quest() takes { window, hybrid }.'],
    ])('refuses %j', (options, message) => {
        expect(() => quest(options)).toThrow(message);
    });
});
