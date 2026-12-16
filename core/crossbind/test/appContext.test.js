import './hostFixture.js';
import { expect, test, vi } from 'vitest';
import appContext from '../../../extensions/app/src/actions/appContext.js';
import state from '../src/state/index.js';

test('a part gets the project and platform facts without access to mutable package metadata', () => {
    vi.stubEnv('CROSSBIND_APP_BUILD_NUMBER', '42');
    const original = state.config;
    try {
        state.config = {
            general: { name: 'demo' }, app: { id: 'com.example.demo', name: 'Demo' },
            package: { version: '1.2.3-beta.1', name: 'demo', custom: { setting: 5 } },
            paths: { project: '/work' }, system: {},
        };
        const { project, app } = appContext('android');
        expect(project).toMatchObject({ root: '/work', name: 'demo' });
        expect(app).toMatchObject({ id: 'com.example.demo', name: 'Demo', buildNumber: 42, versionCode: 42 });
        expect(appContext('ios').app.appleVersion).toBe('1.2.3');
        expect(() => { project.package.custom.setting = 6; }).toThrow();
        expect(state.config.package.custom.setting).toBe(5);
    } finally {
        state.config = original;
        vi.unstubAllEnvs();
    }
});
