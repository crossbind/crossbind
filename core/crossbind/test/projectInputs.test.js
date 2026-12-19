import { expect, test } from 'vitest';
import integrationApi from '../src/integration/api.js';
import { web } from '../src/config/targets.js';

test('two integrations keep their own directories, file endings and target selection', () => {
    const project = (name, buildType) => integrationApi({
        paths: { project: name },
        ext: { source: [name] },
        targets: [{ ...web.target, buildType }],
    });
    const first = project('one', 'debug');
    const second = project('two', 'release');

    // Read the lazy getters only after both integrations have been created.
    for (const [api, name, buildType] of [[first, 'one', 'debug'], [second, 'two', 'release']]) {
        expect(api.dirs.project).toBe(name);
        expect(api.ext.source).toEqual([name]);
        expect(api.targets.release.buildType).toBe(buildType);
        expect(api.targets.debug.buildType).toBe(buildType);
    }
});
