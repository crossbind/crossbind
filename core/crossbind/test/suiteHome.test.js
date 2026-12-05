import os from 'node:os';
import upath from 'upath';
import { expect, test } from 'vitest';

test("the suite runs in a home of its own, not the developer's, on Windows too, where the home is USERPROFILE", () => {
    const home = upath.normalize(process.env.HOME);

    expect(home.startsWith(upath.normalize(os.tmpdir()))).toBe(true);
    expect(upath.normalize(process.env.USERPROFILE ?? '')).toBe(home);
    expect(upath.normalize(os.homedir())).toBe(home);
});
